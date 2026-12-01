/* Hero slider with linked changes, the Figure 1 example (Track 1 quiz + Track 2 judge view) and the
   G1 -> G2 edit-score chart. Data: static/data.js (built by tools/build_assets.py) and the paper tables. */
(function () {
  "use strict";
  var D = window.SITE_DATA, $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function pct(v) { return (v / 10) + "%"; }
  function boxStyle(xyxy) {
    return "left:" + pct(xyxy[0]) + ";top:" + pct(xyxy[1]) + ";width:" + pct(xyxy[2] - xyxy[0]) + ";height:" + pct(xyxy[3] - xyxy[1]);
  }

  /* ================= hero ================= */
  var hero = { i: 0, focus: null, show: false };
  var ba = $("ba"), range = $("ba-range");
  function heroRender() {
    var h = D.hero[hero.i];
    ba.style.aspectRatio = h.size[0] + " / " + h.size[1];
    $("ba-before").src = "static/hero/" + h.key + "_before.webp";
    $("ba-after").src = "static/hero/" + h.key + "_after.webp";
    $("ba-place").textContent = h.place;
    $("ba-objs").innerHTML = h.objectives.map(function (o) {
      var n = h.boxes.filter(function (b) { return b.serves === o.id; }).length;
      return '<li><button type="button" class="obj-chip" data-obj="' + o.id + '" aria-pressed="' + (hero.focus === o.id) + '">' +
        '<span class="obj-text">' + esc(o.text) + '</span><span class="obj-n">' + n + (n === 1 ? " change" : " changes") + "</span></button></li>";
    }).join("");
    $("ba-boxes").innerHTML = h.boxes.map(function (b) {
      return '<div class="hb" data-obj="' + b.serves + '" style="' + boxStyle(b.xyxy) + '"><span>' + esc(b.name) + "</span></div>";
    }).join("");
    heroBoxes();
    document.querySelectorAll(".ba-pick").forEach(function (p, k) { p.setAttribute("aria-pressed", k === hero.i); });
  }
  function heroBoxes() {
    var on = hero.show || hero.focus !== null;
    $("ba-boxes").hidden = !on;
    $("ba-boxes").querySelectorAll(".hb").forEach(function (b) {
      b.classList.toggle("dim", hero.focus !== null && b.dataset.obj !== hero.focus);
    });
    document.querySelectorAll(".obj-chip").forEach(function (c) { c.setAttribute("aria-pressed", c.dataset.obj === hero.focus); });
  }
  range.addEventListener("input", function () { ba.style.setProperty("--pos", range.value + "%"); });
  $("ba-link").addEventListener("change", function () { hero.show = this.checked; if (!hero.show) hero.focus = null; heroBoxes(); });
  $("ba-objs").addEventListener("click", function (e) {
    var c = e.target.closest(".obj-chip"); if (!c) return;
    hero.focus = hero.focus === c.dataset.obj ? null : c.dataset.obj; heroBoxes();
  });
  $("ba-objs").addEventListener("mouseover", function (e) {
    var c = e.target.closest(".obj-chip"); if (!c || hero.focus !== null) return;
    $("ba-boxes").hidden = false;
    $("ba-boxes").querySelectorAll(".hb").forEach(function (b) { b.classList.toggle("dim", b.dataset.obj !== c.dataset.obj); });
  });
  $("ba-objs").addEventListener("mouseleave", heroBoxes);
  document.querySelectorAll(".ba-pick").forEach(function (p, k) {
    p.addEventListener("click", function () { hero.i = k; hero.focus = null; range.value = 50; ba.style.setProperty("--pos", "50%"); heroRender(); });
  });
  heroRender();

  /* ================= Figure 1 example ================= */
  var X = D.demo, OBJ = X.objectives;
  var GOAL = "bike_safety";
  /* Track 1 answers of the three MLLMs shown in Figure 1, box numbers as in Figure 1. */
  var T1 = {
    U1: { q: "Which boxes changed for bike safety?", hint: "Select every box that changed between the Before and the After and whose change serves this goal.",
          photos: ["before", "after"], key: [6, 8], ok: [],
          models: [["GPT-6.1 Sol", [1, 2, 6, 8]], ["Muse Ember", [6, 8]], ["Claude Haiku 5.5", [1, 6, 8]]] },
    U2: { q: "Which objective does box 2 serve?", hint: "Pick the documented objective that the change in box 2 serves, none if it did not change, or undocumented.",
          photos: ["before", "after"], focus: 2,
          options: [["A", "turning_speed"], ["B", "none"], ["C", "crossing_access"], ["D", "undocumented"], ["E", "menokin_flow"], ["F", "bike_safety"]],
          key: "A", models: [["GPT-6.1 Sol", "A"], ["Muse Ember", "A"], ["Claude Haiku 5.5", "D"]] },
    U3: { q: "What must change for bike safety?", hint: "From the Before alone, select the boxes the project must change for this goal.",
          photos: ["before"], key: [6, 8], ok: [2],
          models: [["GPT-6.1 Sol", [6, 8]], ["Muse Ember", [5, 7]], ["Claude Haiku 5.5", [1, 2, 6, 8]]] }
  };
  var st = { track: "t1", task: "U1", pick: [], choice: null, shown: false, g: "G1", ed: "Qwen-Image 2.1 Turbo" };

  function optText(id) {
    if (id === "none") return "None: this box did not change";
    if (id === "undocumented") return "Undocumented: changed, but for no documented objective";
    return OBJ[id];
  }
  function boxName(n) { return X.boxes.filter(function (b) { return +b.n === n; })[0].name; }
  function exactSet(ans, t) {
    var need = t.key, okSet = t.key.concat(t.ok || []);
    return need.every(function (n) { return ans.indexOf(n) >= 0; }) && ans.every(function (n) { return okSet.indexOf(n) >= 0; });
  }
  function photo(which, t) {
    var key = st.shown ? (Array.isArray(t.key) ? t.key.concat(t.ok || []) : []) : [];
    var boxes = X.boxes.map(function (b) {
      var n = +b.n, cls = "nb";
      if (t.focus === n) cls += " focus";
      if (st.shown && Array.isArray(t.key)) {
        if (t.key.indexOf(n) >= 0) cls += " key"; else if (key.indexOf(n) >= 0) cls += " accept";
        else if (st.pick.indexOf(n) >= 0) cls += " wrong";
      } else if (st.pick.indexOf(n) >= 0) cls += " picked";
      return '<div class="' + cls + '" data-n="' + n + '" style="' + boxStyle(b.xyxy) + '"><span>' + n + "</span></div>";
    }).join("");
    return '<figure class="shot"><div class="shot-img" style="aspect-ratio:' + X.size[0] + "/" + X.size[1] + '"><img src="static/demo/' + which + '.webp" alt="' +
      (which === "before" ? "Aligned Before" : "Real After") + ' of North Van Dorn Street with numbered boxes">' + boxes + "</div><figcaption>" +
      (which === "before" ? "Aligned Before" : "Real After") + " · model input</figcaption></figure>";
  }
  function renderT1() {
    var t = T1[st.task];
    document.querySelectorAll("#t1-tasks button").forEach(function (b) { b.setAttribute("aria-selected", b.dataset.task === st.task); });
    var html = '<div class="quiz"><div class="shots ' + (t.photos.length === 1 ? "one" : "two") + '">' + t.photos.map(function (p) { return photo(p, t); }).join("") + "</div>";
    html += '<div class="qcard"><div class="eyebrow">' + st.task + " question</div><h4>" + esc(t.q) + "</h4>";
    if (st.task !== "U2") html += '<p class="goal">Goal: ' + esc(OBJ[GOAL]) + "</p>";
    html += '<p class="hint">' + esc(t.hint) + "</p>";
    if (t.options) {
      html += '<div class="opts">' + t.options.map(function (o) {
        var cls = "opt"; if (st.shown && o[0] === t.key) cls += " key"; else if (st.shown && o[0] === st.choice) cls += " wrong";
        return '<button type="button" class="' + cls + '" data-opt="' + o[0] + '" aria-pressed="' + (st.choice === o[0]) + '"><b>' + o[0] + "</b>" + esc(optText(o[1])) + "</button>";
      }).join("") + "</div>";
    } else {
      html += '<div class="nums" aria-label="Boxes">' + X.boxes.map(function (b) {
        var n = +b.n; return '<button type="button" class="num" data-num="' + n + '" aria-pressed="' + (st.pick.indexOf(n) >= 0) + '">' + n + "</button>";
      }).join("") + "</div>";
    }
    html += '<div class="qactions"><button type="button" class="btn primary" id="t1-check">' + (st.shown ? "Hide the answer" : "Check the answer") + "</button>";
    html += '<span class="small">Your answer: ' + (t.options ? (st.choice || "none yet") : (st.pick.length ? st.pick.slice().sort(function (a, b) { return a - b; }).join(", ") : "none yet")) + "</span></div>";
    if (st.shown) {
      var keyTxt = Array.isArray(t.key) ? t.key.join(", ") + (t.ok && t.ok.length ? " (box " + t.ok.join(", ") + " is also accepted)" : "") : t.key + " · " + optText("turning_speed");
      var mine = t.options ? (st.choice ? st.choice === t.key : null) : (st.pick.length ? exactSet(st.pick, t) : null);
      html += '<div class="answer"><div class="keyline"><span class="lbl">Key</span><b>' + esc(keyTxt) + "</b>" +
        (mine === null ? "" : '<span class="verdict ' + (mine ? "ok" : "no") + '">' + (mine ? "You got it" : "Not quite") + "</span>") + "</div>";
      if (Array.isArray(t.key)) html += '<p class="small">' + t.key.map(function (n) { return n + " = " + boxName(n); }).join(" · ") + "</p>";
      html += '<ul class="models">' + t.models.map(function (m) {
        var ok = t.options ? m[1] === t.key : exactSet(m[1], t);
        var a = t.options ? m[1] + " · " + (m[1] === "D" ? "undocumented" : optText(t.options.filter(function (o) { return o[0] === m[1]; })[0][1])) : m[1].join(", ");
        return '<li><span class="mname">' + m[0] + '</span><span class="mans ' + (ok ? "ok" : "no") + '">' + esc(a) + " " + (ok ? "✓" : "✗") + "</span></li>";
      }).join("") + "</ul></div>";
    }
    html += "</div></div>";
    $("t1-panel").innerHTML = html;
  }
  $("t1-tasks").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-task]"); if (!b) return;
    st.task = b.dataset.task; st.pick = []; st.choice = null; st.shown = false; renderT1();
  });
  $("t1-panel").addEventListener("click", function (e) {
    var n = e.target.closest("[data-num]"), o = e.target.closest("[data-opt]"), bx = e.target.closest(".nb");
    if (e.target.closest("#t1-check")) { st.shown = !st.shown; renderT1(); return; }
    if (st.shown && (n || o || bx)) st.shown = false;
    if (n || (bx && st.task !== "U2")) {
      var v = +(n ? n.dataset.num : bx.dataset.n), i = st.pick.indexOf(v);
      if (i >= 0) st.pick.splice(i, 1); else st.pick.push(v); renderT1(); return;
    }
    if (o) { st.choice = o.dataset.opt; renderT1(); }
  });

  /* ---- Track 2 ---- */
  function parseG2(p) {
    var m = function (a, b) { var i = p.indexOf(a); if (i < 0) return ""; var j = b ? p.indexOf(b, i) : -1; return p.slice(i + a.length, j < 0 ? undefined : j).trim(); };
    return { place: m("Place:", "Problem"), problem: m("Problem the project addresses (official):", "Official objective:"), objective: m("Official objective:", "Edit the photo"), rest: m("Edit the photo to show", null) };
  }
  function passes(ed) { return Object.keys(ed.answers).every(function (k) { return ed.answers[k] === "yes"; }); }
  function renderT2() {
    var T = X.tasks[st.g], ed = T.editors.filter(function (e) { return e.name === st.ed; })[0];
    document.querySelectorAll("#t2-tasks button").forEach(function (b) { b.setAttribute("aria-selected", b.dataset.g === st.g); });
    var npass = T.editors.filter(passes).length;
    var prompt;
    if (st.g === "G1") prompt = '<p class="plabel">Instruction given to the editor</p><p class="ptext">' + esc(T.prompt) + "</p>";
    else { var g = parseG2(T.prompt);
      prompt = '<p class="plabel">Given to the editor: the place, the documented problem and one objective</p><dl class="pfields"><dt>Problem</dt><dd>' + esc(g.problem) +
        '</dd><dt>Objective</dt><dd class="pobj">' + esc(g.objective) + "</dd></dl>"; }
    var goal = T.checklist.filter(function (q) { return q.role === "goal"; }), integ = T.checklist.filter(function (q) { return q.role !== "goal"; });
    function rows(list) { return list.map(function (q) { var a = ed.answers[q.cid];
      return '<li class="' + (a === "yes" ? "y" : "n") + '"><span class="yn">' + a + "</span><span>" + esc(q.q) + "</span></li>"; }).join(""); }
    var ok = passes(ed);
    var html = '<div class="prompt">' + prompt + "</div>";
    html += '<div class="judge"><div class="pair">' +
      '<figure class="shot"><div class="shot-img"><img src="static/demo/before.webp" alt="Aligned Before, the editor input" data-zoom></div><figcaption>Aligned Before · editor input</figcaption></figure>' +
      '<figure class="shot"><div class="shot-img"><img src="' + ed.img + '" alt="Edit by ' + esc(ed.name) + '" data-zoom><span class="badge ' + (ok ? "ok" : "no") + '">' + (ok ? "✓ Success" : "✗ Fails") + "</span></div><figcaption>" + esc(ed.name) + "</figcaption></figure>" +
      '<figure class="shot ref"><div class="shot-img"><img src="static/demo/after.webp" alt="Real After" data-zoom></div><figcaption>' + (st.g === "G1" ? "Real After · reference" : "Real After · one built solution") + "</figcaption></figure></div>";
    html += '<div class="checklist"><p class="plabel">Official judge checklist for this edit</p><p class="clabel">Goal questions</p><ul>' + rows(goal) +
      '</ul><p class="clabel">Integrity questions</p><ul>' + rows(integ) + "</ul></div></div>";
    html += '<div class="strip-head"><p class="plabel">All nine editors on this task · ' + npass + " of 9 answer yes to every question</p></div>";
    html += '<div class="strip">' + T.editors.map(function (e) { var p = passes(e);
      return '<button type="button" class="ed" data-ed="' + esc(e.name) + '" aria-pressed="' + (e.name === st.ed) + '"><img src="' + e.img + '" alt="" loading="lazy"><span class="ename">' + esc(e.name) + '</span><span class="emark ' + (p ? "ok" : "no") + '">' + (p ? "✓" : "✗") + "</span></button>"; }).join("") + "</div>";
    $("t2-panel").innerHTML = html;
  }
  $("t2-tasks").addEventListener("click", function (e) { var b = e.target.closest("button[data-g]"); if (b) { st.g = b.dataset.g; renderT2(); } });
  $("t2-panel").addEventListener("click", function (e) { var b = e.target.closest("button.ed"); if (b) { st.ed = b.dataset.ed; renderT2(); } });
  document.querySelectorAll("#ex-tracks button").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll("#ex-tracks button").forEach(function (x) { x.setAttribute("aria-selected", x === b); });
      $("t1-wrap").hidden = b.dataset.track !== "t1"; $("t2-wrap").hidden = b.dataset.track !== "t2";
    });
  });
  $("ex-objs").innerHTML = Object.keys(OBJ).map(function (k) {
    var bs = X.boxes.filter(function (b) { return b.serves === k; }).map(function (b) { return b.n; });
    return '<li class="' + (k === GOAL ? "shared" : "") + '"><span class="o">' + esc(OBJ[k]) + '</span><span class="b">' +
      (bs.length ? "box " + bs.join(", ") : "no box in view") + "</span>" + (k === GOAL ? '<span class="tag-shared">goal used below</span>' : "") + "</li>";
  }).join("");
  renderT1(); renderT2();

  /* ================= G1 -> G2 edit score chart ================= */
  var EDIT = [["GPT Image 2.6 Sunburst", 94.1, 91.6], ["SenseNova-U1.5", 92.7, 86.2], ["FLUX.2 klein 4B", 88.7, 24.2],
    ["Qwen-Image 2.1 Turbo", 91.3, 6.3], ["Boogu-Image 0.1 Edit Turbo", 90.1, 6.5], ["LongCat-Image-Edit", 78.0, 17.4],
    ["Lance 3B", 71.9, 18.5], ["OmniGen2", 63.7, 15.5], ["BAGEL 7B MoT", 26.8, 11.6]];
  var REF = ["Reference (real After)", 96.1, 94.2];
  var HI = { "Qwen-Image 2.1 Turbo": "drop", "GPT Image 2.6 Sunburst": "keep", "SenseNova-U1.5": "keep" };
  function drawChart() {
    var svg = $("slope"), W = 720, H = 400, L = 64, R = 238, T = 28, B = 36;
    var x0 = L, x1 = W - R, y = function (v) { return T + (100 - v) / 100 * (H - T - B); };
    var g = "";
    [0, 25, 50, 75, 100].forEach(function (v) {
      g += '<line class="grid" x1="' + x0 + '" x2="' + x1 + '" y1="' + y(v) + '" y2="' + y(v) + '"/><text class="tick" x="' + (x0 - 12) + '" y="' + (y(v) + 4) + '" text-anchor="end">' + v + "</text>";
    });
    g += '<text class="axis" x="' + x0 + '" y="' + (H - 10) + '" text-anchor="middle">G1 Rendering</text><text class="axis" x="' + x1 + '" y="' + (H - 10) + '" text-anchor="middle">G2 Design</text>';
    g += '<line class="spine" x1="' + x0 + '" x2="' + x0 + '" y1="' + y(100) + '" y2="' + y(0) + '"/><line class="spine" x1="' + x1 + '" x2="' + x1 + '" y1="' + y(100) + '" y2="' + y(0) + '"/>';
    var rows = EDIT.concat([REF]);
    var lab = rows.map(function (r) { return { r: r, y: y(r[2]) }; }).sort(function (a, b) { return a.y - b.y; });
    for (var i = 1; i < lab.length; i++) if (lab[i].y - lab[i - 1].y < 15) lab[i].y = lab[i - 1].y + 15;
    var over = lab[lab.length - 1].y - y(0) - 4; if (over > 0) lab.forEach(function (l) { l.y -= over; });
    lab.forEach(function (l) {
      var r = l.r, cls = r === REF ? "ref" : (HI[r[0]] || "base");
      g += '<g class="ln ' + cls + '" data-name="' + esc(r[0]) + '" data-a="' + r[1] + '" data-b="' + r[2] + '" tabindex="0">' +
        '<line class="hit" x1="' + x0 + '" y1="' + y(r[1]) + '" x2="' + x1 + '" y2="' + y(r[2]) + '"/>' +
        '<line class="mark" x1="' + x0 + '" y1="' + y(r[1]) + '" x2="' + x1 + '" y2="' + y(r[2]) + '"/>' +
        '<circle cx="' + x0 + '" cy="' + y(r[1]) + '" r="4.5"/><circle cx="' + x1 + '" cy="' + y(r[2]) + '" r="4.5"/>' +
        '<text class="lab" x="' + (x1 + 12) + '" y="' + (l.y + 4) + '">' + esc(r[0].replace(" (real After)", "")) + " · " + r[2].toFixed(1) + "</text></g>";
    });
    svg.innerHTML = g;
    var tip = $("slope-tip"), box = $("slope-box");
    function show(el, ev) {
      svg.classList.add("hover"); svg.querySelectorAll(".ln").forEach(function (l) { l.classList.toggle("on", l === el); });
      tip.hidden = false; tip.innerHTML = "<b>" + esc(el.dataset.name) + "</b><br>G1 edit score " + el.dataset.a + " → G2 " + el.dataset.b +
        '<br><span class="small">change ' + (el.dataset.b - el.dataset.a).toFixed(1) + " points</span>";
      var r = box.getBoundingClientRect(), px = ev && ev.clientX ? ev.clientX - r.left : r.width / 2, py = ev && ev.clientY ? ev.clientY - r.top : 40;
      tip.style.left = Math.min(Math.max(px + 14, 8), r.width - 220) + "px"; tip.style.top = Math.max(py - 70, 4) + "px";
    }
    function hide() { svg.classList.remove("hover"); svg.querySelectorAll(".ln").forEach(function (l) { l.classList.remove("on"); }); tip.hidden = true; }
    svg.querySelectorAll(".ln").forEach(function (l) {
      l.addEventListener("mousemove", function (e) { show(l, e); });
      l.addEventListener("focus", function () { show(l); });
      l.addEventListener("mouseleave", hide); l.addEventListener("blur", hide);
    });
  }
  drawChart();
})();
