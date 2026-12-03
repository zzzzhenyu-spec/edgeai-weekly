# 端侧AI每周情报站 · Edge AI Weekly

> 每周只收**最近 7 天**的端侧 AI / AI 硬件 / 科研论文动态 ｜ [在线阅读](https://zzzzhenyu-spec.github.io/edgeai-weekly/)

## 2026 · 第 50 期（2026.11.27 — 2026.12.03 · 近 7 天）

**近 7 天导读**：近 7 天聚焦：本地 AI 成为主战场——NVIDIA 在 GTC 华盛顿发布 OpenShell 智能体沙箱与 8 台 DGX Spark 集群方案（本地跑 816B 开源模型）；亚马逊入局开放权重，Ergo 模型直接对标 Kimi K3.1 Pro 的性价比（快 50%、成本低 10%，厂商口径）；百度开源 0.5B 激活的 Unlimited SVG（图片重绘成可编辑矢量，本地可跑）；DeepSeek 开源 DeepInfer 昇腾生产级推理代码，官方数据表同时公开了与竞品的性能差距。具身智能资本与数据双热：智元新融资估值超 600 亿元（国家队在列、腾讯混元谭旭被曝带队加入），优必选 Walker S3 交出量产答卷（2070 TOPS、93% 国产化率），小米开源 Robotics-U1 多视角生成与编辑模型（1 小时示教把未见任务成功率 0%→88.9%，真机数据增广），三星人形定档 CES 2027。语音交互一日双发：千问 Qwen-Audio-3.1-Live 全双工模型与腾讯 Chatterfly 四端助手；AI 耳机开出新品类——Tacit 用无线电波读口型的无声语音头戴耳机融资 9350 万美元，Nothing 预披露 Ear (note) 配套应用 Essential（自动转录、说话人识别、MCP 连接器）。系统层下沉：开源鸿蒙 RoboOH 2.0 具身操作系统、海思 Hi-OHOS。端侧芯片与存储获资本定价：影微创新 C 轮后半年融资超 20 亿、出货破千万颗；三星被曝开发端侧 AI 专用存储 zNAND-O（2028 年出样）。小模型与新终端补位：小米把 4B 多模态模型 Xiaomi-Lens-0 开源，作为 HyperOS 4 灵感球的视觉定位底座；PANDAER×豆小宝把青少年 Pocket AI 终端打到众筹 799 元；高通 1.2 万人调研称近 60% 可穿戴用户要求数据私密。AI 眼镜监管继续收紧（奥地利校园禁令，欧洲第四国）——「录制提示」从卖点变准入门槛。 近两日新增：Tacit 无声语音头戴耳机、DeepSeek 开源昇腾生产级推理代码、三星 zNAND-O 端侧 AI 存储、小米 Xiaomi-Lens-0 开源、Nothing Essential 应用预披露、高通个人 AI 可穿戴报告、PANDAER×豆小宝 Pocket AI 终端。

## 近 7 天速览

### 行业关注事件（2 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-11-30 | [高通发布 1.2 万人个人 AI 可穿戴报告：超 60% 用户每周用 AI，智能眼镜用户达 84%，近 60% 要求数据私密](https://www.qualcomm.cn/content/dam/qcomm-martech/dm-assets/documents/files/personal-ai-research-report-cn.pdf) | 高通官方/新浪财经 |
| 2026-11-30 | [奥地利宣布 2027 年夏季学期起禁止在学校佩戴智能眼镜：欧洲监管围堵的第四国](https://www.ithome.com/1/034/303.htm) | IT之家 |

### 端侧Agent（2 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-11-30 | [腾讯发布 AI 原生语音助手 Chatterfly：四端首发、鸿蒙版在路上，「不必想好，开口就好」](https://www.ithome.com/1/034/342.htm) | 腾讯官方/IT之家 |
| 2026-11-27 | [支付宝车载助手 3.0 发布：语音点外卖、付充电费，声纹核身支付上车，80 多个品牌定点合作](https://www.ithome.com/1/033/541.htm) | IT之家/雷峰网 |

### AI硬件（12 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-02 | [小米开源具身多视角生成与编辑模型 Robotics-U1：1 小时真实示教把未见任务成功率从 0% 提到 88.9%](https://www.ithome.com/1/035/837.htm) | IT之家/小米机器人 |
| 2026-12-01 | [Tacit 推出无声语音头戴耳机：无线电波读口型转文字，499 美元，融资 9350 万美元、Arm 高通三星亚马逊参投](https://www.prnewswire.com/news-releases/tacit-launches-the-worlds-first-platform-for-silent-speech-302953394.html) | Tacit官方/PR Newswire |
| 2026-12-01 | [NVIDIA 在 GTC 华盛顿发布本地 AI 系统组合：OpenShell 智能体沙箱运行时，8 台 DGX Spark 组集群本地跑 816B 开源模型](https://blogs.nvidia.com/blog/local-ai-openshell-rtx-spark-gtc-dc/) | NVIDIA官方博客 |
| 2026-11-30 | [Nothing 预披露 Ear (note) 配套应用 Essential：自动转录＋说话人识别＋MCP 连接器，12 月 8 日随耳机登陆 Android、iOS 与桌面](https://www.ithome.com/1/035/342.htm) | IT之家/9to5Google |
| 2026-11-30 | [PANDAER 联名豆小宝发布青少年 Pocket AI 终端：内置豆包语音助手，2.14 英寸屏＋抽拉旋转摄像头，众筹 799 元起](https://news.mydrivers.com/1/1169/1169775.htm) | 快科技/IT之家 |
| 2026-11-30 | [《财经》独家：智元完成数十亿元新融资，估值超 600 亿元，国家人工智能大基金等在列](https://www.cls.cn/detail/2549541) | 财经（独家）/财联社 |
| 2026-11-29 | [优必选发布新一代工业人形机器人 Walker S3：算力 2070 TOPS、8 小时作业双电池热插拔，供应链国产化率超 93%](https://www.ithome.com/1/034/100.htm) | IT之家/新浪科技 |
| 2026-11-29 | [路透：三星人形机器人原型已向董事会展示，明年 1 月 CES 公开亮相，主打「进厂打工」](https://tech.ifeng.com/c/8yRi4Mz2NHN) | 路透社/凤凰科技 |
| 2026-11-28 | [开源鸿蒙社区发布首个具身智能操作系统 RoboOH 2.0：RoboMaestro 运行底座＋RoboFrame 本体抽象层，支持双足四足轮式旋翼](https://www.ithome.com/1/033/980.htm) | IT之家/快科技 |
| 2026-11-27 | [蚂蚁灵波开源两款「空间记忆」原生基模：LingBot-Map 2.0 建图可随时纠偏，LingBot-Navi 记忆跨任务复用，机器人端侧可跑](https://www.qbitai.com/2026/11/513227.html) | 量子位/雷峰网 |
| 2026-11-27 | [小米汽车世界模型 2.0 发布并公开实时渲染演示：支持 1-7 路摄像头视角，训练语料 1260 万段视频](https://www.ithome.com/1/033/919.htm) | IT之家/小米汽车 |
| 2026-11-27 | [宇树发布全身实时遥操「身外化身 V3.0 守护」：同步率最高 99.8%、端到端延时最低 80 毫秒](https://www.chinastarmarket.cn/detail/2547022) | 科创板日报/什么值得买 |

### 芯片厂商（3 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-01 | [消息称三星开发端侧 AI 专用存储 zNAND-O：拟用 400 层以上 V10 NAND，2028 年开始交付样品](https://www.ithome.com/1/035/201.htm) | IT之家/SamMobile |
| 2026-11-30 | [端侧 AI 芯片公司影微创新完成 C 轮融资：半年累计融资超 20 亿元，端侧芯片出货量已突破千万颗](https://36kr.com/newsflashes/4093358092485125) | 36氪（独家）/财联社 |
| 2026-11-28 | [上海海思介绍 Hi-OHOS 平台：星闪＋端侧 AI＋超高清音视频融入开源鸿蒙，瞄准百亿量级 IoT 终端轻智能升级](https://www.ithome.com/1/033/928.htm) | IT之家 |

### 手机厂商（1 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-11-30 | [小米宣布开源 4B 多模态模型 Xiaomi-Lens-0：指代分割平均 cIoU 81.4%，是 HyperOS 4「灵感球」的视觉定位底座](https://github.com/xiaomi-research/xiaomi-lens-0) | 智东西/小米官方仓库 |

### 大模型厂商（4 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-02 | [亚马逊发布开放权重模型 Ergo：主攻智能体与编码，自称比 Kimi K3.1 Pro 快 50%、成本约低 10%](https://www.ithome.com/1/035/434.htm) | IT之家/亚马逊 |
| 2026-12-01 | [DeepSeek 开源 DeepInfer 昇腾生产级推理代码：已在生产环境承接 V4.1 Flash 真实流量，首字时延 277ms](https://github.com/deepseek-ai/DeepInfer) | 财联社/DeepSeek官方仓库 |
| 2026-12-01 | [百度开源文心 Unlimited SVG：0.5B 激活参数把图片重绘成可编辑矢量代码，本地可跑](https://www.qbitai.com/2026/12/514133.html) | 量子位/百度文心 |
| 2026-11-30 | [千问发布全双工实时语音模型 Qwen-Audio-3.1-Live：双流交错架构「边听、边说、边办事」，能接住打断](https://speechhome.com/blogs/algorithm/2127351864457564160) | 千问官方/阿里云 |

## 科研前沿（10 篇）

- **arXiv 新作跟踪（10 篇，预印本）**：[LogToPersona: New Benchmark and Efficient Persona Predicti…](https://arxiv.org/abs/2611.33510)；[Correct Precedents Induce Policy Violations in On-Device L…](https://arxiv.org/abs/2611.27216)；[Decision models for UAVBench and the viability of edge dep…](https://arxiv.org/abs/2611.28331)；[CarrierKV: An Edge LLM Accelerator with Positional Carrier…](https://arxiv.org/abs/2611.26857)；[LEDGE: An Efficient Simulator for Distributed LLM Serving …](https://arxiv.org/abs/2611.24085)；[Learning through Discernment: when a small language model …](https://arxiv.org/abs/2611.23716)；[TRACK: Tool-Augmented Reasoning over Time Series for Fault…](https://arxiv.org/abs/2611.21178)；[CECAR: Cache & Expert Co-Aware Routing Accelerates On-Devi…](https://arxiv.org/abs/2611.20119)；[LazyWeights: Decode-on-Demand Edge LLMs](https://arxiv.org/abs/2611.17108)；[TQIR: Trellis Quantization with Integer Reconstruction for…](https://arxiv.org/abs/2611.15231)

## 页面板块

① 近 7 天资讯（分类筛选卡片，点击看详情与配图）② 科研前沿（原文扩写中文介绍 + 论文结构图）③ 知识分享（每周知识点与排期 + 博客与厂商动态 + GitHub 端侧框架与高星仓库）

## 说明

- 每周更新，数据窗口严格为运行日往前 7 天；来源仅简体中文与英文；
- 论文收录标准：SCI 二区以上期刊 / CCF-B 以上会议；arXiv 新作以预印本标记跟踪（DBLP 核对 venue）；
- 数据更新于 2026-12-03。
