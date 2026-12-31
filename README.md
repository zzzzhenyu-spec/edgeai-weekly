# 端侧AI每周情报站 · Edge AI Weekly

> 每周只收**最近 7 天**的端侧 AI / AI 硬件 / 科研论文动态 ｜ [在线阅读](https://zzzzhenyu-spec.github.io/edgeai-weekly/)

## 2026 · 第 54 期（2026.12.25 — 2026.12.31 · 近 7 天）

**近 7 天导读**：近 7 天聚焦：端侧 AI 的资本与格局坐标本周双双刷新——曦华科技以 18C 特专科技规则登陆港交所（发行价 38.88 港元、首日开盘涨约 108%），端侧 AI 芯片有了第一个纯 ASIC 二级市场标的；NE 时代 11 月榜单显示地平线以 28.2 万颗、29.6% 份额首次登顶中国高阶智驾域控芯片月度装机榜，反超英伟达 10.8 个百分点。模型侧本周的主词是「实时」与「离线」：面壁把 35B-A3B 全双工全模态模型 MiniCPM-o 5.5 开源，LES 2.0 专家调度把内存从 42.4GiB 压到 7.58GiB、在 M4 iPad 上实时本地运行；蚂蚁同日开源 7.9B 全双工语音模型 LLaDA3.0-Live；谷歌 Gemini 被拆出端侧离线对话——可下载约 2.6GB 的 Gemma 4 本地模型，断网切到端侧继续聊、同一对话内云端本地自由切换；开源应用 Mobile Dive 把微软 4B GUI 智能体模型搬上 iPhone 的 Neural Engine 本地运行，8GB 内存机型可跑。量化与内存工程继续下探：Unsloth Dynamic v3.5 把 Qwen4-35B-A3B 压到 15.7GB、保留官方 FP8 版 95% 表现，与云天励飞 Argus 的 1 bit KV 压缩同攻内存墙。个人智能体入口之争升温：腾讯元宝团队的任务型助手「小元」上架并接入全量微信小程序。具身智能三线并进：智元超拟人机器人 NORA（全身 103 自由度、微表情响应低于 200ms）、小米通用机器人基座模型 Robotics-2（一套权重 0 样本跑通 200+ 开放任务，雷军宣布近期全面开源）、元点 M1 交付全球首个消费级人形机器人 5000 台量产节点。市场对账：儿童 AI 玩具被平台下架、Seerslab 破产与 Plaud 撤出内地标志 AI 硬件第一波退潮；年度盘点显示智能眼镜三季度出货 Counterpoint 口径同比增 48%，与此前 IDC 口径方向相反，明年一季度见分晓。 今日新增：2026 端侧AI年度回顾（当日无重大发布，以年度盘点占位）；元点 M1 消费级人形机器人 5000 台量产交付（12 月 29 日事件补入）；论文换血新收「8 KB 码本在线合成端侧 LLM 权重」一篇。近两日补入：谷歌 Gemini 端侧离线对话测试、腾讯「小元」上架、Mobile Dive 本地模式上 iPhone、Unsloth Dynamic v3.5 量化与三篇 NeurIPS 2026 已发表论文。

## 近 7 天速览

### 行业关注事件（4 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-30 | [端侧 AI 芯片厂商曦华科技港交所挂牌：18C 规则上市发行价 38.88 港元，首日开盘大涨约 108%](https://www.36kr.com/p/4134136117405190) | 曦华科技/36氪 |
| 2026-12-30 | [小米发布通用机器人基座模型 Xiaomi-Robotics-2：一套权重 0 样本完成 200+ 开放任务，雷军宣布近期全面开源](https://www.ithome.com/1/049/986.htm) | 小米/IT之家 |
| 2026-12-29 | [智元发布超拟人机器人 NORA：全身 103 个自由度、微表情响应低于 200ms，首发全模态端到端交互大模型 WITA-Omni](https://www.ithome.com/1/049/102.htm) | 智元机器人/IT之家 |
| 2026-12-28 | [小鹏首次官宣芯片公司极睿智芯：专注大模型端侧推理、对外供芯，携斯年智驾与均联智行推图灵芯片 L4 重载方案](https://www.zhidx.com/p/624230.html) | 小鹏集团/智东西 |

### 端侧Agent（3 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-29 | [腾讯元宝团队推出个人 AI 助手「小元」：一句话点外卖、叫车、订餐厅，安卓版上架各大应用商店并接入全量微信小程序](https://www.ithome.com/1/049/362.htm) | 腾讯/IT之家 |
| 2026-12-26 | [开源 iPhone 应用 Mobile Dive 把 4B GUI 智能体模型搬上手机本地运行：适配 Neural Engine、8GB 内存机型可跑，语音屏幕数据不出手机](https://zhidx.com/p/624338.html) | 智东西 |
| 2026-12-25 | [范式智能开源 4B 端侧机器人规划模型 Phai-E1：无网环境长程任务规划，官方称逼近云端旗舰直驱方案](https://www.qbitai.com/2026/12/519396.html) | 范式智能/量子位 |

### AI硬件（1 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-25 | [AI 纪要硬件公司 Plaud 中国区巨震：被曝 5 分钟会议宣布放弃市场、多部门裁员，官方回应「战略调整而非退出」](https://www.ithome.com/1/047/610.htm) | 雷峰网鲸犀/IT之家 |

### 芯片厂商（4 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-30 | [地平线首次登顶中国高阶智驾域控芯片月度装机榜：11 月 28.2 万颗、份额 29.6%，反超英伟达 10.8 个百分点](https://www.ithome.com/1/050/007.htm) | 地平线/NE时代 |
| 2026-12-29 | [摩尔线程 MDC 2026：S180 全功能显卡瞄准本地千亿参数推理，「庐山」工程首片国产晶圆亮相，MUSA 开发者破 100 万](https://www.ithome.com/1/048/936.htm) | 摩尔线程/科创板日报 |
| 2026-12-28 | [云天励飞发布 KV Cache 极低比特压缩技术 Argus：1 bit 精度 SOTA、1.25 bit 近无损，4B 模型 32K 上下文缓存从 4.5GiB 压到约 288MiB](http://stock.10jqka.com.cn/20261228/c683322468.shtml) | 云天励飞/证券时报 |
| 2026-12-26 | [华为海思发布穿戴 RISC-V 芯片 Hi3322V：双核 MCPU+自研 2.5D 图形引擎+Nano NPU 50 GOPS，支持星闪 2.0，价格不到 2 美元](https://www.ithome.com/1/047/896.htm) | 华为海思/IT之家 |

### 大模型厂商（6 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-30 | [面壁智能开源 MiniCPM-o 5.5：35B-A3B 全双工全模态模型经 LES 2.0 压到 7.58GiB 内存在 M4 iPad 上实时本地运行](https://www.ithome.com/1/049/823.htm) | 面壁智能/IT之家 |
| 2026-12-30 | [蚂蚁开源 LLaDA3.0-Live：7.9B 中英双语全双工语音模型双榜开源第一，接话 0.73 秒、被打断 0.60 秒内停住](https://m.zhidx.com/p/624896.html) | 蚂蚁集团/智东西 |
| 2026-12-30 | [Unsloth 推出 Dynamic v3.5 量化算法：Qwen4-35B-A3B 压到 15.7GB、保留官方 FP8 版 95% 表现，16GB 内存可跑](https://www.ithome.com/1/049/661.htm) | Unsloth/IT之家 |
| 2026-12-29 | [谷歌 Gemini 测试端侧离线对话：可下载约 2.6GB 的 Gemma 4 本地模型，断网切到端侧继续聊、同一对话内云端本地自由切换](https://www.ithome.com/1/049/410.htm) | 谷歌/IT之家 |
| 2026-12-28 | [自变量把具身平台「衍进」升级为 MaaS：开源基座 WALL-OSS-1.0 开放 API 调用，商用版支持本地与边缘部署](https://www.smarthey.com/detail/997175828764.html) | 自变量机器人/DoNews |
| 2026-12-26 | [蚂蚁百灵开源 Ling-3.3-flash：560B 总参激活 25B 登顶开源 Flash 档，适配平头哥真武 AI 芯片](https://zhidx.com/p/624120.html) | 蚂蚁百灵/智东西 |

### 行业动态（10 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-31 | [2026 端侧AI年度回顾：智能体手机迎来「系统级破冰年」，机器人大脑从云端下沉到本体](https://m.cls.cn/detail/2578345) | 科创板日报/财联社 |
| 2026-12-29 | [元点 M1 达成全球首个消费级人形机器人 5000 台量产交付：自建工厂日产能超 100 台，定位家庭端侧物理 AI 入口](https://www.ithome.com/1/049/430.htm) | 元点机器人/IT之家 |
| 2026-12-28 | [宇树开源 Dex5-S 灵巧手两套新技能：可微世界模型加强化学习练出每秒 402° 转笔，单台 RGB 相机 30fps 裸手遥操](https://www.ithome.com/1/048/648.htm) | 宇树科技/IT之家 |
| 2026-12-27 | [比亚迪给约 300 万天神之眼 C 用户 OTA 推送城市领航纯视觉版：终身免费、不依赖高精地图，三批推送到明年 2 月底](https://www.ithome.com/1/048/226.htm) | 比亚迪/IT之家 |
| 2026-12-26 | [谷歌联手通用汽车重塑 OnStar 助手：车云混合架构，本地指令端侧执行、断网可回退，首发凯迪拉克 LYRIQ](https://www.ithome.com/1/047/967.htm) | 谷歌云×通用/IT之家 |
| 2026-12-26 | [海思星闪 Mesh 正式开放：候选信道 37 个、干扰中断时长仅为传统方案 1/8；开源鸿蒙智能硬件突破 13.5 亿台、星闪芯片出货超 3.8 亿颗](https://www.ithome.com/1/048/007.htm) | 华为海思/IT之家 |
| 2026-12-26 | [两家机构给人形机器人对账：赛迪称我国全年产量将破 10 万台、出货占全球九成以上，IDC 口径全球出货约 7 万台](https://www.ithome.com/1/047/869.htm) | 赛迪研究院/IT之家 |
| 2026-12-25 | [Oura 诉三星 Galaxy Ring 专利案初裁二度延期至 2027 年 1 月 11 日，双方在 ITC 交叉起诉、败诉方戒指或被禁止进口美国](https://www.ithome.com/1/047/258.htm) | IT之家 |
| 2026-12-25 | [韩国 AI 眼镜厂商 Seerslab 被宣告破产：眼镜软件与 4 项商标起拍 5.157 亿韩元，因欠约 1000 万韩元服务器费停服](https://www.vrtuoluo.cn/546805.html) | VR陀螺/搜狐 |
| 2026-12-25 | [英国 Humanoid 轮式人形机器人明年 1 月进驻舍弗勒两座德国工厂：每天须稳定运行 16 小时，英伟达芯片算 AI、博世代工](https://www.ithome.com/1/047/770.htm) | Humanoid/IT之家 |

## 科研前沿（13 篇）

- **arXiv 新作跟踪（10 篇，预印本）**：[SLIM-Q: Empirical Analysis of Tied-Embedding Compression, …](https://arxiv.org/abs/2612.46551)；[Agentic IoT Benchmarking Through End-to-End Evaluation of …](https://arxiv.org/abs/2612.46468)；[QUESO: Storage-Assisted Quantization Error Compensation fo…](https://arxiv.org/abs/2612.44512)；[Characterizing and Exploiting Dispatch Regimes in Heteroge…](https://arxiv.org/abs/2612.44062)；[CPUTalks: Implementing Speech and Language Pipelines on CP…](https://arxiv.org/abs/2612.41603)；[HuffEdge: A Resource-Efficient FPGA Accelerator for Memory…](https://arxiv.org/abs/2612.42346)；[Utility-Guided Knowledge Sharing for Efficient and Privacy…](https://arxiv.org/abs/2612.41260)；[AquaPIC: Boosting On-device LLM Quantization via Prefetchi…](https://arxiv.org/abs/2612.36316)；[Efficient On-Device Vector Retrieval with Matryoshka Adapt…](https://arxiv.org/abs/2612.36185)；[Universal 8 KB Codebooks for On-the-Fly Edge LLM Weight Sy…](https://arxiv.org/abs/2612.48589)

- **已发表精选（3 篇，CCF-A / 顶会）**：[NPUsper: Eliminating Redundant Computation for Real-Time W…](https://neurips.cc/virtual/2026/poster/152954)；[MobileMoE: Scaling On-Device Mixture of Experts](https://neurips.cc/virtual/2026/poster/150777)；[MemArena: An Ego-Centric Benchmark for On-Device Agentic P…](https://neurips.cc/virtual/2026/poster/139685)

## 页面板块

① 近 7 天资讯（分类筛选卡片，点击看详情与配图）② 科研前沿（原文扩写中文介绍 + 论文结构图；「已发表·高质量」收 CCF-B 以上会议论文）③ 知识分享（每周知识点与排期 + 博客与厂商动态 + GitHub 端侧框架与高星仓库）④ [月度总结](monthly.html)（每月一次的趋势复盘，结论附原文链接）

## 说明

- 每周更新，数据窗口严格为运行日往前 7 天；来源仅简体中文与英文；
- 论文收录标准：SCI 二区以上期刊 / CCF-B 以上会议；arXiv 新作以预印本标记跟踪（DBLP 核对 venue）；
- 数据更新于 2026-12-31。
