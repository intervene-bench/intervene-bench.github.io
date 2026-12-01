(function () {
  "use strict";
  var D = window.VIEWER_DATA;
  var TASKS = [
    { code: "U1", name: "Recognition", track: "Track 1 · Understanding",
      desc: "Given the Before and the After with numbered boxes and one goal, the model selects the boxes that show a change made for that goal. The answer is none when the project did not pursue the goal." },
    { code: "U2", name: "Attribution", track: "Track 1 · Understanding",
      desc: "Given the Before and the After with numbered boxes, the model assigns each box the objective its change serves, “No change here”, or “Not a documented objective”." },
    { code: "U3", name: "Planning", track: "Track 1 · Understanding",
      desc: "Given only the Before with numbered boxes and one objective, the model selects the boxes the project would have to change. Required boxes must be selected; acceptable boxes are neither rewarded nor penalised." },
    { code: "G1", name: "Rendering", track: "Track 2 · Visualization",
      desc: "The image editing model receives the aligned Before and an explicit instruction, and renders the intervention while keeping the rest of the place." },
    { code: "G2", name: "Design", track: "Track 2 · Visualization",
      desc: "The image editing model receives the aligned Before with the documented problem and one objective, and designs an intervention that achieves it. A goal can be met by many designs; the real project is one of them." }
  ];
  var state = { task: "U1", idx: 0, overlays: false, cmp: 0, promptOpen: false };
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function taskOf(code) { return TASKS.filter(function (t) { return t.code === code; })[0]; }

  function fig(o) {
    /* o: {src, alt, name, tag, ref, boxes, clean, boxed, sub, key} */
    var ov = "";
    if (o.boxes) ov = '<div class="ov">' + Object.keys(o.boxes).map(function (n) {
      var b = o.boxes[n]; return '<span class="hl" data-box="' + n + '" style="left:' + b[0] / 10 + '%;top:' + b[1] / 10 + '%;width:' + (b[2] - b[0]) / 10 + '%;height:' + (b[3] - b[1]) / 10 + '%"></span>'; }).join("") + '</div>';
    var dataSw = o.clean ? ' data-clean="' + o.clean + '" data-boxed="' + o.boxed + '"' : "";
    return '<figure' + (o.key !== undefined ? ' class="pick' + (o.active ? ' active' : '') + '" data-ed="' + o.key + '" tabindex="0" title="Compare this edit"' : '') + '>' +
      '<div class="frame' + (o.ref ? ' ref' : '') + '"><img src="' + o.src + '"' + dataSw + ' alt="' + esc(o.alt || o.name) + '" loading="lazy" data-cap="' + esc(o.alt || o.name) + '">' + ov + '</div>' +
      '<figcaption><span class="name">' + esc(o.name) + '</span>' + (o.tag || "") + '</figcaption>' + (o.sub ? '<div class="sub">' + o.sub + '</div>' : '') + '</figure>';
  }
  function block(step, title, body, span, extra) {
    return '<section class="block' + (span ? ' span' : '') + '"' + (extra || "") + '><h3 class="block-title"><span class="step">' + step + '</span>' + title + '</h3>' + body + '</section>';
  }
  function raw(prompt) {
    return '<details class="raw"' + (state.promptOpen ? " open" : "") + '><summary>Show the full prompt</summary><pre class="prompt">' + esc(prompt) + '</pre></details>';
  }
  function chip(x, cls, box) { return '<span class="chip ' + (cls || "") + '"' + (box ? ' data-box="' + box + '"' : '') + '>' + esc(x) + '</span>'; }
  function setChips(list, cls) {
    if (!list.length) return '<span class="none">none</span>';
    return '<span class="chips">' + list.map(function (x) { return chip(x, cls, x); }).join("") + '</span>';
  }
  function parseSet(s) { return s === "none" || !s ? [] : s.split(/\s*,\s*/); }
  function keyMap(s) { var k = {}; s.key.split(/\s*,\s*/).forEach(function (p) { var a = p.split("-"); k[a[0]] = a[1]; }); return k; }

  /* ---------------- Track 1 ---------------- */
  function t1Key(s) {
    var h = "";
    if (s.task === "U2") {
      var key = keyMap(s);
      return h + '<table class="boxes"><tr><th>Box</th><th>Element</th><th>Key</th></tr>' + Object.keys(s.boxes).sort(function (a, b) { return a - b; }).map(function (n) {
        return '<tr data-box="' + n + '"><td class="num">' + n + '</td><td>' + esc(s.boxes[n]) + '</td><td class="keycell">' + chip(key[n]) + '<span class="keytext">' + esc(s.options[key[n]] || "") + '</span></td></tr>'; }).join("") + '</table>';
    }
    if (s.task === "U3") {
      var m = s.key.match(/required ([^;]*)(?:; acceptable (.*))?/);
      h += '<div class="keyrow"><span class="label">Required</span>' + setChips(parseSet(m[1])) + '</div>';
      h += '<div class="keyrow"><span class="label">Acceptable</span>' + setChips(m[2] ? parseSet(m[2]) : [], "soft") + '</div>';
    } else {
      h += '<div class="keyrow"><span class="label">Key</span>' + setChips(parseSet(s.key)) + '</div>';
    }
    return h + '<table class="boxes"><tr><th>Box</th><th>Element</th></tr>' + Object.keys(s.boxes).sort(function (a, b) { return a - b; }).map(function (n) {
      return '<tr data-box="' + n + '"><td class="num">' + n + '</td><td>' + esc(s.boxes[n]) + '</td></tr>'; }).join("") + '</table>';
  }
  function t1Answer(s, m) {
    var wrong = m.wrong || [], out, notes = [];
    if (s.task === "U2") {
      var key = keyMap(s);
      out = m.answer.split(/\s*,\s*/).filter(Boolean).map(function (p) {
        var b = p.split("-")[0], L = p.split("-")[1], bad = wrong.indexOf(b) >= 0;
        if (bad) notes.push('<li><b>Box ' + b + '</b> (' + esc(s.boxes[b]) + '): chose <span class="lab bad">' + esc(L) + ' · ' + esc(s.options[L] || "?") + '</span> <span class="arrow">&rarr;</span> expected <span class="lab">' + esc(key[b]) + ' · ' + esc(s.options[key[b]]) + '</span></li>');
        return chip(p, bad ? "wrong" : "", b); });
    } else {
      var picked = parseSet(m.answer);
      out = picked.map(function (b) {
        var bad = wrong.indexOf(b) >= 0;
        if (bad) notes.push('<li><b>Box ' + b + '</b> (' + esc(s.boxes[b]) + ') was selected but is not in the key</li>');
        return chip(b, bad ? "wrong" : "", b); });
      wrong.forEach(function (b) { if (picked.indexOf(b) < 0) { out.push(chip(b, "miss", b)); notes.push('<li><b>Box ' + b + '</b> (' + esc(s.boxes[b]) + ') is required but was not selected</li>'); } });
    }
    var chips = out.length ? '<span class="chips">' + out.join("") + '</span>' : '<span class="none">none</span>';
    return { chips: chips, notes: notes.length ? '<ul class="why">' + notes.join("") + '</ul>' : "" };
  }
  function t1(s) {
    var h = '<div class="card-head"><h2>' + esc(s.id) + '</h2><span class="place">' + esc(s.place) + '</span></div>';
    var focus = s.goal ? '<span class="focus-label">' + (s.task === "U1" ? "Goal" : s.task === "U3" ? "Objective" : "") + '</span>' + esc(s.goal) : esc(s.question);
    h += '<div class="focus">' + focus + '</div>';
    h += '<div class="gallery two">' + s.images.map(function (im) {
      var nm = im.input ? im.caption.replace(/\s*\(.*\)$/, "") : "Real After";
      return fig({ src: im.src, name: nm, tag: im.input ? '<span class="tag">model input</span>' : '<span class="tag">real project · reference only</span>', ref: !im.input, alt: im.caption, boxes: im.boxes }); }).join("") + '</div>';
    h += '<p class="hint center">Hover a box in the key or an answer to locate it on the photos.</p>';
    var q = '<dl class="fields"><dt>Setting</dt><dd>' + esc(s.brief) + '</dd>';
    if (s.goal) q += '<dt>' + (s.task === "U1" ? "Goal" : "Objective") + '</dt><dd>' + esc(s.goal) + '</dd>';
    q += '<dt>Question</dt><dd class="q">' + esc(s.question) + '</dd>';
    if (s.options) q += '<dt>Options</dt><dd><ul class="opts">' + Object.keys(s.options).map(function (L) { return '<li><b>' + L + '</b><span>' + esc(s.options[L]) + '</span></li>'; }).join("") + '</ul></dd>';
    q += '</dl>' + raw(s.prompt);
    var a = '<div class="answers">' + s.models.map(function (m) {
      var r = t1Answer(s, m);
      return '<div class="arow"><div class="amodel">' + esc(m.model) + '</div><div class="aans">' + r.chips + r.notes + '</div><div class="ares"><span class="verdict ' + (m.ok ? 'ok">&#10003; Exact' : 'bad">&#10007; Wrong') + '</span></div></div>'; }).join("") + '</div>';
    a += '<p class="legend-note">A red box differs from the key; a dashed box is a required box the model missed.</p>';
    h += '<div class="blocks">' + block(1, "Question", q) + block(2, "Key", t1Key(s)) + block(3, "Answers of the five best MLLMs", a, true) + '</div>';
    return h;
  }

  /* ---------------- Track 2 ---------------- */
  function shortName(n) { return n.replace(/ 2\.6 Sunburst/, " Sunburst").replace(/ 0\.1 Edit Turbo/, "").replace(/ 2\.1 Turbo/, "").replace(/-Image-Edit/, "").replace(/ klein 4B/, " klein"); }
  function scores(e) { return 'Goal ' + e.goal + ' · Integrity ' + e.integrity + ' · Edit ' + e.edit; }
  function compare(s) {
    var e = s.editors[Math.min(state.cmp, s.editors.length - 1)], ov = state.overlays && s.has_boxes;
    var imgs = '<div class="cmp-grid">' +
      fig({ src: ov ? s.before_boxed : s.before, clean: s.before, boxed: s.before_boxed, name: ov ? "Judge view of the Before" : "Before", tag: '<span class="tag">' + (ov ? "numbered boxes" : "editor input") + '</span>' }) +
      fig({ src: ov ? e.boxed : e.src, clean: e.src, boxed: e.boxed, name: e.name, tag: e.success ? '<span class="tag ok">Success</span>' : '<span class="tag bad">Not successful</span>', sub: scores(e) }) +
      fig({ src: s.after, name: "Real After", tag: '<span class="tag">real project · reference only</span>', ref: true }) + '</div>';
    var list = '<ul class="cmp-list">';
    [["goal", "Goal questions"], ["integrity", "Integrity questions"]].forEach(function (r) {
      list += '<li class="cmp-group">' + r[1] + '</li>';
      s.checklist.filter(function (c) { return c.role === r[0]; }).forEach(function (c) {
        list += '<li><span class="yn ' + (e.yes[c.cid] ? 'y">yes' : 'n">no') + '</span><span>' + esc(c.q) + '</span></li>'; });
    });
    list += '</ul>';
    var sel = '<div class="cmp-pick" role="tablist">' + s.editors.map(function (x, i) {
      return '<button class="mini" data-cmp="' + i + '" aria-selected="' + (x === e) + '">' + esc(shortName(x.name)) + '</button>'; }).join("") + '</div>';
    var note = s.task === "G2" ? '<p class="hint">The real After is one valid design among many: read the edit against the objective and the checklist, not against the real project.</p>' : "";
    return sel + imgs + note + '<div class="cmp-check">' + list + '</div>';
  }
  function t2(s) {
    var ov = state.overlays && s.has_boxes;
    var h = '<div class="card-head"><h2>' + esc(s.id) + '</h2><span class="place">' + esc(s.place) + '</span></div>';
    var p = s.parts, q;
    if (s.task === "G1") q = '<dl class="fields"><dt>Instruction</dt><dd>' + esc(p.instruction) + '</dd></dl>';
    else q = '<dl class="fields">' + (p.place ? '<dt>Place</dt><dd>' + esc(p.place) + '</dd>' : '') + (p.problem ? '<dt>Problem</dt><dd>' + esc(p.problem) + '</dd>' : '') +
      (p.objective ? '<dt>Objective</dt><dd class="q">' + esc(p.objective) + '</dd>' : '') + (p.constraint ? '<dt>Constraint</dt><dd>' + esc(p.constraint) + '</dd>' : '') + '</dl>';
    q += raw(s.prompt);
    h += '<div class="blocks first">' + block(1, s.task === "G1" ? "Instruction given to the editors" : "Objective given to the editors", q, true);

    var g = '<div class="toolbar">' + (s.has_boxes ? '<label class="switch"><input type="checkbox" id="boxtoggle"' + (state.overlays ? " checked" : "") + '> Show judge overlays (numbered boxes)</label>' : '<span></span>') +
      '<span class="hint">Editors receive the clean Before and never see the real After. Click an edit to compare it.</span></div>';
    g += '<div class="gallery many">';
    g += fig({ src: ov ? s.before_boxed : s.before, clean: s.before, boxed: s.before_boxed, name: ov ? "Judge view" : "Before", tag: '<span class="tag">' + (ov ? "numbered boxes" : "editor input") + '</span>' });
    s.editors.forEach(function (e, i) {
      g += fig({ src: ov ? e.boxed : e.src, clean: e.src, boxed: e.boxed, name: e.name, key: i, active: i === state.cmp,
        tag: e.success ? '<span class="tag ok">Success</span>' : '<span class="tag bad">Not successful</span>', sub: scores(e) });
    });
    g += fig({ src: s.after, name: "Real After", tag: '<span class="tag">real project · reference only</span>', ref: true });
    g += '</div>';
    h += block(2, "Edits", g, true);
    h += block(3, "Compare one edit", compare(s), true, ' id="cmp"');

    var cols = s.editors.map(function (e) { return '<th>' + esc(shortName(e.name)) + '</th>'; }).join("");
    var t = '<div class="scroll"><table class="checklist"><thead><tr><th class="qcol">Question</th>' + cols + '</tr></thead><tbody>';
    [["goal", "Goal questions"], ["integrity", "Integrity questions"]].forEach(function (r) {
      t += '<tr class="group"><td class="qtext">' + r[1] + '</td>' + s.editors.map(function () { return '<td></td>'; }).join("") + '</tr>';
      s.checklist.filter(function (c) { return c.role === r[0]; }).forEach(function (c) {
        t += '<tr><td class="qtext">' + esc(c.q) + '</td>' + s.editors.map(function (e) {
          return '<td class="ans"><span class="yn ' + (e.yes[c.cid] ? 'y">yes' : 'n">no') + '</span></td>'; }).join("") + '</tr>'; });
    });
    [["Goal", "goal"], ["Integrity", "integrity"], ["Edit score", "edit"]].forEach(function (r) {
      t += '<tr class="sum"><th>' + r[0] + '</th>' + s.editors.map(function (e) { return '<td class="ans">' + e[r[1]] + '</td>'; }).join("") + '</tr>'; });
    t += '<tr class="sum"><th>Success</th>' + s.editors.map(function (e) {
      return '<td class="ans"><span class="verdict ' + (e.success ? 'ok">&#10003;' : 'bad">&#10007;') + '</span></td>'; }).join("") + '</tr>';
    t += '</tbody></table></div><p class="legend-note">Goal and integrity are the shares of questions answered yes; the edit score is their harmonic mean; Success requires every question to be answered yes. ' +
      s.editors.length + ' of the nine evaluated editors are shown.</p>';
    h += block(4, "All edits against the checklist (official judge)", t, true) + '</div>';
    return h;
  }

  /* ---------------- shell ---------------- */
  function pager() {
    var n = D[state.task].length;
    return '<div class="pager"><button class="pg" data-step="-1"' + (state.idx === 0 ? " disabled" : "") + '>&larr; Previous</button><span class="pg-count">Sample ' +
      (state.idx + 1) + ' of ' + n + '</span><button class="pg" data-step="1"' + (state.idx === n - 1 ? " disabled" : "") + '>Next &rarr;</button></div>';
  }
  function render(keepScroll) {
    var y = window.scrollY;
    $("tabs").innerHTML = TASKS.map(function (t) {
      return '<button class="tab" role="tab" data-t="' + t.code + '" aria-selected="' + (t.code === state.task) + '"><span class="code">' + t.code + '</span>' + t.name + '</button>'; }).join("");
    var T = taskOf(state.task);
    $("taskhead").innerHTML = '<div class="eyebrow">' + T.track + '</div><h1>' + T.code + ' ' + T.name + '</h1><p>' + esc(T.desc) + '</p>';
    $("samples").innerHTML = D[state.task].map(function (s, i) {
      return '<button class="sample-btn" role="tab" data-i="' + i + '" aria-selected="' + (i === state.idx) + '"><span class="n">' + (i + 1) + '</span>' + esc(s.place) + '</button>'; }).join("");
    var s = D[state.task][state.idx];
    $("card").innerHTML = (state.task.charAt(0) === "U" ? t1(s) : t2(s)) + pager();
    var id = "#" + s.id; if (location.hash !== id) history.replaceState(null, "", id);
    var bt = $("boxtoggle"); if (bt) bt.onchange = function () { state.overlays = bt.checked; swapOverlays(); };
    document.querySelectorAll("details.raw").forEach(function (d) { d.addEventListener("toggle", function () { state.promptOpen = d.open; }); });
    if (keepScroll) window.scrollTo(0, y);
    try { localStorage.setItem("iv-viewer", JSON.stringify({ overlays: state.overlays })); } catch (e) { }
  }
  function swapOverlays() {
    document.querySelectorAll("img[data-clean]").forEach(function (im) { im.src = state.overlays ? im.dataset.boxed : im.dataset.clean; });
    render(true);
  }
  function go(task, idx) { state.task = task; state.idx = idx; state.cmp = 0; render(); window.scrollTo(0, 0); }
  function fromHash() {
    var m = (location.hash || "").match(/^#(U1|U2|U3|G1|G2)-(\d+)$/);
    if (m && D[m[1]] && D[m[1]][+m[2] - 1]) { state.task = m[1]; state.idx = +m[2] - 1; }
  }
  function highlight(box, on) {
    document.querySelectorAll('.hl[data-box="' + box + '"]').forEach(function (el) { el.classList.toggle("on", on); });
    document.querySelectorAll('.boxes tr[data-box="' + box + '"]').forEach(function (el) { el.classList.toggle("on", on); });
  }
  document.addEventListener("mouseover", function (ev) { var t = ev.target.closest("[data-box]"); if (t && !t.classList.contains("hl")) highlight(t.dataset.box, true); });
  document.addEventListener("mouseout", function (ev) { var t = ev.target.closest("[data-box]"); if (t && !t.classList.contains("hl")) highlight(t.dataset.box, false); });
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("button");
    if (b && b.dataset.t) { go(b.dataset.t, 0); return; }
    if (b && b.classList.contains("sample-btn")) { go(state.task, +b.dataset.i); return; }
    if (b && b.dataset.step) { var n = state.idx + (+b.dataset.step); if (n >= 0 && n < D[state.task].length) go(state.task, n); return; }
    if (b && b.dataset.cmp !== undefined) { state.cmp = +b.dataset.cmp; render(true); return; }
    var pick = ev.target.closest("figure.pick");
    if (pick) { state.cmp = +pick.dataset.ed; render(true); var c = $("cmp"); if (c) c.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    var im = ev.target.closest(".frame img");
    if (im) { var lb = $("lightbox"); lb.querySelector("img").src = im.src; lb.querySelector(".lb-cap").textContent = im.dataset.cap; lb.hidden = false; return; }
    if (ev.target.closest("#lightbox")) $("lightbox").hidden = true;
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") $("lightbox").hidden = true;
    if (!$("lightbox").hidden || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if (ev.key === "ArrowRight" && state.idx < D[state.task].length - 1) go(state.task, state.idx + 1);
    if (ev.key === "ArrowLeft" && state.idx > 0) go(state.task, state.idx - 1);
    if (ev.key === "Enter" && document.activeElement.matches("figure.pick")) document.activeElement.click();
  });
  window.addEventListener("hashchange", function () { fromHash(); render(); });
  try { var sv = JSON.parse(localStorage.getItem("iv-viewer") || "null"); if (sv) state.overlays = !!sv.overlays; } catch (e) { }
  fromHash();
  render();
})();
