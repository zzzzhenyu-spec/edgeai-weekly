# 端侧AI每周情报站 · Edge AI Weekly

> 每周只收**最近 7 天**的端侧 AI / AI 硬件 / 科研论文动态 ｜ [在线阅读](https://zzzzhenyu-spec.github.io/edgeai-weekly/)

## 2026 · 第 53 期（2026.12.14 — 2026.12.20 · 近 7 天）

**近 7 天导读**：近 7 天聚焦：端侧智能体本周完成「四端齐发」——上车（豆包座舱助手「双擎版」无唤醒词「一直听」＋「一直看」，AIVA ME7 首发搭载；地平线征程 7P 携国内首个物理 AI 原生计算架构 BPU 黎曼同期亮相，2027 年上市）、上桌（本地大模型主机三连发：华硕 RTX Spark、联想 P7、七彩虹灵创 192GB 统一内存 59999 元；LG 更把端侧模型装进 990 克 gram Pro）、上脸（Meta 把 Muse 智能体推上智能眼镜，美区自定义唤醒词）、上腿（π¹ 连续作业时长提升 10.6 倍）。模型层 Meta 再补一记重锤：开源 Muse Glimmer 1.5（30B 稠密、17 项测评 15 项最优、24GB 显存单卡跑百万词元上下文），30B 级本地智能体成为开放权重新主场。供给链两条约束浮出水面：路透独家英伟达停供四款对华 AI 芯片（合规特供版 RTX Pro 6000D 亦在列、实体清单同周加码 47 家），美光财报会开出「存储账单」（人形机器人超 100GB DRAM、AI 工作站 192GB 内存、HBM4E 晶圆挤压 4:1）。国家级落点密集：Apple 智能正式登陆中国、工信部等九部门印发人形机器人标准体系指南（2028 年至少 100 项标准）、欧洲 104 名议员联名呼吁儿童 AI 玩具下架、Android 18 被拆包曝出为第三方智能体预留系统角色；豆包手机智能体则因「生态墙」下线——智能体手机的第一次公开挫折。世界模型三日三发（Seed-World、HappyOyster 1.5、Gemini Live Duplex 全双工），「决策模型」同日双开（Nemotron 3.5 Decision 与 Gemini Decision 2），DeepSeek 披露 V4 系列 KV 缓存命中率 97.6% 行业新高，LiteRT 补齐三桌面加速后端，JEPA 争议两天催生两个开源复现，GPT-6.3 Astra 实测热潮与 OpenAI 自研芯片 Jalapeño 基准齐爆。 今日新增：周日快照完成覆盖复查补录 6 条——Meta 开源 Muse Glimmer 1.5（30B 本地智能体模型，此前误与 8 月旧版并簇漏收）、豆包座舱助手双擎版（豆包大模型首次车载端侧部署）、路透独家英伟达停供四款对华 AI 芯片、美光财报会「人形机器人 100GB DRAM」存储账单、LG gram Pro 2027 AI（990 克装下 ExaOne 端侧模型）、地平线征程 7P（BPU 黎曼架构首搭）。

## 近 7 天速览

### 行业关注事件（5 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-18 | [工信部等九部门印发《人形机器人产业标准体系建设指南（2026 版）》：2028 年建成标准体系、制定至少 100 项关键标准](https://www.ithome.com/1/043/827.htm) | 工信部/IT之家 |
| 2026-12-17 | [OpenAI Skydive 破圈操作宇树 G1：37 秒把汽水罐放进抽屉，「屏幕」正在成为具身智能通用接口](https://www.c114.net.cn/industry/160212.html) | C114/EET China |
| 2026-12-16 | [欧洲 104 名议员联名呼吁儿童 AI 玩具暂时下架：法国要求平台停售、亚马逊欧洲收紧，监管围堵从纽约蔓延到欧盟](https://www.mlex.com/mlex/artificial-intelligence/articles/2567973/eu-sales-of-ai-powered-toys-should-be-suspended-lawmakers-say) | MLex/La Croix/CNET France |
| 2026-12-15 | [路透独家：英伟达暂停对华出货四款 AI 芯片，合规特供版 RTX Pro 6000D 亦在停供之列](https://www.c114.net.cn/industry/159443.html) | 路透/SCMP |
| 2026-12-14 | [豆包手机下线系统级智能体服务：上市仅三个月，「智能体手机」撞上生态墙](https://m.thepaper.cn/newsDetail_forward_34694303) | 财新/澎湃/财联社 |

### 端侧Agent（8 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-18 | [深开鸿×绿源发布 LuyuanOS：行业首个开源鸿蒙原生车载智能体上电摩，导航音乐全部车机原生跑](https://www.ithome.com/1/044/146.htm) | 深开鸿/绿源/IT之家 |
| 2026-12-17 | [Meta 把 Muse AI 智能体推上智能眼镜：自定义唤醒词、后台调用摄像头麦克风，9 月承诺兑现](https://www.ithome.com/1/043/311.htm) | IT之家/Livemint |
| 2026-12-17 | [赛力斯 AIROB 首款消费级四足机器人 Brio 首秀：豆包大模型上车之后上「腿」，端云协同的物理 AI 助手](https://www.ithome.com/1/043/534.htm) | IT之家/财联社 |
| 2026-12-17 | [谷歌联手英伟达、苹果、英特尔为 LiteRT 增加三个桌面加速后端：Gemma 4 本地推理预填充最高快 1.6 倍](https://www.ithome.com/1/043/801.htm) | 谷歌开发者博客/IT之家 |
| 2026-12-16 | [豆包座舱助手双擎版发布：豆包大模型首次车载端侧部署，免唤醒词持续聆听，AIVA ME7 首搭量产](https://www.infoq.cn/article/pzKoB3DY4xykHSHE4YgK) | 火山引擎/InfoQ |
| 2026-12-16 | [Physical Intelligence 发布具身基础模型 π¹：动作与语言图像视频同池预训练，连续作业时长提升 10.6 倍](https://www.36kr.com/p/4115690678503172) | Physical Intelligence/36氪 |
| 2026-12-15 | [行元智能发布「人机共驾」机器人部署系统 Duet：机器人 5 天上岗，人工接管仅占 1.46%](https://news.mydrivers.com/1/1173/1173551.htm) | 快科技/凤凰网科技 |
| 2026-12-15 | [Android 18 首个测试版埋下「AI 助手」系统角色：第三方智能体有望获得类 Gemini 特权，含操作应用的 Computer Control](https://www.androidauthority.com/android-18-beta-1-ai-assistant-roles-apk-teardown-3746753/) | Android Authority/IT时代网 |

### AI硬件（4 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-20 | [LG 公布 gram Pro 2027 AI：16 英寸整机 990 克，ExaOne 3.5 端侧模型与实时转写装进超轻薄本](https://www.ithome.com/1/044/812.htm) | LG/IT之家 |
| 2026-12-17 | [七彩虹发布灵创 Mini Pro AI 智能体主机：AMD 锐龙 AI Max+ 495＋192GB 统一内存，59999 元本地跑 3000 亿参数大模型](https://zhidx.com/p/621355.html) | 智东西/IT之家 |
| 2026-12-16 | [联想 AI 主机 P7 首发上市：此芯 P1＋后摩 M50 异构双 NPU，17999 元至高可跑 125B MoE 大模型](https://www.ithome.com/1/042/945.htm) | IT之家/DoNews |
| 2026-12-15 | [Soul 联合华为云、元汐发布随身 AI 陪伴终端「元力星星」：触摸即唤醒，对标 Meta Muse Charm](https://www.bjnews.com.cn/detail/1797318915129894.html) | 新京报贝壳财经 |

### 芯片厂商（2 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-18 | [地平线发布征程 7P 与国内首个物理 AI 原生计算架构 BPU 黎曼：视觉链路延时降至 1/50，2027 年上市](https://www.ithome.com/1/043/934.htm) | 地平线/IT之家 |
| 2026-12-17 | [美光财报会：高端人形机器人需超 100GB DRAM，HBM 晶圆挤压效应升至 4:1，存储紧张或延续至 2028](https://www.thepaper.cn/newsDetail_forward_34727659) | 美光财报会/澎湃 |

### 手机厂商（1 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-15 | [Apple 智能今起登陆中国大陆：iOS 27.3 正式版推送，Siri 可调用千问大模型](https://feng.ifeng.com/c/8yrt74PpZ2o) | 凤凰科技/财联社/36氪 |

### 大模型厂商（13 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-19 | [DeepSeek 披露 V4 系列生产环境 KV 缓存命中率：Pro 平均 97.6% 行业新高，100PiB 存储专做缓存](https://www.ithome.com/1/044/511.htm) | DeepSeek 3FS论文/IT之家 |
| 2026-12-18 | [Meta 开源 Muse Glimmer 1.5：30B 稠密本地智能体模型，24GB 显存单卡装下百万词元上下文](https://www.ithome.com/1/044/486.htm) | Meta官方/IT之家 |
| 2026-12-16 | [字节发布豆包世界模型 Seed-World 1.0 Preview：单张图片构建可交互世界，火山方舟开放邀测](https://www.ithome.com/1/042/670.htm) | IT之家/快科技 |
| 2026-12-16 | [谷歌发布首款全双工模型 Gemini Live Duplex 1：同时看、听、说，随口一声「嗯」不再卡壳](https://www.cnbeta.com.tw/articles/tech/1591124.htm) | cnBeta/新浪财经 |
| 2026-12-16 | [火山引擎发布豆包座舱助手「双擎版」：豆包大模型首次车载端侧部署，AIVA ME7 首发搭载](https://www.ithome.com/1/042/880.htm) | IT之家(厂商供稿转载)/创业邦 |
| 2026-12-16 | [谷歌发布前沿网络安全模型 Gemini Titanium：5 位研究员 48 小时报出百余个零日漏洞，仅向审核通过的机构开放](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/) | 谷歌官方博客/VentureBeat |
| 2026-12-15 | [阿里发布实时交互世界模型 HappyOyster 1.5：3 分钟 720p 音画同出，指令 1 秒改剧情](https://www.stcn.com/article/detail/4382148.html) | 证券时报/VR陀螺 |
| 2026-12-15 | [英伟达开源首款决策模型 Nemotron 3.5 Decision：80 亿参数单次前向直出选择，给智能体当「路由器」](https://www.ithome.com/1/042/532.htm) | IT之家/英伟达官方 |
| 2026-12-15 | [Gradium 开源全球最小 TTS 模型 Phonon 4.5M：11.5MB 装进手机浏览器，离线语音合成卷到「兆」级](https://www.ithome.com/1/042/823.htm) | IT之家/搜狐科技 |
| 2026-12-15 | [谷歌发布 Gemini Decision 2 决策模型：零输出 token、端到端 120–170 毫秒，Decision Index 并列第一](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2) | 谷歌官方博客/凤凰科技 |
| 2026-12-14 | [DeepSeek 发布 V4.1-Flash-1214：英伟达＋昇腾双芯联合训练，新增 CUA 自主操作电脑，权重开源](https://api-docs.deepseek.com/zh-cn/news/news261214) | DeepSeek官方/OSChina |
| 2026-12-14 | [讯飞星火端侧模型开源三个多月下载破千万：社区衍生贡献近六成，海外小模型榜多次登顶](https://www.ithome.com/1/041/488.htm) | IT之家/快科技 |
| 2026-12-14 | [墨奇智能发布机器人世界模型 MoRA-World：单帧约 15 毫秒实时生成，代码与权重承诺 12 月开放](https://news.qq.com/rain/a/20261214A0BAOA00) | 机器之心/腾讯新闻 |

### 行业动态（3 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-17 | [浙大博士生宣称「彻底解决 JEPA」：LeCun 到评论区围观，原版改口暂不开源，社区两天冒出两个开源复现](https://www.ithome.com/1/043/216.htm) | 雷峰网/IT之家 |
| 2026-12-16 | [GPT-6.3 Astra 发布一周实测热潮：「看笔杆猜字」、隔屏猜出手机密码 5 次中 4 次，均无方法说明](https://www.tomshardware.com/tech-industry/artificial-intelligence/openais-gpt-6-3-astra-model-can-guess-a-smartphone-password-by-watching-secret-video-input-successful-guess-achieved-in-four-out-of-five-tests-filmed-from-a-macbook-webcam) | Tom's Hardware/9to5Mac/澎湃新闻 |
| 2026-12-16 | [OpenAI 首款自研推理芯片 Jalapeño 交出第三方基准成绩：每瓦性能最高约为英伟达 Vera Rubin NVL72 的 17 倍](https://www.ithome.com/1/042/607.htm) | IT之家/快科技 |

## 科研前沿（10 篇）

- **arXiv 新作跟踪（10 篇，预印本）**：[BlinkAgent: Rethinking On-Device VLM Inference for Low-Lat…](https://arxiv.org/abs/2612.26032)；[Build on Recall: Query-reusable Just-in-Time Construction …](https://arxiv.org/abs/2612.21580)；[A Calibrated Canary: Per-Input Verification for Sub-8-Bit …](https://arxiv.org/abs/2612.19731)；[Dynamic Model Placement for Edge LLM Inference: Benefits a…](https://arxiv.org/abs/2612.19725)；[FedIBS: Federated Vision-Language Adaptation via Intrinsic…](https://arxiv.org/abs/2612.18557)；[One Detector Can Catch Them All: Unified On-device AI Audi…](https://arxiv.org/abs/2612.19189)；[SHARD: Sub-Transformer Harnessing for Adaptive Resource-Aw…](https://arxiv.org/abs/2612.11081)；[Beyond Binary Benchmarks: Telemetry-Grounded Evaluation of…](https://arxiv.org/abs/2612.02758)；[Can Small Language Models Be Fine-Tuned to Reliably Reason…](https://arxiv.org/abs/2611.41807)；[Nexus: Empowering Every Device with Safe On-Device AI](https://arxiv.org/abs/2611.36245)

## 页面板块

① 近 7 天资讯（分类筛选卡片，点击看详情与配图）② 科研前沿（原文扩写中文介绍 + 论文结构图）③ 知识分享（每周知识点与排期 + 博客与厂商动态 + GitHub 端侧框架与高星仓库）

## 说明

- 每周更新，数据窗口严格为运行日往前 7 天；来源仅简体中文与英文；
- 论文收录标准：SCI 二区以上期刊 / CCF-B 以上会议；arXiv 新作以预印本标记跟踪（DBLP 核对 venue）；
- 数据更新于 2026-12-20。
