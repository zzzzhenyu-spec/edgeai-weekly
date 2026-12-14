# 端侧AI每周情报站 · Edge AI Weekly

> 每周只收**最近 7 天**的端侧 AI / AI 硬件 / 科研论文动态 ｜ [在线阅读](https://zzzzhenyu-spec.github.io/edgeai-weekly/)

## 2026 · 第 52 期（2026.12.08 — 2026.12.14 · 近 7 天）

**近 7 天导读**：近 7 天聚焦：AI 眼镜超级周余温与转折并存——小米 18 与 AI 眼镜 Pro 同场发布（2nm 骁龙 8E6、NPU 推理＋80%，首销当晚大内存版三平台售罄；眼镜 Pro 眼动追踪＋虹膜支付国补 2379 元），三星×谷歌眼镜韩美开售、雷鸟第四代全彩光学「夏威夷」（0.15cm³ 全球最小量产全彩光机）、Rokid Color 双目全彩上 Kickstarter；豆包手机上市仅三个月即下线系统级智能体服务，约 155 款应用拒接入的「生态墙」给智能体手机路线泼了第一盆冷水。端侧开源生态加速：讯飞星火端侧模型三个多月下载破千万（社区衍生占近六成）、宇树免训练技能库、Kakao 1.3B 端侧全模态、微信 WeMM-Omni 向量五档、硅心 aiXdecision-4B 决策模型。算力侧 MiniMax MFlashKV 把 KV 缓存搬进 NVMe（单价较 HBM 低约 99.4%），昇腾大会披露 M4×昇腾单 Token KV 容量再降 4 倍、昇腾发货超百万。OpenAI 新旗舰 GPT-6.3 Astra 原生音视频＋持久模式；苹果 HomeView 27.3 首次向七款 AI 助手开屏，古尔曼曝光 2027 苹果 AI 四件套（智能眼镜、桌面机器人、带摄像头的 AirPods），亚马逊确认 2027 便携 AI 设备——2027 端侧硬件超级年已在排队。 今日新增：讯飞星火下载破千万、豆包智能体服务下线、苹果 2027 AI 阵容曝光与亚马逊 2027 便携设备确认。

## 近 7 天速览

### 行业关注事件（4 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-14 | [豆包手机下线系统级智能体服务：上市仅三个月，「智能体手机」撞上生态墙](https://m.thepaper.cn/newsDetail_forward_34694303) | 财新/澎湃/财联社 |
| 2026-12-13 | [昇腾开源软件大会：DeepSeek、Kimi、MiniMax 集体披露昇腾适配成果，单 Token KV 容量降 4 倍](https://www.ithome.com/1/041/108.htm) | IT之家/凤凰科技/C114 |
| 2026-12-13 | [古尔曼曝光苹果 2027 AI 硬件阵容：首款智能眼镜、HomeView 机器人版、带摄像头的 AirPods 四款](https://www.ithome.com/1/041/262.htm) | 彭博/IT之家 |
| 2026-12-11 | [亚马逊设备主管确认 2027 年推出便携 AI 设备「for sure」：多形态在规划中，智能眼镜在列](https://arstechnica.com/gadgets/2026/12/amazon-will-release-mobile-ai-gadgets-in-2027-customers-want-it-panay-says/) | Bloomberg采访/Ars Technica |

### 端侧Agent（2 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-11 | [北大系创企开源 aiXdecision-4B 决策模型：SWE 决策基准 92.5% 超 GPT-6 Luna，Apache-2.0 附 Claude Code 技能](https://github.com/aixcoder-plugin/aiXdecision-4b) | 智东西/GitHub |
| 2026-12-08 | [微软开源端侧 GUI 智能体模型 Sico-GUI：基于千问 3.5 底座，0.8B-9B 四档可自主操作安卓应用](https://www.sohu.com/a/1111786818_122066679) | IT之家/搜狐科技 |

### AI硬件（11 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-12 | [Rokid Color 双目全彩 AI 眼镜上 Kickstarter：4K 拍摄＋手势戒指免语音交互，众筹价 4999 元起](https://9to5google.com/2026/12/11/rokid-color-glasses-channel-the-best-meta-ray-ban-display-and-even-realities-g2-ideas/) | 9to5Google/海外科技媒体 |
| 2026-12-11 | [雷鸟发布第四代全彩光学系统「夏威夷」：0.15cm³ 全球最小量产全彩光引擎，DUV 光刻造波导](https://www.ithome.com/1/040/739.htm) | IT之家/雷峰网 |
| 2026-12-11 | [宇树开源机器人技能库 UnitreeRobotSkills：一句话让机器人绘画下棋，免训练调用现成大模型](https://www.ithome.com/1/040/732.htm) | IT之家/快科技 |
| 2026-12-10 | [苹果 HomeView 27.3 更新：首次向第三方 AI 助手开屏，ChatGPT/Claude/Gemini/Grok 六款上桌](https://9to5mac.com/2026/12/10/homeview-adds-chatgpt-claude-gemini-more-with-new-update) | MacRumors/9to5Mac/PCMag |
| 2026-12-10 | [小米 AI 眼镜 Pro 发布：眼动追踪「见你所见」＋金融级虹膜支付，国补价 2379 元](https://www.ithome.com/1/040/115.htm) | IT之家/快科技 |
| 2026-12-10 | [三星×谷歌 Intelligent Eyewear 今日韩美开售：Gemini 上镜、395 美元起，预售曾数小时售罄](https://news.samsung.com/global/samsung-announces-december-release-for-intelligent-eyewear-bringing-a-smarter-way-to-see-the-world) | 三星官方/韩联社 |
| 2026-12-09 | [华硕 ProArt 创14 RTX Spark 国行开启预约：128GB 版 38999 元（国补后 37499 元），12 月 11 日开售](https://news.mydrivers.com/1/1172/1172096.htm) | 快科技/京东 |
| 2026-12-08 | [Nothing 发布首款 AI 原生设备 Ear (note) 录音耳机：199 美元，充电盒可连续录音 28 小时](https://www.ithome.com/1/038/957.htm) | IT之家/TechCrunch |
| 2026-12-08 | [彭博：苹果加码推进机械臂版 HomeView——9 英寸屏置于机械臂末端，力争 2027 年上架](https://www.macworld.com/article/3309107/apple-reportedly-rushing-to-ship-its-homeview-robot-in-2027.html) | 彭博社（多源转述） |
| 2026-12-08 | [光波导厂商莫界科技累计融资 10 亿元：树脂光波导把可量产有显 AI 眼镜做到 25 克](https://www.vrtuoluo.cn/546651.html) | VR陀螺/美通社 |
| 2026-12-08 | [雷鸟创新完成数亿元 C 轮融资：智能眼镜出货破 100 万台，全球第二家、中国首家](https://www.leiphone.com/category/weiwu/yrMhEwjMVE9taYIz.html) | 新京报/雷峰网 |

### 手机厂商（1 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-10 | [小米 18 发布：2nm 骁龙 8 至尊版六代＋徕卡双 2 亿像素，5499 元起（国补 4999 元）](https://www.ithome.com/1/040/111.htm) | IT之家/凤凰科技 |

### 大模型厂商（7 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-14 | [讯飞星火端侧模型开源三个多月下载破千万：社区衍生贡献近六成，海外小模型榜多次登顶](https://www.ithome.com/1/041/488.htm) | IT之家/快科技 |
| 2026-12-11 | [Kakao 开源端侧全模态模型 Kanana-2-o-1.3B：13 亿参数手机本地看听读，韩语基准胜 8B/9B 对手](https://www.mk.co.kr/en/it/12231852) | 每日经济(韩)/DigitalToday |
| 2026-12-11 | [OpenAI 发布新旗舰 GPT-6.3 Astra：原生音视频感知，持久模式可自主工作超过一天](https://community.openai.com/t/introducing-gpt-6-3-astra-with-stronger-coding-native-audio-and-video-understanding-and-persistent-mode/1429732) | OpenAI公告/The Verge |
| 2026-12-10 | [微信视觉团队开源全模态向量模型 WeMM-Embedding-Omni：0.9B-35B-A3B 五档，「搜声音找视频」](https://www.ithome.com/1/040/675.htm) | IT之家/凤凰科技/新浪科技 |
| 2026-12-09 | [小米公开首个循环大模型 MiMiMo：7000 亿参数仅增 0.74% 参数实现 38% 深度扩展效果](https://www.ithome.com/1/039/535.htm) | IT之家/创业邦 |
| 2026-12-08 | [联汇开源端侧决策模型 VLX-Decide-1.0：27B/2B 双版本，决策延迟从 2 秒压至 97 毫秒](https://www.qbitai.com/2026/12/515914.html) | 量子位/36氪 |
| 2026-12-08 | [MiniMax 开源 MFlashKV：GPU 直读 NVMe 固态的 KV 缓存引擎，存储单价较 HBM 低约 99.4%](https://www.ithome.com/1/038/307.htm) | IT之家/中国闪存市场 |

## 科研前沿（9 篇）

- **arXiv 新作跟踪（9 篇，预印本）**：[Knack: Sample-Efficient On-the-Job Learning for Fixed-Opti…](https://arxiv.org/abs/2612.14239)；[GuardMem: A Risk-Aware Gated Long-Term Memory System for I…](https://arxiv.org/abs/2612.12439)；[LLMXray: Automated Reconstruction of On-Device Foundation …](https://arxiv.org/abs/2612.08650)；[Constrained Trajectory Optimization for Inference-Time Log…](https://arxiv.org/abs/2612.08888)；[Watching the Forward Pass: Planted Sparse Payloads under W…](https://arxiv.org/abs/2612.07314)；[A Game-Integrated On-Device Gaming Assistant](https://arxiv.org/abs/2612.04595)；[Beyond Binary Benchmarks: Telemetry-Grounded Evaluation of…](https://arxiv.org/abs/2612.02758)；[Can Small Language Models Be Fine-Tuned to Reliably Reason…](https://arxiv.org/abs/2611.41807)；[Correct Precedents Induce Policy Violations in On-Device L…](https://arxiv.org/abs/2611.27216)

## 页面板块

① 近 7 天资讯（分类筛选卡片，点击看详情与配图）② 科研前沿（原文扩写中文介绍 + 论文结构图）③ 知识分享（每周知识点与排期 + 博客与厂商动态 + GitHub 端侧框架与高星仓库）

## 说明

- 每周更新，数据窗口严格为运行日往前 7 天；来源仅简体中文与英文；
- 论文收录标准：SCI 二区以上期刊 / CCF-B 以上会议；arXiv 新作以预印本标记跟踪（DBLP 核对 venue）；
- 数据更新于 2026-12-14。
