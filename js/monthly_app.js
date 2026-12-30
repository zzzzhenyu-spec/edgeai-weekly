/* ============================================================
 * 月度总结 · 渲染（零依赖）—— 读 js/monthly.js 的 MONTHLY_DATA 渲染 monthly.html
 * 视觉沿用首页：暗色卡片 / 数字暖金等宽 / 日期冷青 / 链接芯片
 * URL hash（#2026-12）可直达某一月；首页入口链接由 js/app.js 读同一份数据生成
 * ============================================================ */
(function () {
  "use strict";
  var D = window.MONTHLY_DATA;
  var $ = function (id) { return document.getElementById(id); };
  if (!D || !D.months || !D.months.length) {
    if ($("mo-title")) $("mo-title").textContent = "月度总结数据没有加载出来：请刷新重试，或检查 js/monthly.js 是否存在且语法正确";
    return;
  }
  var CAT_COLOR = {
    "行业关注事件": "#f87171", "端侧Agent": "#34d399", "AI硬件": "#fb7185",
    "芯片厂商": "#22d3ee", "手机厂商": "#818cf8", "大模型厂商": "#e879f9", "行业动态": "#fbbf24"
  };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  /* 盘古之白: 中西文/数字边界补一个空格(与首页同一规则) */
  function pangu(s) {
    return String(s)
      .replace(/([\u4e00-\u9fa5])[ \t]*([A-Za-z0-9$×+])/g, "$1 $2")
      .replace(/([A-Za-z0-9%$×+])[ \t]*([\u4e00-\u9fa5])/g, "$1 $2");
  }
  /* 数字微强调 + 日期微标: 规则同 js/app.js(v3.5), 月度页多认 GiB/MiB/token 三个单位 */
  var NUM_RE = /(\d[\d,]*(?:\.\d+)?)(\s*)(%|×|倍|万亿|亿美元|亿|万|美元|元|TOPS|GB|TB|MB|KB|GiB|MiB|token|fps|ms|GHz|Hz|英寸|毫米|公里|B|K)(?![\w.])/g;
  var DATE_RE = /\d{1,2}\s*月\s*\d{1,2}\s*日/g;
  function rich(s) {
    var t = numHl(pangu(esc(s)));
    return t.replace(DATE_RE, function (m) { return '<span class="date-hint">' + m + "</span>"; });
  }
  function numHl(t) { return t.replace(NUM_RE, '<span class="num-hl">$1$2$3</span>'); }

  function linksHtml(links, cls) {
    return (links || []).map(function (l) {
      return '<a class="' + cls + '" href="' + esc(l.url) + '" target="_blank" rel="noopener">' +
        esc(l.title) + "<i>↗</i></a>";
    }).join("");
  }

  function bars(items, colorOf, subOf) {
    var max = 1;
    items.forEach(function (it) { if (it[1] > max) max = it[1]; });
    return items.map(function (it) {
      var c = colorOf(it);
      var w = Math.max(3, Math.round(it[1] / max * 100));
      return '<div class="bar-row"><span class="bar-label">' + esc(it[0]) + "</span>" +
        '<span class="bar-track"><i style="width:' + w + "%;background:" + c + ";color:" + c + '"></i></span>' +
        '<span class="bar-val">' + it[1] + (subOf ? "<em>·" + esc(subOf(it)) + "</em>" : "") + "</span></div>";
    }).join("");
  }

  var cur = 0;
  function render() {
    var m = D.months[cur];
    document.title = m.label + " 月度总结 · 端侧AI每周情报站";
    $("mo-kicker").textContent = "MONTHLY REVIEW · " + m.range;
    $("mo-months").innerHTML = D.months.map(function (x, i) {
      return '<button class="chip' + (i === cur ? " on" : "") + '" data-i="' + i + '">' + esc(x.label) + "</button>";
    }).join("");
    $("mo-title").textContent = m.title;
    $("mo-summary").textContent = m.summary;
    var st = m.stats || {};
    $("mo-stats").innerHTML = [
      [st.cards || 0, "条资讯"], [st.highlights || 0, "条重点关注"],
      [(st.byWeek || []).length, "个 7 天档"], [(st.byCat || []).length, "个分类"]
    ].map(function (s) {
      return '<div class="mo-stat"><b>' + s[0] + "</b><span>" + s[1] + "</span></div>";
    }).join("");
    $("mo-cat").innerHTML = bars(st.byCat || [], function (it) { return CAT_COLOR[it[0]] || "#9aa5bd"; });
    $("mo-week").innerHTML = bars(st.byWeek || [], function () { return "#818cf8"; }, function (it) { return it[2]; });
    $("mo-lead").innerHTML = '<h3 class="mo-lead-h">一分钟看懂</h3>' + (m.lead || []).map(function (p) {
      return "<p>" + rich(p.detail) + "</p>" +
        ((p.links || []).length ? '<div class="mo-links">' + linksHtml(p.links, "mo-link") + "</div>" : "");
    }).join("");
    $("mo-themes").innerHTML = (m.themes || []).map(function (t) {
      return '<article class="mo-theme" id="mo-t' + esc(t.no) + '"><h3><span class="no">' + esc(t.no) + "</span>" + esc(t.title) + "</h3><ul>" +
        (t.points || []).map(function (p) {
          return "<li>" + rich(p.detail) +
            ((p.links || []).length ? '<span class="mo-inline-links">' + linksHtml(p.links, "mo-inline") + "</span>" : "") +
            "</li>";
        }).join("") + "</ul></article>";
    }).join("");
    $("mo-note").textContent = (m.note && m.note.detail) || "";
    $("mo-foot").textContent = "月度总结 · 更新于 " + (D.meta.updated || "") + " · " + m.label;
  }

  $("mo-months").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-i]");
    if (!b) return;
    cur = parseInt(b.getAttribute("data-i"), 10) || 0;
    if (window.history && window.history.replaceState) window.history.replaceState(null, "", "#" + D.months[cur].id);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  var hash = (location.hash || "").replace("#", "");
  for (var i = 0; i < D.months.length; i++) {
    if (D.months[i].id === hash) { cur = i; break; }
  }
  render();
})();
