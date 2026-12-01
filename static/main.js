(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- tables (numbers from the paper) ---------- */
  var T1 = {
    groups: [["", 3], ["U1 Recognition", 4], ["U2 Attribution", 3], ["U3 Planning", 4], ["Track 1", 2, "overall"]],
    cols: [
      { label: "Model" }, { label: "Tokens", format: "int" }, { label: "Cost ($)", format: "usd" },
      { label: "None" }, { label: "Group" }, { label: "Exact" }, { label: "F1" },
      { label: "Change" }, { label: "Exact" }, { label: "F1" },
      { label: "Prec.", title: "Precision" }, { label: "Rec.", title: "Recall" }, { label: "Exact" }, { label: "F1" },
      { label: "Exact", primary: true }, { label: "F1" }
    ],
    rows: [
      ["Claude Opus 5.5", 767, 38.35, 82.4, 67.0, 71.2, 89.3, 97.8, 47.2, 78.9, 77.6, 79.3, 45.9, 73.6, 54.7, 80.6],
      ["GPT-6.1 Sol", 780, 39.73, 61.8, 51.5, 61.2, 84.9, 96.8, 43.7, 77.2, 73.6, 84.1, 42.4, 74.0, 49.1, 78.7],
      ["Muse Ember", 4387, 7.46, 64.1, 42.7, 62.0, 84.7, 96.6, 41.0, 75.0, 70.7, 79.7, 40.0, 69.9, 47.7, 76.5],
      ["Claude Haiku 5.5", 1426, 2.93, 67.2, 41.7, 58.4, 83.8, 95.8, 35.1, 71.8, 69.7, 75.4, 35.8, 67.3, 43.1, 74.3],
      ["Muse Glimmer 30B", 2966, null, 58.0, 42.7, 54.0, 81.1, 96.1, 35.9, 71.9, 71.4, 75.9, 37.3, 68.5, 42.4, 73.8],
      ["Qwen3.8 27B", 7559, null, 65.6, 41.7, 54.8, 81.0, 91.7, 33.7, 68.0, 69.2, 77.8, 37.2, 68.2, 41.9, 72.4],
      ["GPT-6 Luna", 2111, 4.04, 35.9, 24.3, 50.5, 78.6, 94.4, 28.5, 68.0, 69.2, 80.4, 34.4, 69.0, 37.8, 71.9],
      ["GLM-5.3 Flash", 993, 2.52, 22.9, 13.6, 47.7, 76.2, 92.5, 25.4, 64.7, 66.1, 79.3, 32.3, 67.5, 35.1, 69.5],
      ["Gemini 3.1 Flash-Lite", 3009, 15.44, 43.5, 25.2, 43.9, 75.7, 92.0, 29.3, 69.3, 60.3, 91.2, 24.8, 68.4, 32.7, 71.1],
      ["Qwen3.5 9B", 9611, null, 18.3, 7.8, 44.4, 73.6, 91.2, 22.6, 62.9, 63.1, 80.5, 28.1, 65.9, 31.7, 67.5],
      ["MiniMax M3.1 Flash", 4627, 4.95, 34.4, 19.4, 43.7, 75.7, 92.8, 24.6, 63.8, 62.1, 83.7, 26.2, 66.5, 31.5, 68.7],
      ["Gemma 4 31B", 2194, 2.95, 41.2, 16.5, 37.1, 72.4, 89.5, 18.9, 61.7, 60.9, 85.3, 25.5, 66.5, 27.2, 66.9],
      ["GLM-4.6V Flash", 828, null, 16.8, 5.8, 31.2, 66.1, 86.6, 17.9, 58.4, 64.0, 69.4, 27.0, 61.1, 25.4, 61.9]
    ],
    refs: [["Random", null, null, 28.2, 0.0, 5.8, 27.2, 67.1, 0.1, 13.2, 36.4, 25.9, 4.1, 23.1, 3.3, 21.2]],
    sortBy: 14
  };
  var T2 = {
    groups: [["", 3], ["G1 Rendering", 5], ["G2 Design", 5], ["Track 2", 2, "overall"]],
    cols: [
      { label: "Model" }, { label: "Params", format: "billions" }, { label: "Cost ($)", format: "usd" },
      { label: "Goal" }, { label: "Integrity" }, { label: "Edit" }, { label: "Success" }, { label: "Area", unranked: true },
      { label: "Goal" }, { label: "Integrity" }, { label: "Edit" }, { label: "Success" }, { label: "Area", unranked: true },
      { label: "Edit", primary: true }, { label: "Success" }
    ],
    rows: [
      ["GPT Image 2.6 Sunburst", null, 87.22, 92.7, 97.7, 94.1, 66.6, 37.4, 95.7, 91.9, 91.6, 68.9, 36.4, 92.9, 67.7],
      ["SenseNova-U1.5", 17.5, null, 91.0, 96.7, 92.7, 59.1, 27.4, 89.6, 90.9, 86.2, 62.5, 25.4, 89.4, 60.8],
      ["FLUX.2 klein 4B", 8.0, null, 85.4, 96.5, 88.7, 46.2, 23.2, 23.8, 86.5, 24.2, 18.0, 3.6, 56.4, 32.1],
      ["Qwen-Image 2.1 Turbo", 16.2, null, 87.8, 98.1, 91.3, 55.1, 18.0, 6.3, 84.2, 6.3, 4.8, 1.3, 48.8, 30.0],
      ["Boogu-Image 0.1 Edit Turbo", 19.1, null, 86.7, 97.5, 90.1, 50.2, 19.6, 6.4, 84.6, 6.5, 4.5, 1.0, 48.3, 27.4],
      ["LongCat-Image-Edit", 14.6, null, 71.1, 95.9, 78.0, 24.8, 17.1, 18.3, 81.9, 17.4, 10.5, 10.3, 47.7, 17.7],
      ["Lance 3B", 7.6, null, 64.6, 91.9, 71.9, 14.1, 34.8, 21.4, 61.5, 18.5, 7.2, 42.0, 45.2, 10.6],
      ["OmniGen2", 7.8, null, 62.4, 83.9, 63.7, 11.1, 47.9, 17.7, 72.1, 15.5, 7.2, 18.0, 39.6, 9.2],
      ["BAGEL 7B MoT", 14.7, null, 27.0, 83.0, 26.8, 2.7, 10.0, 22.4, 42.2, 11.6, 2.5, 70.2, 19.2, 2.6]
    ],
    refs: [
      ["Identity", null, null, 2.8, 99.9, 3.9, 0.2, 0.0, 1.9, 84.0, 2.0, 1.2, 0.0, 2.9, 0.7],
      ["Reference", null, null, 97.4, 96.4, 96.1, 77.9, 39.8, 96.3, 95.3, 94.2, 80.6, 26.4, 95.1, 79.3]
    ],
    sortBy: 13
  };
  var TH = {
    groups: [["", 1], ["Exact", 4], ["", 1]],
    cols: ["Participant / model", "U1", "U2", "U3", "Mean", "Mean F1"],
    rows: [
      ["Expert humans", 45.0, 34.0, 37.3, 38.8, 70.4],
      ["Claude Opus 5.5", 69.0, 44.0, 41.0, 51.3, 77.7],
      ["GPT-6 Luna", 49.0, 31.0, 32.0, 37.3, 71.6],
      ["GLM-4.6V Flash", 28.0, 19.0, 26.0, 24.3, 60.5],
      ["Random", 6.0, 0.0, 6.0, 4.0, 22.8]
    ]
  };
  var TA = {
    groups: [["", 1], ["Input", 3], ["U1", 2], ["U2", 2], ["U3", 2]],
    cols: ["Condition", "B", "A", "Brief", "Exact", "F1", "Exact", "F1", "Exact", "F1"],
    rows: [
      ["Full input", "✓", "✓", "✓", 58.4, 83.8, 35.1, 71.8, 35.8, 67.3],
      ["No photos", "", "", "✓", 12.5, 12.7, 0.0, 15.7, 2.2, 11.7],
      ["Before only", "✓", "", "✓", 19.8, 50.0, 1.5, 30.7, null, null],
      ["After only", "", "✓", "✓", 36.9, 70.6, 7.5, 48.7, null, null],
      ["No brief", "✓", "✓", "", 35.4, 64.9, null, null, 28.9, 61.9],
      ["Random", "", "", "", 5.8, 27.2, 0.1, 13.2, 4.1, 23.1]
    ]
  };
  var TJ = {
    groups: [["", 1], ["Identity", 2], ["Real After", 2], ["Sunburst", 2], ["LongCat", 2]],
    cols: ["Judge", "Edit", "Success", "Edit", "Success", "Edit", "Success", "Edit", "Success"],
    rows: [
      ["DeepSeek V4.1 Flash", 2.9, 0.7, 94.3, 76.8, 92.9, 67.7, 47.7, 17.7],
      ["MiMo V2.6 Flash", 8.9, 4.5, 91.6, 73.4, 93.4, 74.0, 57.8, 32.6],
      ["Qwen3.8 Flash", 1.1, 0.4, 88.7, 64.0, 89.8, 57.3, 44.5, 14.4]
    ]
  };

  function format(value, column) {
    if (value == null) return "–";
    if (typeof value === "string") return value;
    if (column.format === "int") return value.toLocaleString("en-US");
    if (column.format === "usd") return value.toFixed(2);
    if (column.format === "billions") return value.toFixed(1) + "B";
    return value.toFixed(1);
  }

  function mount(id, config) {
    var table = $(id);
    var columns = config.cols.map(function (column) {
      return typeof column === "string" ? { label: column } : column;
    });
    var sortable = config.sortBy !== undefined;
    var sortBy = config.sortBy;
    var direction = -1;
    var columnGroups = [];
    var classes = [];
    var groupHead = "";
    var index = 0;
    config.groups.forEach(function (group) {
      var [label, count, variant] = group;
      for (var offset = 0; offset < count; offset++) {
        columnGroups.push(label);
        var style = offset === 0 && label ? "sep" : "";
        if (variant) style += " " + variant;
        if (columns[index + offset].primary) style += " primary-metric";
        classes.push(style.trim());
      }
      if (label) {
        groupHead += '<th scope="colgroup" colspan="' + count + '" class="sep ' + (variant || "") + '">' + label + "</th>";
      } else {
        for (var slot = 0; slot < count; slot++) groupHead += '<th data-column="' + (index + slot) + '" scope="col" rowspan="2"></th>';
      }
      index += count;
    });
    var metricHead = columns.map(function (_, i) {
      return columnGroups[i] ? '<th scope="col" data-column="' + i + '" class="' + classes[i] + '"></th>' : "";
    }).join("");
    var widthGroups = config.groups.map(function (group) {
      return group[0] ? '<colgroup span="' + group[1] + '"></colgroup>' : "<colgroup><col></colgroup>".repeat(group[1]);
    }).join("");
    table.insertAdjacentHTML("beforeend", widthGroups + "<thead><tr>" + groupHead + "</tr><tr>" + metricHead + "</tr></thead><tbody></tbody>");
    var headings = columns.map(function (column, i) {
      var header = table.tHead.querySelector('[data-column="' + i + '"]');
      var label = column.title || column.label;
      if (!sortable) {
        header.textContent = column.label;
        return header;
      }
      var button = document.createElement("button");
      button.type = "button";
      button.textContent = column.label;
      button.setAttribute("aria-label", "Sort by " + [columnGroups[i], label].filter(Boolean).join(" "));
      if (column.title) button.title = column.title;
      button.addEventListener("click", function () {
        direction = sortBy === i ? -direction : (i === 0 ? 1 : -1);
        sortBy = i;
        draw();
      });
      header.append(button);
      return header;
    });
    var best = columns.map(function (column, i) {
      if (!sortable || !i || column.format || column.unranked) return null;
      return Math.max.apply(null, config.rows.map(function (row) { return row[i]; }));
    });
    function renderRow(row, baseline) {
      return '<tr class="' + (baseline ? "baseline" : "") + '">' + row.map(function (value, i) {
        var className = classes[i];
        if (!baseline && best[i] !== null && value === best[i]) className += " best";
        if (i === 0) return '<th scope="row">' + value + "</th>";
        return '<td class="' + className.trim() + '">' + format(value, columns[i]) + "</td>";
      }).join("") + "</tr>";
    }
    function draw() {
      var rows = config.rows.slice();
      if (sortable) {
        rows.sort(function (a, b) {
          var left = a[sortBy], right = b[sortBy];
          if (left === right) return 0;
          if (left == null) return 1;
          if (right == null) return -1;
          return direction * (sortBy === 0 ? left.localeCompare(right) : left - right);
        });
        headings.forEach(function (heading, i) {
          if (i === sortBy) heading.setAttribute("aria-sort", direction === -1 ? "descending" : "ascending");
          else heading.removeAttribute("aria-sort");
        });
      }
      var baselines = (config.refs || []).map(function (row) { return renderRow(row, true); });
      table.tBodies[0].innerHTML = baselines.concat(rows.map(function (row) { return renderRow(row, false); })).join("");
    }
    draw();
  }
  mount("t1", T1);
  mount("t2", T2);
  mount("th", TH);
  mount("ta", TA);
  mount("tj", TJ);

  var resultTabs = Array.from($("result-tabs").querySelectorAll('[role="tab"]'));
  function selectResult(tab) {
    resultTabs.forEach(function (button) {
      var active = button === tab;
      button.setAttribute("aria-selected", active);
      button.tabIndex = active ? 0 : -1;
      $(button.getAttribute("aria-controls")).hidden = !active;
    });
  }
  resultTabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { selectResult(tab); });
    tab.addEventListener("keydown", function (event) {
      var targets = { ArrowLeft: (i + resultTabs.length - 1) % resultTabs.length, ArrowRight: (i + 1) % resultTabs.length, Home: 0, End: resultTabs.length - 1 };
      if (!Object.hasOwn(targets, event.key)) return;
      event.preventDefault();
      var next = resultTabs[targets[event.key]];
      selectResult(next);
      next.focus();
    });
  });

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
    var im = e.target.closest(".figure .frame img, img[data-zoom]");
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

  /* ---------- active section in nav ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll(".toc a"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (link) {
          var active = link.hash === "#" + e.target.id;
          link.classList.toggle("on", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-30% 0px -65% 0px" });
    links.forEach(function (a) { var s = document.querySelector(a.getAttribute("href")); if (s) io.observe(s); });
  }
})();
