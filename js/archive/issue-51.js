/* 自动生成: scripts/archive.py (勿手改) · 2026 · 第 51 期 快照（2026.12.07 — 12.13，数据更新于 2026-12-13） */
window.WEEKLY_ARCHIVE = window.WEEKLY_ARCHIVE || {};
WEEKLY_ARCHIVE[51] = {

  meta: {
    issue: "2026 · 第 51 期",
    weekRange: "2026.12.07 — 12.13",
    updated: "2026-12-13",
    status: "final",
      editorsNote: "本期聚焦：AI 眼镜超级周全面兑现——小米 18 与 AI 眼镜 Pro 同场发布（2nm 骁龙 8E6、NPU 推理＋80%，5499 元起、首销当晚大内存版三平台售罄；眼镜 Pro 眼动追踪＋金融级虹膜支付国补 2379 元，高通官宣骁龙 AR1+ 端侧模型）；三星×谷歌 Intelligent Eyewear 韩美开售（395 美元起、兼容 iPhone）；雷鸟甩出第四代全彩光学「夏威夷」（0.15cm³ 全球最小量产全彩光机、DUV 光刻造波导，iO+ 45 克春季发布）；Rokid Color 双目全彩＋手势戒指上 Kickstarter（4K 拍摄、4999 元起）。端侧开源潮再加速：宇树 UnitreeRobotSkills 免训练技能库（一句话让机器人绘画下棋）、Kakao 端侧全模态 Kanana-2-o-1.3B（13 亿参数手机本地看听读、韩语基准胜 8B/9B）、微信 WeMM-Embedding-Omni 全模态向量五档（「搜声音找视频」）、硅心 aiXdecision-4B 决策模型（SWE 基准 92.5% 超 GPT-6 Luna）、Cohere Transcribe 2.0 Nano（450M 端侧语音识别击败旧版 2B）。芯片与算力：MiniMax MFlashKV 把 KV 缓存搬进 NVMe（单价较 HBM 低约 99.4%），天数智芯同期披露 KV Cache 提速 21 倍，昇腾开源软件大会披露 M4×昇腾单 Token KV 容量降 4 倍、昇腾累计发货超百万；高通收购眼动追踪公司见臻，地瓜芯片出货破 1000 万颗。OpenAI 发布新旗舰 GPT-6.3 Astra（原生音视频感知＋可自主工作超一天的持久模式），苹果 HomeView 27.3 首次向 ChatGPT/Claude/Gemini 等六款 AI 助手开屏、彭博曝光 2027 机械臂版桌面机器人；Nothing 首款 AI 原生录音耳机、Meta Muse 登陆欧盟、华硕 128GB 统一内存创 14 国行开售。",

  },

  /* ---------------- 板块一：本周资讯（仅最近一周） ---------------- */
news: [
{
id: "n420", cat: "行业关注事件", source: "IT之家/凤凰科技/C114", date: "2026-12-13",
      title: "昇腾开源软件大会：DeepSeek、Kimi、MiniMax 集体披露昇腾适配成果，单 Token KV 容量降 4 倍",
      summary: "12 月 12 日华为在北京举办 2026 昇腾开源软件大会（主题「AI 新时代 共建新生态」），DeepSeek、Kimi、MiniMax 等头部大模型厂商 12 月 13 日集中披露与昇腾的合作成果（IT 之家/凤凰/C114 多源）：MiniMax M4 联合昇腾创新 MSA2 与 MFlashKV 技术，芯模协同＋算子优化使单 Token 所需 KV 缓存容量下降 4 倍，K3.1 Pro 已在昇腾超节点完成 0Day 推理适配；中电信 Xing4.1-Preview 千亿参数 MoE 针对昇腾超节点深度亲和设计。华为提供数十万张开发板与数万卡社区算力，称将支撑下一代 10T 级模型预训练。",
      detail: "大会：12 月 12 日北京中关村国际创新中心，华为副总裁、计算产品线总裁张熙伟致辞；12 月 13 日合作成果集中披露。\n芯模协同：MiniMax M4×昇腾——MSA2＋MFlashKV 联合创新（KV 缓存搬进 NVMe 的技术本周已另收），芯模协同与算子优化使单 Token 所需 KV 容量下降 4 倍；K3.1 Pro 完成昇腾超节点 0Day 推理适配。\n运营商：中电信 Xing4.1-Preview（千亿参数 MoE）针对昇腾超节点深度亲和设计，后续联合研发更大规模超节点集群。\n生态：MiniMax、科大讯飞、中国联通、中国移动、中国电信等参与开源软件生态共建倡议；昇腾全面拥抱 Triton、PyTorch、vLLM、SGLang、verl 等三方开源社区。\n资源：提供数十万张开发板、数万卡社区算力资源，称支撑下一代 10T 级模型预训练；华为徐直军 12 月 12 日同期披露——昇腾累计发货已超百万，华为全年营收有望首破万亿元。\n端侧视角：「国芯训国模」从口号进入工程账本——单 Token KV 容量降 4 倍直接改写国产算力上跑长上下文的成本公式，KV 缓存正是端侧与边缘设备跑大模型的第一瓶颈；K3.1 Pro 的 0Day 适配意味着国产旗舰模型与国产算力的适配周期从月级压到天级，这条「模型-芯片」协同链路才是 MFlashKV 们持续优化的底座。",
      tags: ["昇腾", "开源生态", "MiniMax", "芯模协同", "国产算力"],
      url: "https://www.ithome.com/1/041/108.htm",
      image: "images/news/n420.jpg",
      imageCap: "2026 昇腾开源软件大会（图源：IT 之家）",
      highlight: true
    },

{
id: "n421", cat: "AI硬件", source: "9to5Google/海外科技媒体", date: "2026-12-12",
      title: "Rokid Color 双目全彩 AI 眼镜上 Kickstarter：4K 拍摄＋手势戒指免语音交互，众筹价 4999 元起",
      summary: "12 月 12 日 Rokid 新品 Rokid Color 登陆 Kickstarter（9to5Google 前瞻＋Technology Org 等多源）：双镜片全彩显示，升级现有 Rokid Glasses 的单眼绿色单色方案；配备 Dolby Audio、4K 拍照与视频、双向实时翻译（字幕上屏）与全彩导航；随附手势戒指——拇指食指搓动即可完成滚动与选择，无需语音或触摸。海外报道众筹价 4999 元人民币起、整机 55 克，官方国内定价与发售日未公布。",
      detail: "发布：Kickstarter 众筹 12 月 12 日上线；9to5Google 12 月 11 日前瞻报道，海外媒体 12 月 13 日跟进价格口径。\n显示：双镜片全彩显示——现有 Rokid Glasses（With Display）为单眼绿色单色、仅能语音操作，Color 版显示与交互全面升级。\n交互：手势戒指——拇指与食指搓动完成滚动/滑动/选择，交互不依赖触摸戒指表面（思路接近 Meta Ray-Ban Display 的神经腕带，区别于 Even Realities G2 的触摸板戒指）；健康功能由戒指传感器承载。\n影像/音频：4K 拍照与视频；Dolby Audio 扬声器；双向实时翻译＋实时字幕上屏；全彩逐向导航。\n价格：海外报道众筹价 4999 元人民币起、整机约 55 克（shattered.io 口径）；国内定价与正式发售日未公布（9to5Google 12 月 11 日口径）。\n端侧视角：Rokid Color 把「显示派」AI 眼镜的交互从语音优先转向手势优先——戒指免语音意味着会议、图书馆等静默场景的可用性大增；与本周雷鸟「夏威夷」全彩光机、三星/谷歌无屏眼镜同框，AI 眼镜超级周把三条路线（全彩光机、双目显示、无屏拍摄）全部摆上桌面；Kickstarter 出海也是国产 AI 眼镜跳出国内价格战、试水全球市场的路径样本。",
      tags: ["Rokid", "全彩显示", "手势戒指", "AI眼镜", "Kickstarter"],
      url: "https://9to5google.com/2026/12/11/rokid-color-glasses-channel-the-best-meta-ray-ban-display-and-even-realities-g2-ideas/",
      image: "images/news/n421.jpg",
      imageCap: "Rokid Color 与手势戒指（图源：9to5Google）",
      highlight: false
    },

{
id: "n414", cat: "AI硬件", source: "IT之家/雷峰网", date: "2026-12-11",
      title: "雷鸟发布第四代全彩光学系统「夏威夷」：0.15cm³ 全球最小量产全彩光引擎，DUV 光刻造波导",
      summary: "12 月 11 日晚雷鸟创新举办 iO 系列技术发布会，发布代号「夏威夷」的第四代彩色光学系统（IT 之家/雷峰网/快科技/凤凰多源）：「萤火光引擎 2.0」把全彩光机体积压至 0.15 立方厘米——号称全球量产最小的彩色光引擎，单块 Micro LED 屏面积较上代缩小约 31.3%、峰值亮度 700 万尼特、6350 PPI；「蓝湖光波导 DUV」首次用深紫外光刻机制造光波导（光刻胶/曝光/显影/刻蚀替代纳米压印），显示区透过率 94%。量产侧光环二号合色机日产能超 200 副、精度 99.7%。",
      detail: "发布：12 月 11 日 19 时 30 分 iO 系列技术发布会，主题「把世界压缩到 0.15cm³」。\n光引擎：萤火光引擎 2.0——全彩光机体积仅 0.15cm³（全球量产最小口径；凤凰评测口径：较上代缩小近 60%）；单块 Micro LED 屏面积较上代缩小约 31.3%、棱镜短边仅 3 毫米、杂光减少 35%；峰值亮度 700 万尼特、6350 PPI、1670 万色、色彩均匀性超 90%、60Hz 刷新、功耗降 36%。\n波导：蓝湖光波导 DUV——首次引入 DUV（深紫外）光刻机执行光刻胶/曝光/显影/刻蚀全流程，替代传统纳米压印工艺，平整性、均匀性更好且提高良率；显示区透过率 94%、非显示区 99%、色差 ΔE 为 2（雷峰网口径）。\n量产：光环二号合色机日产能超 200 副、精度 99.7%；2027 年将投放至少 35 台。\n背景：与出货破 100 万台、C 轮融资同周——「里程碑-融资-技术」三连击；首发该系统的 iO+ 全彩 AI 眼镜同场亮相——整机 45 克、等效 2 米处 32 英寸 1:1 画面、峰值亮度 2200 尼特，支持双目/单目全彩切换（步行双目、骑车单目）与空间景深，星云/摩卡两配色，将于春季正式发布（IT 之家 12 月 11 日 iO+ 亮相报道）。\n端侧视角：0.15cm³ 意味着全彩光机第一次小到能藏进普通镜框——AI 眼镜「显示派」与小米 Pro 代表的「无屏派」同周正面对垒；DUV 光刻入局波导制造是真正的行业变量：把半导体量产工艺带进光学行业，良率与一致性不再靠手调；2027 年至少 35 台合色机的产能规划，就是雷鸟给「全彩普及」开出的时间表。",
      tags: ["雷鸟创新", "全彩光引擎", "光波导", "DUV光刻", "AI眼镜"],
      url: "https://www.ithome.com/1/040/739.htm",
      image: "images/news/n414.jpg",
      imageCap: "雷鸟第四代彩色光学系统（图源：IT 之家）",
      highlight: true
    },

{
id: "n415", cat: "AI硬件", source: "IT之家/快科技", date: "2026-12-11",
      title: "宇树开源机器人技能库 UnitreeRobotSkills：一句话让机器人绘画下棋，免训练调用现成大模型",
      summary: "12 月 11 日宇树在 GitHub 开源机器人技能库 UnitreeRobotSkills（IT 之家/快科技/C114 多源）：每个技能由 SKILL.md 技能文档与配套代码工具构成，首批 10 个技能、8 类任务——绘画、下棋、整理桌面等，全部在 R1-D、R1-7a、G1-D 三类以上本体真机实测通过。技术路线是「无需采集数据、无需训练模型」：技能接入 DeepSeek-Harness、Claude Code、Codex 三种智能体框架，调用 DeepSeek、Qwen、Claude、GPT 等四系列现成大模型执行，官方称更多技能将持续更新。",
      detail: "开源：12 月 11 日宣布，托管于 GitHub（unitreerobotics/unitree_robotskills），Apache-2.0 协议；技能由 SKILL.md 文档与相关代码工具构成，遵循 agentskills.io 开放 Agent Skills 标准。\n技能：发布会口径 10 个技能、8 类任务——绘画、下棋、整理桌面等；官方仓库 12 月 12 日已更新至 16 个技能、14 类任务（新增导航、做三明治、叠衬衫、开窗帘等），持续更新中。\n路线：无需采集数据、无需训练模型——技能接入三种智能体框架（DeepSeek-Harness、Claude Code、Codex），调用 DeepSeek、Qwen、Claude、GPT 四系列现成大模型执行任务。\n本体：R1-D、R1-7a、G1-D 三类以上机器人，每个技能均经宇树真机实测通过。\n端侧视角：技能库把「机器人学会新技能」从「采集数据-训练模型-部署」重构成「写技能文档＋调大模型接口」——大模型当大脑、本体只管执行，与 VLA 训练派的百万级真机数据路线形成正面分流；代价是技能执行依赖云端大模型的时延与网络，绘画、下棋这类低频动作可容忍，整理桌面级别的精细操作要靠端侧模型接管——技能框架开源意味着机器人技能生态第一次可以像软件包一样迭代分发。",
      tags: ["宇树", "UnitreeRobotSkills", "具身智能", "机器人技能", "开源"],
      url: "https://www.ithome.com/1/040/732.htm",
      image: "images/news/n415.jpg",
      imageCap: "UnitreeRobotSkills 技能库（图源：GitHub 仓库）",
      highlight: false
    },

{
id: "n425", cat: "行业关注事件", source: "Bloomberg采访/Ars Technica", date: "2026-12-11",
      title: "亚马逊设备主管确认 2027 年推出便携 AI 设备「for sure」：多形态在规划中，智能眼镜在列",
      summary: "亚马逊设备业务负责人 Panos Panay 接受彭博 Mark Gurman 采访（Ars Technica/Yahoo Finance/MLQ 等多源跟进）：确认亚马逊将从 2027 年起推出新一代便携 AI 设备——「肯定发生」，客户「想要它」；规划包含不止一种形态，智能眼镜在暗示之列，Alexa 将具备无需指令的主动式智能体能力。此前 12 月 10 日他已有同类表态，本次为口径最明确的一次。",
      detail: "表态：Panay 在彭博 Power On 采访中确认——便携 AI 设备 2027 年起推出「for sure」，理由是客户把 Alexa 带出门的需求真实存在。\n形态：不止一种设备形态在规划中（多家转述称「多款」），智能眼镜在暗示范围内；具体品类与款数未官宣（「三款」说法仅见于单一科技博客标题，未获证实）。\n能力：agentic Alexa——无需用户指令即可主动执行的助手能力是这批设备的核心卖点。\n端侧视角：Meta、三星/谷歌、小米、Rokid 已经把 2026 年做成 AI 眼镜超级周，亚马逊是唯一还没下场的大厂——Panay 的「for sure」等于承认掉队后把入场券押在 2027；Alexa 装机量与电商生态是它的两张底牌，「主动式智能体＋随身设备」的组合瞄准的是跳出手机屏的购物入口；2027 年将同时迎来苹果机械臂 HomeView、OpenAI×Jony Ive 首款设备与亚马逊便携线，端侧 AI 硬件的下一个超级年已经在排队。",
      tags: ["亚马逊", "Alexa", "便携AI设备", "2027", "AI眼镜"],
      url: "https://arstechnica.com/gadgets/2026/12/amazon-will-release-mobile-ai-gadgets-in-2027-customers-want-it-panay-says/",
      image: "images/news/n425.jpg",
      imageCap: "亚马逊设备主管 Panos Panay（图源：Ars Technica）",
      highlight: false
    },

{
id: "n416", cat: "大模型厂商", source: "每日经济(韩)/DigitalToday", date: "2026-12-11",
      title: "Kakao 开源端侧全模态模型 Kanana-2-o-1.3B：13 亿参数手机本地看听读，韩语基准胜 8B/9B 对手",
      summary: "12 月 11 日韩国 Kakao 在 Hugging Face 开源自研端侧全模态模型 Kanana-2-o-1.3B（每日经济/DigitalToday/金融新闻三家韩媒报道）：仅 13 亿参数，可在智能手机等算力受限设备本地同时理解文本、图像与音频，全程无需外部服务器。Kakao 自测韩语图像理解 74.1 分——比 Naver 80 亿参数的 HyperCLOVA X Seed Omni 高 13.1 分；韩语音频 65.6 分，超过 Krafton 90 亿参数的 Raon Speech 9B。",
      detail: "发布：12 月 11 日开源上架 Hugging Face；每日经济（mk.co.kr）、DigitalToday、金融新闻三家韩媒同日报道。\n规格：Kanana-2-o-1.3B——13 亿参数端侧全模态（omnimodal）模型，手机本地运行文本/图像/音频三模态推理，无需外联服务器；拍照＋语音提问即可同时理解图像与问题并作答。\n成绩：Kakao 自测基准——韩语图像理解 74.1 分（HyperCLOVA X Seed Omni 8B ＋13.1 分）、韩语音频 65.6 分（Raon Speech 9B ＋0.3 分），均以小胜大。\n自研：从视觉/音频编码器、音频分词器、解码器到语音合成模块全部自研，面向韩语优化的端侧全模态实现（Kakao 统一基座模型性能负责人 Noh Byeong-seok 口径）。\n背景：Kakao 的 Kanana 系列今年 7 月已发布四款轻量模型（1.3B/3B Base 与 Instruct），本次 2-o 为端侧全模态开源续作。\n端侧视角：13 亿参数塞下三模态，卖点不是分数而是「手机本地、无服务器」的架构承诺——照片与音频不出设备、弱网可用、省下服务器推理成本；Kakao Talk 的国民级入口一旦接入，韩国端侧 AI 分发规模一夜起量，与 Naver、Krafton 的「三国杀」把端侧全模态卷进 2B 以下区间。",
      tags: ["Kakao", "Kanana", "端侧全模态", "开源", "韩国AI"],
      url: "https://www.mk.co.kr/en/it/12231852",
      image: "images/news/n416.jpg",
      imageCap: "Kanana-2-o-1.3B（图源：每日经济）",
      highlight: false
    },

{
id: "n419", cat: "大模型厂商", source: "OpenAI公告/The Verge", date: "2026-12-11",
      title: "OpenAI 发布新旗舰 GPT-6.3 Astra：原生音视频感知，持久模式可自主工作超过一天",
      summary: "12 月 11 日 OpenAI 发布 Astra 系新旗舰 GPT-6.3 Astra（官方社区公告＋The Verge/VentureBeat 等多源）：首次原生感知动作与声音——直接理解语音、背景声、画面运动与屏幕事件之间的关联，不依赖转写与单帧截图；持久模式让模型在 Codex 与 Responses API 中独立工作「有时超过一天」自行试错打磨；API 服务提速 25%，Terminal-Bench 4.1 上以约 Claude Fable 5.2 十分之一的成本胜过 Gemini 4 Neon 与 Fable 5.2，定价不变。",
      detail: "发布：12 月 11 日晚官方社区公告，向 ChatGPT Plus/Pro/Business/Edu/Enterprise 滚动推送；API 型号 gpt-6.3-astra。\n感知：首次原生音视频——语音、背景声、画面运动、屏幕事件进入同一上下文，可捕捉转写文本与单帧截图会漏掉的细节（官方公告口径）；音视频理解经 Responses API 与 Agents API 提供。\n持久模式：Codex 与 Responses API 引入——给模型更长的独立工作时间（有时超过一天），自行测试方案并打磨结果；中文财经报道称分析师认为长时间自主试错＋机电仿真能力将加速机器人端侧落地（分析师口径，官方公告未提机器人与端侧部署）。\n效率：API 服务速度快 25%；Terminal-Bench 4.1 胜 Gemini 4 Neon 与 Claude Fable 5.2、每任务成本约为 Fable 的十分之一；定价不变——输入 8 美元/百万 token、缓存 0.4 美元、输出 40 美元；Plus/Pro/Business 用量配额为 GPT-6.2 Astra 的 3 倍。\n端侧视角：原生音视频是给多模态管线「砍中间件」——转写、字幕、抽帧三件套不再是必需品，这对本地多模态智能体是同样的架构启示；持久模式把「一次问答」变成「一段自主工作」，智能体任务粒度从分钟级跳到天级；旗舰能力在提速与降价的双向下，正被压进终端可及的价格带。",
      tags: ["OpenAI", "GPT-6.3", "Astra", "原生多模态", "持久模式"],
      url: "https://community.openai.com/t/introducing-gpt-6-3-astra-with-stronger-coding-native-audio-and-video-understanding-and-persistent-mode/1429732",
      image: "images/news/n419.jpg",
      imageCap: "GPT-6.3 Astra（图源：The Verge）",
      highlight: true
    },

{
id: "n445", cat: "行业关注事件", source: "Fortune独家/凤凰网科技", date: "2026-12-11",
      title: "OpenAI 首款消费级 AI 硬件推迟至 2027 年亮相：Altman 恳请媒体「让我们给你惊喜」",
      summary: "12 月 11 日《财富》杂志独家报道，OpenAI 确认其神秘的首款消费级硬件设备将推迟到 2027 年才揭晓（Fortune/凤凰网科技/腾讯新闻多源）——当天 GPT-6.3 Astra 发布电话会上，CEO Altman 感叹「全新的产品形态并不常见」，并恳请记者不要报道可能出现的泄露。设备由 OpenAI 与前苹果首席设计师 Jony Ive 联合打造，彭博社称可能是无屏幕的家用音箱、外形像冰球，围绕智能体助手 Dots 构建；销售原本就计划在 2027 年开始，推迟的只是「揭晓」环节。",
      detail: "表态：12 月 11 日 Altman 在 GPT-6.3 Astra 发布电话会上称「全新的产品形态并不常见」，请求媒体「请让我们给你惊喜」，并表示「希望如果你们看到泄露——这可能开始发生——不要去写它」。\n合作：2025 年 5 月 OpenAI 收购 Jony Ive 的设计公司 io，当时称「期待明年与你们分享我们的工作」；Ive 担任设备设计负责人，Fortune 7 月 22 日报道称首款设备的设计在 2026 年 7 月前已定稿。\n传闻：彭博社报道可能是无屏幕的家用音箱、外形像冰球，围绕智能体助手 Dots 构建，OpenAI 计划逐步推出一个设备「家族」；官方几乎未透露细节，仅称将带来新的消费体验。\n时间线：2026 年 1 月首席全球事务官 Chris Lehane 对 Axios 表示设备按计划 2026 年亮相；7 月彭博社称仍目标 2026 年揭晓、2027 年发售。\n推迟原因（媒体推测、未获官方证实）：①与苹果的商业秘密诉讼——OpenAI 在 11 月 27 日法庭文件中称，一家供应商因担心失去苹果业务而停止合作，另一家把工作移到夜班；②Dots 策略调整（9 月底面向 Pro 用户推出，12 月初扩展到 Plus 套餐）；③变现压力——CFO 称 12 亿周活用户中 90% 不付费；④首次做硬件缺乏经验。\n端侧视角：2027 端侧硬件超级年又少了一张按时交付的牌——同周 Meta 已把 Muse Charm（299 美元钥匙扣）摆上货架，苹果 2027 四件套、亚马逊便携设备都在排队；OpenAI 的入场券押在与 Ive 合作的「全新形态」上，但供应商因苹果诉讼而却步，说明端侧硬件的壁垒不只是设计，供应链站队才是硬约束。",
      tags: ["OpenAI", "Jony Ive", "消费级硬件", "Dots", "2027"],
      url: "https://fortune.com/2026/12/11/openai-will-not-reveal-hardware-device-in-2026-as-planned-ceo-sam-altman-says-leaks-could-start-to-happen",
      image: "images/news/n445.jpg",
      imageCap: "Sam Altman 与 Jony Ive（图源：Fortune）",
      highlight: false
    },

{
id: "n417", cat: "端侧Agent", source: "智东西/GitHub", date: "2026-12-11",
      title: "北大系创企开源 aiXdecision-4B 决策模型：SWE 决策基准 92.5% 超 GPT-6 Luna，Apache-2.0 附 Claude Code 技能",
      summary: "12 月 11 日北大系创企硅心科技（aiXcoder）开源软件工程决策模型 aiXdecision-4B（智东西报道＋GitHub/Hugging Face 一手验证）：基于 Qwen3.5-4B 底座，在覆盖 20 类软件工程决策任务、4,000 题的 SWE4000 基准上以 92.50% 准确率居 10 款参评模型第一，超过 Jev 1.14 API（91.60%）与 GPT-6 Luna Decisions API（89.38%）；权重上架 Hugging Face，Apache-2.0 协议，同步开源推理代码、评测数据集与 6 个可接入 Claude Code 的技能。",
      detail: "开源：12 月 11 日宣布，GitHub（aixcoder-plugin/aiXdecision-4b）与 Hugging Face（aiXdecision-261115）双上架，Apache-2.0 协议；评测数据集 SWE-DecisionBench 同步开源。\n背景：硅心科技孵化自北京大学软件工程研究所，此前已推出 aiXcoder-7B 编程模型与 aiXapply/aiXcompact/aiXpruner 等 4B 系列。\n评测：SWE4000（4,000 题、20 类任务）92.50% 第一；DecisionBench 公开集（23,900 题）81.32%，领先 Jev 1.14（73.79%）与 GPT-6 Luna Decisions（74.49%）约 7 个百分点；Decision Index 0.4.1（140,178 个请求）67.53 分；同榜 4B 对手含 Karpo、StartLux、Decision 3.0 等。\n定位：承接智能体运行中的高频结构化判断——工具选择、上下文压缩、模型调度、工程规范检查，减少无效调用与 Token 成本；支持 PyTorch 与 vLLM 双后端，可部署在企业自有算力作 IDE 本地轻量助手。\n端侧视角：通用大模型管复杂推理、4B 专用小模型管高频判断的「决策分层」架构正从论文走向工程标配；92.50% 出自自家基准且对比的是 API 闭源模型，数字需第三方复核，但权重与评测集全开源、可复现；与本周联汇 VLX-Decide（决策 97 毫秒）、宇树技能库的「现成大模型＋轻量执行层」同构，「小决策模型」正在成为端侧智能体的新品类。",
      tags: ["aiXdecision", "决策模型", "开源", "Claude Code", "端侧Agent"],
      url: "https://github.com/aixcoder-plugin/aiXdecision-4b",
      image: "images/news/n417.jpg",
      imageCap: "aiXdecision-4B（图源：GitHub 仓库）",
      highlight: false
    },

{
id: "n418", cat: "大模型厂商", source: "IT之家/凤凰科技/新浪科技", date: "2026-12-10",
      title: "微信视觉团队开源全模态向量模型 WeMM-Embedding-Omni：0.9B-35B-A3B 五档，「搜声音找视频」",
      summary: "微信视觉团队开源全模态嵌入模型系列 WeMM-Embedding-Omni（12 月 9 日技术报告、10 日上架 GitHub 与 Hugging Face，IT 之家/凤凰/新浪多源）：把文本、图像、视觉文档、音频、视频映射进同一向量空间，共 0.9B 到 35B-A3B 五个尺寸；视频可连同音轨一起编码——输出向量同时含画面与声音信息，可用文字「搜声音找视频」。35B-A3B 版 MMEB-v3 得 65.4 分超过此前所有模型，最小 0.9B 版 MMEB 58.1，Apache-2.0 协议。",
      detail: "发布：12 月 9 日发布技术报告（arXiv 2612.15097），12 月 10 日上线 GitHub（Tencent/WeMM-Embedding）与 Hugging Face；IT 之家/凤凰/新浪 12 月 11 日报道。\n能力：统一向量空间覆盖文本/图像/视觉文档/音频/视频五态；音频波形转 Log-Mel 频谱图经 Whisper 编码器按窗切分、线性投影入主干——每个视频帧旁都有那一刻的声音 token，实现音画联合编码与「搜声音找视频」。\n评测：35B-A3B（MoE 结构）MMEB-v3 65.4 分、官方称明显超过此前所有模型；0.9B 版 MMEB 58.1、音频与音视频基准 MAEB 59.7／MVEB 63.2／MVEB-TV 62.1——整个系列较现有基线高近 10 分。\n协议：权重与微信所写代码 Apache-2.0，第三方组件保留原许可；输出向量维度可调。\n前代：WeMM-Embedding（9 月开源）只处理图像/视频/文字，Omni 版新增音频与音画联合。\n端侧视角：0.9B 档把「全模态检索」压进手机与可穿戴的算力预算内——嵌入模型是端侧记忆检索（RAG、个人知识库）的底座件，音画联合编码让眼镜、车载这类天然带麦克风的多模态终端第一次能按声音搜内容；五档尺寸同时覆盖云与端，腾讯把「向量层」做成了可整体移植的组件。",
      tags: ["微信", "WeMM-Embedding-Omni", "全模态", "向量模型", "开源"],
      url: "https://www.ithome.com/1/040/675.htm",
      image: "images/news/n418.jpg",
      imageCap: "WeMM-Embedding-Omni（图源：GitHub 仓库）",
      highlight: false
    },

{
id: "n422", cat: "AI硬件", source: "MacRumors/9to5Mac/PCMag", date: "2026-12-10",
      title: "苹果 HomeView 27.3 更新：首次向第三方 AI 助手开屏，ChatGPT/Claude/Gemini/Grok 六款上桌",
      summary: "12 月 10 日苹果智能家居显示屏 HomeView 推送 27.3 系统更新（MacRumors/9to5Mac/PCMag/The Next Web 四源）：发售以来的首次功能大更新，第一次支持运行第三方 AI 助手应用——ChatGPT、Claude、Copilot、Gemini、Grok 与 Perplexity 六款齐上；另新增声景（Soundscapes）应用与门锁 Bug 修复，更新需配对运行 iOS 27.3 的 iPhone。",
      detail: "更新：HomeView 27.3 于 12 月 10 日推送，是这款 11 月发售的智能显示屏首个功能更新（The Next Web 口径）。\nAI 应用：首次开放第三方 AI 助手——ChatGPT（OpenAI）、Claude（Anthropic）、Copilot（微软）、Gemini（谷歌）、Grok（xAI）、Perplexity 六款；此前 HomeView 仅内置 Siri。\n其他：新增 Soundscapes 声景应用；修复门锁相关 Bug；需配对 iOS 27.3 的 iPhone。\n背景：彭博 12 月 8 日爆料苹果 2027 年机械臂版桌面机器人 J595——HomeView 是其前代形态，第三方 AI 上屏意味着苹果在为「桌面 AI 设备」铺应用生态。\n端侧视角：苹果给桌面设备开 AI 应用商店的动作，比机器人爆料更能说明方向——Siri 独占时代结束，苹果硬件第一次同时容纳六家大模型厂商同屏竞争；智能显示屏正从「音箱带屏」进化为「家庭端侧 AI 入口」，配合 2027 机械臂规划，桌面端侧 AI 的形态之争已在你家厨房台面上预演。",
      tags: ["苹果", "HomeView", "AI应用", "智能家居", "桌面AI"],
      url: "https://9to5mac.com/2026/12/10/homeview-adds-chatgpt-claude-gemini-more-with-new-update",
      image: "images/news/n422.jpg",
      imageCap: "HomeView 27.3（图源：9to5Mac）",
      highlight: false
    },

{
id: "n410", cat: "手机厂商", source: "IT之家/凤凰科技", date: "2026-12-10",
      title: "小米 18 发布：2nm 骁龙 8 至尊版六代＋徕卡双 2 亿像素，5499 元起（国补 4999 元）",
      summary: "12 月 10 日晚小米发布 2026 年度收官之作小米 18（IT 之家/凤凰科技/网易科技多源）：首发第六代骁龙 8 至尊版（2nm GAA，CPU 主频 5GHz，GPU 性能＋35%／功耗－40%，NPU 推理性能＋80%）；6.4 英寸超级像素屏（4000nits、0.99mm 四等边）；徕卡 2 亿主摄＋2 亿潜望长焦双大底；7250mAh 金沙江电池（硅碳 28%、928Wh/L）。12GB+256GB 定价 5499 元、国补后 4999 元，高配至 16GB+1TB 7499 元。",
      detail: "发布：12 月 10 日 19 时发布会当场，IT 之家 19:40 快讯、凤凰/网易多源跟进。\n性能：第六代骁龙 8 至尊版（8E6）——2nm GAA 工艺、CPU 主频 5GHz、GPU 性能＋35% 且功耗－40%、NPU 推理性能＋80%、综合算力提升 15%。\n屏幕：6.4 英寸超级像素屏——全 RGB 无损排列、M11 发光材料、4000nits 峰值亮度、LTPO 1-120Hz、0.99mm 极窄四等边。\n影像：徕卡 2 亿像素主摄（1/1.28 英寸）＋徕卡 2 亿像素潜望长焦（1/1.56 英寸、原生 75mm、3.2 倍光学）＋5000 万超广角；传奇一瞬影像大模型、AI 光影重塑人像、35mm/75mm 镜头模拟。\n续航：7250mAh 金沙江电池——硅碳含量 28%、能量密度 928Wh/L、DOU 18.5 小时、2000 次循环后容量≥80%。\n定价：12+256GB 5499 元（国补 4999 元）；12+512GB 5999 元（首销 5799 元、首销＋国补 5299 元）；16+512GB 6499 元（首销 6299 元）；16+1TB 7499 元。\n热度：首销当晚白色大内存版本在官网、京东、天猫线上平台现货售罄，线下部分店铺仅剩少量现货（快科技口径）。\n其他：7514 超宽频赛博马达、49 个 4G/5G 频段、星辰通信覆盖 210＋国家和地区、AirPods 互联。\n端侧视角：NPU 推理性能＋80% 是本机最「端侧」的数字——旗舰 SoC 的军备竞赛正从 GPU 帧率转向 NPU 吞吐，为下一波本地多模态智能体留算力余量；4999 元国补价把 2nm 旗舰拉到「水桶机」价位段，超级小爱等端侧智能体的载体普及速度会跟着放量。",
      tags: ["小米18", "骁龙8至尊版", "2nm", "徕卡影像", "NPU"],
      url: "https://www.ithome.com/1/040/111.htm",
      image: "images/news/n410.jpg",
      imageCap: "小米 18 发布会（图源：IT 之家）",
      highlight: true
    },

{
id: "n411", cat: "AI硬件", source: "IT之家/快科技", date: "2026-12-10",
      title: "小米 AI 眼镜 Pro 发布：眼动追踪「见你所见」＋金融级虹膜支付，国补价 2379 元",
      summary: "12 月 10 日晚小米 AI 眼镜 Pro 随小米 18 同场发布（IT 之家现场报道，快科技预稿同口径）：延续无屏「拍摄＋语音」形态，新增精准眼动追踪——鼻托内藏红外灯与微型高速镜头，1 米视距识别误差小于 1.5°，可围绕视线所及内容作答；1/2.76 英寸大底传感器进光量提升 69%、支持 4K 全场景录制与 AI 自适应防抖；具备金融级虹膜支付能力（雷军演示报道口径：支付宝支持 AI 付）。建议零售价 2799 元、首发国补价 2379.15 元，16 小时综合续航。",
      detail: "发布：12 月 10 日发布会同场亮相，IT 之家 19:52 现场快讯（正文即含眼动追踪全套细节）；快科技发布会前预稿同口径。\n眼动追踪：鼻托内 2 颗红外灯＋2 颗微型高速相机，1 米视距识别误差＜1.5°——「见你所见」，AI 可对视线所及内容直接作答。\n影像：1/2.76 英寸大底传感器、进光量较前代提升 69%；4K 全场景录制、AI 自适应防抖、动态照片、120 帧慢动作、延时录制，定位「第一人称 Vlog 相机」。\n平台：高通 12 月 11 日官宣口径坐实——搭载第一代骁龙 AR1+ 平台，支持端侧模型运行（与三星/谷歌眼镜同平台系）。\n支付：具备金融级虹膜支付能力；雷军演示报道口径——支付宝确认支持 AI 付功能。\n交互：持续环境感知（无需频繁唤醒）、实时菜单翻译；内置小米全生态控制中心，一句话控制生态设备。\n设计/续航：D 型方框＋半圆小框双尺寸，经典黑/钢琴黑/透明棕三色；钛合金 12° 外翻转轴、4mm 纤薄耳桥；16 小时综合续航；杜比音效。\n定价：建议零售 2799 元、首发国补价 2379.15 元、以旧换新另补至高 100 元，限时赠 Xiaomi Tag BLE 版。\n端侧视角：眼动追踪把 AI 眼镜的交互从「说」升级到「看」——1.5° 的视线精度意味着眼镜第一次知道你在看什么，配合虹膜支付形成「看—验—付」闭环；2379 元国补价把带眼动追踪的 AI 眼镜打进两千元档，与同日开售的三星/谷歌眼镜（395 美元起）正面对垒，AI 眼镜超级周进入兑现阶段。",
      tags: ["小米AI眼镜Pro", "眼动追踪", "虹膜支付", "4K录制", "AI眼镜"],
      url: "https://www.ithome.com/1/040/115.htm",
      image: "images/news/n411.jpg",
      imageCap: "小米 AI 眼镜 Pro（图源：IT 之家）",
      highlight: false
    },

{
id: "n412", cat: "AI硬件", source: "三星官方/韩联社", date: "2026-12-10",
      title: "三星×谷歌 Intelligent Eyewear 今日韩美开售：Gemini 上镜、395 美元起，预售曾数小时售罄",
      summary: "12 月 10 日三星首款 AI 智能眼镜 Intelligent Eyewear 在韩国与美国正式开售（三星官方 Newsroom/谷歌官方博客/韩联社/凤凰多源）：无屏设计约 41 克，内置谷歌 Gemini——实时翻译、导航、会议摘要；骁龙 AR1 平台、1200 万像素摄像头、64GB 存储、续航约 9 小时，GENTLE MONSTER 与 WARBY PARKER 联合设计 30 款镜框。美国 395 美元起（联名款 449-489 美元）、韩国 65 万韩元起（低于 Meta 眼镜约 4 万韩元）；11 月 12 日预售数小时即售罄。",
      detail: "开售：12 月 10 日韩国率先、美国随后（三星官方 Newsroom 与谷歌官方博客公告；韩联社/凤凰/搜狐多源报道）。\n形态：无显示屏设计、整机约 41 克；1200 万像素前置摄像头＋多麦克风＋立体声扬声器；骁龙 AR1 平台、64GB 存储、续航约 9 小时。\nAI：首发搭载 Android XR、内置谷歌 Gemini——实时翻译、导航、会议摘要、视觉问答。\n设计/渠道：GENTLE MONSTER 与 WARBY PARKER 联合设计，首批 30 款镜框；韩国仅 Gentle Monster 系列、美国两个系列齐上；线上经谷歌 glasses.google 与指定门店销售。\n兼容：开售次日报道坐实——可连接 iPhone（需 6GB 以上运行内存的机型）与多款安卓机型（快科技/超能网 12 月 11 日开售上手口径）。\n定价：美国 395 美元起、Gentle Monster 联名 449-489 美元；韩国 65 万-70 万韩元（约 3257 元起），比 Meta AI 眼镜（69 万韩元起）便宜约 4 万韩元。\n热度：11 月 12 日开启预售、数小时即售罄。\n端侧视角：这是「安卓阵营的 Meta 眼镜」正式上货架——Gemini 4 Live/Live Translate（50 期已收）为首发专门提速，谷歌用「云端旗舰模型＋近端低延迟交互」的组合对抗 Meta 的规模化；眼镜侧的实时翻译在无网环境仍是难点，骁龙 AR1 的本地唤醒＋端侧小模型分工是实际架构；对国内厂商，41 克/9 小时/395 美元三个数字就是下一轮对标的及格线。",
      tags: ["三星", "Intelligent Eyewear", "谷歌Gemini", "AI眼镜", "Android XR"],
      url: "https://news.samsung.com/global/samsung-announces-december-release-for-intelligent-eyewear-bringing-a-smarter-way-to-see-the-world",
      image: "images/news/n412.jpg",
      imageCap: "三星 Intelligent Eyewear（图源：三星官方 Newsroom）",
      highlight: true
    },

{
id: "n413", cat: "大模型厂商", source: "IT之家/创业邦", date: "2026-12-09",
      title: "小米公开首个循环大模型 MiMiMo：7000 亿参数仅增 0.74% 参数实现 38% 深度扩展效果",
      summary: "12 月 9-10 日小米大模型团队（罗福莉带队）公开首个自研循环大模型 MiMiMo（IT 之家/创业邦/东方财富多源）：首次把循环语言模型扩展到 7000 亿（700B）参数规模，基于自研 HySparse2 混合稀疏架构——部分网络层循环执行、复用参数，仅增加 0.74% 参数量即可实现深度扩展方案 38% 参数量的效果。这是小米 MiMo-V3 开源版发布前投放的基础研究成果，参数效率路线直接面向更高效推理与端侧部署方向。",
      detail: "公开：12 月 9-10 日公开（创业邦/搜狐 12 月 9 日、IT 之家/东方财富 12 月 10 日报道）。\n架构：循环语言模型（Loop/Recurrent LM）＋自研 HySparse2 混合稀疏架构——部分网络层循环执行、两次执行共享部分参数，首次扩展到约 7000 亿（700B）参数的 MoE（混合专家）语言模型。\n效率：仅增加 0.74% 参数量，即实现「深度扩展」方案需要 38% 参数量才能达到的效果。\n定位：罗福莉团队基础研究成果，MiMo-V3 开源版发布前的系列投放之一；罗福莉曾主导 MiMo-V2/V2.5/V3 与「You Only RL Once」方法论，MiMo 曾登顶全球开源榜。\n端侧视角：循环复用层是「用深度换参数」的效率路线——与商汤 Loop-9B 的循环深度架构同族，但小米把它推到了 700B 云端尺度验证；同样的机制反向缩小就是端侧的「小模型跑出深思考」，若 MiMo-V3 系列继承该架构，小米手机上的端侧智能体（超级小爱）会是最直接的落地对象。",
      tags: ["小米", "MiMiMo", "循环大模型", "参数效率", "罗福莉"],
      url: "https://www.ithome.com/1/039/535.htm",
      image: "images/news/n413.jpg",
      imageCap: "小米 MiMiMo 循环大模型（图源：IT 之家）",
      highlight: false
    },

{
id: "n404", cat: "AI硬件", source: "快科技/京东", date: "2026-12-09",
      title: "华硕 ProArt 创14 RTX Spark 国行开启预约：128GB 版 38999 元（国补后 37499 元），12 月 11 日开售",
      summary: "12 月 9 日华硕 ProArt 创14 RTX Spark 国行开启预约（快科技/新浪科技/凤凰科技，京东预约人数超 4400），12 月 11 日京东首发开售：搭载英伟达 RTX Spark N1X（6144 个 Blackwell 架构 RTX 核心＋20 核 Grace CPU，FP4 端侧 AI 算力最高 1 PFLOP），至高 128GB 9400MT/s 统一内存＋1TB PCIe 4.0 SSD，主打本地运行约 1200 亿参数大模型；128GB/1TB 版定价 38999 元，部分地区可领 1500 元国补、到手 37499 元。该机 10 月海外首发（10 月 16 日开售口径），本次为国行定档定价。",
      detail: "预约：12 月 9 日开启京东预约、12 月 11 日开售（京东首发）；京东预约超 4481 人。\n定价：128GB/1TB 版 38999 元，部分地区可领 1500 元国补、到手 37499 元，晒单另返 100 元 E 卡（京东页面/什么值得买口径，快科技正文未含价格）；32GB/1TB 版价格未完全公开。\n规格：RTX Spark N1X——6144 个 Blackwell RTX GPU 核心与 20 核 Grace CPU 封装，FP4 AI 算力最高 1 PFLOP；至高 128GB 9400MT/s 统一内存、1TB PCIe 4.0 SSD；「可运行 1200 亿参数大模型」为多家媒体转述口径。\n屏幕/机身：14 英寸 2.8K 120Hz Lumina Pro OLED 触控屏（100% P3 色域、色准 ΔE＜1、AR 抗反射涂层、十点触控）；厚 13.9mm、重约 1.48kg；冰锋 Pro 散热（双风扇三热管、80W TDP）、90Wh 电池。\n端侧视角：38999 元买 128GB 统一内存——国行定价首次把「本地跑千亿参数模型」明码标价；RTX Spark 平台机型进入国内货架后，本地大模型硬件的竞争单位从 NPU TOPS 转向内存容量（10 月发布时口径）；12 月 11 日开售后的第三方本地模型实测是下一个观察点。",
      tags: ["华硕", "RTX Spark", "AI PC", "统一内存", "国行定价"],
      url: "https://news.mydrivers.com/1/1172/1172096.htm",
      image: "images/news/n404.jpg",
      imageCap: "华硕 ProArt 创14 RTX Spark（图源：快科技）",
      highlight: false
    },

{
id: "n405", cat: "AI硬件", source: "IT之家/TechCrunch", date: "2026-12-08",
      title: "Nothing 发布首款 AI 原生设备 Ear (note) 录音耳机：199 美元，充电盒可连续录音 28 小时",
      summary: "12 月 8 日 Nothing 发布旗下首款「AI 原生设备」Ear (note) 录音耳机（IT 之家/TechCrunch/Android Authority 多源）：售价 199 美元（英国 179 英镑），11mm 动圈＋LDAC、具备降噪能力；铝合金充电盒内置「超级麦克风」可 5 米远场拾音、机身 512MB 存储约 53 小时录音、单次充电连续录音 28 小时，盒身「对话」「录音」两枚实体按键、可作外接麦克风。配套 Essential 应用（iOS/安卓/Mac/网页）提供录音转写、会议摘要与待办提取，经 MCP（模型上下文协议）可把会议上下文接入 AI 助手。",
      detail: "发布：12 月 8 日发布、12 月 9 日中文报道；199 美元／179 英镑（约合 1329 元）。\n硬件：11mm 动圈单元、LDAC 高清编码、具备降噪能力（媒体口径，官方未标 ANC 级别）；铝合金方形充电盒（复古录音机造型）带「对话」「录音」实体按键；盒内 512MB 存储最多约 53 小时录音；超级麦克风最远 5 米拾音；录音时指示灯提示、录通话播放提示音告知参与者（无技术手段阻止未经同意录制）。\nAI：Essential 应用（iOS/Android/Mac/网页）——录音转写为可搜索文字、6 种摘要模板＋自定义、自动生成待办；为 Essential 接入 MCP（模型上下文协议），可把会议上下文接入 AI 助手；与笔记应用 Granola 合作同步线下会议转录。\n订阅：每月 300 分钟免费转写；69.99 美元/年（每月 1200 分钟）或 149.99 美元/年无限转写；硬件＋无限转录套装 249 美元（首发赠 12 个月）。\n定位：CEO 裴宗（Carl Pei）称面向专业消费者，「利用人们已在使用的现有形态」。\n端侧视角：收音与存储全部在充电盒本地完成、转写经订阅服务——AI 原生硬件「端收云算」的分工样本；独立录音按键＋实体提示灯是对录音隐私合规的设计回应；Nothing 的 Essential 生态由手机延展到穿戴配件，「AI 原生设备矩阵」开始成形。",
      tags: ["Nothing", "Ear note", "AI耳机", "录音转写", "Essential"],
      url: "https://www.ithome.com/1/038/957.htm",
      image: "images/news/n405.jpg",
      imageCap: "Nothing Ear (note) 录音耳机（图源：IT 之家）",
      highlight: false
    },

{
id: "n406", cat: "AI硬件", source: "彭博社（多源转述）", date: "2026-12-08",
      title: "彭博：苹果加码推进机械臂版 HomeView——9 英寸屏置于机械臂末端，力争 2027 年上架",
      summary: "12 月 8 日彭博社记者古尔曼报道（Macworld/Seeking Alpha 当日转述，国内 15 家以上媒体跟进）：苹果正加码推进机械臂版 HomeView 家用设备——屏幕升级至约 9 英寸（现款 7 英寸）、置于可转动的机械臂末端并配更大底座，力争 2027 年内上架，最早有望在明年 6 月 WWDC 亮相（苹果尚未做最终决定）；设备可转向正在对话的人、或把摄像头转向需要观察的对象，以拟人化 Siri 为交互核心；现款 HomeView 已缺货至明年 1 月。10 月爆料曾给出 J595 代号、约 1000 美元定价与 HomeView Max 命名（本轮报道未重申）。注意：为爆料口径，未经苹果官方确认。",
      detail: "消息源：彭博社马克·古尔曼（Mark Gurman）12 月 8 日报道（Macworld/Seeking Alpha 当日转述，国内 15 家以上媒体跟进）。\n12 月 8 日口径：屏幕升级至约 9 英寸（现款为 7 英寸）、置于机械臂末端＋更大底座；力争 2027 年内上架，最早有望 WWDC 6 月亮相（尚未定案）；可转向正在对话的人、或把摄像头转向需要「看」的对象；拟人化 Siri 为交互核心；现款 HomeView 缺货已排至明年 1 月。\n10 月爆料口径（本轮未重申，供背景）：代号 J595；命名或为 HomeView Max／HomeView Pro；售价传闻约 1000 美元；古尔曼当时提示可能延期至 2028 年；现款 10 月 13 日发布、299 美元。\n端侧视角：苹果 AI 硬件版图从手表、音箱向「会动的家庭中枢」扩展——与谷歌 Home、亚马逊阵营的竞争从智能音箱转向机器人形态；机械臂意味着端侧实时感知＋运动控制的工程量级远超音箱，拟人化 Siri 大概率沿用本地唤醒＋云端推理的端云协同架构；对国内具身厂商而言，苹果入局会把「家庭桌面机器人」品类正式抬上牌桌。",
      tags: ["苹果", "桌面机器人", "HomeView Max", "机械臂", "彭博爆料"],
      url: "https://www.macworld.com/article/3309107/apple-reportedly-rushing-to-ship-its-homeview-robot-in-2027.html",
      image: "images/news/n406.jpg",
      imageCap: "苹果机械臂 HomeView 概念渲染（图源：Macworld）",
      highlight: true
    },

{
id: "n407", cat: "大模型厂商", source: "量子位/36氪", date: "2026-12-08",
      title: "联汇开源端侧决策模型 VLX-Decide-1.0：27B/2B 双版本，决策延迟从 2 秒压至 97 毫秒",
      summary: "12 月 8 日端侧多模态公司联汇（OmAI）发布并开源面向物理 AI 的决策模型 VLX-Decide-1.0（量子位首报·厂商供稿口径、36氪全规格跟进）：27B 与 2B 双版本上架 HuggingFace 与 GitHub。官方口径 MADI 基准 85.9 分超过 Gemini 3.8 Flash（70.4）与 Jev 1.14（64.8），Decision Index 文本评测 75.1 分登顶；「直接打分」机制单次前向计算即输出最优解，把端侧决策延迟从 2000 毫秒以上压降至 97 毫秒；与 VLX-Flow/Seek/Go/VR 组成从感知到行动的五模型闭环。",
      detail: "发布：12 月 8 日发布开源（量子位当日报道·厂商供稿授权转载口径、36氪 16 时 28 分全规格）；27B/2B 双版本上架 HuggingFace 与 GitHub（om-ai-lab/VLX-Decide，仓库已验证；协议为自定义 OmAI Model License v1.0，非标准开源协议）。\n评测（厂商自报口径，未经第三方独立验证）：MADI 基准 85.9——超 Gemini 3.8 Flash 的 70.4 与 Jev 1.14 的 64.8（2B 版 80.35）；Decision Index 文本评测 75.1 分登顶。\n机制：「直接打分」——单次前向计算直接输出最优解，端侧决策延迟从 2000 毫秒以上降至 97 毫秒；MoR 混合决策机制＋RSI 递归自我改进体系。\n生态：与 VLX-Flow（持续理解）、Seek（精准定位）、Go（快速行动）、VR（深入推理）构成「感知、定位 → 决策、行动」闭环；应用场景覆盖机器狗、机器人、无人机、监控摄像头与 AI PC。\n端侧视角：具身智能的「大脑」叙事里决策层最缺开源选项——把「多步推理」压成「一次打分」，97 毫秒是能在机器人控制器上实时跑的量级；2B 版本若被本体厂商在真机验证，「感知-决策-行动」的端侧全栈拼图再齐一块。",
      tags: ["VLX-Decide", "联汇OmAI", "端侧决策", "物理AI", "开源"],
      url: "https://www.qbitai.com/2026/12/515914.html",
      image: "images/news/n407.jpg",
      imageCap: "VLX-Decide 开源仓库（图源：GitHub）",
      highlight: false
    },

{
id: "n408", cat: "AI硬件", source: "VR陀螺/美通社", date: "2026-12-08",
      title: "光波导厂商莫界科技累计融资 10 亿元：树脂光波导把可量产有显 AI 眼镜做到 25 克",
      summary: "12 月 8 日消息（VR陀螺转述投资界/美通社官方通稿多源）：光波导厂商莫界科技相继完成 A 轮、B 轮融资，累计金额 10 亿元人民币——最新一轮投资方含芜湖、南京国资平台与联想创投。其全贴合树脂衍射光波导（全球首创口径）支撑的新一代可量产有显 AI 眼镜整机仅 25 克；树脂晶圆折射率 12 月口径已达 1.8（7 月官方稿时为 1.74），每片波导约 2.6 克、12 英寸晶圆单片可切割 15 片以上，专利申请超 1000 项。",
      detail: "融资：A 轮＋B 轮累计 10 亿元人民币（VR陀螺 12 月 8 日转述投资界）；最新一轮投资方含芜湖、南京国资平台与联想创投，A 轮投资方另含毅达资本、德同资本、招银国际、长石资本及芜湖、珠海国资平台。\n技术（12 月口径）：全贴合树脂衍射光波导（全球首创口径）——树脂晶圆折射率已达 1.8（7 月官方通稿时为 1.74）；每片波导约 2.6 克；12 英寸树脂晶圆单片可切割 15 片以上波导。7 月官方通稿另称：厚度较传统方案减 40% 以上、透光率 98%（改善彩虹纹与背反射）。\n轻量化：新一代可量产有显 AI 眼镜整机仅 25 克；12 月 3 日深圳智能穿戴新品活动上「整机小于 40 克」的展机方案亦采用其波导。\n迭代与生态：树脂衍射光波导迭代超 60 代、MicroLED 光引擎至第 8 代；专利申请超 1000 项；合作伙伴含 OPPO、联想、中兴、软银、传音；创始人王兆民预计未来三年树脂光波导在消费级市场替代玻璃方案 90% 以上份额。\n端侧视角：有显 AI 眼镜的「重量墙」卡在光学——玻璃光波导良率与重量难两全，树脂路线把 25 克做成行业坐标；国资＋联想创投入局，说明光波导正被视为 AI 眼镜产业链里「屏幕级」的核心部件；对小米、雷鸟、三星的 12 月新品潮而言，国产树脂波导是差异化的供应链底牌。",
      tags: ["莫界科技", "树脂光波导", "AI眼镜", "轻量化", "融资"],
      url: "https://www.vrtuoluo.cn/546651.html",
      image: "images/news/n408.jpg",
      imageCap: "莫界科技树脂光波导方案（图源：美通社）",
      highlight: false
    },

{
id: "n401", cat: "AI硬件", source: "新京报/雷峰网", date: "2026-12-08",
      title: "雷鸟创新完成数亿元 C 轮融资：智能眼镜出货破 100 万台，全球第二家、中国首家",
      summary: "12 月 8 日雷鸟创新宣布完成数亿元 C 轮融资（新京报/雷峰网/亿邦动力多源）：新增投资方德礼高（DE RIGO）、广发信德、香江智景，长飞基金、联通创新、TCL 等既有股东超额追投。据 Omdia 数据，截至 2026 年第三季度雷鸟智能眼镜出货量突破 100 万台——继 Meta 之后全球第二家、首家达成该里程碑的中国智能眼镜品牌；12 月 11 日将发布第四代全彩显示技术。",
      detail: "融资：C 轮数亿元（12 月 8 日官宣）；新增德礼高（DE RIGO）、广发信德、香江智景；长飞基金、联通创新、金雨茂物、燕创资本、野草创投、鼎兴量子、英诺天使、容亿投资、TCL 等老股东超额追投。\n出货：Omdia 口径，截至 2026 年第三季度智能眼镜出货突破 100 万台；全球第二家（继 Meta 之后）、中国首家。\n协同：与德礼高在技术创新、时尚设计、高端品牌运营及全球渠道方面协同。\n前瞻：12 月 11 日发布第四代全彩显示技术。\n端侧视角：AI 眼镜品类第一次出现「中国品牌百万台」——Meta 之外的第二极成形；德礼高这类传统眼镜巨头注资，意味着 AI 眼镜正被光学行业接纳为「下一代眼镜」而非数码配件；与 12 月 10 日小米/谷歌三星的新品潮连成 AI 眼镜超级周。",
      tags: ["雷鸟创新", "AI眼镜", "C轮融资", "出货百万台", "Omdia"],
      url: "https://www.leiphone.com/category/weiwu/yrMhEwjMVE9taYIz.html",
      image: "images/news/n401.jpg",
      imageCap: "雷鸟创新 C 轮融资（图源：雷峰网）",
      highlight: false
    },

{
id: "n402", cat: "端侧Agent", source: "IT之家/搜狐科技", date: "2026-12-08",
      title: "微软开源端侧 GUI 智能体模型 Sico-GUI：基于千问 3.5 底座，0.8B-9B 四档可自主操作安卓应用",
      summary: "12 月 8 日中文多源报道（微软 12 月 4 日开源，IT 之家/搜狐科技）：端侧 GUI 智能体模型 Sico-GUI（Self-Improving Controller for Interfaces）基于阿里千问 3.5 底座、提供 0.8B／2B／4B／9B 四个版本（旗舰 9B），以 MIT 协议开源。模型通过截图＋文本指令＋ADB 模拟点击操作安卓应用、全程无需人工干预；「经验自循环」机制让成功轨迹自动入库、失败操作生成补丁训练任务。AndroidWorld 基准（20 款应用、116 项任务）7 轮迭代后 9B 成功率从 45.4% 升至 61.5%、2B 版从 12.1% 升至 41.1%——报道称 20 亿参数档旧安卓设备即可承载。注意：全部测试在虚拟沙箱完成、尚未接入真机（如实标注）。",
      detail: "开源：12 月 4 日开源、12 月 8 日中文多源报道；MIT 协议（需遵守千问 3.5 授权条款）。\n规格：基于阿里千问 3.5 底座，0.8B／2B／4B／9B 四版本，旗舰 Sico-GUI-9B。\n机制：截图＋文本指令＋ADB 模拟点击操作安卓应用；经验自循环——成功轨迹自动入库、失败操作生成补丁训练任务，数据与模型共同进化。\n评测（报道口径）：AndroidWorld（20 款应用、116 项任务）7 轮迭代，9B 成功率 45.4%→61.5%、2B 12.1%→41.1%；20 亿参数档旧安卓设备/平板/工控终端可承载。\n边界：测试均在 AndroidWorld 虚拟沙箱完成、尚未接入真机，官方建议人工监控下部署（如实标注）。\n端侧视角：微软给 GUI 智能体选了千问底座而不是自家模型，等于承认「小参数量开放权重」是端侧 Agent 的最优起点；经验自循环把「越用越准」做进了开源权重——若 2B 档真能在旧安卓上跑起来，手机自动化入口会从厂商专属走向通用开源。",
      tags: ["微软", "Sico-GUI", "GUI智能体", "千问3.5", "开源"],
      url: "https://www.sohu.com/a/1111786818_122066679",
      image: "images/news/n402.jpg",
      imageCap: "微软 Sico-GUI 架构（图源：Orcarouter）",
      highlight: false
    },

{
id: "n403", cat: "大模型厂商", source: "IT之家/中国闪存市场", date: "2026-12-08",
      title: "MiniMax 开源 MFlashKV：GPU 直读 NVMe 固态的 KV 缓存引擎，存储单价较 HBM 低约 99.4%",
      summary: "12 月 8 日 MiniMax 开源面向 NVMe SSD 的高性能 KV 缓存 I/O 引擎 MFlashKV（IT 之家/中国闪存市场/C114 多源；MIT 协议、配套论文）：加速器（GPU/NPU）不经 CPU、直接对远端 NVMe SSD 中的 KV Block 发起异步读写；利用 MSA2 稀疏注意力提前两层选出所需 KV 块，SSD 读取与模型计算重叠，高并发下可追平 HBM 显存方案。KV 缓存存储介质单价较 HBM 降低约 99.4%（每 GB 成本：HBM 约 220 美元、DRAM 约 10-34 美元、SSD 约 1.25 美元）；已适配华为昇腾 950DT 与国产 SSD，是 M4 大模型的关键加速基础组件。",
      detail: "开源：12 月 8 日开源并多源报道；MIT 协议；配套论文由 MiniMax 与北京高校合作发表。\n机制：GPU/NPU 绕过 CPU 直接异步读写远端 NVMe SSD 中的 KV Block；MSA2 稀疏注意力提前两层选出所需 KV 块，SSD 读取与模型计算重叠进行。\n性能：高并发测试中追平 HBM 显存方案。\n成本：KV 缓存介质单价较 HBM 降约 99.4%——每 GB 约 HBM 220 美元／DRAM 10-34 美元／SSD 1.25 美元。\n适配：华为昇腾 950DT＋国产 SSD；M4 的关键加速基础组件。\n呼应：同日国产 GPU 厂商天数智芯亦披露用 NVMe SSD 缓存 KV Cache、提速超 21 倍（快科技/新浪口径）——「KV 缓存下放存储」正从单点工程变成行业路线；昇腾大会（12 月 12 日）进一步披露 M4×昇腾芯模协同使单 Token KV 容量再降 4 倍。\n端侧视角：KV 缓存是长上下文最吃显存的部分——把它挪到 SSD 且不牺牲吞吐，等于把「本地跑大模型的内存账」重算了一遍；M4「降低 HBM 依赖」的架构叙事这次给了开源实现，1.25 美元/GB 的存储单价对端侧工作站与车端都是实打实的成本曲线；下一个看点是 llama.cpp/MLX 侧谁能先把它带进消费级设备。",
      tags: ["MiniMax", "MFlashKV", "KV缓存", "NVMe", "开源"],
      url: "https://www.ithome.com/1/038/307.htm",
      image: "images/news/n403.jpg",
      imageCap: "MiniMax MFlashKV（图源：IT 之家）",
      highlight: false
    },

{
id: "n423", cat: "大模型厂商", source: "Cohere官方/HuggingFace", date: "2026-12-07",
      title: "Cohere 开源 Transcribe 2.0 Nano：450M 参数端侧语音识别，击败自家旧版 2B 模型",
      summary: "12 月 7 日 Cohere 发布开源权重语音识别家族 Transcribe 2（官方博客+Hugging Face 权重上架）：其中 Nano 版仅 4.5 亿参数、可在消费级设备本地运行，官方称准确率超过自家上一代 20 亿参数模型；支持 14 种语言自动检测、词级时间戳与语音活动检测，与 2B 完整版同日开源。社区评价其为 Whisper 家族的有力替代。",
      detail: "发布：12 月 7 日官方博客公布，权重上架 Hugging Face（CohereLabs/cohere-transcribe-2.0-nano），开放权重。\n规格：Nano 版 4.5 亿参数——面向边缘与本地设备设计，消费级硬件可跑；完整版 cohere-transcribe-2.0 为 20 亿参数。\n能力：14 种语言自动口语检测、词级时间戳、语音活动检测（VAD）；官方口径 Nano 准确率超过上一代 2B 模型。\n端侧视角：语音识别是端侧 AI 的高频刚需件——会议记录、采访转写这类隐私敏感场景「不出设备」是硬需求；450M 跑赢旧 2B 印证了端侧语音模型的压缩红利还在兑现，Whisper 在本地推理生态里的默认地位第一次遇到大厂开源正面对手；与本周 Kakao 1.3B 全模态、WeMM-Omni 0.9B 同框，「端侧小模型家族」正在按模态逐个补齐。",
      tags: ["Cohere", "语音识别", "开源权重", "端侧ASR", "小模型"],
      url: "https://cohere.com/blog/transcribe-2",
      image: "images/news/n423.jpg",
      imageCap: "Cohere Transcribe 2（图源：Cohere 官方博客）",
      highlight: false
    },

{
id: "n398", cat: "AI硬件", source: "量子位（厂商供稿）/雷峰网", date: "2026-12-07",
      title: "小米 openvela 开源底座落地超 1.8 亿台设备：首届 AI 硬件开发者大赛揭晓，50 个项目覆盖十余家芯片平台",
      summary: "12 月 7 日小米公布开源轻量化 AIoT 操作系统 openvela 的生态数据与首届 AI 硬件全球开发者大赛成果（量子位·厂商供稿口径/雷峰网/北京日报/凤凰多源）：openvela 源自 Xiaomi Vela（MCU 领域首个通过 POSIX PSE52 兼容性认证的轻量 OS），已支撑超 1.8 亿台设备、适配 1500 余款智能硬件、生态伙伴 120 余家。历时五个月的大赛吸引 700 余支队伍、1200 余名开发者，50 支获奖，覆盖乐鑫、瑞芯微、全志、恒玄、晶晨、意法半导体等十余家芯片平台——一等奖「Nyabula 星喵」桌面 AI 伙伴基于 RK3576 实现 4×A53 跑 openvela＋4×A72 跑 Linux 的异构架构。",
      detail: "发布：12 月 7 日，首届 AI 硬件全球开发者大赛成果揭晓；量子位（小米厂商供稿、授权转载口径）、雷峰网、北京日报、凤凰科技多源报道。\n定位：openvela 为源自 Xiaomi Vela 的轻量化开源 AIoT 操作系统；Xiaomi Vela 是 MCU 领域首个通过 POSIX PSE52 兼容性认证的轻量 OS。\n生态：支撑超 1.8 亿台设备、适配 1500 余款智能硬件、生态伙伴 120 余家（润芯微、中科创达、华勤、兆易创新、声网、嘉立创等）。\n大赛：6 月 8 日启动、历时五个月；700 余支队伍、1200 余名开发者、75 支进决赛、50 支获奖；发放 300 余套开发板，联合 Xiaomi MIMO 开放算力、嘉立创提供打样补贴。\n代表项目：一等奖 Nyabula 星喵桌面 AI 伙伴（RK3576，A53 跑 openvela＋A72 跑 Linux 异构）；二等奖「傻妞」桌面 AI 伙伴（BK7258 跑两套 openvela、23KB 唤醒模型）与 AISIA 皮肤管理云台；另有全离线骑行码表、STM32N647 首次适配眼动控制等。\n后续：开放小米生态孵化通道与应用商店上架绿色通道，开源更多运动健康算法。\n端侧视角：AI 硬件创业的真正瓶颈不在模型而在「底座」——openvela 用 1.8 亿台已验证设备＋十余家芯片平台的适配，把「做个 AI 玩具、码表、桌面伙伴」的工程门槛压到千元级；与 WePM、MiniCPM5 同周出现，端侧的「模型—OS—硬件」三层正在同时长齐。",
      tags: ["小米", "openvela", "AIoT", "开源", "AI硬件"],
      url: "https://www.qbitai.com/2026/12/515608.html",
      image: "images/news/n398.jpg",
      imageCap: "openvela 首届 AI 硬件开发者大赛（图源：雷峰网）",
      highlight: false
    },

{
id: "n409", cat: "端侧Agent", source: "IT之家/多家", date: "2026-12-07",
      title: "Meta 个人 AI 智能体 Muse 全球扩张：欧盟上线、接入 CarPlay，数月内登陆智能眼镜",
      summary: "12 月 7 日起 Meta 个人 AI 智能体 Muse 进入全球扩张阶段（VR陀螺/澎湃/财联社/凤凰等多源）：正式面向欧盟 18 岁以上用户开放（iOS/安卓应用、官网及 WhatsApp 内可用）——基础功能免费（每周用量上限），付费 Power 套餐每月 17 欧元起、另有更高档 Massimo 套餐；可连接邮件、日历等应用执行多步骤任务；接入苹果 CarPlay（暂无法语音唤醒）；官方计划数月内接入 Meta AI 智能眼镜（Muse Charm 随身硬件暂未同步登陆欧盟）。",
      detail: "扩张（欧盟，12 月 7 日）：面向欧盟 18 岁以上用户开放；iOS/Android 应用、官网 muse.ai 及 WhatsApp 内可与同一个 Muse 对话；基础功能免费（每周用量上限），付费 Power 套餐每月 17 欧元起、另有更高档 Massimo 套餐（此前已在美国等多国落地）。\n能力：能规划并执行多步骤任务，可连接邮件、日历等应用；接入苹果 CarPlay（苹果未向第三方开放语音唤醒接口，暂需手动进入应用，媒体实测体验一般）。\n路线：官方计划数月内让 Muse 登陆 Meta AI 智能眼镜——承接 Meta 硬件生态的软件入口角色；Muse Charm 随身硬件暂未同步登陆欧盟。\n端侧视角：Meta 的打法是「先做云端智能体、再灌进眼镜」——与谷歌为 12 月 10 日眼镜首发配套上线更快语音与翻译模型的路线同构；每月 17 欧元起的订阅说明个人智能体开始被当作可收费的常驻服务；眼镜接入落地时，「端侧唤醒＋云端推理」的分工将成为雷朋 Meta 的实际架构。",
      tags: ["Meta", "Muse", "个人智能体", "智能眼镜", "订阅制"],
      url: "https://www.vrtuoluo.cn/546653.html",
      image: "images/news/n409.jpg",
      imageCap: "Meta Muse 智能体（图源：IT 之家）",
      highlight: false
    },

{
id: "n399", cat: "芯片厂商", source: "IT之家/数位时代", date: "2026-12-07",
      title: "高通 25.74 亿新台币全资收购台湾眼动追踪公司见臻科技：补齐 AI 眼镜交互的关键拼图",
      summary: "12 月 7 日高通宣布全资收购台湾眼动追踪新创见臻科技（IT之家/数位时代/INSIDE 多源）：交易约 25.74 亿新台币（约 5.21 亿元人民币），经高通英国全资子公司取得全数股份，台湾经济部投资审议会 12 月 4 日核准。见臻由台大教授创办，产品含面向智能眼镜与 XR 的眼动追踪软硬件方案 Aurora 及研究级穿戴眼动仪 Sol Glasses——高通称将补齐 Snapdragon XR 平台在智能眼镜上的眼动追踪能力。值得注意的是，见臻 10 月刚加入骁龙伙伴生态、两个月即被整体收购；眼动追踪被视为 AI 眼镜人机交互与注视点渲染的关键输入技术。",
      detail: "交易：12 月 7 日宣布；约 25.74 亿新台币（约 5.21 亿元人民币）；经高通英国全资子公司取得全数股份；台湾经济部投审会 12 月 4 日核准。\n标的公司：见臻科技（Ganzin Technology），台大教授创办；Aurora 眼动追踪软硬件方案（智能眼镜/XR）＋研究级穿戴眼动仪 Sol Glasses。\n节奏：10 月加入高通 Snapdragon 伙伴计划，12 月被整体收购。\n目的：补齐 Snapdragon XR 的眼动追踪层——AI 眼镜交互与注视点渲染的关键输入。\n端侧视角：AI 眼镜的三大输入（语音/手势/眼动）里眼动最难自研——高通买下见臻，等于为 XR 眼镜起量潮和自家 XR 平台补上交互拼图；与本周披露的独立 AI 协处理器同向落子，高通在把「眼镜怎么用」与「本地跑多大」两件事一起攥在手里。",
      tags: ["高通", "见臻科技", "眼动追踪", "AI眼镜", "收购"],
      url: "https://www.ithome.com/1/038/256.htm",
      image: "images/news/n399.jpg",
      imageCap: "高通收购见臻科技（图源：凤凰科技）",
      highlight: false
    },

{
id: "n400", cat: "芯片厂商", source: "IT之家/电子发烧友", date: "2026-12-07",
      title: "地瓜机器人芯片累计出货破 1000 万颗：DDC 大会发布旭日 7 三款（最高 100 TOPS）与 Agentic Making 体系",
      summary: "12 月 7 日 DDC 2026 地瓜机器人开发者大会（IT 之家/电子发烧友/腾讯新闻多源）：CEO 王丛披露机器人芯片累计出货突破 1000 万颗、覆盖 100 多个品类，具身智能领域客户覆盖率超 50%、全球 400 余家机器人客户完成量产验证，2026 年营收与出货量均实现翻倍以上增长；公司已完成 C 轮 4 亿美元融资（累计超 25 亿元，沙特阿美、高瓴等投资）。大会发布明年上半年推出的旭日 7 系列三款芯片——基于黎曼（Riemann）BPU 架构、面向物理 AI，覆盖 16／50／100 TOPS 三档；同步推出 Agentic Making 软硬协同开发体系。旭日 S600 已与 20 余家头部客户合作、与珞石机器人达成万台级出货，宇树 T1 已全面适配旭日 S100。",
      detail: "大会：12 月 7 日 DDC 2026 地瓜机器人开发者大会；IT 之家、电子发烧友、腾讯新闻等多源报道。\n出货：芯片累计突破 1000 万颗、覆盖 100 多个品类；具身智能客户覆盖率超 50%；全球 400 余家机器人客户量产验证；2026 年营收与出货量均翻倍以上。\n资本：C 轮 4 亿美元完成（累计融资超 25 亿元人民币；沙特阿美、高瓴等）。\n旭日 7：明年上半年推三款——黎曼 BPU 架构、面向物理 AI 的旗舰定位、采用国内当前最先进制程；7M 16 TOPS／7H 50 TOPS／7P 100 TOPS。\n体系：Agentic Making 开发体系，软硬协同赋能具身机器人。\n生态：旭日 S600 与 20 余家头部客户合作、与珞石机器人万台级出货；宇树 T1 全面适配旭日 S100。\n端侧视角：机器人「大脑」芯片的出货量级第一次摸到千万颗——地瓜把智驾 BPU 的成熟工艺复用到本体侧，100 TOPS 的 7P 对标 VLA 本体推理；与宇树、珞石的绑定说明国产本体的算力供应链正收敛到少数芯片平台，旭日 7 的制程与定价将影响下一轮本体成本曲线。",
      tags: ["地瓜机器人", "旭日7", "机器人芯片", "物理AI", "BPU"],
      url: "https://www.ithome.com/1/037/903.htm",
      image: "images/news/n400.jpg",
      imageCap: "地瓜机器人旭日 7 系列（图源：IT 之家）",
      highlight: false
    }
  ],
papers: [
    {
      id: "p38", group: "recent", cat: "推理与系统", date: "2026-12-09",
      title: "Knack: Sample-Efficient On-the-Job Learning for Fixed-Option and Ranking Tasks",
      authors: "Khalid Shaikh",
      venue: "arXiv:2612.14239", level: "预印本",
      summary: "0.8B 小模型能不能边服务边学习、在分类/打标/重排这类固定选项任务上追平大模型？Knack（基于 Qwen3.5-0.8B）给出肯定答案：System 1 从冻结的第 7 层特征库一次取 50 个候选并对齐排序，异步教师模型只标注移位感知的子集做前向 KL 蒸馏。19 个语言基准平均 0.675 分——超过其 27B 教师（0.664）与 GLM-5.3-Flash（0.664），吞吐 196 docs/s/GPU（快 69 倍）；前 200 个查询即抹平教师差距的 63%。",
      detail: "对象：Qwen3.5-0.8B（分类/打标/重排三类固定选项任务）。\n机制：冻结第 7 层特征库一次取 50 候选＋上下文对齐器单趟排序；异步教师对移位感知子集标注，做前向 KL 学生训练与列表式取数头再拟合——服务中在线学习、无人工标签。\n结果：19 个语言基准平均 0.675，超 27B 教师（0.664）与 GLM-5.3-Flash（0.664），196 docs/s/GPU（快 69 倍）；14 个重排基准上平均 0.572（混合 0.616），对比 Qwen3-Reranker-8B 的 0.589（0.650）但快 9.1 倍。\n端侧视角：「参数量主要限制知识、单趟深度限制多步推理」——固定选项任务里 0.8B 的预训练特征本就够用，缺的只是监督；把教师标注做成异步子集，端侧小模型可以在部署现场持续变强而不停机，这是「on-the-job learning」对端侧 Agent 最实际的形态。",
      tags: ["小模型", "在线学习", "知识蒸馏", "重排序"],
      url: "https://arxiv.org/abs/2612.14239"
    },
    {
      id: "p39", group: "recent", cat: "推理与系统", date: "2026-12-08",
      title: "GuardMem: A Risk-Aware Gated Long-Term Memory System for IoT Edge Agents",
      authors: "Pengfeng Song, Yanan Gao",
      venue: "arXiv:2612.12439", level: "预印本",
      summary: "IoT 边缘网关内存受限，通常只跑一个 2B-4B 小模型同时负责交互问答与后台记忆维护，面临三大瓶颈：紧凑模型自由改写时丢细节、把永久规则与临时例外混为一谈；冷启动语料浪费空闲算力而无防护的误写又会污染下游答案；轻量推理引擎无法在预填充中途被打断，后台任务会阻塞突发前台请求。GuardMem 用「风险感知的门控长期记忆」解题：在线写入只追加不可变原始日志与热缓冲（不调模型），双时间线状态表区分永久替换/临时例外/共存事实/暂定计划，读取时合并作用域快照；空闲周期按因果提及频率与写时冲突先验过滤冷流，并经逐模型校准的门控提交状态。",
      detail: "场景：IoT 边缘中枢/智能家居网关上的单进程 2B-4B 小模型（问答＋记忆维护一体）。\n机制：在线写＝不可变原始日志＋热缓冲追加（零模型调用）；双时间线状态表以原始日志指针追踪永久替换/临时例外/共存事实/暂定计划；读时合并作用域快照；空闲期用因果提及频率＋写时冲突先验过滤冷流，逐模型校准的门控决定是否提交进状态。\n端侧视角：「记忆」是端侧常驻智能体区别于问答玩具的分水岭——GuardMem 把写路径做成零模型调用的追加日志、把改写推迟到空闲周期并加风险门控，正好匹配边缘设备「前台突发、后台间歇」的算力节律；对做手机/音箱常驻 Agent 的工程团队，这是可直接借鉴的内存账本设计。",
      tags: ["边缘智能体", "长期记忆", "IoT", "门控写入"],
      url: "https://arxiv.org/abs/2612.12439"
    },
    {
      id: "p40", group: "recent", cat: "安全与隐私", date: "2026-12-05",
      title: "LLMXray: Automated Reconstruction of On-Device Foundation Models from Mobile Applications",
      authors: "Mohammed Al Duniawi, Tushar Nayan 等",
      venue: "arXiv:2612.08650", level: "预印本",
      summary: "大模型越来越多部署在手机端，模型工件与执行依赖因此暴露给控制设备的攻击者。LLMXray 提出首个通用化的「端侧大模型恢复」框架：用端侧 LLM 恢复图规范化各框架实现，以依赖引导的图恢复技术把静态证据与运行时观察关联，重建可执行的端侧部署。大规模研究从 110 个安卓应用中动态恢复出 1403 个不同的端侧大模型，覆盖 llama.cpp、LiteRT-LM、ONNX Runtime GenAI 与 MNN 等运行时。",
      detail: "对象：安卓应用内端侧 LLM 部署（权重、分词器、提示词、多阶段执行管线）。\n方法：On-device LLM Recovery Graph 规范化框架差异；Dependency-Guided Graph Recovery 关联静态证据与运行时观察，恢复推理依赖。\n规模：110 个应用中动态恢复 1403 个不同端侧 LLM（llama.cpp/LiteRT-LM/ONNX Runtime GenAI/MNN 等）。\n端侧视角：「权重进端」不等于「资产可控」——当每个 App 都自带模型，模型本身成了可被逆向提取的数字资产；LLMXray 证明主流运行时的部署形态可被系统化重建，端侧模型保护（加密/混淆/远程校验）从可选项变成必答题，这也是应用商店审核的新题。",
      tags: ["模型提取", "端侧安全", "逆向工程", "安卓"],
      url: "https://arxiv.org/abs/2612.08650"
    },
    {
      id: "p41", group: "recent", cat: "推理与系统", date: "2026-12-05",
      title: "Constrained Trajectory Optimization for Inference-Time Logic Recovery in Small Language Models",
      authors: "Akash Das, Ishan Roy",
      venue: "arXiv:2612.08888", level: "预印本",
      summary: "自主智能体在开放环境里失败，常源于自回归解码的机械局限。本文将其刻画为「分布短视」——模型优化局部 token 概率而牺牲全局逻辑结构，导致智能体塌缩进退化逻辑陷阱——并提出 VISTA（变分推理时轨迹对齐转向）：把推理重构为闭环轨迹优化，用线性化预测缓冲做前瞻、稳定引擎抑制轨迹抖动，边界控制器经确定性几何投影强制逻辑锚点与安全约束。在复杂推理与指令跟随基准上，VISTA 让紧凑的 1B/3B 模型恢复逻辑稳定性。",
      detail: "问题：Distributional Myopia——局部 token 概率最优牺牲全局逻辑结构，智能体塌缩进退化逻辑陷阱。\n方案：VISTA 控制论框架——推理即闭环轨迹优化；线性化预测缓冲提供前瞻；稳定引擎抑制抖动；边界控制器以确定性几何投影强制逻辑锚点与安全约束。\n结果：复杂推理与指令跟随基准上，1B/3B 紧凑模型恢复逻辑稳定性。\n端侧视角：给小模型装「执行功能」——大模型靠规模内化的全局规划，小模型可以在解码时用控制论外挂补齐；VISTA 的确定性边界控制对端侧尤其友好（计算有界、可验证），是把「安全约束」从提示词约定变成数学投影的一次尝试。",
      tags: ["推理时干预", "轨迹优化", "小模型", "控制论"],
      url: "https://arxiv.org/abs/2612.08888"
    },
    {
      id: "p42", group: "recent", cat: "安全与隐私", date: "2026-12-04",
      title: "Watching the Forward Pass: Planted Sparse Payloads under Weight Audits, Excision and a Runtime Activation Monitor in Small Language Models",
      authors: "John J. O'Hare",
      venue: "arXiv:2612.07314", level: "预印本",
      summary: "在 Qwen3-0.6B、Qwen2.5-0.5B、SmolLM2-360M 三个小模型的各 10 个前馈神经元里植入惰性触发式载荷（共 54 个存活），再对比三类防御：静态检测器（读文件＋良性语料）、神经元切除、以及把服务输入上的神经元激活与良性文本包络做比较的运行时监视器。结果分化明显：静态检测在少数有统计效力的测试里略优于随机编辑基线（但要把每个模型数十至两百余个神经元都标记可疑）；切除标记神经元中和了 0/31 个载荷；而运行时监视器在每 1000 token 一次误报的设置下，绝大多数载荷上下文在首个标记 token 前就告警（对照组接近零）。",
      detail: "设定：3 个小模型（Qwen3-0.6B/Qwen2.5-0.5B/SmolLM2-360M）×10 个前馈神经元植入惰性触发载荷（54 个存活），对照匹配随机编辑与未编辑模型。\n三种防御：静态检测（读权重文件＋良性语料）；神经元切除；运行时激活监视（服务输入激活 vs 良性文本包络）。\n结果：静态检测仅 5/40 项有统计效力且需标记每模型 95-227 个神经元；切除中和 0/31 个载荷（95% 上界 0.11）；运行时监视在 1/1000 token 误报率下，中位 0.97-1.00 的载荷上下文于首个标记 token 前告警（对照 0.03-0.07）。\n端侧视角：对「端侧模型供应链安全」是一份冷静的实证——审计文件与切除神经元都挡不住植入载荷，看住前向传播本身（运行时激活包络）才是有效防线；随着端侧权重经 App 商店分发，运行时监视器及其算力开销会成为端侧安全栈的新标配考量。",
      tags: ["模型供应链安全", "后门载荷", "运行时监视", "小模型"],
      url: "https://arxiv.org/abs/2612.07314"
    },
    {
      id: "p43", group: "recent", cat: "端侧智能体", date: "2026-12-02",
      title: "A Game-Integrated On-Device Gaming Assistant",
      authors: "Dominik Jeurissen, Ji-Eun Lee 等",
      venue: "arXiv:2612.04595", level: "预印本",
      summary: "策略游戏机制复杂、新手上手曲线陡峭；传统引导静态且维护昂贵，第三方助手又依赖昂贵的视觉模型与未经核实的社区资料。本文提出直接从游戏引擎读取状态的端侧游戏助手：小模型在本地迭代「规划-查询-精炼」，配两件工具——预处理游戏数据上的混合检索管线、以及查询动态游戏状态的状态检索工具，并基于开发者撰写文档保证准确性。以《全面战争：法老》回合制部分实现原型，在 336 个问题上评测静态知识、游戏状态与规划三类查询。",
      detail: "场景：策略游戏（《全面战争：法老》回合制）的新手助手。\n架构：小模型本地迭代规划-查询-精炼；工具一＝预处理游戏数据混合检索；工具二＝动态游戏状态检索；知识源用开发者撰写文档。\n评测：336 个问题覆盖静态游戏知识/游戏状态/规划三类。\n端侧视角：「读引擎状态」取代「看屏幕截图」——绕开视觉模型的成本与延迟，游戏助手成了端侧智能体最干净的落地样板：状态可结构化读取、文档权威、查询低频；同样的「引擎接口＋本地小模型＋检索工具」配方，可以平移到任何有官方接口的本地软件上。",
      tags: ["端侧智能体", "游戏助手", "检索工具", "本地部署"],
      url: "https://arxiv.org/abs/2612.04595"
    },
    {
      id: "p28", group: "recent", cat: "能效与评测", date: "2026-12-01",
      title: "Beyond Binary Benchmarks: Telemetry-Grounded Evaluation of On-Device Computer-Using Agents",
      authors: "Samreen Anjum, Muhammad Saad, Ibrahim AbuAlhaol 等",
      venue: "arXiv:2612.02758", level: "预印本",
      summary: "小语言模型是端侧计算机操作智能体（CUA）的天然组件——数据留在本地、离线可用、没有按 token 计费的云成本。但在数据中心 GPU 上测的过/不过榜单，说明不了智能体在客户端硬件上「真能跑」。本文用遥测框架在两档硬件（从 H100 服务器到工作站 PC）上刻画 UI-TARS 系列 CUA 在 OSWorld 上的表现，逐记录每步延迟、token 增长、显存构成与 GPU 利用率，找出三类瓶颈。",
      detail: "对象：UI-TARS CUA 家族，OSWorld 基准。\n硬件：H100 服务器与工作站 PC 两档。\n遥测：逐步延迟、token 增长、VRAM 构成、GPU 利用率。\n发现：长上下文服务引擎下暴露三类瓶颈（非权重开销为摘要明确给出的第一类）。\n端侧视角：「榜单分到实机可用」的鸿沟再次被量化——这次对象是 GUI 智能体本身；随手机厂商个人智能体密集上线，遥测式评测（延迟/显存/利用率）应成为端侧 Agent 的验收标准而非榜单分。",
      tags: ["端侧智能体", "实机评测", "遥测", "GUI智能体"],
      url: "https://arxiv.org/abs/2612.02758"
    },
    {
      id: "p30", group: "recent", cat: "推理与系统", date: "2026-11-30",
      title: "Can Small Language Models Be Fine-Tuned to Reliably Reason about Cardinal Directions?",
      authors: "Dimitrios Andreakis, Robert E. Blackwell, Anthony G. Cohn 等",
      venue: "arXiv:2611.41807", level: "预印本",
      summary: "此前研究发现小语言模型在 cardinal direction（方位基点）推理上准确率显著低于大模型——这直接阻碍在资源受限边缘设备上部署空间感知智能体（实时具身机器人、本地导航代理）。本文用 11 部分受控消融实验研究小模型能否经微调可靠掌握方位推理，给出「可训到什么程度」的系统性答案。",
      detail: "问题：SLM 方位推理能力差距阻碍边缘端空间智能体部署。\n方法：11 部分受控诊断消融，微调前后对照。\n场景：实时具身机器人、本地导航代理。\n端侧视角：空间推理是导航类端侧 Agent 的地基能力——模型可以小，但「左右东西」错一步任务就失败；把这类基础能力做成可微调、可诊断的清单，是端侧小模型工程化的必要一步。",
      tags: ["小语言模型", "空间推理", "微调", "导航智能体"],
      url: "https://arxiv.org/abs/2611.41807"
    },
    {
      id: "p44", group: "recent", cat: "安全与隐私", date: "2026-11-20",
      title: "Correct Precedents Induce Policy Violations in On-Device LLM Agents",
      authors: "Chong Tian, Yu Wang 等",
      venue: "arXiv:2611.27216", level: "预印本",
      summary: "本地-云端智能体系统里，端侧小模型常作为不可逆操作前的最后一道关卡处理私有数据。本文首次识别出一种失败模式：智能体会被自己「正确的决定」带偏——正确放行了一个已解除限制的条目后，它更可能放行下一个仍受限的条目；因为触发者是正确决策，一条没有任何错误步骤的历史仍可能以违规告终。这一「正确先例泛化」在 9 家开发者的 13 个开放权重模型上均存在，单个正确先例可把受影响最重的智能体安全率砍半；被拒请求换个会话重发时风险还会叠加。对策 Paired Decision Distillation（PDD）蒸馏较弱模型的决定来阻断这种泛化。",
      detail: "失败模式：correct-precedent generalization——正确放行后倾向放行下一个受限条目；历史无错误步骤仍可能违规。\n证据：13 个开放权重模型（9 家开发者）均存在；单个正确先例使最受影响智能体安全率约减半；被拒请求重发至新会话风险叠加。\n干预：模型把已放行条目的决定「携带」到受限条目而不重新检查其状态；PDD（Paired Decision Distillation）蒸馏弱模型决定予以阻断。\n端侧视角：端侧小模型作为「最后一道闸」的可靠性有了新攻击面——不是提示注入、不是越狱，而是自己的正确历史；对手机/眼镜上把关支付、发送等不可逆操作的本地 Agent，「逐条重检状态」必须成为架构约束而非依赖模型自觉，PDD 式蒸馏是可落地的护栏。",
      tags: ["端侧智能体", "策略违规", "安全评估", "蒸馏护栏"],
      url: "https://arxiv.org/abs/2611.27216"
    },
  ],

knowledge: {
    /* 每周一个知识点（KNOWLEDGE_PLAN.md 16 讲周更，2026-10-25 首期）：weekly 只放元数据+lesson 指针，
       正文与配图在 knowledge/ 子项目（lessons/lesson-NN.js + assets/），点开卡片按需加载 */
    weekly: { no: 4, lesson: 4,
      week: "2026.11.17 — 11.22",
      title: "经典量化算法 II：AWQ 与 SmoothQuant——不切维度，把激活的难题搬给权重",
      hook: "切 0.5% 维度出去养 FP16，终究不优雅——这对论文发现了矩阵乘里一对「互逆旋钮」：激活除以 s、权重乘上 s，输出分毫不变，量化难度却从激活搬进了权重。SmoothQuant 搬完两头全压整数（W8A8），AWQ 用激活幅度护住 1% 命门通道（W4A16）。",
      next: "第 5 讲 · GGUF 与 k-quants：Q4_K_M 们是什么；FP4/FP8 低比特前沿"
    },
    plan: [
      { no: 1, title: "大模型是怎么装进手机的：一次端侧推理的完整旅程", week: "已完结 · 10.16—10.25" },
      { no: 2, title: "量化入门：从 FP16 到 4-bit——定点表示、对称/非对称、PTQ 与 QAT", week: "已完结 · 10.26—11.01" },
      { no: 3, title: "经典量化算法 I：LLM.int8() 与 GPTQ——异常值与 Hessian 量化", week: "已完结 · 11.03—11.09" },
      { no: 4, title: "经典量化算法 II：AWQ 与 SmoothQuant——激活感知的权重缩放", week: "本周 · 11.17 上线（原排 11.15，快照夜顺延）" },
      { no: 5, title: "GGUF 与 k-quants：Q4_K_M 们是什么；FP4/FP8 低比特前沿", week: "顺延（正文待写）" },
      { no: 6, title: "推理框架全景：从 llama.cpp 到 MNN 的选型地图", week: "11.29" },
      { no: 7, title: "投机解码：小模型起草、大模型验证的提速术", week: "12.06" },
      { no: 8, title: "KV 缓存的攻防：PagedAttention、KV 量化、GQA/MLA", week: "12.13" },
      { no: 9, title: "FlashAttention 与算子优化：「会算」不如「会搬」", week: "12.20" },
      { no: 10, title: "端侧 MoE：总参数很大、每次只算一点", week: "12.27" },
      { no: 11, title: "小模型是怎么炼成的：蒸馏、剪枝与数据配方", week: "2027.01.03" },
      { no: 12, title: "端云协同与模型路由：小大模型分工的艺术", week: "01.10" },
      { no: 13, title: "NPU 编译器：模型是怎么「翻译」给芯片的", week: "01.17" },
      { no: 14, title: "端侧多模态：视觉编码器上手机的难题", week: "01.24" },
      { no: 15, title: "端侧 Agent 运行时与安全（MCP、TEE）", week: "01.31" },
      { no: 16, title: "能效与评测：怎么科学衡量「端侧跑得好不好」", week: "02.07" }
    ],
    resources: [
      { group: "厂商官方博客", name: "Apple Machine Learning Research", type: "厂商研究博客", letter: "A",
        text: "AFM 系列技术报告、端侧训练与适配的一手资料。",
        url: "https://machinelearning.apple.com",
        intro: "苹果的官方机器学习研究博客，发表 Apple Intelligence 背后的基础模型（AFM 系列）技术报告、端侧优化的第一手细节，以及 ML 团队的论文解读。\n代表作：《Introducing Apple's On-Device and Server Foundation Models》（2024，首次公开 3B 端侧模型的架构与训练后优化）、《Updates to Apple's Foundation Models》（2025）与 AFM 3 第三代报告（2026）。\n适合谁：想了解工业界最强端侧模型如何炼成（后训练、蒸馏、适配器、评测方法）的工程师与研究者。文章全部免费、无需注册。" },
      { group: "厂商官方博客", name: "Qualcomm AI Hub & Blog", type: "厂商研究博客", letter: "Q",
        text: "数百个端侧优化模型一键部署到骁龙平台，量化、编译与异构计算的工程实践大全。",
        url: "https://aihub.qualcomm.com",
        intro: "高通官方的端侧 AI 开发者门户 + 研究博客：AI Hub 收录数百个已在骁龙平台优化（量化/编译/算子调优）的模型，可一键部署到真机；博客侧持续输出 NPU 架构、量化实践与端侧智能体（Agentic AI）的技术文章。\n看点：Hexagon NPU 的编程模型与最佳实践、Snapdragon Summit 后的模型支持更新、端侧 Stable Diffusion / LLM 的官方示例代码。\n适合谁：做安卓端侧部署、需要「模型-芯片」联合调优的移动端工程师。" },
      { group: "厂商官方博客", name: "Google DeepMind / Developers Blog", type: "厂商研究博客", letter: "G",
        text: "Gemini Nano、AICore 与 Android 端侧 AI 的官方进展；AICORE API 与 ML Kit 的端侧能力说明中心。",
        url: "https://blog.google/technology/ai/",
        intro: "Google 官方 AI 博客（DeepMind + Developers 合流），端侧相关内容集中在：Gemini Nano 与 Android AICore 的每次更新、ML Kit / MediaPipe 的端侧能力（Generative AI API 一行代码调用内置小模型）、以及 Gemma 开源系列的发布说明。\n看点：Gemma 系列开源模型的发布与变体（含面向端侧的轻量版）、Chrome / Android 内置 AI 能力路线图。\n适合谁：安卓生态开发者，以及跟踪「系统级内置模型」路线的从业者。" },
      { group: "厂商官方博客", name: "NVIDIA Technical Blog", type: "厂商技术博客", letter: "N",
        text: "Jetson 边缘平台、TensorRT 模型优化与 Isaac 机器人的官方一手工程文章。",
        url: "https://developer.nvidia.com/blog",
        intro: "NVIDIA 开发者技术博客（更新极勤，日均多篇），端侧相关集中在 Jetson 系列（Orin/Thor）的平台与模型部署文章、TensorRT / TensorRT-LLM 的推理优化实践、TAO 工具链与 Isaac 机器人边缘侧应用。\n看点：Jetson 新品与 JetPack 软件栈更新、开源模型在边缘设备上的官方部署指南。\n适合谁：做边缘盒子、机器人、智能摄像头方向，需要 GPU 边缘算力部署的工程师。文章量大，建议按 Jetson / TensorRT 关键词筛选阅读。" },
      { group: "厂商官方博客", name: "Microsoft DevBlogs · DirectX/DirectML", type: "厂商技术博客", letter: "M",
        text: "Windows AI 芯片路线的一手阵地：DirectML 在各家 NPU/GPU 上的端侧推理更新。",
        url: "https://devblogs.microsoft.com/directx/",
        intro: "微软 DevBlogs 的 DirectX 频道，Windows 端侧 AI 的底层通道——DirectML（DirectX 之上的机器学习推理层）与 Windows AI 平台的更新在此首发；Copilot+ PC 本地模型栈（ONNX Runtime + DirectML 执行提供方）的底层进展也常在此披露。\n看点：DirectML 新特性（NPU 支持范围、驱动级 AI 加速）、Windows AI 相关 API 演进。\n适合谁：做 Windows 平台（AI PC / Copilot+ PC）端侧推理与 NPU 适配的工程师。" },
      { group: "个人博客", name: "Tri Dao", type: "个人博客", letter: "T",
        text: "FlashAttention 作者，专注高效注意力与推理 Kernel；端侧推理框架大量复用他的工作。",
        url: "https://tridao.me",
        intro: "Tri Dao（普林斯顿，FlashAttention / FlashDecoding / Mamba 共同作者）的个人主页与博客，主题是高效深度学习：注意力变体、IO 感知的 Kernel 设计、长上下文推理优化。\n看点：FlashAttention 系列论文与博客讲解——端侧推理框架（llama.cpp、MLC 等）的注意力实现大量建立在他的工作之上；对理解「推理为什么快/慢」的底层逻辑极有价值。\n适合谁：做推理 Kernel 与模型架构优化的工程师与研究者。" },
      { group: "个人博客", name: "Simon Willison", type: "个人博客", letter: "S",
        text: "LLM 应用实践的一手笔记，工具调用、提示工程与安全议题跟踪，更新勤、观点实。",
        url: "https://simonwillison.net",
        intro: "Django 联合创始人 Simon Willison 的博客，近五年几乎每天更新 LLM 应用实践笔记：新模型发布的一手上手测评、工具调用（tool use）与提示工程实践、LLM 安全（提示注入等）议题跟踪。\n看点：每款重要模型发布当天他几乎都会给出实测；llm 命令行工具与 Datasette 生态的作者；对「本地/端侧运行模型」也有大量实操记录（Ollama/llama.cpp 场景）。\n适合谁：把 LLM 真正用进产品的工程师；想跟进模型生态变化但没时间刷推的人——他的博客就是高信噪比的过滤器。" },
      { group: "个人博客", name: "Sebastian Raschka", type: "个人博客 · AI工程Newsletter", letter: "R",
        text: "《Build a Large Language Model (From Scratch)》作者，LLM 架构与量化的第一线拆解，端侧工程师的进阶读物。",
        url: "https://magazine.sebastianraschka.com",
        intro: "威斯康星大学教授、《Build a Large Language Model (From Scratch)》作者，Newsletter《Ahead of AI》约半月一更（2026-09 实测持续更新中）。\n看点：LLM 架构演进长文拆解（KV 缓存共享、MoE、推理效率）、量化技术系列、本地 coding agent 实操——与端侧部署直接相关的主题密度很高；代码级讲解是其招牌。\n适合谁：想理解「模型为什么这么设计、怎么压得更小」底层逻辑的端侧工程师。" },
      { group: "个人博客", name: "Interconnects (Nathan Lambert)", type: "个人博客 · 开源模型Newsletter", letter: "L",
        text: "开源/开放权重模型生态的第一时间解读：Qwen、Gemma、Llama 每次发布都有结构化分析，端侧小模型的「上游水源」。",
        url: "https://www.interconnects.ai",
        intro: "Allen AI 前研究经理、RLHF 重要推动者 Nathan Lambert 的 Newsletter，周更（2026-09 实测每周多篇）。\n看点：开源权重模型（Qwen / Gemma / Llama / DeepSeek）发布的逐家对比、模型许可与开源政策分析、定期「Open Models Reading List」汇总——端侧小模型的源头动态多在这里第一时间出现。\n适合谁：需要判断「开源模型格局往哪走」的从业者；做端侧模型选型前的背景功课。" },
      { group: "中文媒体 · 公众号", name: "智东西", type: "中文媒体 · 微信公众号同名", letter: "智",
        text: "AI 产业一线媒体，AI 硬件发布会与芯片供应链深度报道的主力中文信源。",
        url: "https://www.zhidx.com",
        intro: "国内头部 AI 产业媒体（微信公众号同名推送，网站 RSS 直连已接入本站抓取池），强项在硬件与产业链：AI 手机、AI 眼镜等发布会的一手报道、芯片与供应链的深度稿件、创业公司与商业化动态。\n看点：国产 AI 硬件新品的报道常快于综合媒体，产业分析类长文质量稳定；AI 眼镜、机器人、智能座舱等垂直条线有专题整理。\n适合谁：需要产业侧视角（竞争格局、供应链、商业化）补充技术视角的从业者。" },
      { group: "中文媒体 · 公众号", name: "爱范儿", type: "中文媒体 · 微信公众号同名", letter: "爱",
        text: "消费科技媒体，AI 眼镜/耳机等新硬件的真机实测与体验报告密度最高。",
        url: "https://www.ifanr.com",
        intro: "老牌消费科技媒体（微信公众号同名，RSS 直连已接入本站抓取池），报道视角偏产品与体验：AI 眼镜、AI 耳机、AI 手机的新品真机上手与长测是其强项，发布会现场报道稳定。\n看点：新形态 AI 硬件的「实际可用性」评价（续航、佩戴、翻译效果实测）多源于此；旗下 APPSO 专注手机 AI 功能与效率工具体验。\n适合谁：关心端侧 AI 硬件「用起来怎么样」而不仅是参数的产品与市场同学。" },
      { group: "中文媒体 · 公众号", name: "量子位", type: "中文媒体 · 微信公众号同名", letter: "量",
        text: "AI 资讯与模型发布第一时间的中文报道，公众号与网站同步更新，追踪国内外端侧动态的高频信源。",
        url: "https://www.qbitai.com",
        intro: "国内头部 AI 资讯媒体之一（微信公众号同名推送），以快、覆盖全著称：海内外模型发布当天出中文报道，端侧方向常见 MiniCPM、Qwen 小模型、骁龙/天玑 NPU、AI 手机等选题。\n看点：模型发布快讯 + 榜单解读（Artificial Analysis 等指数的中文转述多引自此）、产品实测类稿件质量稳定。\n适合谁：需要每天 5 分钟扫一遍 AI 圈动态的从业者；官网可按标签检索历史文章。" },
      { group: "中文媒体 · 公众号", name: "36氪", type: "中文媒体 · 微信公众号同名", letter: "3",
        text: "科技产业报道，端侧 AI 的产业侧视角（融资、商业化、竞争格局）的主要来源之一。",
        url: "https://www.36kr.com",
        intro: "头部科技产业媒体（微信公众号同名），端侧相关内容偏商业视角：厂商竞争格局分析（如此前《「端侧AI战事」升级》系列）、创业公司融资、AI 手机/AI 硬件的产业链报道。\n看点：深度产业稿件 + 上市公司财报解读（瑞芯微/全志等端侧芯片股的财报分析多见于此）。\n适合谁：关心「端侧 AI 怎么赚钱、谁在投」的从业者与投资人；技术与产业视角与本站资讯板块互补。" },
      { group: "中文媒体 · 公众号", name: "电子工程专辑 EETimes China", type: "中文媒体 · 公众号同名", letter: "电",
        text: "半导体产业深度媒体，端侧芯片（瑞芯微 / 展锐 / 全志 / 海思）动态与供应链跟踪的首选中文信源。",
        url: "https://www.eet-china.com",
        intro: "老牌半导体产业媒体（微信公众号同名），强项在芯片层：SoC 架构解析、NPU 算力对比、供应链与工艺节点报道，国产端侧芯片厂商（瑞芯微、紫光展锐、全志、海思）的动态跟踪密度远高于泛科技媒体。\n看点：新品发布的技术拆解、工程师社区讨论、供应链数据。\n适合谁：需要看懂「端侧 AI 的算力从哪来」的硬件工程师与产业分析师。" },
      { group: "中文媒体 · 公众号", name: "IT之家", type: "中文媒体 · 微信公众号同名", letter: "I",
        text: "消费科技快讯，手机厂商端侧 AI 功能与新机动态的快速信源。",
        url: "https://www.ithome.com",
        intro: "国内更新最快的消费科技资讯站之一（微信公众号同名），手机厂商的端侧 AI 功能上线、系统更新（ColorOS/原系统/MagicOS 的 AI 特性）、新机曝光与发布第一手快讯多源于此。\n看点：更新频率极高、带官方配图；适合作为 RSS 订阅源做每日扫描。\n适合谁：关注「端侧 AI 功能今天上了什么新」的产品与运营同学。" },
      { group: "社区与平台", name: "Hugging Face Blog", type: "平台官方博客", letter: "H",
        text: "开源模型与端侧部署的一线实践：SmolLM 端侧小模型、量化工具链与新模型发布的第一手说明。",
        url: "https://huggingface.co/blog",
        intro: "Hugging Face 官方博客，开源生态的「发射台」：新模型与新功能的第一手发布说明、量化与推理优化的工程实践、以及 SmolLM 端侧小模型系列的设计文章。\n看点：SmolLM 端侧模型的发布与技术报告解读、transformers 生态的量化工具链（bitsandbytes / GPTQ / AWQ 集成）、与合作伙伴的手机/浏览器端侧落地案例。\n适合谁：所有做端侧模型选型与部署的工程师——配套的 Daily Papers 榜单也是发现社区热点论文的风向标。" },
      { group: "端侧工具链官方", name: "PyTorch Blog", type: "工具链官方博客", letter: "P",
        text: "ExecuTorch 端侧运行时与 torchao 量化的第一手发布说明与工程实践。",
        url: "https://pytorch.org/blog",
        intro: "PyTorch 官方博客（更新极勤），端侧相关集中在 ExecuTorch——PyTorch 官方的端侧部署运行时（模型导出、量化、委托到 CPU/DSP/NPU 后端）的版本说明与教程，以及 torchao 量化技术、iOS/Android 移动端官方示例。\n看点：ExecuTorch 新版本与后端委托（XNNPACK / CoreML / QNN 等）支持进展、模型压缩与量化的官方实践。\n适合谁：从 PyTorch 训练生态向移动/嵌入式部署模型的工程师——训练侧到端侧的最短官方路径。" },
      { group: "端侧工具链官方", name: "Ollama Blog", type: "工具链官方博客", letter: "O",
        text: "本地大模型运行时的版本动态与新模型支持说明，本地部署事实标准的风向标。",
        url: "https://ollama.com/blog",
        intro: "Ollama 官方博客。Ollama 把 llama.cpp 级的本地推理封装成「一条命令跑模型」的体验，是个人开发者本地跑大模型的事实标准（macOS/Linux/Windows 全平台）。\n看点：新版本的功能演进（多模态、工具调用、并发与上下文管理）与新模型上架说明——某端侧级模型首发可用常在这里最先出现。\n适合谁：在本地/私有环境部署开源模型的开发者与企业 IT；跟踪「本地大模型易用性」演进的产品经理。" },
      { group: "端侧工具链官方", name: "端侧工具链 Release 雷达", type: "Release 聚合 · 每日跟踪", letter: "R",
        text: "14 个核心端侧项目的官方版本发布动态：本地推理/量化、移动端运行时、CV 框架、离线语音。",
        url: "https://github.com/topics/on-device",
        intro: "聚合端侧开源工具链的官方 Release Notes：本地推理与量化（llama.cpp、Ollama、MLX）、移动端运行时（ExecuTorch、LiteRT、MediaPipe、coremltools）、推理格式与引擎（ONNX、ONNX Runtime、OpenVINO）、国产 CV 框架（ncnn、MNN）、离线语音（whisper.cpp、sherpa-onnx）。\n看点：重要版本的第一时间信号——新硬件后端支持、量化格式演进、新模型能力接入；其中 llama.cpp 为日更构建，日常小版本仅留痕、里程碑版本才进资讯板块。\n适合谁：想一眼看全「端侧工具链这周谁发了什么版」的工程师。" }
    ]
  }
};
