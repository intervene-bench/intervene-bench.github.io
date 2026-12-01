(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- tables (numbers from the paper) ---------- */
  var T1 = {
    groups: [["", 1], ["U1 Recognition", 4, 2], ["U2 Attribution", 3, 2], ["U3 Planning", 4, 2], ["Track 1", 2, 2], ["", 2, 2]],
    cols: [
      { k: "Model" },
      { k: "None", x: 1 }, { k: "Group", x: 1 }, { k: "Exact", s: 1 }, { k: "F1" },
      { k: "Change", x: 1, s: 1 }, { k: "Exact" }, { k: "F1" },
      { k: "Prec.", x: 1, s: 1 }, { k: "Rec.", x: 1 }, { k: "Exact" }, { k: "F1" },
      { k: "Exact", s: 1, main: 1 }, { k: "F1" },
      { k: "Tokens", x: 1, s: 1, nobest: 1 }, { k: "Cost ($)", x: 1, nobest: 1 }
    ],
    rows: [
      ["Claude Opus 5.5", 82.4, 67.0, 71.2, 89.3, 97.8, 47.2, 78.9, 77.6, 79.3, 45.9, 73.6, 54.7, 80.6, 767, 38.35],
      ["GPT-6.1 Sol", 61.8, 51.5, 61.2, 84.9, 96.8, 43.7, 77.2, 73.6, 84.1, 42.4, 74.0, 49.1, 78.7, 780, 39.73],
      ["Muse Ember", 64.1, 42.7, 62.0, 84.7, 96.6, 41.0, 75.0, 70.7, 79.7, 40.0, 69.9, 47.7, 76.5, 4387, 7.46],
      ["Claude Haiku 5.5", 67.2, 41.7, 58.4, 83.8, 95.8, 35.1, 71.8, 69.7, 75.4, 35.8, 67.3, 43.1, 74.3, 1426, 2.93],
      ["Muse Glimmer 30B", 58.0, 42.7, 54.0, 81.1, 96.1, 35.9, 71.9, 71.4, 75.9, 37.3, 68.5, 42.4, 73.8, 2966, null],
      ["Qwen3.8 27B", 65.6, 41.7, 54.8, 81.0, 91.7, 33.7, 68.0, 69.2, 77.8, 37.2, 68.2, 41.9, 72.4, 7559, null],
      ["GPT-6 Luna", 35.9, 24.3, 50.5, 78.6, 94.4, 28.5, 68.0, 69.2, 80.4, 34.4, 69.0, 37.8, 71.9, 2111, 4.04],
      ["GLM-5.3 Flash", 22.9, 13.6, 47.7, 76.2, 92.5, 25.4, 64.7, 66.1, 79.3, 32.3, 67.5, 35.1, 69.5, 993, 2.52],
      ["Gemini 3.1 Flash-Lite", 43.5, 25.2, 43.9, 75.7, 92.0, 29.3, 69.3, 60.3, 91.2, 24.8, 68.4, 32.7, 71.1, 3009, 15.44],
      ["Qwen3.5 9B", 18.3, 7.8, 44.4, 73.6, 91.2, 22.6, 62.9, 63.1, 80.5, 28.1, 65.9, 31.7, 67.5, 9611, null],
      ["MiniMax M3.1 Flash", 34.4, 19.4, 43.7, 75.7, 92.8, 24.6, 63.8, 62.1, 83.7, 26.2, 66.5, 31.5, 68.7, 4627, 4.95],
      ["Gemma 4 31B", 41.2, 16.5, 37.1, 72.4, 89.5, 18.9, 61.7, 60.9, 85.3, 25.5, 66.5, 27.2, 66.9, 2194, 2.95],
      ["GLM-4.6V Flash", 16.8, 5.8, 31.2, 66.1, 86.6, 17.9, 58.4, 64.0, 69.4, 27.0, 61.1, 25.4, 61.9, 828, null]
    ],
    refs: [["Random", 28.2, 0.0, 5.8, 27.2, 67.1, 0.1, 13.2, 36.4, 25.9, 4.1, 23.1, 3.3, 21.2, null, null]],
    sortBy: 12
  };
  var T2 = {
    groups: [["", 1], ["G1 Rendering", 5, 2], ["G2 Design", 5, 2], ["Track 2", 2, 2], ["", 2, 2]],
    cols: [
      { k: "Model" },
      { k: "Goal", s: 1 }, { k: "Integrity" }, { k: "Edit" }, { k: "Success" }, { k: "Area", x: 1, nobest: 1 },
      { k: "Goal", s: 1 }, { k: "Integrity" }, { k: "Edit" }, { k: "Success" }, { k: "Area", x: 1, nobest: 1 },
      { k: "Edit", s: 1, main: 1 }, { k: "Success" },
      { k: "Params", x: 1, s: 1, nobest: 1, unit: "B" }, { k: "Cost ($)", x: 1, nobest: 1 }
    ],
    rows: [
      ["GPT Image 2.6 Sunburst", 92.7, 97.7, 94.1, 66.6, 37.4, 95.7, 91.9, 91.6, 68.9, 36.4, 92.9, 67.7, null, 87.22],
      ["SenseNova-U1.5", 91.0, 96.7, 92.7, 59.1, 27.4, 89.6, 90.9, 86.2, 62.5, 25.4, 89.4, 60.8, 17.5, null],
      ["FLUX.2 klein 4B", 85.4, 96.5, 88.7, 46.2, 23.2, 23.8, 86.5, 24.2, 18.0, 3.6, 56.4, 32.1, 8.0, null],
      ["Qwen-Image 2.1 Turbo", 87.8, 98.1, 91.3, 55.1, 18.0, 6.3, 84.2, 6.3, 4.8, 1.3, 48.8, 30.0, 16.2, null],
      ["Boogu-Image 0.1 Edit Turbo", 86.7, 97.5, 90.1, 50.2, 19.6, 6.4, 84.6, 6.5, 4.5, 1.0, 48.3, 27.4, 19.1, null],
      ["LongCat-Image-Edit", 71.1, 95.9, 78.0, 24.8, 17.1, 18.3, 81.9, 17.4, 10.5, 10.3, 47.7, 17.7, 14.6, null],
      ["Lance 3B", 64.6, 91.9, 71.9, 14.1, 34.8, 21.4, 61.5, 18.5, 7.2, 42.0, 45.2, 10.6, 7.6, null],
      ["OmniGen2", 62.4, 83.9, 63.7, 11.1, 47.9, 17.7, 72.1, 15.5, 7.2, 18.0, 39.6, 9.2, 7.8, null],
      ["BAGEL 7B MoT", 27.0, 83.0, 26.8, 2.7, 10.0, 22.4, 42.2, 11.6, 2.5, 70.2, 19.2, 2.6, 14.7, null]
    ],
    refs: [
      ["Identity", 2.8, 99.9, 3.9, 0.2, 0.0, 1.9, 84.0, 2.0, 1.2, 0.0, 2.9, 0.7, null, null],
      ["Reference", 97.4, 96.4, 96.1, 77.9, 39.8, 96.3, 95.3, 94.2, 80.6, 26.4, 95.1, 79.3, null, null]
    ],
    sortBy: 11
  };
  var TH = {
    groups: [["", 1], ["Exact", 4, 2], ["", 1, 2]],
    cols: [{ k: "" }, { k: "U1", s: 1 }, { k: "U2" }, { k: "U3" }, { k: "Mean", main: 1 }, { k: "Mean F1", s: 1 }],
    rows: [
      ["Expert humans", 45.0, 34.0, 37.3, 38.8, 70.4],
      ["Claude Opus 5.5", 69.0, 44.0, 41.0, 51.3, 77.7],
      ["GPT-6 Luna", 49.0, 31.0, 32.0, 37.3, 71.6],
      ["GLM-4.6V Flash", 28.0, 19.0, 26.0, 24.3, 60.5]
    ],
    refs: [["Random", 6.0, 0.0, 6.0, 4.0, 22.8]],
    fixed: true
  };
  var TA = {
    groups: [["", 1], ["Input", 3, 2], ["Exact", 3, 2]],
    cols: [{ k: "Condition" }, { k: "B", s: 1, nobest: 1 }, { k: "A", nobest: 1 }, { k: "Brief", nobest: 1 }, { k: "U1", s: 1, nobest: 1 }, { k: "U2", nobest: 1 }, { k: "U3", nobest: 1 }],
    rows: [
      ["Full input", "✓", "✓", "✓", 58.4, 35.1, 35.8],
      ["No photos", "", "", "✓", 12.5, 0.0, 2.2],
      ["Before only", "✓", "", "✓", 19.8, 1.5, "–"],
      ["After only", "", "✓", "✓", 36.9, 7.5, "–"],
      ["No brief", "✓", "✓", "", 35.4, "–", 28.9]
    ],
    refs: [["Random", "", "", "", 5.8, 0.1, 4.1]],
    fixed: true
  };

  function fmt(v, c) {
    if (v === null || v === undefined) return "–";
    if (typeof v === "string") return v;
    if (c.k === "Tokens") return v.toLocaleString("en-US");
    if (c.k === "Cost ($)") return v.toFixed(2);
    if (c.unit) return v.toFixed(1) + c.unit;
    return v.toFixed(1);
  }
  function mount(id, T, btnId) {
    var el = $(id), state = { by: T.sortBy, dir: -1, more: false };
    var best = T.cols.map(function (c, i) {
      if (i === 0 || c.nobest) return null;
      var vals = T.rows.map(function (r) { return r[i]; }).filter(function (v) { return typeof v === "number"; });
      return vals.length ? Math.max.apply(null, vals) : null;
    });
    function vis(c) { return !c.x || state.more; }
    var grpOf = [], gi = 0; T.groups.forEach(function (g, k) { for (var j = 0; j < g[1]; j++) grpOf[gi++] = k; });
    function sepAt(i) {
      if (!T.groups[grpOf[i]][2]) return false;
      for (var j = i - 1; j >= 0 && grpOf[j] === grpOf[i]; j--) if (vis(T.cols[j])) return false;
      return true;
    }
    function draw() {
      var rows = T.rows.slice();
      if (!T.fixed) rows.sort(function (a, b) {
        var x = a[state.by], y = b[state.by];
        if (state.by === 0) return state.dir * String(x).localeCompare(String(y));
        if (x === null) return 1; if (y === null) return -1;
        return state.dir * (x - y);
      });
      var h = '<thead><tr class="grp">', ci = 0;
      T.groups.forEach(function (g) {
        var span = 0; for (var j = 0; j < g[1]; j++) if (vis(T.cols[ci + j])) span++;
        ci += g[1];
        if (span) h += '<th colspan="' + span + '"' + (g[2] ? ' class="sep"' : "") + '>' + (g[0] ? "<span>" + g[0] + "</span>" : "") + "</th>";
      });
      h += "</tr><tr>";
      T.cols.forEach(function (c, i) {
        if (!vis(c)) return;
        var cls = (sepAt(i) ? "sep " : "") + (T.fixed ? "" : "sort");
        var aria = (!T.fixed && state.by === i) ? ' aria-sort="' + (state.dir < 0 ? "descending" : "ascending") + '"' : "";
        h += '<th class="' + cls + '" data-i="' + i + '"' + aria + (T.fixed ? "" : ' tabindex="0" title="Sort by this column"') + ">" + c.k + "</th>";
      });
      h += "</tr></thead><tbody>";
      function row(r, ref) {
        var s = "<tr" + (ref ? ' class="ref"' : "") + ">";
        T.cols.forEach(function (c, i) {
          if (!vis(c)) return;
          var isBest = !ref && best[i] !== null && r[i] === best[i];
          var cls = (sepAt(i) ? "sep " : "") + (isBest ? "best" : "");
          s += "<td" + (cls.trim() ? ' class="' + cls.trim() + '"' : "") + ">" + (i === 0 ? r[0] : fmt(r[i], c)) + "</td>";
        });
        return s + "</tr>";
      }
      rows.forEach(function (r) { h += row(r, false); });
      (T.refs || []).forEach(function (r) { h += row(r, true); });
      el.innerHTML = h + "</tbody>";
    }
    function sortOn(th) {
      if (!th || T.fixed) return;
      var i = +th.dataset.i;
      if (state.by === i) state.dir = -state.dir; else { state.by = i; state.dir = i === 0 ? 1 : -1; }
      draw();
    }
    el.addEventListener("click", function (e) { sortOn(e.target.closest("th[data-i]")); });
    el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); sortOn(e.target.closest("th[data-i]")); } });
    if (btnId) $(btnId).addEventListener("click", function () {
      state.more = !state.more; this.setAttribute("aria-pressed", state.more);
      this.textContent = state.more ? "Show main columns" : "Show all columns"; draw();
    });
    draw();
  }
  mount("t1", T1, "t1-more");
  mount("t2", T2, "t2-more");
  mount("th", TH);
  mount("ta", TA);

  /* ---------- qualitative tabs ---------- */
  var Q = {
    "q-g1": { src: "static/img/qual_g1.webp", w: 2400, h: 1311, alt: "G1 Rendering on three tasks: the aligned Before and the edits of six image editors, each marked as success or with what failed.",
      cap: "<b>G1 Rendering on three tasks that at least five of the six editors shown fail.</b> Above each row, the instruction (shortened). Columns: the aligned Before, which every editor receives, and the edits of six of the nine editors. A check marks Success under the official judge; a cross marks a task with at least one checklist question answered no, followed by what failed. GPT Image 2.6 Sunburst passes all three tasks, while the other editors replace what the instruction keeps, place an element in the wrong spot or leave out a requested element." },
    "q-g2": { src: "static/img/qual_g2.webp", w: 2400, h: 1610, alt: "G2 Design on three tasks: the aligned Before and the edits of six image editors given only the documented objective.",
      cap: "<b>G2 Design on three tasks that at least five of the six editors shown fail.</b> Above each row, the documented objective. FLUX.2 klein 4B, Qwen-Image 2.1 Turbo, Boogu-Image 0.1 Edit Turbo and LongCat-Image-Edit leave the photo almost unchanged or add nothing that serves the objective. GPT Image 2.6 Sunburst designs an intervention for each objective; it alters an element that must stay in two tasks and passes the third, where it clears the waste and shores the walls." }
  };
  function setQ(id) {
    var q = Q[id], im = $("qual-img");
    document.querySelectorAll(".qtabs [role=tab]").forEach(function (b) { b.setAttribute("aria-selected", b.id === id); });
    im.src = q.src; im.width = q.w; im.height = q.h; im.alt = q.alt; $("qual-cap").innerHTML = q.cap;
  }
  document.querySelectorAll(".qtabs [role=tab]").forEach(function (b) { b.addEventListener("click", function () { setQ(b.id); }); });
  setQ("q-g1");

  /* ---------- lightbox ---------- */
  var lb = $("lb");
  document.addEventListener("click", function (e) {
    var im = e.target.closest(".figure .frame img");
    if (im) { lb.querySelector("img").src = im.currentSrc || im.src; lb.querySelector("img").alt = im.alt; lb.hidden = false; return; }
    if (e.target.closest("#lb")) lb.hidden = true;
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") lb.hidden = true; });

  /* ---------- bibtex copy ---------- */
  $("copy").addEventListener("click", function () {
    var btn = this, text = $("bibtex").textContent;
    function done(ok) { btn.textContent = ok ? "Copied" : "Press Ctrl+C"; setTimeout(function () { btn.textContent = "Copy"; }, 1800); }
    function select() { var r = document.createRange(); r.selectNodeContents($("bibtex")); var s = getSelection(); s.removeAllRanges(); s.addRange(r); done(false); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, select);
    else select();
  });

  /* ---------- hero before/after slider ---------- */
  var ba = $("ba"), range = $("ba-range");
  function setPos(v) { ba.style.setProperty("--pos", v + "%"); }
  range.addEventListener("input", function () { setPos(range.value); });
  var picks = Array.prototype.slice.call(document.querySelectorAll(".ba-pick"));
  function pick(btn) {
    picks.forEach(function (b) { b.setAttribute("aria-pressed", b === btn); });
    $("ba-before").src = btn.dataset.before; $("ba-after").src = btn.dataset.after;
    $("ba-place").textContent = btn.dataset.place; $("ba-kind").textContent = btn.dataset.kind;
    $("ba-text").textContent = btn.dataset.text;
    range.value = 50; setPos(50);
  }
  picks.forEach(function (b) { b.addEventListener("click", function () { pick(b); }); });

  /* ---------- active section in nav ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll(".toc a"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    links.forEach(function (a) { var s = document.querySelector(a.getAttribute("href")); if (s) io.observe(s); });
  }
})();
