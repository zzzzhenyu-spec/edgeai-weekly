/* ============================================================
 * 月度总结 · 数据（2026-12-31 起）
 * 每月一期：新月份插到 months 最前。stats 的数字取自 python scripts/monthly_stats.py <YYYY-MM>，
 * 叙述人工撰写；每条结论后紧跟原文链接（links 的 title 写来源或事件名）。
 * 用户可见文本（title/summary/detail）禁止内部编号、禁止流程自述（audit S18 同口径扫描本文件）。
 * 渲染在 js/monthly_app.js（月度页 monthly.html 全文渲染；首页只读 months[0].label 做入口链接）。
 * ============================================================ */
window.MONTHLY_DATA = {
  meta: { updated: "2026-12-31" },
  months: [
    {
      id: "2026-12",
      label: "2026 年 12 月",
      range: "2026.12.01 — 12.31",
      title: "12 月：模型往小里长、往实时里长，硬件往厂里走、往身上戴",
      summary: "数据区间 2026 年 12 月 1 日 — 12 月 31 日：全月上站 158 条资讯，其中重点关注 34 条；按 7 天分档为 36 / 32 / 42 / 36 / 12 条。先看一分钟版，再按十条主线展开，每条结论都附原文链接。",
      stats: {
        cards: 158, highlights: 34,
        byCat: [["大模型厂商", 46], ["AI硬件", 35], ["端侧Agent", 20], ["行业关注事件", 18], ["芯片厂商", 17], ["行业动态", 18], ["手机厂商", 4]],
        byWeek: [["12.01–07", 36, 8], ["12.08–14", 32, 7], ["12.15–21", 42, 6], ["12.22–28", 36, 8], ["12.29–31", 12, 5]]
      },
      lead: [
        {
          detail: "12 月的端侧 AI 可以这么看：模型在往小里长、往实时里长；硬件在往厂里走、往身上戴；而市场开始对账了。"
        },
        {
          detail: "模型这边出了两个新品类。一是全双工实时交互：谷歌月初发 Gemini 4 Live、月中发首款全双工模型，到月末面壁就把 35B 的全双工全模态模型压到 7.58GiB 开源、能在 iPad 上实时跑，蚂蚁同日开源了 7.9B 的可打断语音模型——从云端旗舰到端侧开源，只用了四周。二是「决策模型」：英伟达和谷歌在 12 月 15 日同一天发布给智能体当路由器的小模型，国内的联汇早一周、APUS 晚一周，各开源了一款同类产品。4B 则成了月度关键词，从机器人规划到手机操作智能体都在往这个尺寸靠。",
          links: [
            { title: "Gemini 4 Live", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/" },
            { title: "MiniCPM-o 5.5 开源", url: "https://www.ithome.com/1/049/823.htm" },
            { title: "LLaDA3.0-Live", url: "https://m.zhidx.com/p/624896.html" },
            { title: "Mobile Dive", url: "https://zhidx.com/p/624338.html" }
          ]
        },
        {
          detail: "硬件这边是冰火两重天。AI 眼镜供给爆发——三星谷歌眼镜开售即售罄、小米带上虹膜支付——可 IDC 说三季度出货同比降 7.9%、电商退货率约三成，荷兰法院还叫停了 Meta 眼镜在荷销售，韩国 Seerslab 被宣告破产，第一波退潮已经开始了。人形机器人倒是实实在在走进了汽配产线，英国的 Humanoid 也定下明年 1 月进驻舍弗勒的德国工厂；智元做了会跳 30 余种舞的「具身偶像」NORA，小米月底发了机器人基座模型并宣布开源。",
          links: [
            { title: "IDC 三季度数据", url: "https://www.ithome.com/1/045/091.htm" },
            { title: "荷兰法院禁令", url: "https://www.ithome.com/1/047/182.htm" },
            { title: "宇树 G1-D 进厂", url: "https://www.ithome.com/1/046/462.htm" },
            { title: "智元 NORA", url: "https://www.ithome.com/1/049/102.htm" },
            { title: "Xiaomi-Robotics-2", url: "https://www.ithome.com/1/049/986.htm" }
          ]
        },
        {
          detail: "最该记住的是「个人智能体抢入口」这条线：美团小美带着 AI 钱包上线，腾讯小元接入全量微信小程序，苹果把六家 AI 助手请上了 HomeView，谷歌 Gemini 被拆出端侧离线对话——而豆包手机上市三个月就下线了系统级智能体。入口在开放，墙也真实存在。",
          links: [
            { title: "美团小美", url: "https://zhidx.com/p/622266.html" },
            { title: "腾讯小元", url: "https://www.ithome.com/1/049/362.htm" },
            { title: "HomeView 六款助手", url: "https://9to5mac.com/2026/12/10/homeview-adds-chatgpt-claude-gemini-more-with-new-update" },
            { title: "Gemini 端侧离线", url: "https://www.ithome.com/1/049/410.htm" },
            { title: "豆包手机下线", url: "https://m.thepaper.cn/newsDetail_forward_34694303" }
          ]
        }
      ],
      themes: [
        {
          no: "01",
          title: "全双工：从云端旗舰到端侧开源只要四周",
          points: [
            { detail: "12 月 2 日，谷歌发布 Gemini 4 Live，首音频延迟 0.39 秒，70 多种语言实时同传。",
              links: [{ title: "谷歌官方", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/" }] },
            { detail: "12 月 16 日，谷歌首款全双工模型 Gemini Live Duplex 1 发布：同时看、听、说，随口一声「嗯」不再卡壳。",
              links: [{ title: "cnBeta", url: "https://www.cnbeta.com.tw/articles/tech/1591124.htm" }] },
            { detail: "12 月 23 日面壁首届 Tech Day，MiniCPM-o 5.5 刷新开源实时交互纪录，AgentCPM 让智能体进入生产系统。",
              links: [{ title: "IT之家", url: "https://www.ithome.com/1/046/442.htm" }] },
            { detail: "12 月 30 日面壁正式开源 MiniCPM-o 5.5：35B-A3B 全双工全模态模型经 LES 2.0 压到 7.58GiB 内存，在 M4 iPad 上实时本地运行；同一天蚂蚁开源 7.9B 的 LLaDA3.0-Live，被打断后 0.60 秒内停住。",
              links: [{ title: "IT之家", url: "https://www.ithome.com/1/049/823.htm" }, { title: "智东西", url: "https://m.zhidx.com/p/624896.html" }] }
          ]
        },
        {
          no: "02",
          title: "决策模型成了新品类：给智能体当「路由器」",
          points: [
            { detail: "12 月 8 日，联汇开源端侧决策模型 VLX-Decide-1.0：27B/2B 双版本，决策延迟从 2 秒压至 97 毫秒。",
              links: [{ title: "量子位", url: "https://www.qbitai.com/2026/12/515914.html" }] },
            { detail: "12 月 15 日，英伟达开源首款决策模型 Nemotron 3.5 Decision：80 亿参数单次前向直出选择；同日谷歌发布 Gemini Decision 2：零输出 token、端到端 120–170 毫秒。",
              links: [{ title: "IT之家", url: "https://www.ithome.com/1/042/532.htm" }, { title: "谷歌官方", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2" }] },
            { detail: "12 月 22 日，APUS 开源 Reflex 4：35B-A3B 稀疏架构、原生 1000 万 Token 上下文，主打端侧「本地决策」。",
              links: [{ title: "中国经济网", url: "http://www.ce.cn/cysc/newmain/yc/jsxw/202612/t20261222_3338645.shtml" }] }
          ]
        },
        {
          no: "03",
          title: "小模型更好用了",
          points: [
            { detail: "12 月 3 日，微信 AI 开源端侧统一模型 WePM：一套骨干支撑检索、生成与决策，约 8GB 权重顶三个专用模型。",
              links: [{ title: "PingWest", url: "https://www.pingwest.com/w/320192" }] },
            { detail: "12 月 4 日，面壁开源 MiniCPM5-15B-A2.5B，iPhone 18 Pro Max 上解码 52 token/s；同日阿里开源 Qwen4-35B-A3B，3-bit 量化 18GB 内存可跑。",
              links: [{ title: "凤凰网科技", url: "https://tech.ifeng.com/c/8ya72R0mG2K" }, { title: "智东西", url: "https://zhidx.com/p/617310.html" }] },
            { detail: "12 月 15 日，Gradium 开源 11.5MB 的 TTS 模型 Phonon 4.5M，能装进手机浏览器离线合成语音。",
              links: [{ title: "IT之家", url: "https://www.ithome.com/1/042/823.htm" }] },
            { detail: "12 月 30 日，Unsloth 推出 Dynamic v3.5 量化算法：Qwen4-35B-A3B 压到 15.7GB，保留官方 FP8 版 95% 的表现，16GB 内存可跑。",
              links: [{ title: "IT之家", url: "https://www.ithome.com/1/049/661.htm" }] }
          ]
        },
        {
          no: "04",
          title: "个人智能体抢入口：门在开，墙也在",
          points: [
            { detail: "12 月 3 日 OPPO 与阿里深化战略合作，聚焦「智能终端＋个人智能体」；12 月 4 日魅族 Flyme AI 助手新增工作模式，对话内可切换千问办公、腾讯 WorkBuddy 与百度搭子。",
              links: [{ title: "OPPO×阿里", url: "https://www.ithome.com/1/036/223.htm" }, { title: "魅族 Flyme", url: "https://www.ithome.com/1/037/120.htm" }] },
            { detail: "12 月 10 日，苹果 HomeView 27.3 首次向第三方 AI 助手开屏，ChatGPT、Claude、Gemini、Grok 六款上桌；12 月 15 日 Apple 智能登陆中国大陆，Siri 可调用千问。",
              links: [{ title: "9to5Mac", url: "https://9to5mac.com/2026/12/10/homeview-adds-chatgpt-claude-gemini-more-with-new-update" }, { title: "凤凰网", url: "https://feng.ifeng.com/c/8yrt74PpZ2o" }] },
            { detail: "12 月 21 日美团重构「小美」App，上线个人智能体与「AI 钱包」（额度上限 500 元）；12 月 29 日腾讯元宝团队推出「小元」，接入全量微信小程序。",
              links: [{ title: "智东西", url: "https://zhidx.com/p/622266.html" }, { title: "IT之家", url: "https://www.ithome.com/1/049/362.htm" }] },
            { detail: "反面教材：12 月 14 日，豆包手机下线系统级智能体服务——上市仅三个月，「智能体手机」撞上生态墙。",
              links: [{ title: "澎湃新闻", url: "https://m.thepaper.cn/newsDetail_forward_34694303" }] }
          ]
        },
        {
          no: "05",
          title: "GUI 智能体走向手机本地",
          points: [
            { detail: "12 月 8 日，微软开源端侧 GUI 智能体模型 Sico-GUI：基于千问 3.5 底座，0.8B–9B 四档可自主操作安卓应用。",
              links: [{ title: "搜狐", url: "https://www.sohu.com/a/1111786818_122066679" }] },
            { detail: "12 月 15 日，Android 18 首个测试版埋下「AI 助手」系统角色，第三方智能体有望获得类 Gemini 特权；12 月 17 日 OpenAI 的 Skydive 破圈，37 秒操作宇树 G1 把汽水罐放进抽屉。",
              links: [{ title: "Android Authority", url: "https://www.androidauthority.com/android-18-beta-1-ai-assistant-roles-apk-teardown-3746753/" }, { title: "C114", url: "https://www.c114.net.cn/industry/160212.html" }] },
            { detail: "12 月 26 日，开源 iPhone 应用 Mobile Dive 把 4B GUI 智能体模型搬上手机本地运行，适配 Neural Engine、8GB 内存机型可跑，语音与屏幕数据不出手机。",
              links: [{ title: "智东西", url: "https://zhidx.com/p/624338.html" }] },
            { detail: "12 月 29 日，谷歌 Gemini 被拆出端侧离线对话：可下载约 2.6GB 的 Gemma 4 本地模型，断网切到端侧继续聊，同一对话内云端与本地自由切换。",
              links: [{ title: "IT之家", url: "https://www.ithome.com/1/049/410.htm" }] }
          ]
        },
        {
          no: "06",
          title: "内存墙三路并进：卸载到闪存、压缩 KV 缓存、新内存形态",
          points: [
            { detail: "卸载到闪存：12 月 8 日 MiniMax 开源 MFlashKV，GPU 直读 NVMe 固态，存储单价比 HBM 低约 99.4%；12 月 24 日雷克沙发布 SD/microSD 9.0 存储卡，把大模型 KV 缓存与专家参数卸载到存储卡。",
              links: [{ title: "MFlashKV", url: "https://www.ithome.com/1/038/307.htm" }, { title: "SD 9.0", url: "https://www.ithome.com/1/047/333.htm" }] },
            { detail: "压缩 KV 缓存：12 月 28 日云天励飞发布 Argus，1 bit 精度 SOTA、1.25 bit 近无损，4B 模型 32K 上下文的缓存从 4.5GiB 压到约 288MiB。",
              links: [{ title: "同花顺", url: "http://stock.10jqka.com.cn/20261228/c683322468.shtml" }] },
            { detail: "新内存形态：12 月 21 日江波龙发布首款 LPDIMM 端侧 AI 内存，兼容标准 SODIMM 插槽。",
              links: [{ title: "IT之家", url: "https://www.ithome.com/1/045/369.htm" }] },
            { detail: "供给焦虑：12 月 17 日美光财报会称高端人形机器人需超 100GB DRAM，存储紧张或延续至 2028。",
              links: [{ title: "澎湃新闻", url: "https://www.thepaper.cn/newsDetail_forward_34727659" }] }
          ]
        },
        {
          no: "07",
          title: "具身智能：基座模型月，然后进厂、当偶像",
          points: [
            { detail: "基座模型密集发布：12 月 4 日腾讯开源 Apexio-1.0，12 月 16 日 Physical Intelligence 发布 π¹（连续作业时长提升 10.6 倍），12 月 21 日中国移动发布 4.5B 的「灵韬」TAO-0.5，12 月 24 日晚点独家报道月之暗面组建具身智能团队。",
              links: [{ title: "Apexio-1.0", url: "https://www.qbitai.com/2026/12/514888.html" }, { title: "π¹", url: "https://www.36kr.com/p/4115690678503172" }, { title: "灵韬 TAO-0.5", url: "https://www.ithome.com/1/045/254.htm" }, { title: "月之暗面", url: "https://www.ithome.com/1/047/100.htm" }] },
            { detail: "进厂：12 月 23 日宇树 G1-D 双臂人形机器人落地汽配产线；12 月 25 日英国 Humanoid 定下明年 1 月进驻舍弗勒两座德国工厂，每天须稳定运行 16 小时。",
              links: [{ title: "宇树 G1-D", url: "https://www.ithome.com/1/046/462.htm" }, { title: "Humanoid×舍弗勒", url: "https://www.ithome.com/1/047/770.htm" }] },
            { detail: "偶像与开源：12 月 29 日智元发布超拟人机器人 NORA，全身 103 个自由度、30 余舞种；12 月 30 日小米发布通用机器人基座模型 Xiaomi-Robotics-2，一套权重 0 样本完成 200 多项开放任务，雷军宣布近期全面开源。",
              links: [{ title: "智元 NORA", url: "https://www.ithome.com/1/049/102.htm" }, { title: "Xiaomi-Robotics-2", url: "https://www.ithome.com/1/049/986.htm" }] },
            { detail: "口径要留意：12 月 26 日两家机构的数据打架——赛迪称我国全年产量将破 10 万台、出货占全球九成以上，IDC 口径全球出货约 7 万台。",
              links: [{ title: "IT之家", url: "https://www.ithome.com/1/047/869.htm" }] }
          ]
        },
        {
          no: "08",
          title: "AI 眼镜：放量与洗牌同时发生",
          points: [
            { detail: "供给爆发：12 月 10 日三星×谷歌 Intelligent Eyewear 开售，395 美元起、预售曾数小时售罄；同日小米 AI 眼镜 Pro 带眼动追踪与虹膜支付，国补价 2379 元；12 月 11 日雷鸟发布 0.15cm³ 的第四代全彩光引擎。",
              links: [{ title: "三星新闻中心", url: "https://news.samsung.com/global/samsung-announces-december-release-for-intelligent-eyewear-bringing-a-smarter-way-to-see-the-world" }, { title: "小米 AI 眼镜 Pro", url: "https://www.ithome.com/1/040/115.htm" }, { title: "雷鸟光引擎", url: "https://www.ithome.com/1/040/739.htm" }] },
            { detail: "上游卡位：12 月 7 日高通以 25.74 亿新台币全资收购台湾眼动追踪公司见臻科技；12 月 17 日 Meta 把 Muse 智能体推上智能眼镜。",
              links: [{ title: "高通收购见臻", url: "https://www.ithome.com/1/038/256.htm" }, { title: "Muse 上眼镜", url: "https://www.ithome.com/1/043/311.htm" }] },
            { detail: "需求对账：12 月 21 日 IDC 称三季度全球智能眼镜出货 408.5 万台、同比降 7.9%，中国市场降 22.4%；12 月 23 日调查显示电商退货率约 30%，直播渠道达 40%–50%。",
              links: [{ title: "IDC", url: "https://www.ithome.com/1/045/091.htm" }, { title: "退货率调查", url: "https://m.sohu.com/a/1118839775_250147" }] },
            { detail: "第一波退潮：12 月 24 日荷兰法院以 GDPR 叫停 Meta 智能眼镜在荷销售；12 月 25 日韩国 Seerslab 被宣告破产，Plaud 中国区被曝大调整。",
              links: [{ title: "荷兰法院", url: "https://www.ithome.com/1/047/182.htm" }, { title: "Seerslab 破产", url: "https://www.vrtuoluo.cn/546805.html" }, { title: "Plaud 中国区", url: "https://www.ithome.com/1/047/610.htm" }] }
          ]
        },
        {
          no: "09",
          title: "端侧芯片：从手机卖点变成独立产业",
          points: [
            { detail: "12 月 22 日三星 Exynos 2700 量产，第二代 2nm GAA，NPU 智能体任务能效最高提升 50%——「智能体能效」成了 NPU 的头号卖点。",
              links: [{ title: "IT之家", url: "https://www.ithome.com/1/045/542.htm" }] },
            { detail: "12 月 26 日华为海思发布穿戴 RISC-V 芯片 Hi3322V，带 Nano NPU、价格不到 2 美元；12 月 28 日小鹏首次官宣芯片公司极睿智芯，专注大模型端侧推理、对外供芯；12 月 29 日摩尔线程 MDC 上 S180 显卡瞄准本地千亿参数推理。",
              links: [{ title: "Hi3322V", url: "https://www.ithome.com/1/047/896.htm" }, { title: "极睿智芯", url: "https://www.zhidx.com/p/624230.html" }, { title: "摩尔线程 MDC", url: "https://www.ithome.com/1/048/936.htm" }] },
            { detail: "12 月 30 日，端侧 AI 芯片厂商曦华科技在港交所挂牌，首日开盘大涨约 108%；同日地平线首次登顶中国高阶智驾域控芯片月度装机榜，11 月份额 29.6%、反超英伟达 10.8 个百分点。",
              links: [{ title: "36氪", url: "https://www.36kr.com/p/4134136117405190" }, { title: "地平线登顶", url: "https://www.ithome.com/1/050/007.htm" }] }
          ]
        },
        {
          no: "10",
          title: "车载与监管：端侧上车，规则落地",
          points: [
            { detail: "12 月 10 日智己 LS9 2.0 开启预售，搭载斑马 AutoOmni 全模态端侧大模型；12 月 16 日豆包座舱助手双擎版发布，豆包大模型首次车载端侧部署、免唤醒词持续聆听。",
              links: [{ title: "新浪财经", url: "https://finance.sina.cn/stock/jdts/2026-12-11/detail-inkctzrk5967257.d.html" }, { title: "InfoQ", url: "https://www.infoq.cn/article/pzKoB3DY4xykHSHE4YgK" }] },
            { detail: "12 月 26 日谷歌联手通用汽车重塑 OnStar：本地指令端侧执行、断网可回退；12 月 27 日比亚迪给约 300 万天神之眼 C 用户 OTA 推送城市领航纯视觉版。",
              links: [{ title: "OnStar", url: "https://www.ithome.com/1/047/967.htm" }, { title: "比亚迪 OTA", url: "https://www.ithome.com/1/048/226.htm" }] },
            { detail: "监管：12 月 15 日英伟达被曝暂停对华出货四款 AI 芯片；12 月 16 日欧洲 104 名议员联名呼吁儿童 AI 玩具暂时下架，12 月 24 日亚马逊澳洲启动品牌预审、eBay 全面禁售儿童 AI 聊天玩具。",
              links: [{ title: "C114", url: "https://www.c114.net.cn/industry/159443.html" }, { title: "MLex", url: "https://www.mlex.com/mlex/artificial-intelligence/articles/2567973/eu-sales-of-ai-powered-toys-should-be-suspended-lawmakers-say" }, { title: "AA", url: "https://www.aa.com.tr/en/economy/amazon-pulls-ai-toys-in-australia-over-child-safety-concerns/4169963" }] }
          ]
        }
      ],
      note: {
        detail: "统计口径：事件日落在当月的已上站资讯卡，按编号去重（同一张卡同时出现在首页与期归档只算一次），论文不计入。"
      }
    }
  ]
};
