# 端侧AI每周情报站 · Edge AI Weekly

> 每周只收**最近 7 天**的端侧 AI / AI 硬件 / 科研论文动态 ｜ [在线阅读](https://zzzzhenyu-spec.github.io/edgeai-weekly/)

## 2026 · 第 51 期（2026.12.02 — 2026.12.08 · 近 7 天）

**近 7 天导读**：近 7 天聚焦：端侧 AI 的开源与算力双线同时跨档——模型侧阿里开源 Qwen4 代际首个开放权重 35B-A3B（3-bit 量化 18GB 内存可跑、单任务成本降六分之五），面壁开源原生端侧智能体基座 MiniCPM5-15B-A2.5B（iPhone 18 Pro Max 解码 52 token/s），微信 AI 开源端侧统一模型 WePM（一套骨干撑检索/生成/决策、约 8GB 权重较三模型组合减 61.9%），MiniMax 发布 2.74T 开源旗舰 M4（AA 智能指数 47 分开源权重第一、昇腾高效推理、港股大涨），小米 openvela 开源 AIoT 底座落地超 1.8 亿台设备；MiniMax 开源 MFlashKV 引擎把 KV 缓存搬进 NVMe 固态（存储单价较 HBM 低约 99.4%、昇腾 950DT 适配），微软基于千问 3.5 底座开源端侧 GUI 智能体 Sico-GUI（0.8B-9B 四档、MIT 协议）。芯片侧高通宣布独立 AI 协处理器（近存计算、目标 2028 年手机本地跑千亿参数）并以 25.74 亿新台币收购眼动追踪公司见臻，地瓜机器人芯片累计出货破 1000 万颗、旭日 7 三款明年登场。全双工语音赛道，清华系 LingX-Live-1 在 τ-Voice 2.0 以 80.7% 超 GPT-Live-1。AI 眼镜超级周预热：雷鸟创新智能眼镜出货破 100 万台（全球第二家、中国首家）并完成 C 轮数亿元融资，PICO Space Pro 开售即售罄（12 月 20 日左右到货），Meta 口袋设备 Muse Charm、小米 AI 眼镜 Pro 定档 12 月 10 日、魅族 AI 小方块入网。智能体入口升温（OPPO×阿里「智能终端＋个人智能体」、魅族工作模式一键切换三家办公智能体）；腾讯 Apexio-1.0 把具身系统「认知成本」降约 74% 并开源。监管坐标：DeepSeek 发布开源风险分级 L1/L2/L3 政策。 今日新增：雷鸟创新 C 轮融资与出货破 100 万台、微软开源 Sico-GUI 端侧 GUI 智能体、MiniMax 开源 MFlashKV；高通收购见臻、地瓜旭日 7 与小米 openvela 为昨日事件补录。

## 近 7 天速览

### 行业关注事件（1 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-03 | [OPPO 与阿里深化战略合作：聚焦「智能终端＋个人智能体」，小布助手已可调用支付宝 200 项服务](https://www.ithome.com/1/036/223.htm) | 阿里云官方/IT之家 |

### 端侧Agent（3 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-08 | [微软开源端侧 GUI 智能体模型 Sico-GUI：基于千问 3.5 底座，0.8B-9B 四档可自主操作安卓应用](https://www.sohu.com/a/1111786818_122066679) | IT之家/搜狐科技 |
| 2026-12-04 | [魅族 Flyme AI 助手新增工作模式：对话内切换千问办公、腾讯 WorkBuddy 与百度搭子](https://www.ithome.com/1/037/120.htm) | IT之家 |
| 2026-12-02 | [Claude 正式登陆 Apple Watch：抬手即可双向语音对话，需 watchOS 26 及以上](https://www.163.com/dy/article/LD4THVKG051191D6.html) | 36氪/网易科技 |

### AI硬件（10 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-08 | [雷鸟创新完成数亿元 C 轮融资：智能眼镜出货破 100 万台，全球第二家、中国首家](https://www.leiphone.com/category/weiwu/yrMhEwjMVE9taYIz.html) | 新京报/雷峰网 |
| 2026-12-07 | [小米 openvela 开源底座落地超 1.8 亿台设备：首届 AI 硬件开发者大赛揭晓，50 个项目覆盖十余家芯片平台](https://www.qbitai.com/2026/12/515608.html) | 量子位（厂商供稿）/雷峰网 |
| 2026-12-06 | [PICO Space Pro 正式开售即售罄：多平台 10 秒告罄，当天开启新一轮预售](https://news.qq.com/rain/a/20261206A073DN00) | IT之家/腾讯新闻 |
| 2026-12-04 | [腾讯开源具身智能系统 Apexio-1.0：认知成本降约 74%，长程任务成功率 95%](https://www.qbitai.com/2026/12/514888.html) | 量子位/腾讯 |
| 2026-12-03 | [Meta 发布首款 AI 随身设备 Muse Charm：299 美元钥匙扣大小，配 5G 可脱离手机独立在线](https://www.cls.cn/detail/2552584) | 财联社/爱范儿 |
| 2026-12-03 | [小米 AI 眼镜 Pro 开启 1 元预定：爆料称 12 月 10 日与小米 18 同台、与安卓 XR 眼镜撞档](https://www.sohu.com/a/1109994795_121423427) | IT之家/搜狐科技 |
| 2026-12-02 | [字节 PICO 时隔两年多发布旗舰 MR 头显 Space Pro：头显 264g 分体式设计，15999 元起](https://www.thepaper.cn/newsDetail_forward_34613538) | 澎湃新闻/VR陀螺 |
| 2026-12-02 | [NVIDIA 在 GTC 发布开放机器人模型组合：Alpamayo 2 Edge 2B 边缘导航，GR00T 2 早期访问即将开放](https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries) | NVIDIA Newsroom/IT之家 |
| 2026-12-02 | [小米开源具身多视角生成与编辑模型 Robotics-U1：1 小时真实示教把未见任务成功率从 0% 提到 88.9%](https://www.ithome.com/1/035/837.htm) | IT之家/小米机器人 |
| 2026-12-02 | [魅族回应新机入网：非手机而是端侧 AI 硬件「AI 小方块」，4 英寸屏配 Flyme AIOS](https://www.ithome.com/1/035/712.htm) | IT之家/C114 |

### 芯片厂商（4 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-07 | [高通 25.74 亿新台币全资收购台湾眼动追踪公司见臻科技：补齐 AI 眼镜交互的关键拼图](https://www.ithome.com/1/038/256.htm) | IT之家/数位时代 |
| 2026-12-07 | [地瓜机器人芯片累计出货破 1000 万颗：DDC 大会发布旭日 7 三款（最高 100 TOPS）与 Agentic Making 体系](https://www.ithome.com/1/037/903.htm) | IT之家/电子发烧友 |
| 2026-12-05 | [高通宣布为手机/平板打造独立 AI 协处理器：近存计算架构，目标 2028 年本地跑千亿参数模型](https://tech.ifeng.com/c/8yalAynMZgF) | 凤凰科技/IT之家 |
| 2026-12-03 | [The Information：特斯拉取消 AI4.5 车载 AI 芯片，评估以 Optimus 用 AI5/AI6 芯片补位](https://www.ithome.com/1/036/099.htm) | The Information/IT之家 |

### 大模型厂商（9 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-08 | [MiniMax 开源 MFlashKV：GPU 直读 NVMe 固态的 KV 缓存引擎，存储单价较 HBM 低约 99.4%](https://www.ithome.com/1/038/307.htm) | IT之家/中国闪存市场 |
| 2026-12-04 | [阿里开源 Qwen4-35B-A3B：Qwen4 代际首个开放权重，3-bit 量化 18GB 内存可跑](https://zhidx.com/p/617310.html) | 智东西/阿里千问 |
| 2026-12-04 | [面壁智能开源 MiniCPM5-15B-A2.5B：原生端侧智能体基座，iPhone 18 Pro Max 解码 52 token/s](https://tech.ifeng.com/c/8ya72R0mG2K) | IT之家/面壁智能 |
| 2026-12-03 | [微信 AI 开源端侧统一模型 WePM：一套骨干支撑检索、生成与决策，约 8GB 权重顶三个专用模型](https://www.pingwest.com/w/320192) | 品玩/凤凰科技 |
| 2026-12-03 | [DeepSeek 发布开源 AI 风险管理政策：设 L1/L2/L3 三级标准，最强模型开源将过「安检」](https://www.ithome.com/1/036/622.htm) | IT之家/C114 |
| 2026-12-03 | [MiniMax 发布开源旗舰 M4：总参 2.74T、每 token 激活约 66B，1M 上下文原生多模态](https://platform.minimax.cn/docs/release-notes/models) | MiniMax开放平台/香港经济日报 |
| 2026-12-02 | [谷歌发布 Gemini 4 Live 与 Live Translate：首音频延迟 0.39 秒，70 多种语言实时同传](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/) | Google官方博客 |
| 2026-12-02 | [亚马逊发布开放权重模型 Ergo：主攻智能体与编码，自称比 Kimi K3.1 Pro 快 50%、成本约低 10%](https://www.ithome.com/1/035/434.htm) | IT之家/亚马逊 |
| 2026-12-02 | [清华系聆芯智语发布全双工语音模型 LingX-Live-1：τ-Voice 2.0 得分 80.7% 超 GPT-Live-1](https://www.163.com/dy/article/LD5OV2GD0556D8SL.html) | 网易科技/智源社区 |

## 科研前沿（10 篇）

- **arXiv 新作跟踪（10 篇，预印本）**：[Beyond Binary Benchmarks: Telemetry-Grounded Evaluation of…](https://arxiv.org/abs/2612.02758)；[Access Control for Agentic AI: From Permissions to Effects](https://arxiv.org/abs/2611.40914)；[Can Small Language Models Be Fine-Tuned to Reliably Reason…](https://arxiv.org/abs/2611.41807)；[Small Models Think Better When They Reflect Polycontextura…](https://arxiv.org/abs/2611.41253)；[Enhancing sLLM Translation for the Construction Domain via…](https://arxiv.org/abs/2611.40458)；[ReCoNav: On-Demand Compensation for Quantized Vision-and-L…](https://arxiv.org/abs/2611.39103)；[Nexus: Empowering Every Device with Safe On-Device AI](https://arxiv.org/abs/2611.36245)；[Efficient domain-adaptation of Whisper on resource constra…](https://arxiv.org/abs/2611.36405)；[Building Fully On-Device GUI Agents with Mobile NPUs](https://arxiv.org/abs/2611.20772)；[Metal Sandbox: Isolated Execution and Command Scheduling f…](https://arxiv.org/abs/2611.17294)

## 页面板块

① 近 7 天资讯（分类筛选卡片，点击看详情与配图）② 科研前沿（原文扩写中文介绍 + 论文结构图）③ 知识分享（每周知识点与排期 + 博客与厂商动态 + GitHub 端侧框架与高星仓库）

## 说明

- 每周更新，数据窗口严格为运行日往前 7 天；来源仅简体中文与英文；
- 论文收录标准：SCI 二区以上期刊 / CCF-B 以上会议；arXiv 新作以预印本标记跟踪（DBLP 核对 venue）；
- 数据更新于 2026-12-08。
