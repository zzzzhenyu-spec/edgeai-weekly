# 端侧AI每周情报站 · Edge AI Weekly

> 每周只收**最近 7 天**的端侧 AI / AI 硬件 / 科研论文动态 ｜ [在线阅读](https://zzzzhenyu-spec.github.io/edgeai-weekly/)

## 2026 · 第 50 期（2026.11.26 — 2026.12.02 · 近 7 天）

**近 7 天导读**：近 7 天聚焦：本地 AI 成为主战场——NVIDIA 在 GTC 华盛顿发布 OpenShell 智能体沙箱与 8 台 DGX Spark 集群方案（本地跑 816B 开源模型）；亚马逊入局开放权重，Ergo 模型直接对标 Kimi K3.1 Pro 的性价比（快 50%、成本低 10%，厂商口径）；百度开源 0.5B 激活的 Unlimited SVG（图片重绘成可编辑矢量，本地可跑）；峰瞰 PeakStation 以智驾芯片改造对标 DGX Spark。具身智能资本与数据双热：智元新融资估值超 600 亿元（国家队在列、腾讯混元谭旭被曝带队加入），优必选 Walker S3 交出量产答卷（2070 TOPS、93% 国产化率），小米开源 Robotics-U1 多视角生成与编辑模型（1 小时示教把未见任务成功率 0%→88.9%，真机数据增广），三星人形定档 CES 2027。语音交互一日双发：千问 Qwen-Audio-3.1-Live 全双工模型与腾讯 Chatterfly 四端助手。系统层下沉：开源鸿蒙 RoboOH 2.0 具身操作系统、海思 Hi-OHOS。端侧芯片获资本定价：影微创新 C 轮后半年融资超 20 亿、出货破千万颗。AI 眼镜监管四国连击（韩德荷奥）——「录制提示」从卖点变准入门槛，英国自民党跟进提案。 今日新增：亚马逊 Ergo 开放权重模型、小米具身多视角生成与编辑模型 Robotics-U1 开源。

## 近 7 天速览

### 行业关注事件（3 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-11-30 | [奥地利宣布 2027 年夏季学期起禁止在学校佩戴智能眼镜：欧洲监管围堵的第四国](https://www.ithome.com/1/034/303.htm) | IT之家 |
| 2026-11-26 | [黎曼猜想证明「瘦身」成功：Anthropic 研究员用 Claude 把 1700 万行 Lean 代码重构到 7.6 万行，压缩 99.56%](https://www.qbitai.com/2026/11/512819.html) | 量子位/Anthropic |
| 2026-11-26 | [荷兰三家机构入禀法院求禁售 Meta 智能眼镜：指违反欧洲隐私法，12 月中旬简易判决](https://tech.ifeng.com/c/8yNPIyAsIHX) | 凤凰科技/C114 |

### 端侧Agent（2 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-11-30 | [腾讯发布 AI 原生语音助手 Chatterfly：四端首发、鸿蒙版在路上，「不必想好，开口就好」](https://www.ithome.com/1/034/342.htm) | 腾讯官方/IT之家 |
| 2026-11-27 | [支付宝车载助手 3.0 发布：语音点外卖、付充电费，声纹核身支付上车，80 多个品牌定点合作](https://www.ithome.com/1/033/541.htm) | IT之家/雷峰网 |

### AI硬件（11 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-02 | [小米开源具身多视角生成与编辑模型 Robotics-U1：1 小时真实示教把未见任务成功率从 0% 提到 88.9%](https://www.ithome.com/1/035/837.htm) | IT之家/小米机器人 |
| 2026-12-01 | [NVIDIA 在 GTC 华盛顿发布本地 AI 系统组合：OpenShell 智能体沙箱运行时，8 台 DGX Spark 组集群本地跑 816B 开源模型](https://blogs.nvidia.com/blog/local-ai-openshell-rtx-spark-gtc-dc/) | NVIDIA官方博客 |
| 2026-11-30 | [《财经》独家：智元完成数十亿元新融资，估值超 600 亿元，国家人工智能大基金等在列](https://www.cls.cn/detail/2549541) | 财经（独家）/财联社 |
| 2026-11-29 | [优必选发布新一代工业人形机器人 Walker S3：算力 2070 TOPS、8 小时作业双电池热插拔，供应链国产化率超 93%](https://www.ithome.com/1/034/100.htm) | IT之家/新浪科技 |
| 2026-11-29 | [路透：三星人形机器人原型已向董事会展示，明年 1 月 CES 公开亮相，主打「进厂打工」](https://tech.ifeng.com/c/8yRi4Mz2NHN) | 路透社/凤凰科技 |
| 2026-11-28 | [开源鸿蒙社区发布首个具身智能操作系统 RoboOH 2.0：RoboMaestro 运行底座＋RoboFrame 本体抽象层，支持双足四足轮式旋翼](https://www.ithome.com/1/033/980.htm) | IT之家/快科技 |
| 2026-11-27 | [蚂蚁灵波开源两款「空间记忆」原生基模：LingBot-Map 2.0 建图可随时纠偏，LingBot-Navi 记忆跨任务复用，机器人端侧可跑](https://www.qbitai.com/2026/11/513227.html) | 量子位/雷峰网 |
| 2026-11-27 | [小米汽车世界模型 2.0 发布并公开实时渲染演示：支持 1-7 路摄像头视角，训练语料 1260 万段视频](https://www.ithome.com/1/033/919.htm) | IT之家/小米汽车 |
| 2026-11-27 | [宇树发布全身实时遥操「身外化身 V3.0 守护」：同步率最高 99.8%、端到端延时最低 80 毫秒](https://www.chinastarmarket.cn/detail/2547022) | 科创板日报/什么值得买 |
| 2026-11-26 | [蔚来发布世界模型 NWM 3.0：隐式世界模型省去渲染获百倍级训练加速，座舱车控任务完成率从 40% 提至 95.3%](https://www.qbitai.com/2026/11/512897.html) | 量子位/蔚来官方 |
| 2026-11-26 | [峰瞰智能高交会发布桌面级国产 AI 主机 PeakStation：智驾芯片改造近 500 TOPS、96GB 显存，对标 DGX Spark](https://www.jazzyear.com/article_info.html?id=1915) | 甲子光年（独家） |

### 芯片厂商（2 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-11-30 | [端侧 AI 芯片公司影微创新完成 C 轮融资：半年累计融资超 20 亿元，端侧芯片出货量已突破千万颗](https://36kr.com/newsflashes/4093358092485125) | 36氪（独家）/财联社 |
| 2026-11-28 | [上海海思介绍 Hi-OHOS 平台：星闪＋端侧 AI＋超高清音视频融入开源鸿蒙，瞄准百亿量级 IoT 终端轻智能升级](https://www.ithome.com/1/033/928.htm) | IT之家 |

### 大模型厂商（4 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-02 | [亚马逊发布开放权重模型 Ergo：主攻智能体与编码，自称比 Kimi K3.1 Pro 快 50%、成本约低 10%](https://www.ithome.com/1/035/434.htm) | IT之家/亚马逊 |
| 2026-12-01 | [百度开源文心 Unlimited SVG：0.5B 激活参数把图片重绘成可编辑矢量代码，本地可跑](https://www.qbitai.com/2026/12/514133.html) | 量子位/百度文心 |
| 2026-11-30 | [千问发布全双工实时语音模型 Qwen-Audio-3.1-Live：双流交错架构「边听、边说、边办事」，能接住打断](https://speechhome.com/blogs/algorithm/2127351864457564160) | 千问官方/阿里云 |
| 2026-11-26 | [腾讯混元开源草稿模型 DFly2：与目标模型共享 KV 缓存零额外显存，长文与智能体场景加速最高 4.2 倍](https://www.ithome.com/1/032/929.htm) | IT之家/腾讯混元 |

## 科研前沿（10 篇）

- **arXiv 新作跟踪（10 篇，预印本）**：[LogToPersona: New Benchmark and Efficient Persona Predicti…](https://arxiv.org/abs/2611.33510)；[Correct Precedents Induce Policy Violations in On-Device L…](https://arxiv.org/abs/2611.27216)；[Decision models for UAVBench and the viability of edge dep…](https://arxiv.org/abs/2611.28331)；[CarrierKV: An Edge LLM Accelerator with Positional Carrier…](https://arxiv.org/abs/2611.26857)；[LEDGE: An Efficient Simulator for Distributed LLM Serving …](https://arxiv.org/abs/2611.24085)；[Learning through Discernment: when a small language model …](https://arxiv.org/abs/2611.23716)；[TRACK: Tool-Augmented Reasoning over Time Series for Fault…](https://arxiv.org/abs/2611.21178)；[CECAR: Cache & Expert Co-Aware Routing Accelerates On-Devi…](https://arxiv.org/abs/2611.20119)；[LazyWeights: Decode-on-Demand Edge LLMs](https://arxiv.org/abs/2611.17108)；[TQIR: Trellis Quantization with Integer Reconstruction for…](https://arxiv.org/abs/2611.15231)

## 页面板块

① 近 7 天资讯（分类筛选卡片，点击看详情与配图）② 科研前沿（原文扩写中文介绍 + 论文结构图）③ 知识分享（每周知识点与排期 + 博客与厂商动态 + GitHub 端侧框架与高星仓库）

## 说明

- 每周更新，数据窗口严格为运行日往前 7 天；来源仅简体中文与英文；
- 论文收录标准：SCI 二区以上期刊 / CCF-B 以上会议；arXiv 新作以预印本标记跟踪（DBLP 核对 venue）；
- 数据更新于 2026-12-02。
