# 端侧AI每周情报站 · Edge AI Weekly

> 每周只收**最近 7 天**的端侧 AI / AI 硬件 / 科研论文动态 ｜ [在线阅读](https://zzzzhenyu-spec.github.io/edgeai-weekly/)

## 2026 · 第 51 期（2026.12.04 — 2026.12.10 · 近 7 天）

**近 7 天导读**：近 7 天聚焦：AI 眼镜超级周迎来兑现货——小米 18 与 AI 眼镜 Pro 同场发布（2nm 骁龙 8 至尊版六代、NPU 推理性能＋80%，5499 元起；眼镜 Pro 眼动追踪「见你所见」＋金融级虹膜支付，国补价 2379 元），三星×谷歌 Intelligent Eyewear 同日在韩美开售（Gemini 上镜、395 美元起、无屏 41 克），雷鸟出货破 100 万台并完成 C 轮融资，光波导厂商莫界科技累计融资 10 亿元、把可量产有显眼镜做到 25 克。模型侧开源潮延续：阿里 Qwen4 代际首个开放权重 35B-A3B、面壁 MiniCPM5 端侧智能体基座、MiniMax MFlashKV（KV 缓存搬进 NVMe 固态、存储单价较 HBM 低约 99.4%）、微软 Sico-GUI 端侧 GUI 智能体、联汇 VLX-Decide（端侧决策 97 毫秒），小米再公开首个循环大模型 MiMiMo（700B 规模、0.74% 参数增量实现 38% 深度扩展效果）。芯片与整机：高通独立 AI 协处理器并收购眼动追踪公司见臻，地瓜芯片出货破 1000 万颗，华硕 128GB 统一内存 ProArt 创14 国行 38999 元（国补后 37499 元）12 月 11 日开售；Nothing 发布首款 AI 原生录音耳机 Ear (note)，Meta Muse 登陆欧盟并计划数月内接入智能眼镜，彭博爆料苹果加码 2027 机械臂版 HomeView。 今日新增：小米 18、小米 AI 眼镜 Pro、三星×谷歌眼镜开售与小米 MiMiMo 循环大模型；本周论文换血 8 篇上新。

## 近 7 天速览

### 端侧Agent（3 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-08 | [微软开源端侧 GUI 智能体模型 Sico-GUI：基于千问 3.5 底座，0.8B-9B 四档可自主操作安卓应用](https://www.sohu.com/a/1111786818_122066679) | IT之家/搜狐科技 |
| 2026-12-07 | [Meta 个人 AI 智能体 Muse 全球扩张：欧盟上线、接入 CarPlay，数月内登陆智能眼镜](https://www.vrtuoluo.cn/546653.html) | IT之家/多家 |
| 2026-12-04 | [魅族 Flyme AI 助手新增工作模式：对话内切换千问办公、腾讯 WorkBuddy 与百度搭子](https://www.ithome.com/1/037/120.htm) | IT之家 |

### AI硬件（10 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-10 | [小米 AI 眼镜 Pro 发布：眼动追踪「见你所见」＋金融级虹膜支付，国补价 2379 元](https://www.ithome.com/1/040/115.htm) | IT之家/快科技 |
| 2026-12-10 | [三星×谷歌 Intelligent Eyewear 今日韩美开售：Gemini 上镜、395 美元起，预售曾数小时售罄](https://news.samsung.com/global/samsung-announces-december-release-for-intelligent-eyewear-bringing-a-smarter-way-to-see-the-world) | 三星官方/韩联社 |
| 2026-12-09 | [华硕 ProArt 创14 RTX Spark 国行开启预约：128GB 版 38999 元（国补后 37499 元），12 月 11 日开售](https://news.mydrivers.com/1/1172/1172096.htm) | 快科技/京东 |
| 2026-12-08 | [Nothing 发布首款 AI 原生设备 Ear (note) 录音耳机：199 美元，充电盒可连续录音 28 小时](https://www.ithome.com/1/038/957.htm) | IT之家/TechCrunch |
| 2026-12-08 | [彭博：苹果加码推进机械臂版 HomeView——9 英寸屏置于机械臂末端，力争 2027 年上架](https://www.macworld.com/article/3309107/apple-reportedly-rushing-to-ship-its-homeview-robot-in-2027.html) | 彭博社（多源转述） |
| 2026-12-08 | [光波导厂商莫界科技累计融资 10 亿元：树脂光波导把可量产有显 AI 眼镜做到 25 克](https://www.vrtuoluo.cn/546651.html) | VR陀螺/美通社 |
| 2026-12-08 | [雷鸟创新完成数亿元 C 轮融资：智能眼镜出货破 100 万台，全球第二家、中国首家](https://www.leiphone.com/category/weiwu/yrMhEwjMVE9taYIz.html) | 新京报/雷峰网 |
| 2026-12-07 | [小米 openvela 开源底座落地超 1.8 亿台设备：首届 AI 硬件开发者大赛揭晓，50 个项目覆盖十余家芯片平台](https://www.qbitai.com/2026/12/515608.html) | 量子位（厂商供稿）/雷峰网 |
| 2026-12-06 | [PICO Space Pro 正式开售即售罄：多平台 10 秒告罄，当天开启新一轮预售](https://news.qq.com/rain/a/20261206A073DN00) | IT之家/腾讯新闻 |
| 2026-12-04 | [腾讯开源具身智能系统 Apexio-1.0：认知成本降约 74%，长程任务成功率 95%](https://www.qbitai.com/2026/12/514888.html) | 量子位/腾讯 |

### 芯片厂商（3 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-07 | [高通 25.74 亿新台币全资收购台湾眼动追踪公司见臻科技：补齐 AI 眼镜交互的关键拼图](https://www.ithome.com/1/038/256.htm) | IT之家/数位时代 |
| 2026-12-07 | [地瓜机器人芯片累计出货破 1000 万颗：DDC 大会发布旭日 7 三款（最高 100 TOPS）与 Agentic Making 体系](https://www.ithome.com/1/037/903.htm) | IT之家/电子发烧友 |
| 2026-12-05 | [高通宣布为手机/平板打造独立 AI 协处理器：近存计算架构，目标 2028 年本地跑千亿参数模型](https://tech.ifeng.com/c/8yalAynMZgF) | 凤凰科技/IT之家 |

### 手机厂商（1 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-10 | [小米 18 发布：2nm 骁龙 8 至尊版六代＋徕卡双 2 亿像素，5499 元起（国补 4999 元）](https://www.ithome.com/1/040/111.htm) | IT之家/凤凰科技 |

### 大模型厂商（5 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-09 | [小米公开首个循环大模型 MiMiMo：7000 亿参数仅增 0.74% 参数实现 38% 深度扩展效果](https://www.ithome.com/1/039/535.htm) | IT之家/创业邦 |
| 2026-12-08 | [联汇开源端侧决策模型 VLX-Decide-1.0：27B/2B 双版本，决策延迟从 2 秒压至 97 毫秒](https://www.qbitai.com/2026/12/515914.html) | 量子位/36氪 |
| 2026-12-08 | [MiniMax 开源 MFlashKV：GPU 直读 NVMe 固态的 KV 缓存引擎，存储单价较 HBM 低约 99.4%](https://www.ithome.com/1/038/307.htm) | IT之家/中国闪存市场 |
| 2026-12-04 | [阿里开源 Qwen4-35B-A3B：Qwen4 代际首个开放权重，3-bit 量化 18GB 内存可跑](https://zhidx.com/p/617310.html) | 智东西/阿里千问 |
| 2026-12-04 | [面壁智能开源 MiniCPM5-15B-A2.5B：原生端侧智能体基座，iPhone 18 Pro Max 解码 52 token/s](https://tech.ifeng.com/c/8ya72R0mG2K) | IT之家/面壁智能 |

## 科研前沿（9 篇）

- **arXiv 新作跟踪（9 篇，预印本）**：[Knack: Sample-Efficient On-the-Job Learning for Fixed-Opti…](https://arxiv.org/abs/2612.14239)；[GuardMem: A Risk-Aware Gated Long-Term Memory System for I…](https://arxiv.org/abs/2612.12439)；[LLMXray: Automated Reconstruction of On-Device Foundation …](https://arxiv.org/abs/2612.08650)；[Constrained Trajectory Optimization for Inference-Time Log…](https://arxiv.org/abs/2612.08888)；[Watching the Forward Pass: Planted Sparse Payloads under W…](https://arxiv.org/abs/2612.07314)；[A Game-Integrated On-Device Gaming Assistant](https://arxiv.org/abs/2612.04595)；[Beyond Binary Benchmarks: Telemetry-Grounded Evaluation of…](https://arxiv.org/abs/2612.02758)；[Can Small Language Models Be Fine-Tuned to Reliably Reason…](https://arxiv.org/abs/2611.41807)；[Correct Precedents Induce Policy Violations in On-Device L…](https://arxiv.org/abs/2611.27216)

## 页面板块

① 近 7 天资讯（分类筛选卡片，点击看详情与配图）② 科研前沿（原文扩写中文介绍 + 论文结构图）③ 知识分享（每周知识点与排期 + 博客与厂商动态 + GitHub 端侧框架与高星仓库）

## 说明

- 每周更新，数据窗口严格为运行日往前 7 天；来源仅简体中文与英文；
- 论文收录标准：SCI 二区以上期刊 / CCF-B 以上会议；arXiv 新作以预印本标记跟踪（DBLP 核对 venue）；
- 数据更新于 2026-12-10。
