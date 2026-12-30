/* ============================================================
 * 端侧AI周报 · 交互逻辑（零依赖）
 * 渲染资讯/论文网格 · 鼠标跟随光晕 · 右侧详情抽屉
 * 知识时间线 · 滚动动效
 * ============================================================ */
(function () {
  "use strict";

  var D = (typeof WEEKLY_DATA !== "undefined") ? WEEKLY_DATA : window.WEEKLY_DATA;
  if (!D) {
    document.body.insertAdjacentHTML("afterbegin", '<div style="padding:20px;color:#f87171;font-family:sans-serif">数据加载失败：请检查 js/data.js 是否存在且语法正确</div>');
    return;
  }
  var $ = function (id) { return document.getElementById(id); };
  /* 发布版本号: 公开站的脚本/样式引用带 ?v=(站内 js/css 内容一变即变, 发布时写入);
   * 动态加载的归档期与知识讲义沿用同一个号, 否则浏览器会拿缓存里的旧归档。file:// 本地无此参数 */
  var VER = ((document.currentScript && document.currentScript.src.match(/[?&]v=([^&]+)/)) || [])[1] || "";
  function withVer(url) { return VER ? url + "?v=" + VER : url; }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* 富文本强调（在转义后的文本上做受标记替换，无注入面）：
   **加粗** -> rp-b；==高亮== -> rp-mark（下划线式）；「术语」 -> rp-q 着色 */
  function rich(s) {
    return esc(s)
      .replace(/\*\*([^*]+)\*\*/g, '<b class="rp-b">$1</b>')
      .replace(/==([^=]+)==/g, '<span class="rp-mark">$1</span>')
      .replace(/「([^」]*)」/g, '<span class="rp-q">「$1」</span>');
  }
  /* 盘古之白: 中西文/数字边界自动补一个空格(渲染层归一, 数据侧不必手工纠结空格; 已有空格归一为单个) */
  function pangu(s) {
    return String(s)
      .replace(/([\u4e00-\u9fa5])[ \t]*([A-Za-z0-9$×+])/g, "$1 $2")
      .replace(/([A-Za-z0-9%$×+])[ \t]*([\u4e00-\u9fa5])/g, "$1 $2");
  }
  /* 关键词轻量高亮: 把条目自身 tags 在文本中的出现做色偏移+发丝下划线(卡片与详情共用, v2.5) */
  /* 数字微强调: 带单位/百分比/倍率/参数量级的关键数字用等宽字体提亮——科技内容的扫读锚点是数字(同轮) */
  var NUM_RE = /(\d[\d,]*(?:\.\d+)?)(\s*)(%|×|倍|万亿|亿美元|亿|万|美元|元|TOPS|GB|TB|MB|KB|fps|ms|GHz|Hz|nits|克|瓦|毫安|英寸|毫米|公斤|公里|B|K)(?![\w.])/g;
  function numHl(t) {
    return t.replace(NUM_RE, '<span class="num-hl">$1$2$3</span>');
  }
  function richTag(s, tags) {
    var t = pangu(esc(s));
    /* 标签按长度降序高亮(长词优先避免截断); 手工插入排序, 不对动态数组直接 sort */
    var sorted = [];
    (tags || []).forEach(function (raw) {
      var tag = pangu(String(raw || "").trim());
      if (tag.length < 2) return;
      var i = 0;
      while (i < sorted.length && sorted[i].length >= tag.length) i++;
      sorted.splice(i, 0, tag);
    });
    sorted.forEach(function (tag) {
      var re;
      try { re = new RegExp(tag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"); } catch (e) { return; }
      var hits = 0;
      t = t.replace(re, function (m) {
        /* 长正文里同一词高亮超过 3 次即停, 避免满屏色块 */
        if (hits++ >= 3) return m;
        return '<em class="kw-hl">' + esc(tag) + "</em>";
      });
    });
    return numHl(t
      .replace(/\*\*([^*]+)\*\*/g, '<b class="rp-b">$1</b>')
      .replace(/「([^」]*)」/g, '<span class="rp-q">「$1」</span>'));
  }
  /* 行首前缀强调: 详情段落多以「芯片侧：/系统与智能：」等前缀开头, 提为小标题感, 长文可扫读 */
  function leadK(t) {
    return t.replace(/^([^<：]{2,10})：/, '<span class="lead-k">$1</span>：');
  }

  /* 关键语句自动提亮(v3.5): 段内识别结论句/里程碑句, 整句提亮一档——纯亮度层级, 无底色无标记符号。
     规则: 句含强标志词(首发/突破/开源/登顶…)且句长 8-110 字; 每段至多 1 句(取首个命中, 通常即该段结论句),
     每条正文至多 3 句(state.left 由调用处控制); 单句短段(「端侧视角：」类结论段)同样可整段提亮;
     详情首段本身已是提亮导语段(p:first-child), 调用处从第 2 段起才传入。
     实现注意: 在 richTag/leadK 之后的 HTML 串上按中文句号切分——已核查全部内联标签
     (em.kw-hl / span.num-hl / b.rp-b / span.rp-q / span.lead-k / span.date-hint)内容均不含句读, 切分不会截断标签 */
  var KS_MARK_RE = /(首个|首次|首款|首搭|突破|超越|领先|唯一|独家|开源|免费开放|上线|开售|发售|量产|交付|落地|同比增长|环比增长|提升|提高|下降|下滑|刷新|登顶|最大|最快|最高|最小|最轻|最薄|全球第[一二三四五六七八九十]|行业第[一二三四五六七八九十])/;
  function keyLine(html, state) {
    if (!state || state.left <= 0) return html;
    var parts = html.split("。");
    var out = [], done = false;
    for (var i = 0; i < parts.length; i++) {
      var seg = parts[i];
      if (!seg && i === parts.length - 1) continue;
      var sent = seg + (i < parts.length - 1 ? "。" : "");
      /* 句长与标志词都在「去标签纯文本」上判定——HTML 串里每个高亮标签虚增 20+ 字符,
         直接测 html 长度会把含标签的正常句误杀成超长句(实测 23 卡仅 1 卡命中的根因) */
      var plain = seg.replace(/<[^>]+>/g, "");
      if (!done && plain.length >= 8 && plain.length <= 110 && KS_MARK_RE.test(plain)) {
        out.push('<span class="ks-line">' + sent + "</span>");
        done = true;
        state.left--;
      } else {
        out.push(sent);
      }
    }
    return out.join("");
  }
  /* 正文日期微标(v3.5): 「10 月 28 日 / 2026-10-28」式时间点换等宽冷青字族, 事件脉络扫读锚(与暖金数字一冷一暖呼应)。
     在 richTag 之后替换——月/日不在 NUM_RE 单位表, 日期串始终是裸文本, 不会嵌进 num-hl */
  var DATE_HINT_RE = /\d{1,2}\s*月\s*\d{1,2}\s*日|20\d{2}-\d{1,2}-\d{1,2}/g;
  function dateHint(t) {
    return t.replace(DATE_HINT_RE, function (m) { return '<span class="date-hint">' + m + "</span>"; });
  }

  /* ---------- 论文分类配色 ---------- */
  var CAT_COLOR = {
    "推理与系统": "#22d3ee",
    "端侧智能体": "#818cf8",
    "安全与隐私": "#f87171",
    "能效与评测": "#34d399",
    "端云协同":   "#e879f9"
  };
  function catBadge(cat) {
    var c = CAT_COLOR[cat] || "#9aa5bd";
    return '<span class="src-badge" style="color:' + c + ';border-color:' + c + '55;background:' + c + '12">' + esc(cat) + "</span>";
  }
  function venueBadge(p) {
    var lv = p.level || "";
    var cls = lv.indexOf("CCF-A") >= 0 ? "venue-ccfa" : (lv.indexOf("顶会") >= 0 ? "venue-top" : "venue-pre");
    return '<span class="venue-badge ' + cls + '">' + esc(lv) + "</span>";
  }

  /* ============================================================
   * Hero / 页头 / 页脚
   * ============================================================ */
  /* 当前期号（历史期切换的基准） */
  var CUR_NO = parseInt((D.meta.issue.match(/\d+(?=\s*期)/) || ["0"])[0], 10);

  /* 期次渲染（可重入）：切换期数时整体重绘，事件绑定全部在初始化区一次性完成 */
  function renderIssue() {
    $("hero-kicker").innerHTML = "VOL." + ((D.meta.issue.match(/\d+(?=\s*期)/) || [""])[0]) + " · " + esc(D.meta.weekRange) + " · WEEKLY BRIEFING" +
      (D.meta.status === "rolling" ? ' <span class="roll-badge"><i></i>每日更新 · ' + esc((D.meta.updated || "").slice(5)) + '</span>' : "");
    /* 导读正文：引导词「近 7 天聚焦」（归档期为「本期聚焦」）主题色高亮、「今日新增」另起一行且用滚动徽章同源绿 */
    var noteBody = pangu(esc(D.meta.editorsNote))
      .replace(/(近 7 天聚焦|本期聚焦)：/, '<span class="note-lead">$1</span>：')
      .replace("今日新增：", '<i class="note-new-line"></i><span class="note-lead note-new">今日新增</span>：');
    $("editors-note").innerHTML = "<b>近 7 天导读<i>" + esc(D.meta.weekRange) + "</i></b>" + noteBody;
    $("footer-meta").textContent = D.meta.issue + " · 更新于 " + D.meta.updated + " · 资讯 " + D.news.length + " 条 / 论文 " + D.papers.length + " 篇 / 资源 " + D.knowledge.resources.length + " 个";
    countUp($("stat-news"), D.news.length);
    countUp($("stat-papers"), D.papers.length);
    countUp($("stat-res"), D.knowledge.resources.length);
    $("stat-weeks").textContent = (D.meta.issue.match(/\d+(?= *期)/) || ["—"])[0];
    var KD = $("k-dynamic");
    if (KD) {
      /* 兼容仍含 concepts/timeline 的历史期存档：老期切换时在该容器回退渲染；切回无此数据的期时清空，避免上期残留 */
      if (D.knowledge.concepts && D.knowledge.concepts.length) {
        KD.innerHTML = '<div class="concept-grid">' + D.knowledge.concepts.map(function (c) {
          return '<div class="concept"><span class="c-term">' + esc(c.t) + '</span><p>' + rich(c.d) + '</p></div>';
        }).join("") + "</div>";
      } else if (D.knowledge.timeline) {
        KD.innerHTML = '<div class="timeline">' + D.knowledge.timeline.map(function (t) {
          return '<div class="tl-item reveal">' +
            '<div class="tl-year">' + esc(t.year) + "</div>" +
            "<h4>" + esc(t.title) + "</h4>" +
            "<p>" + esc(t.text) + "</p></div>";
        }).join("") + "</div>";
      } else {
        KD.innerHTML = "";
      }
    }
    /* 本周知识分享（每周一讲，KNOWLEDGE_PLAN.md 周更；无 weekly 时显示栏目预告，归档期无两者则隐藏子区块） */
    var KW = $("k-weekly"), KWH = $("kw-head");
    if (KW) {
      var w = D.knowledge.weekly;
      var plan = D.knowledge.plan || [];
      if (w) {
        if (KWH) KWH.style.display = "";
        KW.innerHTML =
          '<div class="kw-card reveal" tabindex="0" role="button" aria-label="阅读本周知识分享">' +
            '<div class="kw-top"><span class="kw-no">知识分享 · 第 ' + w.no + " 讲</span>" +
            '<span class="kw-week">' + esc(w.week) + "</span></div>" +
            "<h4>" + pangu(esc(w.title)) + "</h4>" +
            '<p class="kw-hook">' + pangu(esc(w.hook)) + "</p>" +
            '<p class="kw-next"><b>下期预告</b>' + esc(w.next) + "</p>" +
            '<span class="read-hint">点击阅读全文</span>' +
          "</div>" +
          (plan.filter(function (p) { return p.no > w.no; }).length
            ? '<div class="kw-plan"><div class="kw-plan-h">近期排期 · 每周一个知识点</div>' +
              plan.filter(function (p) { return p.no > w.no; }).slice(0, 5).map(function (p) {
                return '<div class="kw-plan-item"><span class="kw-plan-no">第 ' + p.no + " 讲</span>" +
                  (p.week ? '<span class="kw-plan-wk">' + esc(p.week) + "</span>" : "") + esc(p.title) + "</div>";
              }).join("") + "</div>"
            : "");
      } else if (plan.length) {
        /* 本周无讲次但已排期：显示栏目预告（可点击查看完整排期） */
        if (KWH) KWH.style.display = "";
        KW.innerHTML =
          '<div class="kw-card kw-coming reveal" tabindex="0" role="button" aria-label="查看知识分享栏目完整排期">' +
            '<div class="kw-top"><span class="kw-no">知识分享 · 即将上线</span>' +
            '<span class="kw-week">每周日更新</span></div>' +
            "<h4>每周一个知识点，读懂端侧 AI</h4>" +
            '<p class="kw-hook">从量化算法到推理框架，从经典论文到工程实践——每周日更新一讲，图文并茂，把端侧大模型的技术栈逐环拆开，写到能读懂为止。</p>' +
            '<p class="kw-next"><b>首期上线</b>' + esc(plan[0].title) + (plan[0].week ? "（" + esc(plan[0].week) + "）" : "") + "</p>" +
            '<span class="read-hint">点击查看完整排期</span>' +
          "</div>" +
          '<div class="kw-plan"><div class="kw-plan-h">近期排期</div>' +
          plan.slice(0, 5).map(function (p) {
            return '<div class="kw-plan-item"><span class="kw-plan-no">第 ' + p.no + " 讲</span>" +
              (p.week ? '<span class="kw-plan-wk">' + esc(p.week) + "</span>" : "") + esc(p.title) + "</div>";
          }).join("") + "</div>";
      } else {
        if (KWH) KWH.style.display = "none";
        KW.innerHTML = "";
      }
    }
    /* 分组渲染 + 旧格式兜底：早期归档期(38期等)的资源卡无 group 字段，归入「博客」组平铺，避免资源区空白 */
    var resKnown = {};
    RES_GROUPS.forEach(function (g) { resKnown[g] = 1; });
    var resLegacy = D.knowledge.resources.filter(function (r) { return !resKnown[r.group]; });
    $("res-zone").innerHTML = RES_GROUPS.map(function (g) {
      var items = D.knowledge.resources.filter(function (r) { return r.group === g; });
      if (!items.length) return "";
      return '<h3 class="sub-h">' + esc(g) + "</h3>" +
        '<div class="res-grid">' + items.map(resCard).join("") + "</div>";
    }).join("") + (resLegacy.length
      ? '<h3 class="sub-h">博客</h3><div class="res-grid">' + resLegacy.map(resCard).join("") + "</div>"
      : "");
    newsFilter = "全部"; paperFilter = "全部";
    renderNewsChips(); renderNews();
    renderPaperChips(); renderPapers();
    buildViz();
    Array.prototype.forEach.call(document.querySelectorAll(".tl-item, .concept, .res-card, .kw-card, .stat, .editors-note"), function (el) {
      revealIO.observe(el);
      el.classList.add("reveal");
    });
  }

  function countUp(el, target, suffix) {
    var t0 = null, dur = 900, done = false;
    function finish() {
      if (!done) { done = true; el.textContent = target + (suffix || ""); }
    }
    var timer = setTimeout(finish, dur + 350);   // rAF 被后台节流时的兜底
    function step(t) {
      if (done) return;
      if (!t0) t0 = t;
      var k = Math.min((t - t0) / dur, 1);
      k = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(target * k) + (suffix || "");
      if (k < 1) requestAnimationFrame(step);
      else { done = true; clearTimeout(timer); }
    }
    requestAnimationFrame(step);
  }
  /* ============================================================
   * Hero 可视化：词云（Canvas 实时渲染）+ 资讯构成 / 论文方向图
   * 全部从 data.js 自动统计，每周换数据后自动更新
   * ============================================================ */
  var VIZ_COLORS = ["#22d3ee", "#818cf8", "#e879f9", "#fbbf24", "#34d399", "#f87171"];
  var NEWS_CAT_COLORS = { "行业关注事件": "#f87171", "端侧Agent": "#34d399", "AI硬件": "#fb7185", "芯片厂商": "#22d3ee", "手机厂商": "#818cf8", "大模型厂商": "#e879f9", "行业动态": "#fbbf24" };

  /* 词云停用词: 剔除无信息量的泛化标签 */
  var CLOUD_STOP = ["开源", "发布", "上市", "评测", "旗舰", "行业观察", "国产芯片", "新品", "动态"];

  function buildCloudWords() {
    var parts = [];
    D.news.concat(D.papers).forEach(function (it) {
      parts.push(it.title || "", it.summary || "", it.detail || "", (it.tags || []).join(" "));
    });
    var text = parts.join(" ").toLowerCase();
    var map = {};
    function add(w) {
      w = String(w || "").trim();
      if (!w || w.length > 14 || map[w] || CLOUD_STOP.indexOf(w) >= 0) return;
      map[w] = { w: w, tagN: 0, n: 0 };
    }
    D.news.forEach(function (n) { (n.tags || []).forEach(add); });
    D.papers.forEach(function (p) { (p.tags || []).forEach(add); });
    Object.keys(map).forEach(function (k) {
      var o = map[k], c = 0;
      D.news.concat(D.papers).forEach(function (it) {
        (it.tags || []).forEach(function (t) { if (t === o.w) c++; });
      });
      o.tagN = c;
      var idx = 0, s = 0, lw = k.toLowerCase();
      while ((idx = text.indexOf(lw, idx)) !== -1) { s++; idx += lw.length; }
      o.n = c * 2 + s;
    });
    return Object.keys(map).map(function (k) { return map[k]; })
      .filter(function (o) { return o.n >= 3; })
      .sort(function (a, b) { return b.n - a.n; })
      .slice(0, 26);
  }

  function renderCloud() {
    var cv = document.getElementById("word-cloud");
    if (!cv) return;
    var box = cv.parentNode.getBoundingClientRect();
    var W = Math.max(280, Math.floor(box.width) - 10), H = 240;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = W * dpr; cv.height = H * dpr;
    cv.style.height = H + "px";
    var ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    var words = buildCloudWords();
    if (!words.length) return;
    var maxN = words[0].n, minN = words[words.length - 1].n, rects = [];
    words.forEach(function (o, i) {
      var k = maxN === minN ? 0.6 : (o.n - minN) / (maxN - minN);
      var fs = Math.round(13 + k * 19);
      ctx.font = "700 " + fs + 'px "Microsoft YaHei", "PingFang SC", sans-serif';
      var w = ctx.measureText(o.w).width + 10, h = Math.round(fs * 1.3);
      var cx = W / 2 + Math.cos(i * 2.39996) * (W / 5) * ((i % 3) / 2.5);
      var cy = H / 2 + Math.sin(i * 2.39996) * (H / 7) * ((i % 2 === 0) ? 1 : 0.5);
      for (var t = 0; t < 900; t++) {
        var r = 0.55 * t, a = t * 0.26;
        var x = cx + r * Math.cos(a) - w / 2, y = cy + r * Math.sin(a) - h / 2;
        if (x < 2 || y < 2 || x + w > W - 2 || y + h > H - 2) continue;
        var hit = false;
        for (var j = 0; j < rects.length; j++) {
          var q = rects[j];
          if (x < q.x + q.w && x + w > q.x && y < q.y + q.h && y + h > q.y) { hit = true; break; }
        }
        if (hit) continue;
        rects.push({ x: x, y: y, w: w, h: h });
        var color = VIZ_COLORS[i % VIZ_COLORS.length];
        ctx.globalAlpha = i < 6 ? 1 : 0.8;
        if (i < 3) { ctx.shadowColor = color; ctx.shadowBlur = 16; }
        ctx.fillStyle = color;
        ctx.fillText(o.w, x + 5, y + h / 2 + fs * 0.36);
        ctx.shadowBlur = 0; ctx.globalAlpha = 1;
        break;
      }
    });
  }

  function donutSVG(items) {
    var total = items.reduce(function (s, x) { return s + x.value; }, 0) || 1;
    var r = 46, C = 2 * Math.PI * r, deg = 0;
    var segs = items.map(function (it) {
      var len = C * it.value / total;
      var s = '<circle r="' + r + '" cx="60" cy="60" fill="none" stroke="' + it.color +
        '" stroke-width="13" stroke-linecap="butt" stroke-dasharray="' + Math.max(len - 2, 0.5) + " " + (C - len + 2) +
        '" transform="rotate(' + (deg - 90) + ' 60 60)"/>';
      deg += 360 * it.value / total;
      return s;
    }).join("");
    var legend = items.map(function (it) {
      return '<div class="dg-item"><i style="background:' + it.color + '"></i>' + esc(it.label) + "<b>" + it.value + "</b></div>";
    }).join("");
    return '<div class="donut-wrap"><svg viewBox="0 0 120 120" class="donut" role="img" aria-label="资讯分类构成">' + segs +
      '<text x="60" y="58" text-anchor="middle" class="donut-num">' + total + '</text>' +
      '<text x="60" y="73" text-anchor="middle" class="donut-label">资讯</text></svg>' +
      '<div class="donut-legend">' + legend + "</div></div>";
  }

  function barsHTML(items) {
    var max = Math.max.apply(null, items.map(function (x) { return x.value; })) || 1;
    return items.map(function (it) {
      return '<div class="bar-row"><span class="bar-label">' + esc(it.label) + "</span>" +
        '<span class="bar-track"><i style="width:' + Math.round(it.value / max * 100) + "%;color:" + it.color + ';background:' + it.color + '"></i></span>' +
        '<span class="bar-val">' + it.value + "</span></div>";
    }).join("");
  }

  function buildViz() {
    var host = document.getElementById("hero-viz");
    if (!host) return;
    var newsItems = Object.keys(NEWS_CAT_COLORS).map(function (c) {
      return { label: c, color: NEWS_CAT_COLORS[c], value: D.news.filter(function (n) { return n.cat === c; }).length };
    }).filter(function (x) { return x.value > 0; });
    var paperItems = Object.keys(CAT_COLOR).map(function (c) {
      return { label: c, color: CAT_COLOR[c], value: D.papers.filter(function (p) { return p.cat === c; }).length };
    }).filter(function (x) { return x.value > 0; });
    host.innerHTML =
      '<div class="viz-card">' +
        '<div class="viz-title">📊 近 7 天数据速览</div>' +
        '<div class="viz-cloud-box"><canvas id="word-cloud"></canvas></div>' +
        '<div class="viz-row">' +
          '<div class="viz-block"><h5>资讯构成</h5>' + donutSVG(newsItems) + "</div>" +
          '<div class="viz-block"><h5>论文方向</h5><div class="bars">' + barsHTML(paperItems) + "</div></div>" +
        "</div>" +
      "</div>";
    renderCloud();
    var vc = host.querySelector(".viz-card");
    if (vc) { vc.classList.add("reveal"); revealIO.observe(vc); }
  }
  var resizeTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(renderCloud, 200);
  });

  /* ============================================================
   * 板块一：资讯
   * ============================================================ */
  var NEWS_CATS = ["全部", "行业关注事件", "端侧Agent", "AI硬件", "芯片厂商", "手机厂商", "大模型厂商", "行业动态"];
  var newsFilter = "全部";

  function newsCard(n) {
    return '' +
      '<article class="card' + (n.highlight ? " highlight" : "") + '" data-id="' + esc(n.id) + '" tabindex="0" role="button" aria-label="查看详情">' +
        '<div class="card-top">' +
          '<span class="src-badge src-' + esc(n.cat) + '">' + esc(n.cat) + "</span>" +
          '<span class="card-date">' + esc(n.date) + "</span>" +
        "</div>" +
        "<h3>" + pangu(esc(n.title)) + "</h3>" +
        '<p class="card-sum">' + richTag(n.summary, n.tags) + "</p>" +
        '<div class="card-tags">' + (n.tags || []).map(function (t) { return '<span class="tag"># ' + esc(t) + '</span>'; }).join("") + "</div>" +
        '<span class="read-hint">点击查看详情</span>' +
      "</article>";
  }

  function renderNews() {
    var list = D.news.filter(function (n) { return newsFilter === "全部" || n.cat === newsFilter; });
    $("news-grid").innerHTML = list.map(newsCard).join("");
    bindReveal($("news-grid"));
  }

  function renderNewsChips() {
    $("news-chips").innerHTML = NEWS_CATS.map(function (c) {
      var cnt = c === "全部" ? D.news.length : D.news.filter(function (n) { return n.cat === c; }).length;
      return '<button class="chip' + (c === newsFilter ? " on" : "") + '" data-cat="' + esc(c) + '">' + esc(c) + '<span class="cnt">' + cnt + "</span></button>";
    }).join("");
  }

  /* ============================================================
   * 板块二：论文
   * ============================================================ */
  var PAPER_CATS = ["全部", "已发表·高质量", "推理与系统", "端侧智能体", "安全与隐私", "能效与评测", "端云协同"];
  var paperFilter = "全部";

  function paperCard(p) {
    return '' +
      '<article class="card' + (p.highlight ? " highlight" : "") + '" data-id="' + esc(p.id) + '" tabindex="0" role="button" aria-label="查看详情">' +
        '<div class="card-top">' +
          catBadge(p.cat) +
          venueBadge(p) +
          '<span class="card-date">' + esc(p.date) + "</span>" +
        "</div>" +
      '<h3 class="card-en-title">' + pangu(esc(p.title)) + "</h3>" +
      '<div class="paper-authors">' + esc(p.authors) + "</div>" +
      '<p class="card-sum">' + richTag(p.summary, p.tags) + "</p>" +
        '<div class="card-tags">' + (p.tags || []).map(function (t) { return '<span class="tag"># ' + esc(t) + '</span>'; }).join("") + "</div>" +
        '<span class="read-hint">点击查看详情</span>' +
      "</article>";
  }

  function renderPapers() {
    if (!D.papers.length) {
      $("papers-grid").innerHTML = '<div class="empty-note">论文精选每周日更新，当前展示最近一次的周日精选。</div>';
      $("papers-chips").innerHTML = "";
      return;
    }
    var list = D.papers.filter(function (p) {
      if (paperFilter === "全部") return true;
      if (paperFilter === "已发表·高质量") return p.group === "published";
      return p.cat === paperFilter;
    });
    $("papers-grid").innerHTML = list.map(paperCard).join("");
    bindReveal($("papers-grid"));
  }

  function renderPaperChips() {
    $("papers-chips").innerHTML = PAPER_CATS.map(function (c) {
      var cnt = D.papers.filter(function (p) {
        return c === "全部" || (c === "已发表·高质量" ? p.group === "published" : p.cat === c);
      }).length;
      if (c !== "全部" && cnt === 0) return "";   // 无内容的分类不显示
      return '<button class="chip' + (c === paperFilter ? " on" : "") + '" data-cat="' + esc(c) + '">' + esc(c) + '<span class="cnt">' + cnt + "</span></button>";
    }).join("");
  }

  /* ============================================================
   * 鼠标跟随光晕（事件委托）
   * ============================================================ */
  function spotlight(grid) {
    grid.addEventListener("mousemove", function (e) {
      var card = e.target.closest(".card"); if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  }

  /* ============================================================
   * 板块三：知识分享（时间线与博客库随期次渲染，见 renderIssue）
   * ============================================================ */
  var FEEDS = (typeof BLOG_FEEDS !== "undefined") ? BLOG_FEEDS : {};
  function resLogoHTML(r, cls) {
    var letter = esc(r.letter || r.name.charAt(0));
    var f = FEEDS[r.name];
    if (f && f.logo) {
      return '<span class="' + cls + '" data-letter="' + letter + '"><img src="' + esc(f.logo) + '" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()"></span>';
    }
    return '<span class="' + cls + ' noimg" data-letter="' + letter + '">' + letter + "</span>";
  }
  function resCard(r) {
    return '<div class="res-card reveal">' +
      '<div class="res-head">' +
        resLogoHTML(r, "res-avatar res-logo") +
        "<div><h4>" + esc(r.name) + '</h4><div class="res-type">' + esc(r.type) + "</div></div>" +
      "</div>" +
      "<p>" + esc(r.text) + "</p>" +
      '<a class="res-link" href="' + esc(r.url) + '" target="_blank" rel="noopener">访问 ↗</a>' +
      "</div>";
  }
  var RES_GROUPS = ["厂商官方博客", "端侧工具链官方", "个人博客", "社区与平台", "中文媒体 · 公众号"];
  var RES_GROUP_COLORS = { "厂商官方博客": "#22d3ee", "端侧工具链官方": "#f472b6", "个人博客": "#818cf8", "社区与平台": "#34d399", "中文媒体 · 公众号": "#fbbf24" };

  /* 博客卡片点击 -> 简介面板（logo + 近期文章分页列表，端侧相关背光高亮） */
  function hostOf(u) {
    var m = String(u || "").match(/^https?:\/\/([^\/]+)/);
    return m ? m[1] : "原文";
  }
  var POSTS_PER_PAGE = 6;
  var resCur = null, resPage = 1;

  function resPanelHTML(rc) {
    var color = RES_GROUP_COLORS[rc.group] || "#818cf8";
    var f = FEEDS[rc.name] || {};
    var posts = f.posts || [];
    var edgeN = posts.filter(function (p) { return p.e; }).length;
    var paras = String(rc.intro || rc.text).split("\n").filter(Boolean)
      .map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    return '<div class="panel-kicker">' +
        '<span class="src-badge" style="color:' + color + ';border-color:' + color + '55;background:' + color + '12">' + esc(rc.group) + "</span>" +
        '<span class="card-date">' + esc(rc.type) + "</span>" +
      "</div>" +
      '<div class="res-detail-head">' +
        resLogoHTML(rc, "panel-logo") +
        "<div><h3>" + esc(rc.name) + "</h3>" +
        '<div class="res-sub">端侧相关 ' + edgeN + " 篇置顶" + (posts.length - edgeN ? " · 其他 " + (posts.length - edgeN) + " 篇" : "") + "</div></div>" +
      "</div>" +
      '<div class="panel-detail">' + paras + "</div>" +
      '<div class="post-head">文章列表<span>端侧相关置顶并流光高亮 · 其余按时间排列</span></div>' +
      '<div id="post-zone"></div>' +
      '<div class="panel-actions"><a class="btn-src" href="' + esc(rc.url) + '" target="_blank" rel="noopener">访问 ' + esc(hostOf(rc.url)) + " ↗</a></div>";
  }

  function renderResPosts(rc, page) {
    var f = FEEDS[rc.name] || {};
    var all = f.posts || [];
    if (!all.length) {
      var zone0 = document.getElementById("post-zone");
      if (zone0) zone0.innerHTML = '<div class="post-empty">该博客官网无公开 RSS，暂无法自动收录文章列表；点击下方按钮访问官网查看最新文章（厂商动态见「近 7 天资讯」板块）</div>';
      return;
    }
    // 端侧相关置顶（按时间倒序），其余普通展示（按时间倒序）
    var posts = all.filter(function (p) { return p.e; }).concat(
                 all.filter(function (p) { return !p.e; }));
    var zone = document.getElementById("post-zone");
    if (!zone) return;
    var pages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
    page = Math.min(Math.max(1, page), pages);
    resPage = page;
    var slice = posts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);
    var list = slice.map(function (p) {
      return '<a class="post-item' + (p.e ? " edge" : "") + '" href="' + esc(p.u) + '" target="_blank" rel="noopener">' +
        '<span class="post-date">' + esc(p.d || "—") + "</span>" +
        '<span class="post-main"><b class="post-title">' + esc(p.t || (p.s ? p.s.slice(0, 42) + "…" : "（未取到标题）")) + "</b>" +
        (p.s ? '<i class="post-desc">' + esc(p.s) + "</i>" : "") + "</span>" +
        (p.e ? '<span class="post-flag">端侧</span>' : "") + "</a>";
    }).join("");
    var pager = "";
    if (pages > 1) {
      pager = '<div class="pager">';
      pager += '<button class="pg-btn" data-pg="' + (page - 1) + '"' + (page === 1 ? " disabled" : "") + ">‹</button>";
      var from = Math.max(1, page - 2), to = Math.min(pages, from + 4);
      from = Math.max(1, Math.min(from, to - 4));
      for (var i = from; i <= to; i++) {
        pager += '<button class="pg-btn' + (i === page ? " on" : "") + '" data-pg="' + i + '">' + i + "</button>";
      }
      pager += '<button class="pg-btn" data-pg="' + (page + 1) + '"' + (page === pages ? " disabled" : "") + ">›</button>";
      pager += '<span class="pg-info">' + page + " / " + pages + "</span></div>";
    }
    zone.innerHTML = list + pager;
  }

  $("res-zone").addEventListener("click", function (e) {
    if (e.target.closest("a")) return;
    var card = e.target.closest(".res-card");
    if (!card) return;
    var name = card.querySelector("h4").textContent;
    var rc = D.knowledge.resources.filter(function (x) { return x.name === name; })[0];
    if (!rc) return;
    resCur = rc;
    panelBody.innerHTML = resPanelHTML(rc);
    panelBody.scrollTop = 0;
    panel.classList.add("open");
    overlay.classList.add("show");
    document.body.classList.add("panel-open");
    renderResPosts(rc, 1);
  });

  /* 面板内分页按钮（document 级委托，panelBody 在后方定义） */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".pg-btn");
    if (!btn || btn.disabled || !resCur || !document.getElementById("post-zone")) return;
    e.preventDefault();
    renderResPosts(resCur, parseInt(btn.dataset.pg, 10) || 1);
    var head = panelBody.querySelector(".post-head");
    panelBody.scrollTop = head ? head.offsetTop - 20 : 0;
  });

  /* ============================================================
   * 详情抽屉
   * ============================================================ */
  var panel = $("detail-panel"), overlay = $("overlay"), panelBody = $("panel-body");

  /* ---------- 详情配图：真实图片 + 生成式兜底封面 ---------- */
  function coverLines(title) {
    var s = String(title || ""), out = [], cur = "", w = 0;
    for (var i = 0; i < s.length && out.length < 2; i++) {
      var ch = s.charAt(i);
      var cw = ch.charCodeAt(0) > 255 ? 1 : 0.55;
      if (w + cw > 19.5) { out.push(cur); cur = ""; w = 0; }
      cur += ch; w += cw;
    }
    if (out.length < 2 && cur) out.push(cur);
    if (out.length === 2 && s.length > (out[0] + out[1]).length) {
      out[1] = out[1].replace(/.{1,3}$/, "") + "…";
    }
    if (!out.length) out.push("");
    return out;
  }

  function coverSVG(item, type) {
    var color = type === "news" ? (NEWS_CAT_COLORS[item.cat] || "#818cf8") : (CAT_COLOR[item.cat] || "#818cf8");
    var L = coverLines(item.title);
    var label = type === "news" ? ("EDGE AI WEEKLY · " + item.cat)
              : (type === "framework" ? ("EDGE AI WEEKLY · 端侧框架")
              : (type === "knowledge" ? ("EDGE AI WEEKLY · 知识分享")
              : ("PAPER · " + (item.venue || ""))));
    var sub = (item.date || "") + (item.source ? " · " + item.source : "");
    return '<svg viewBox="0 0 640 360" role="img" aria-label="封面图">' +
      '<defs><linearGradient id="covbg" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#0c1424"/><stop offset="1" stop-color="#101a30"/></linearGradient></defs>' +
      '<rect width="640" height="360" fill="url(#covbg)"/>' +
      '<circle cx="560" cy="46" r="150" fill="' + color + '" opacity="0.16"/>' +
      '<circle cx="76" cy="330" r="110" fill="' + color + '" opacity="0.10"/>' +
      '<rect x="48" y="88" width="56" height="4" rx="2" fill="' + color + '"/>' +
      '<text x="48" y="64" font-size="17" letter-spacing="3" fill="' + color + '" font-family="Consolas, monospace">' + esc(label.slice(0, 40)) + "</text>" +
      '<text x="48" y="152" font-size="30" font-weight="700" fill="#e8ecf6">' + esc(L[0]) + "</text>" +
      '<text x="48" y="198" font-size="30" font-weight="700" fill="#e8ecf6">' + esc(L[1] || "") + "</text>" +
      '<text x="48" y="322" font-size="16" fill="#64708a">' + esc(sub.slice(0, 52)) + "</text>" +
      "</svg>";
  }

  function figureHTML(item, type) {
    var cap = item.imageCap ? '<div class="fig-cap">' + esc(item.imageCap) + "</div>" : "";
    if (item.image) {
      return '<div class="panel-fig"><img src="' + esc(item.image) + '" alt="' + esc(item.title) + '" loading="lazy" decoding="async" referrerpolicy="no-referrer">' + cap + "</div>";
    }
    return '<div class="panel-fig">' + coverSVG(item, type) + "</div>";
  }

  /* 纵深防御: 内容源已逐字段 esc() 转义; 经 DOMParser 解析并剥离脚本/内联事件后以 DOM 节点挂载, 全程无 innerHTML 直赋 */
  function setSafeHTML(el, html) {
    var clean = String(html).replace(/<\s*\/?\s*script/gi, "&lt;script").replace(/\son\w+\s*=/gi, " data-sanitized=");
    var doc = new DOMParser().parseFromString(clean, "text/html");
    /* jshint ignore:start */
    el.replaceChildren.apply(el, Array.prototype.slice.call(doc.body.childNodes));
    /* jshint ignore:end */
  }

  function openPanel(type, item) {
    setSafeHTML(panelBody, detailHTML(type, item));
    var img = panelBody.querySelector(".panel-fig img");
    if (img) {
      img.addEventListener("error", function () {
        setSafeHTML(img.parentElement, coverSVG(item, type));
      });
    }
    panelBody.scrollTop = 0;
    /* 桌面端仅知识分享（周知识点/排期）走宽抽屉 half 约 1/2 视口；
       GitHub 框架/高星、博客与资讯/论文一律默认 560px；宽度定义在 style.css 桌面媒体查询里 */
    panel.classList.toggle("half", ["knowledge", "kplan"].indexOf(type) > -1);
    panel.classList.add("open");
    overlay.classList.add("show");
    document.body.classList.add("panel-open");
  }
  function closePanel() {
    panel.classList.remove("open");
    panel.classList.remove("half");
    overlay.classList.remove("show");
    document.body.classList.remove("panel-open");
  }
  $("panel-close").addEventListener("click", closePanel);
  overlay.addEventListener("click", closePanel);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closePanel(); });

  function detailHTML(type, item) {
    var kicker, meta = "", actions = "";
    if (type === "news") {
      kicker = '<span class="src-badge src-' + esc(item.cat) + '">' + esc(item.cat) + "</span>" +
               '<span class="card-date">' + esc(item.date) + "</span>";
      meta = '<div><b>来源</b><span>' + esc(item.source) + "</span></div>";
    } else if (type === "trendrepo") {
      kicker = '<span class="src-badge src-行业动态">高星新仓库</span>' +
               '<span class="card-date">' + esc(item.lang || "—") + "</span>";
      meta = '<div><b>仓库</b><span>' + esc(item.name) + "</span></div>" +
             '<div><b>星标</b><span>★ ' + esc(ghStars(item.stars)) + "</span></div>" +
             '<div><b>最近推送</b><span>' + esc(item.pushed || "—") + "</span></div>";
      var trTags = [item.lang || "GitHub", "高星项目"];
      if (item.pinned) trTags.push("编辑置顶");
      item = {
        title: (item.name.split("/")[1] || item.name),
        url: item.url, tags: trTags, cat: "行业动态", venue: "高星新仓库",
        date: item.pushed || "", source: item.name,
        detail: item.intro_cn ? (item.intro_cn + "\n英文原文：" + item.desc) : (item.desc || "")
      };
    } else if (type === "kplan") {
      /* 栏目预告面板：定位说明 + 完整排期（排期条复用延伸阅读样式，无链接） */
      var pl = item.plan || [];
      kicker = '<span class="src-badge" style="color:#22d3ee;border-color:#22d3ee55;background:#22d3ee12">知识分享 · 即将上线</span>' +
               '<span class="card-date">每周日更新</span>';
      meta = '<div><b>栏目</b><span>每周一个知识点 · 图文并茂</span></div>';
      item = {
        title: "每周一个知识点，读懂端侧 AI",
        tags: ["知识分享", "量化", "推理框架", "端侧大模型"],
        detail: "定位：面向能读懂技术文章但非本方向的读者——从直觉出发、给数字、每段配图（含动态图）、附经典论文原文链接，读完能跟上行内对话。\n覆盖：端侧 AI / 端侧大模型的完整技术栈——量化技术、端侧模型架构、推理框架、量化算法经典方法与论文、推理优化的方法与论文。\n节奏：每周日随核结更新一讲，每讲约 1500–2500 字、7 段左右每段一图；本页下方是完整 16 讲排期，首期 10 月 25 日上线。",
        refs: pl.map(function (p) {
          return { t: "第 " + p.no + " 讲" + (p.week ? " · " + p.week : "") + " —— " + p.title, u: "" };
        })
      };
    } else if (type === "knowledge") {
      kicker = '<span class="src-badge" style="color:#22d3ee;border-color:#22d3ee55;background:#22d3ee12">知识分享 · 第 ' + esc(item.no) + " 讲</span>" +
               '<span class="card-date">' + esc(item.week) + "</span>";
      meta = '<div><b>栏目</b><span>每周一个知识点 · 周日更新</span></div>';
    } else if (type === "framework") {
      var fwUpdates = item.updates || [];
      kicker = '<span class="src-badge src-行业动态">端侧框架</span>' +
               '<span class="card-date">' + esc(item.lang || "—") + "</span>";
      meta = '<div><b>仓库</b><span>' + esc(item.repo) + "</span></div>" +
             '<div><b>星标</b><span>★ ' + esc(ghStars(item.stars)) + "</span></div>" +
             '<div><b>最近推送</b><span>' + esc(item.pushed || "—") + "</span></div>";
      item = { title: item.name + " · " + item.one, url: item.url, tags: item.tags, detail: item.intro, cat: "行业动态", venue: "端侧框架", date: item.pushed || "", source: item.repo };
    } else {
      kicker = catBadge(item.cat) + venueBadge(item) +
               '<span class="card-date">' + esc(item.date) + "</span>";
      meta = '<div><b>作者</b><span>' + esc(item.authors) + "</span></div>" +
             '<div><b>出处</b><span>' + esc(item.venue) + "</span></div>";
    }
    if (item.url) {
      actions = '<div class="panel-actions"><a class="btn-src" href="' + esc(item.url) + '" target="_blank" rel="noopener">阅读原文 ↗</a></div>';
    }
    /* v3.5 文本增强管线: richTag(关键词/数字/加粗/引号) → leadK(前缀) → dateHint(日期微标)
       → keyLine(结论句整句提亮, 首段已是提亮导语段故豁免, 全文限 3 句) */
    var ksState = { left: 3 };
    var paras = String(item.detail || item.summary).split("\n").filter(Boolean)
      .map(function (p, i) {
        var t = dateHint(leadK(richTag(p, item.tags)));
        return "<p>" + (i > 0 ? keyLine(t, ksState) : t) + "</p>";
      }).join("");
    if (type === "knowledge") {
      /* 知识分享：正文 [figN] 占位行替换为图文块（figures 在 lesson 文件中定义） */
      var figs = item.figures || {};
      paras = String(item.detail || item.summary).split("\n").filter(Boolean).map(function (p, i) {
        var m = String(p).match(/^\[(fig\w+)\]$/);
        if (m && figs[m[1]]) {
          var f = figs[m[1]];
          return '<figure class="kw-fig">' +
            (f.link ? '<a href="' + esc(f.link) + '" target="_blank" rel="noopener">' : "") +
            '<img src="' + esc(f.src) + '" alt="' + esc(f.cap) + '" loading="lazy" decoding="async" referrerpolicy="no-referrer">' +
            (f.link ? "</a>" : "") +
            "<figcaption>" + esc(f.cap) + "</figcaption></figure>";
        }
        var tk = dateHint(leadK(richTag(p, item.tags)));
        return "<p>" + (i > 0 ? keyLine(tk, ksState) : tk) + "</p>";
      }).join("");
    }
    var krefs = "";
    if (type === "knowledge" || type === "kplan") {
      krefs = ((item.refs && item.refs.length)
        ? '<div class="post-head">' + (type === "kplan" ? "完整排期" : "延伸阅读") +
          (type === "kplan" ? "<span>每周日更新一讲</span>" : "<span>点击跳转原文</span>") + "</div>" +
          '<div class="kw-refs">' +
          item.refs.map(function (r) {
            return r.u
              ? '<a class="kw-ref" href="' + esc(r.u) + '" target="_blank" rel="noopener">' + esc(r.t) + " ↗</a>"
              : '<span class="kw-ref kw-ref-nol">' + esc(r.t) + "</span>";
          }).join("") + "</div>"
        : "") +
        (type === "knowledge" && item.next ? '<div class="kw-next-panel"><b>下期预告</b>' + esc(item.next) + "</div>" : "");
    }
    var upd = "";
    if (type === "framework") {
      if (fwUpdates.length) {
        upd = '<div class="fw-updates"><h4>近期重要更新</h4>' + fwUpdates.map(function (u) {
          return '<div class="fw-rel"><div class="fw-rel-v"><b>' + esc(u.v) + "</b><span>" + esc(u.d) + "</span></div>" +
            "<ul>" + (u.notes || []).map(function (n) { return "<li>" + rich(n) + "</li>"; }).join("") + "</ul></div>";
        }).join("") + "</div>";
      } else {
        upd = '<div class="fw-updates"><h4>近期重要更新</h4><p class="fw-none">近期无 GitHub Release——版本动态以主干提交为主，详见仓库页。</p></div>';
      }
    }
    return '' +
      '<div class="panel-kicker">' + kicker + "</div>" +
      (type === "knowledge" || type === "kplan" ? "" : figureHTML(item, type)) +
      "<h3>" + pangu(esc(item.title)) + "</h3>" +
      '<div class="panel-meta">' + meta + "</div>" +
      '<div class="panel-tags">' + (item.tags || []).map(function (t) { return '<span class="tag"># ' + esc(t) + '</span>'; }).join("") + "</div>" +
      '<div class="panel-detail">' + paras + "</div>" + krefs + upd + actions;
  }

  function bindCards(grid, type) {
    grid.addEventListener("click", function (e) {
      var card = e.target.closest(".card"); if (!card) return;
      var id = card.dataset.id;
      var item = (type === "news" ? D.news : D.papers).filter(function (x) { return x.id === id; })[0];
      if (item) openPanel(type, item);
    });
    grid.addEventListener("keydown", function (e) {
      if (e.key !== "Enter") return;
      var card = e.target.closest(".card"); if (!card) return;
      card.click();
    });
  }

  /* ============================================================
   * 滚动显现 + 导航高亮
   * ============================================================ */
  var revealIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("visible"); revealIO.unobserve(en.target); }
    });
  }, { threshold: 0.08 });

  function bindReveal(grid) {
    Array.prototype.forEach.call(grid.children, function (el, i) {
      el.classList.add("reveal");
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      revealIO.observe(el);
    });
  }

  var navLinks = document.querySelectorAll("#site-nav a");
  var sectionIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var sec = en.target.dataset.sec;
      navLinks.forEach(function (a) { a.classList.toggle("active", a.dataset.sec === sec); });
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  document.querySelectorAll("section.board").forEach(function (s) { sectionIO.observe(s); });

  /* ============================================================
   * GitHub 面板：高星新仓库（每周动态，置顶，点开看中文介绍）+ 端侧框架精选（常驻）
   * 数据来自 js/github_repos.js（fetch_github.py 生成；中文编译层 data/github_i18n.json 持久化合并）
   * ============================================================ */
  var GH_LANG_COLORS = ["#22d3ee", "#818cf8", "#e879f9", "#34d399", "#fbbf24"];
  function ghStars(n) {
    if (n == null) return "—";
    return n >= 10000 ? (n / 10000).toFixed(1).replace(/\.0$/, "") + "万" : String(n);
  }
  function renderGH() {
    var host = $("gh-panel");
    if (!host) return;
    var html = "";
    var T = (typeof GH_TRENDING !== "undefined") ? GH_TRENDING : window.GH_TRENDING;
    if (T && T.repos && T.repos.length) {
      var isW = T.mode === "weekly";
      html += '<div class="gh-head"><h4>GitHub · 本周全站涨星 Top 10</h4>' +
        '<span class="gh-updated">' + (isW
          ? "每日刷新 · 基线 " + esc((T.baseline || "").slice(5))
          : "建设中 · " + esc((T.readyFrom || "").slice(5)) + " 起出完整周榜") + "</span></div>" +
        '<div class="gh-list">' + T.repos.map(function (r, i) {
          var dot = GH_LANG_COLORS[i % GH_LANG_COLORS.length];
          var badge = isW ? '<em class="gh-new">周 +' + esc(ghStars(r.weekly)) + "</em>" : "";
          return '<a class="gh-repo gh-tw" href="' + esc(r.url) + '" target="_blank" rel="noopener">' +
            '<div class="gh-name"><b>' + esc(r.name) + "</b>" + badge +
            '<span class="gh-count">★ ' + esc(ghStars(r.stars)) + "</span></div>" +
            "<p>" + esc(r.desc || "—") + "</p>" +
            '<div class="gh-meta"><i style="background:' + dot + '"></i>' + esc(r.lang || "—") +
            "<span>" + (isW ? "近 7 天涨星 · AI 相关" : "建设期 · AI 相关高星") + "</span></div></a>";
        }).join("") + "</div>";
    }
    var G = (typeof GH_REPOS !== "undefined") ? GH_REPOS : window.GH_REPOS;
    if (G && G.repos && G.repos.length) {
      html += '<div class="gh-head gh-head2"><h4>GitHub · 高星新仓库（近 120 天）</h4>' +
        '<span class="gh-updated">每日刷新 · ' + esc((G.updated || "").slice(5)) + "</span></div>" +
        '<div class="gh-list">' + G.repos.map(function (r, i) {
          var dot = GH_LANG_COLORS[i % GH_LANG_COLORS.length];
          return '<div class="gh-repo gh-tr" data-repo="' + esc(r.name) + '" role="button" tabindex="0" aria-label="查看仓库介绍">' +
            '<div class="gh-name"><b>' + esc(r.name) + "</b>" +
            '<span class="gh-count">★ ' + esc(ghStars(r.stars)) + "</span></div>" +
            "<p>" + esc(r.intro_cn || r.desc || "—") + "</p>" +
            '<div class="gh-meta"><i style="background:' + dot + '"></i>' + esc(r.lang || "—") +
            "<span>" + (r.pinned ? "编辑置顶" : "更新 " + esc(r.pushed)) + "</span></div></div>";
        }).join("") + "</div>";
    }
    var FW = (typeof GH_FRAMEWORKS !== "undefined") ? GH_FRAMEWORKS : window.GH_FRAMEWORKS;
    if (FW && FW.frameworks && FW.frameworks.length) {
      html += '<div class="gh-head gh-head2"><h4>端侧框架精选 · 常驻</h4>' +
        '<span class="gh-updated">★ 每日刷新 · ' + esc((FW.updated || "").slice(5)) + "</span></div>" +
        '<div class="gh-list">' + FW.frameworks.map(function (f, i) {
          var dot = GH_LANG_COLORS[i % GH_LANG_COLORS.length];
          // 近 7 天内发过新版 → 「上新版」徽标（面板日更后用户可见的变化信号）
          var fresh = "";
          if (f.updates && f.updates[0] && f.updates[0].d) {
            var dd = Math.floor((Date.now() - new Date(f.updates[0].d + "T00:00:00Z").getTime()) / 86400000);
            if (dd >= 0 && dd <= 7) fresh = '<em class="gh-new">上新版 ' + esc((f.updates[0].v || "").slice(0, 14)) + "</em>";
          }
          return '<div class="gh-repo gh-fw" data-repo="' + esc(f.repo) + '" role="button" tabindex="0" aria-label="查看框架介绍">' +
            '<div class="gh-name"><b>' + esc(f.name) + "</b>" + fresh +
            '<span class="gh-count">★ ' + esc(ghStars(f.stars)) + "</span></div>" +
            "<p>" + esc(f.one) + "</p>" +
            '<div class="gh-meta"><i style="background:' + dot + '"></i>' + esc(f.lang || "—") +
            "<span>" + esc((f.tags || []).join(" · ")) + "</span></div></div>";
        }).join("") + "</div>";
    }
    if (!html) { host.style.display = "none"; return; }
    host.innerHTML = html;
  }
  $("gh-panel").addEventListener("click", function (e) {
    var card = e.target.closest(".gh-fw, .gh-tr"); if (!card) return;
    if (card.classList.contains("gh-tr")) {
      var G = (typeof GH_REPOS !== "undefined") ? GH_REPOS : window.GH_REPOS;
      if (!G) return;
      var r = G.repos.filter(function (x) { return x.name === card.dataset.repo; })[0];
      if (r) openPanel("trendrepo", r);
      return;
    }
    var FW = (typeof GH_FRAMEWORKS !== "undefined") ? GH_FRAMEWORKS : window.GH_FRAMEWORKS;
    if (!FW) return;
    var f = FW.frameworks.filter(function (x) { return x.repo === card.dataset.repo; })[0];
    if (f) openPanel("framework", f);
  });
  $("gh-panel").addEventListener("keydown", function (e) {
    if (e.key !== "Enter") return;
    var card = e.target.closest(".gh-fw, .gh-tr"); if (!card) return;
    card.click();
  });

  /* ============================================================
   * 背景粒子场（高级感氛围层）：慢速上浮微粒 + 近邻低透明度连线
   * 尊重 prefers-reduced-motion；页面隐藏时暂停
   * ============================================================ */
  function initParticles() {
    var cv = document.getElementById("bg-particles");
    if (!cv || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var ctx = cv.getContext("2d");
    if (!ctx) return;
    var COLORS = ["34,211,238", "129,140,248", "232,121,249"];
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var W = 0, H = 0, pts = [], running = false;
    function resize() {
      W = cv.clientWidth || window.innerWidth;
      H = cv.clientHeight || window.innerHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.min(90, Math.max(30, Math.round(W * H / 18000)));
      pts = [];
      for (var i = 0; i < n; i++) {
        pts.push({
          x: Math.random() * W, y: Math.random() * H,
          r: 0.6 + Math.random() * 1.4,
          vx: (Math.random() - 0.5) * 0.12,
          vy: -(0.04 + Math.random() * 0.15),
          a: 0.10 + Math.random() * 0.26,
          tw: Math.random() * Math.PI * 2,
          c: COLORS[i % 3]
        });
      }
    }
    function step(t) {
      if (document.hidden) { running = false; return; }
      ctx.clearRect(0, 0, W, H);
      var i, j, p;
      for (i = 0; i < pts.length; i++) {
        p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.y < -4) { p.y = H + 4; p.x = Math.random() * W; }
        if (p.x < -4) p.x = W + 4; else if (p.x > W + 4) p.x = -4;
        var alpha = p.a * (0.7 + 0.3 * Math.sin(t / 1500 + p.tw));
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832);
        ctx.fillStyle = "rgba(" + p.c + "," + alpha.toFixed(3) + ")";
        ctx.fill();
      }
      ctx.lineWidth = 1;
      for (i = 0; i < pts.length; i++) {
        for (j = i + 1; j < pts.length; j++) {
          var dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, d2 = dx * dx + dy * dy;
          if (d2 < 8100) {
            ctx.strokeStyle = "rgba(129,140,248," + (0.05 * (1 - d2 / 8100)).toFixed(3) + ")";
            ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
          }
        }
      }
      if (running) requestAnimationFrame(step);
    }
    function start() { if (!running) { running = true; requestAnimationFrame(step); } }
    resize();
    var rt = null;
    window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(resize, 250); });
    document.addEventListener("visibilitychange", function () { if (!document.hidden) start(); });
    start();
  }

  /* ============================================================
   * 初始化（一次性事件绑定 + 期次渲染 + 期数选择器）
   * ============================================================ */
  $("news-chips").addEventListener("click", function (e) {
    var b = e.target.closest(".chip"); if (!b) return;
    newsFilter = b.dataset.cat;
    renderNewsChips(); renderNews();
  });
  $("papers-chips").addEventListener("click", function (e) {
    var b = e.target.closest(".chip"); if (!b) return;
    paperFilter = b.dataset.cat;
    renderPaperChips(); renderPapers();
  });
  spotlight($("news-grid"));
  spotlight($("papers-grid"));
  bindCards($("news-grid"), "news");
  bindCards($("papers-grid"), "papers");
  /* 本周知识分享：卡片点击 -> 详情面板读全文（正文与配图在 knowledge/ 子项目按需加载） */
  /* lesson 按需加载器：knowledge/lessons/lesson-NN.js（同历史期存档的 script 按需加载，file:// 双击可用）；失败回退元数据（无图版） */
  var K_LESSONS = window.KNOWLEDGE_LESSONS || {};
  var kLessonLocks = {};
  function ensureLesson(no, cb) {
    if (K_LESSONS[no]) { cb(K_LESSONS[no]); return; }
    if (kLessonLocks[no]) { kLessonLocks[no].push(cb); return; }
    kLessonLocks[no] = [cb];
    var s = document.createElement("script");
    s.src = withVer("knowledge/lessons/lesson-" + (no < 10 ? "0" + no : no) + ".js");
    s.onload = function () {
      K_LESSONS = window.KNOWLEDGE_LESSONS || {};
      var cbs = kLessonLocks[no] || [];
      kLessonLocks[no] = null;
      cbs.forEach(function (f) { f(K_LESSONS[no]); });
    };
    s.onerror = function () {
      var cbs = kLessonLocks[no] || [];
      kLessonLocks[no] = null;
      cbs.forEach(function (f) { f(null); });
    };
    document.head.appendChild(s);
  }
  $("k-weekly").addEventListener("click", function (e) {
    if (e.target.closest("a")) return;
    var card = e.target.closest(".kw-card");
    if (!card) return;
    var wm = D.knowledge && D.knowledge.weekly;
    if (card.classList.contains("kw-coming") || !wm) {
      /* 预告态：点开栏目介绍与完整排期 */
      openPanel("kplan", D.knowledge);
      return;
    }
    ensureLesson(wm.lesson || wm.no, function (L) {
      openPanel("knowledge", L || wm);
    });
  });
  $("k-weekly").addEventListener("keydown", function (e) {
    if (e.key !== "Enter") return;
    var card = e.target.closest(".kw-card");
    if (card) card.click();
  });
  renderGH();
  initParticles();

  /* ---------- 月度总结入口（2026-12-31）：读 js/monthly.js 的最新月份，在 hero 导读下给一条链接；
     数据缺失则保持隐藏，不影响首页其余渲染 ---------- */
  (function () {
    var mo = (typeof MONTHLY_DATA !== "undefined") ? MONTHLY_DATA : window.MONTHLY_DATA;
    var box = $("mo-entry");
    if (!mo || !mo.months || !mo.months.length || !box) return;
    var latest = mo.months[0];
    box.hidden = false;
    box.innerHTML = '<a href="monthly.html#' + esc(latest.id) + '">📖 月度总结：<em>' +
      esc(latest.label.replace(/^\d{4}\s*年\s*/, "")) + "复盘</em><i>" +
      esc(latest.stats && latest.stats.cards) + " 条资讯 · " + esc(latest.range) + "</i></a>";
  })();

  /* ---------- 期数选择器：当前期用 live 数据，历史期从 js/archive/ 按需加载 ---------- */
  var ISSUES = (typeof WEEKLY_ISSUES !== "undefined" && window.WEEKLY_ISSUES) ? window.WEEKLY_ISSUES : [];
  var issueSel = $("issue-select");
  var issueOptions = [{ no: CUR_NO, label: D.meta.issue + "（当前）", range: D.meta.weekRange }]
    .concat(ISSUES.filter(function (i) { return i.no !== CUR_NO; }));
  if (issueSel) {
    issueSel.innerHTML = issueOptions.map(function (o) {
      return '<option value="' + o.no + '">' + esc(o.label + (o.range ? " · " + o.range : "")) + "</option>";
    }).join("");
  }
  var issueLocks = {};
  var shownNo = CUR_NO;          /* 当前展示的期号 */
  var LIVE = D;                  /* data.js 的 const 声明不挂 window，这里留存当前期数据引用 */
  function switchIssue(no) {
    function apply(data) {
      if (!data) { if (issueSel) issueSel.value = String(shownNo); return; }
      D = data;
      shownNo = no;
      renderIssue();
      try { history.replaceState(null, "", "#issue-" + no); } catch (err) { /* file:// 下可能失败，忽略 */ }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    if (no === CUR_NO) { apply(LIVE); return; }
    var A = window.WEEKLY_ARCHIVE || {};
    if (A[no]) { apply(A[no]); return; }
    if (issueLocks[no]) return;
    issueLocks[no] = true;
    var s = document.createElement("script");
    s.src = withVer("js/archive/issue-" + no + ".js");
    s.onload = function () { issueLocks[no] = false; apply((window.WEEKLY_ARCHIVE || {})[no]); };
    s.onerror = function () { issueLocks[no] = false; if (issueSel) issueSel.value = String(shownNo); };
    document.head.appendChild(s);
  }
  if (issueSel) {
    issueSel.addEventListener("change", function () { switchIssue(parseInt(this.value, 10) || shownNo); });
  }
  window.addEventListener("hashchange", function () {
    var m = (location.hash.match(/^#issue-(\d+)$/) || [])[1];
    if (m && parseInt(m, 10) !== shownNo) {
      if (issueSel) issueSel.value = m;
      switchIssue(parseInt(m, 10));
    }
  });
  var hashIssue = (location.hash.match(/^#issue-(\d+)$/) || [])[1];
  if (hashIssue && parseInt(hashIssue, 10) !== CUR_NO) {
    if (issueSel) issueSel.value = hashIssue;
    switchIssue(parseInt(hashIssue, 10));
  } else {
    renderIssue();
  }
})();
