# 端侧AI每周情报站 · Edge AI Weekly

> 每周只收**最近 7 天**的端侧 AI / AI 硬件 / 科研论文动态 ｜ [在线阅读](https://zzzzhenyu-spec.github.io/edgeai-weekly/)

## 2026 · 第 50 期（2026.11.29 — 2026.12.05 · 近 7 天）

**近 7 天导读**：近 7 天聚焦：端侧开源双发开卷——阿里开源 Qwen4 代际首个开放权重 35B-A3B（3-bit 量化 18GB 内存可跑、单任务成本降六分之五），面壁智能开源原生端侧智能体基座 MiniCPM5-15B-A2.5B（iPhone 18 Pro Max 解码 52 token/s、3GB 内存档 30 token/s），MiniMax 发布 2.74T 开源旗舰 M4（权重几周内开放、国产芯片高效推理），微信 AI 开源端侧统一模型 WePM（一套骨干撑检索/生成/决策、约 8GB 权重）。本地 AI 与机器人「大脑」同场：NVIDIA 在 GTC 华盛顿连发 OpenShell 智能体沙箱、8 台 DGX Spark 集群跑 816B 开源模型与开放机器人模型组合（Alpamayo 2 Edge 2B＋GR00T 2 早期访问）。谷歌 Gemini 4 Live 实时语音首音频延迟 0.39 秒、70 多种语言同传（12 月 10 日随眼镜首发）；清华系聆芯智语全双工 LingX-Live-1 在 τ-Voice 2.0 拿到 80.7%、超过 GPT-Live-1；阶跃 Step 5 正式版 AA 指数 40 分；腾讯混元 Hy4 flash 量化权重 64GB Mac mini 可跑；亚马逊 Ergo 开放权重对标性价比；腾讯另开源具身系统 Apexio-1.0（认知成本降约 74%、长程任务成功率 95%）。终端大件密集：PICO Space Pro 回归（264g 分体式、15999 元起）、Meta 首款 AI 随身设备 Muse Charm（299 美元、5G 独立在线）、小米 AI 眼镜 Pro 开启预定（12 月 10 日与安卓 XR 眼镜撞档）、Claude 登上 Apple Watch、奔驰把 Meta AI 眼镜接进车机、魅族「AI 小方块」入网（4 英寸屏＋Flyme AIOS 的非手机端侧硬件）。智能体入口升温：OPPO×阿里「智能终端＋个人智能体」、魅族 Flyme AI 工作模式一键切换千问办公/WorkBuddy/百度搭子。芯片与车载：高通宣布打造独立 AI 协处理器（近存计算、目标 2028 年手机本地跑千亿参数模型）、特斯拉被曝取消 AI4.5 车载芯片、炬芯存算一体出货数百万颗、九识世界模型＋VLA 全量上车万台。监管坐标：DeepSeek 发布开源 AI 风险管理政策（L1/L2/L3 三级标准、最强模型公开权重须先过安全条件）、腿式机器人出口管制（12 月 29 日施行）、奥地利校园智能眼镜禁令。 今日新增：高通独立 AI 协处理器、DeepSeek 开源风险管理政策、腾讯具身智能系统 Apexio-1.0、魅族 AI 小方块、LingX-Live-1 全双工语音模型、微信 AI 开源端侧统一模型 WePM。

## 近 7 天速览

### 行业关注事件（4 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-03 | [OPPO 与阿里深化战略合作：聚焦「智能终端＋个人智能体」，小布助手已可调用支付宝 200 项服务](https://www.ithome.com/1/036/223.htm) | 阿里云官方/IT之家 |
| 2026-11-30 | [商务部、海关总署对部分腿式机器人相关物项实施出口管制：公告 2026 年第 63 号，12 月 29 日起施行](https://www.mofcom.gov.cn/zwgk/zcfb/art/2026/art_15dd5d4a7e144c8ebbe2ce80f446d05f.html) | 商务部公告/金杜解读 |
| 2026-11-30 | [高通发布 1.2 万人个人 AI 可穿戴报告：超 60% 用户每周用 AI，智能眼镜用户达 84%，近 60% 要求数据私密](https://www.qualcomm.cn/content/dam/qcomm-martech/dm-assets/documents/files/personal-ai-research-report-cn.pdf) | 高通官方/新浪财经 |
| 2026-11-30 | [奥地利宣布 2027 年夏季学期起禁止在学校佩戴智能眼镜：欧洲监管围堵的第四国](https://www.ithome.com/1/034/303.htm) | IT之家 |

### 端侧Agent（3 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-04 | [魅族 Flyme AI 助手新增工作模式：对话内切换千问办公、腾讯 WorkBuddy 与百度搭子](https://www.ithome.com/1/037/120.htm) | IT之家 |
| 2026-12-02 | [Claude 正式登陆 Apple Watch：抬手即可双向语音对话，需 watchOS 26 及以上](https://www.163.com/dy/article/LD4THVKG051191D6.html) | 36氪/网易科技 |
| 2026-11-30 | [腾讯发布 AI 原生语音助手 Chatterfly：四端首发、鸿蒙版在路上，「不必想好，开口就好」](https://www.ithome.com/1/034/342.htm) | 腾讯官方/IT之家 |

### AI硬件（17 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-04 | [腾讯开源具身智能系统 Apexio-1.0：认知成本降约 74%，长程任务成功率 95%](https://www.qbitai.com/2026/12/514888.html) | 量子位/腾讯 |
| 2026-12-03 | [Meta 发布首款 AI 随身设备 Muse Charm：299 美元钥匙扣大小，配 5G 可脱离手机独立在线](https://www.cls.cn/detail/2552584) | 财联社/爱范儿 |
| 2026-12-03 | [小米 AI 眼镜 Pro 开启 1 元预定：爆料称 12 月 10 日与小米 18 同台、与安卓 XR 眼镜撞档](https://www.sohu.com/a/1109994795_121423427) | IT之家/搜狐科技 |
| 2026-12-02 | [字节 PICO 时隔两年多发布旗舰 MR 头显 Space Pro：头显 264g 分体式设计，15999 元起](https://www.thepaper.cn/newsDetail_forward_34613538) | 澎湃新闻/VR陀螺 |
| 2026-12-02 | [NVIDIA 在 GTC 发布开放机器人模型组合：Alpamayo 2 Edge 2B 边缘导航，GR00T 2 早期访问即将开放](https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries) | NVIDIA Newsroom/IT之家 |
| 2026-12-02 | [小米开源具身多视角生成与编辑模型 Robotics-U1：1 小时真实示教把未见任务成功率从 0% 提到 88.9%](https://www.ithome.com/1/035/837.htm) | IT之家/小米机器人 |
| 2026-12-02 | [魅族回应新机入网：非手机而是端侧 AI 硬件「AI 小方块」，4 英寸屏配 Flyme AIOS](https://www.ithome.com/1/035/712.htm) | IT之家/C114 |
| 2026-12-01 | [九识智能世界模型＋VLA 方案全量上车：约万台无人车软件升级，安全接管相关指标优化约 40%](https://www.qbitai.com/2026/12/514312.html) | 量子位/新浪财经 |
| 2026-12-01 | [Android XR 智能眼镜上市倒计时：谷歌配套 App 上架，12 月 10 日美韩开售 395 美元起](https://blog.google/innovation-and-ai/technology/xr-ar/google-intelligent-eyewear-collections-pre-order) | Google官方博客/IT之家 |
| 2026-12-01 | [奔驰×Meta 达成合作：AI 眼镜首次深度接入车机，导航/通话/语音助手 2027 年起上车](https://media.mbusa.com/news/mercedes-benz-and-meta-announce-strategic-collaboration-to-integrate-ai-glasses-into-the-in-car-experience) | 奔驰官方/IT之家 |
| 2026-12-01 | [Tacit 推出无声语音头戴耳机：无线电波读口型转文字，499 美元，融资 9350 万美元、Arm 高通三星亚马逊参投](https://www.prnewswire.com/news-releases/tacit-launches-the-worlds-first-platform-for-silent-speech-302953394.html) | Tacit官方/PR Newswire |
| 2026-12-01 | [NVIDIA 在 GTC 华盛顿发布本地 AI 系统组合：OpenShell 智能体沙箱运行时，8 台 DGX Spark 组集群本地跑 816B 开源模型](https://blogs.nvidia.com/blog/local-ai-openshell-rtx-spark-gtc-dc/) | NVIDIA官方博客 |
| 2026-11-30 | [Nothing 预披露 Ear (note) 配套应用 Essential：自动转录＋说话人识别＋MCP 连接器，12 月 8 日随耳机登陆 Android、iOS 与桌面](https://www.ithome.com/1/035/342.htm) | IT之家/9to5Google |
| 2026-11-30 | [PANDAER 联名豆小宝发布青少年 Pocket AI 终端：内置豆包语音助手，2.14 英寸屏＋抽拉旋转摄像头，众筹 799 元起](https://news.mydrivers.com/1/1169/1169775.htm) | 快科技/IT之家 |
| 2026-11-30 | [《财经》独家：智元完成数十亿元新融资，估值超 600 亿元，国家人工智能大基金等在列](https://www.cls.cn/detail/2549541) | 财经（独家）/财联社 |
| 2026-11-29 | [优必选发布新一代工业人形机器人 Walker S3：算力 2070 TOPS、8 小时作业双电池热插拔，供应链国产化率超 93%](https://www.ithome.com/1/034/100.htm) | IT之家/新浪科技 |
| 2026-11-29 | [路透：三星人形机器人原型已向董事会展示，明年 1 月 CES 公开亮相，主打「进厂打工」](https://tech.ifeng.com/c/8yRi4Mz2NHN) | 路透社/凤凰科技 |

### 芯片厂商（5 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-05 | [高通宣布为手机/平板打造独立 AI 协处理器：近存计算架构，目标 2028 年本地跑千亿参数模型](https://tech.ifeng.com/c/8yalAynMZgF) | 凤凰科技/IT之家 |
| 2026-12-03 | [The Information：特斯拉取消 AI4.5 车载 AI 芯片，评估以 Optimus 用 AI5/AI6 芯片补位](https://www.ithome.com/1/036/099.htm) | The Information/IT之家 |
| 2026-12-01 | [炬芯科技：存算一体端侧 AI 芯片累计出货数百万颗，2026 上半年此类芯片营收占比超 25%](https://www.itsdw.cn/news/55667.html) | EET电子工程专辑/IT时代网 |
| 2026-12-01 | [消息称三星开发端侧 AI 专用存储 zNAND-O：拟用 400 层以上 V10 NAND，2028 年开始交付样品](https://www.ithome.com/1/035/201.htm) | IT之家/SamMobile |
| 2026-11-30 | [端侧 AI 芯片公司影微创新完成 C 轮融资：半年累计融资超 20 亿元，端侧芯片出货量已突破千万颗](https://36kr.com/newsflashes/4093358092485125) | 36氪（独家）/财联社 |

### 手机厂商（1 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-11-30 | [小米宣布开源 4B 多模态模型 Xiaomi-Lens-0：指代分割平均 cIoU 81.4%，是 HyperOS 4「灵感球」的视觉定位底座](https://github.com/xiaomi-research/xiaomi-lens-0) | 智东西/小米官方仓库 |

### 大模型厂商（13 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-04 | [阿里开源 Qwen4-35B-A3B：Qwen4 代际首个开放权重，3-bit 量化 18GB 内存可跑](https://zhidx.com/p/617310.html) | 智东西/阿里千问 |
| 2026-12-04 | [面壁智能开源 MiniCPM5-15B-A2.5B：原生端侧智能体基座，iPhone 18 Pro Max 解码 52 token/s](https://tech.ifeng.com/c/8ya72R0mG2K) | IT之家/面壁智能 |
| 2026-12-03 | [微信 AI 开源端侧统一模型 WePM：一套骨干支撑检索、生成与决策，约 8GB 权重顶三个专用模型](https://www.pingwest.com/w/320192) | 品玩/凤凰科技 |
| 2026-12-03 | [DeepSeek 发布开源 AI 风险管理政策：设 L1/L2/L3 三级标准，最强模型开源将过「安检」](https://www.ithome.com/1/036/622.htm) | IT之家/C114 |
| 2026-12-03 | [MiniMax 发布开源旗舰 M4：总参 2.74T、每 token 激活约 66B，1M 上下文原生多模态](https://platform.minimax.cn/docs/release-notes/models) | MiniMax开放平台/香港经济日报 |
| 2026-12-02 | [谷歌发布 Gemini 4 Live 与 Live Translate：首音频延迟 0.39 秒，70 多种语言实时同传](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/) | Google官方博客 |
| 2026-12-02 | [亚马逊发布开放权重模型 Ergo：主攻智能体与编码，自称比 Kimi K3.1 Pro 快 50%、成本约低 10%](https://www.ithome.com/1/035/434.htm) | IT之家/亚马逊 |
| 2026-12-02 | [清华系聆芯智语发布全双工语音模型 LingX-Live-1：τ-Voice 2.0 得分 80.7% 超 GPT-Live-1](https://www.163.com/dy/article/LD5OV2GD0556D8SL.html) | 网易科技/智源社区 |
| 2026-12-01 | [阶跃星辰发布 Step 5 正式版：Artificial Analysis 智能指数升至 40 分，更省 Token 但价格未涨](https://www.ithome.com/1/034/836.htm) | IT之家/开源中国 |
| 2026-12-01 | [DeepSeek 开源 DeepInfer 昇腾生产级推理代码：已在生产环境承接 V4.1 Flash 真实流量，首字时延 277ms](https://github.com/deepseek-ai/DeepInfer) | 财联社/DeepSeek官方仓库 |
| 2026-12-01 | [百度开源文心 Unlimited SVG：0.5B 激活参数把图片重绘成可编辑矢量代码，本地可跑](https://www.qbitai.com/2026/12/514133.html) | 量子位/百度文心 |
| 2026-11-30 | [阿里千问开源 Qwen-Audio-Jev：把音频判断做成统一接口，Base 350 亿 MoE＋Tiny 流式 160ms](https://github.com/QwenLM/Qwen-Audio) | 千问官方仓库/搜狐 |
| 2026-11-30 | [千问发布全双工实时语音模型 Qwen-Audio-3.1-Live：双流交错架构「边听、边说、边办事」，能接住打断](https://speechhome.com/blogs/algorithm/2127351864457564160) | 千问官方/阿里云 |

## 科研前沿（10 篇）

- **arXiv 新作跟踪（10 篇，预印本）**：[Beyond Binary Benchmarks: Telemetry-Grounded Evaluation of…](https://arxiv.org/abs/2612.02758)；[Access Control for Agentic AI: From Permissions to Effects](https://arxiv.org/abs/2611.40914)；[Can Small Language Models Be Fine-Tuned to Reliably Reason…](https://arxiv.org/abs/2611.41807)；[Small Models Think Better When They Reflect Polycontextura…](https://arxiv.org/abs/2611.41253)；[Enhancing sLLM Translation for the Construction Domain via…](https://arxiv.org/abs/2611.40458)；[ReCoNav: On-Demand Compensation for Quantized Vision-and-L…](https://arxiv.org/abs/2611.39103)；[Nexus: Empowering Every Device with Safe On-Device AI](https://arxiv.org/abs/2611.36245)；[Efficient domain-adaptation of Whisper on resource constra…](https://arxiv.org/abs/2611.36405)；[Building Fully On-Device GUI Agents with Mobile NPUs](https://arxiv.org/abs/2611.20772)；[Metal Sandbox: Isolated Execution and Command Scheduling f…](https://arxiv.org/abs/2611.17294)

## 页面板块

① 近 7 天资讯（分类筛选卡片，点击看详情与配图）② 科研前沿（原文扩写中文介绍 + 论文结构图）③ 知识分享（每周知识点与排期 + 博客与厂商动态 + GitHub 端侧框架与高星仓库）

## 说明

- 每周更新，数据窗口严格为运行日往前 7 天；来源仅简体中文与英文；
- 论文收录标准：SCI 二区以上期刊 / CCF-B 以上会议；arXiv 新作以预印本标记跟踪（DBLP 核对 venue）；
- 数据更新于 2026-12-05。
