# 端侧AI每周情报站 · Edge AI Weekly

> 每周只收**最近 7 天**的端侧 AI / AI 硬件 / 科研论文动态 ｜ [在线阅读](https://zzzzhenyu-spec.github.io/edgeai-weekly/)

## 2026 · 第 52 期（2026.12.11 — 2026.12.17 · 近 7 天）

**近 7 天导读**：近 7 天聚焦：端侧智能体本周完成「四端齐发」——上车（豆包座舱助手「双擎版」无唤醒词「一直听」＋「一直看」，AIVA ME7 首发搭载）、上桌（本地大模型主机三日三连发：华硕 RTX Spark、联想 P7 此芯＋后摩 17999 元、七彩虹灵创 192GB 统一内存 59999 元）、上腿（赛力斯 AIROB 消费级四足机器人 Brio 首秀，端云协同＋五条隐私红线）、上脸（Meta 把 Muse 智能体推上智能眼镜，自定义唤醒词＋后台调摄像头麦克风）。端侧 AI 两个「国家级」落点仍在窗口：Apple 智能正式登陆中国（Siri、写作工具、视觉智能调用千问，国产模型首次系统级进入亿级 iPhone），DeepSeek V4.1-Flash 英伟达＋昇腾双芯联合训练、权重开源。AI 眼镜线：雷鸟第四代全彩光学「夏威夷」（0.15cm³ 全球最小量产全彩光机）、Rokid Color 宣布将上 Kickstarter（预告前 2000 名 479 美元）；豆包手机智能体因「生态墙」下线（155 款应用拒接入）的教训仍在发酵。端侧开源生态：讯飞星火下载破千万、宇树免训练技能库、Kakao 1.3B 全模态、昇腾 M4×单 Token KV 容量降 4 倍；OpenAI GPT-6.3 Astra 持久模式，古尔曼曝光 2027 苹果 AI 四件套、亚马逊确认 2027 便携设备——2027 端侧硬件超级年排队中。 今日新增：Meta Muse 上智能眼镜、七彩虹灵创 Mini Pro AI 主机与赛力斯 AIROB 四足机器人 Brio 首秀；论文板块换血 8 篇（端侧 VLM 推理延迟、KV 压缩逐输入校准、边缘模型放置经济性等）。

## 近 7 天速览

### 行业关注事件（4 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-14 | [豆包手机下线系统级智能体服务：上市仅三个月，「智能体手机」撞上生态墙](https://m.thepaper.cn/newsDetail_forward_34694303) | 财新/澎湃/财联社 |
| 2026-12-13 | [昇腾开源软件大会：DeepSeek、Kimi、MiniMax 集体披露昇腾适配成果，单 Token KV 容量降 4 倍](https://www.ithome.com/1/041/108.htm) | IT之家/凤凰科技/C114 |
| 2026-12-13 | [古尔曼曝光苹果 2027 AI 硬件阵容：首款智能眼镜、HomeView 机器人版、带摄像头的 AirPods 四款](https://www.ithome.com/1/041/262.htm) | 彭博/IT之家 |
| 2026-12-11 | [亚马逊设备主管确认 2027 年推出便携 AI 设备「for sure」：多形态在规划中，智能眼镜在列](https://arstechnica.com/gadgets/2026/12/amazon-will-release-mobile-ai-gadgets-in-2027-customers-want-it-panay-says/) | Bloomberg采访/Ars Technica |

### 端侧Agent（3 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-17 | [Meta 把 Muse AI 智能体推上智能眼镜：自定义唤醒词、后台调用摄像头麦克风，9 月承诺兑现](https://www.ithome.com/1/043/311.htm) | IT之家/Livemint |
| 2026-12-17 | [赛力斯 AIROB 首款消费级四足机器人 Brio 首秀：豆包大模型上车之后上「腿」，端云协同的物理 AI 助手](https://www.ithome.com/1/043/534.htm) | IT之家/财联社 |
| 2026-12-11 | [北大系创企开源 aiXdecision-4B 决策模型：SWE 决策基准 92.5% 超 GPT-6 Luna，Apache-2.0 附 Claude Code 技能](https://github.com/aixcoder-plugin/aiXdecision-4b) | 智东西/GitHub |

### AI硬件（5 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-17 | [七彩虹发布灵创 Mini Pro AI 智能体主机：AMD 锐龙 AI Max+ 495＋192GB 统一内存，59999 元本地跑 3000 亿参数大模型](https://zhidx.com/p/621355.html) | 智东西/IT之家 |
| 2026-12-16 | [联想 AI 主机 P7 首发上市：此芯 P1＋后摩 M50 异构双 NPU，17999 元至高可跑 125B MoE 大模型](https://www.ithome.com/1/042/945.htm) | IT之家/DoNews |
| 2026-12-12 | [Rokid Color 双目全彩 AI 眼镜宣布将上 Kickstarter：4K 拍摄＋手势戒指免语音交互](https://9to5google.com/2026/12/11/rokid-color-glasses-channel-the-best-meta-ray-ban-display-and-even-realities-g2-ideas/) | 9to5Google/Rokid官方 |
| 2026-12-11 | [雷鸟发布第四代全彩光学系统「夏威夷」：0.15cm³ 全球最小量产全彩光引擎，DUV 光刻造波导](https://www.ithome.com/1/040/739.htm) | IT之家/雷峰网 |
| 2026-12-11 | [宇树开源机器人技能库 UnitreeRobotSkills：一句话让机器人绘画下棋，免训练调用现成大模型](https://www.ithome.com/1/040/732.htm) | IT之家/快科技 |

### 手机厂商（1 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-15 | [Apple 智能今起登陆中国大陆：iOS 27.3 正式版推送，Siri 可调用千问大模型](https://feng.ifeng.com/c/8yrt74PpZ2o) | 凤凰科技/财联社/36氪 |

### 大模型厂商（5 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-16 | [火山引擎发布豆包座舱助手「双擎版」：豆包大模型首次车载端侧部署，AIVA ME7 首发搭载](https://www.ithome.com/1/042/880.htm) | IT之家(厂商供稿转载)/创业邦 |
| 2026-12-14 | [DeepSeek 发布 V4.1-Flash-1214：英伟达＋昇腾双芯联合训练，新增 CUA 自主操作电脑，权重开源](https://api-docs.deepseek.com/zh-cn/news/news261214) | DeepSeek官方/OSChina |
| 2026-12-14 | [讯飞星火端侧模型开源三个多月下载破千万：社区衍生贡献近六成，海外小模型榜多次登顶](https://www.ithome.com/1/041/488.htm) | IT之家/快科技 |
| 2026-12-11 | [Kakao 开源端侧全模态模型 Kanana-2-o-1.3B：13 亿参数手机本地看听读，韩语基准胜 8B/9B 对手](https://www.mk.co.kr/en/it/12231852) | 每日经济(韩)/DigitalToday |
| 2026-12-11 | [OpenAI 发布新旗舰 GPT-6.3 Astra：原生音视频感知，持久模式可自主工作超过一天](https://community.openai.com/t/introducing-gpt-6-3-astra-with-stronger-coding-native-audio-and-video-understanding-and-persistent-mode/1429732) | OpenAI公告/The Verge |

## 科研前沿（10 篇）

- **arXiv 新作跟踪（10 篇，预印本）**：[BlinkAgent: Rethinking On-Device VLM Inference for Low-Lat…](https://arxiv.org/abs/2612.26032)；[Build on Recall: Query-reusable Just-in-Time Construction …](https://arxiv.org/abs/2612.21580)；[A Calibrated Canary: Per-Input Verification for Sub-8-Bit …](https://arxiv.org/abs/2612.19731)；[Dynamic Model Placement for Edge LLM Inference: Benefits a…](https://arxiv.org/abs/2612.19725)；[FedIBS: Federated Vision-Language Adaptation via Intrinsic…](https://arxiv.org/abs/2612.18557)；[One Detector Can Catch Them All: Unified On-device AI Audi…](https://arxiv.org/abs/2612.19189)；[SHARD: Sub-Transformer Harnessing for Adaptive Resource-Aw…](https://arxiv.org/abs/2612.11081)；[Beyond Binary Benchmarks: Telemetry-Grounded Evaluation of…](https://arxiv.org/abs/2612.02758)；[Can Small Language Models Be Fine-Tuned to Reliably Reason…](https://arxiv.org/abs/2611.41807)；[Nexus: Empowering Every Device with Safe On-Device AI](https://arxiv.org/abs/2611.36245)

## 页面板块

① 近 7 天资讯（分类筛选卡片，点击看详情与配图）② 科研前沿（原文扩写中文介绍 + 论文结构图）③ 知识分享（每周知识点与排期 + 博客与厂商动态 + GitHub 端侧框架与高星仓库）

## 说明

- 每周更新，数据窗口严格为运行日往前 7 天；来源仅简体中文与英文；
- 论文收录标准：SCI 二区以上期刊 / CCF-B 以上会议；arXiv 新作以预印本标记跟踪（DBLP 核对 venue）；
- 数据更新于 2026-12-17。
