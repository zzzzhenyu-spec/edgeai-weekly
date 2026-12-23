# 端侧AI每周情报站 · Edge AI Weekly

> 每周只收**最近 7 天**的端侧 AI / AI 硬件 / 科研论文动态 ｜ [在线阅读](https://zzzzhenyu-spec.github.io/edgeai-weekly/)

## 2026 · 第 53 期（2026.12.17 — 2026.12.23 · 近 7 天）

**近 7 天导读**：近 7 天聚焦：端侧 AI 本周的主线是「全栈」——面壁首届 Tech Day 三连发把「模型进设备」推进到「智能体进生产」：MiniCPM-o 5.5 全双工全模态（35B-A3B，实时交互评测 75.1 分压过豆包 61.5 与 Gemini 4 Live 48.5），配 AgentCPM OS/Studio/mBox 三件套与清华人大联合开源的 AgentCPM-Explore 4B，MiniCPM 家族下载已超 7000 万次、公司估值 200 亿元并启动 IPO；同周 Reflex 4（千万 Token 本地决策）、灵韬 TAO-0.5 与紫东 ZDTaichu5.1-4B 具身双发、曦华科技招股（端侧 AI ASIC 第一股）——端侧智能体正从模型单点竞争变成系统级竞争。模型轻量档大战延续：Kimi K3.2 Flash（输出价较 K3.1 Pro 降 88%、次日 Artificial Analysis 得 43 分居同价位最高、首发适配昇腾与平头哥国产芯片）对位 DeepSeek V4.1 Flash；OpenAI GPT-Ada 用 AI 设计 RISC-V 核把吞吐做到参考 5 倍、帮 Kimi 砍掉 7200 万美元硬件账单。软件栈的价值本周被两条新闻放大：高通 Adreno 新驱动修复 30B 本地模型掉速、生成速度回升 350%，llama.cpp 同周打通 Adreno GPU 路径——端侧体验下限不在峰值算力而在工程稳定性。眼镜品类进入「数据对账期」：IDC 三季度出货降 7.9% 但 3000 元以上占比近翻倍，蓝鲸调查再补上退货率一刀（电商约 30%、直播渠道 40%—50%，续航与重量是主因）——高增长与高退货并存，2027 年胜负手在 30 克以下整机与全天续航。供给与硬件侧：美光「存储账单」（机器人 100GB DRAM、HBM 挤压 4:1）加上三星「仅 KV 缓存需求就可能耗尽 2027 年全球存储产出」的同向判断，英伟达断供后再添美众院 331:0 立法加码；江波龙首款 LPDIMM 让端侧内存走向可插拔升级，Gartner 判定 2026 年 AI PC 出货 1.43 亿台、占比 55% 首次反超传统机型，REDMI Note 18 把 AI 防诈打进 1529 元档；再往前，Meta Glimmer 1.5 本地智能体、豆包座舱双擎上车、征程 7P 物理原生架构、「Hey ChatGPT」拆包曝光仍在窗口。 今日新增：面壁首届 Tech Day 三连发（MiniCPM-o 5.5 全双工全模态刷新开源 SOTA、AgentCPM 智能体生产系统、AgentCPM-Explore 4B 开源）、AI 眼镜退货率调查（电商约 30%、直播渠道 40%—50%）、高通 Adreno 新驱动修复本地大模型掉速（30B 生成速度提升 350%）。

## 近 7 天速览

### 行业关注事件（3 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-22 | [OpenAI 发布 Voyager 计划首发模型 GPT-Ada：AI 从零设计 RISC-V 核心吞吐达参考 5 倍，帮 Kimi 砍掉 7200 万美元硬件账单](https://www.ithome.com/1/045/470.htm) | OpenAI/IT之家 |
| 2026-12-18 | [工信部等九部门印发《人形机器人产业标准体系建设指南（2026 版）》：2028 年建成标准体系、制定至少 100 项关键标准](https://www.ithome.com/1/043/827.htm) | 工信部/IT之家 |
| 2026-12-17 | [OpenAI Skydive 破圈操作宇树 G1：37 秒把汽水罐放进抽屉，「屏幕」正在成为具身智能通用接口](https://www.c114.net.cn/industry/160212.html) | C114/EET China |

### 端侧Agent（4 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-18 | [深开鸿×绿源发布 LuyuanOS：行业首个开源鸿蒙原生车载智能体上电摩，导航音乐全部车机原生跑](https://www.ithome.com/1/044/146.htm) | 深开鸿/绿源/IT之家 |
| 2026-12-17 | [Meta 把 Muse AI 智能体推上智能眼镜：自定义唤醒词、后台调用摄像头麦克风，9 月承诺兑现](https://www.ithome.com/1/043/311.htm) | IT之家/Livemint |
| 2026-12-17 | [赛力斯 AIROB 首款消费级四足机器人 Brio 首秀：豆包大模型上车之后上「腿」，端云协同的物理 AI 助手](https://www.ithome.com/1/043/534.htm) | IT之家/财联社 |
| 2026-12-17 | [谷歌联手英伟达、苹果、英特尔为 LiteRT 增加三个桌面加速后端：Gemma 4 本地推理预填充最高快 1.6 倍](https://www.ithome.com/1/043/801.htm) | 谷歌开发者博客/IT之家 |

### AI硬件（2 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-20 | [LG 公布 gram Pro 2027 AI：16 英寸整机 990 克，ExaOne 3.5 端侧模型与实时转写装进超轻薄本](https://www.ithome.com/1/044/812.htm) | LG/IT之家 |
| 2026-12-17 | [七彩虹发布灵创 Mini Pro AI 智能体主机：AMD 锐龙 AI Max+ 495＋192GB 统一内存，59999 元本地跑 3000 亿参数大模型](https://zhidx.com/p/621355.html) | 智东西/IT之家 |

### 芯片厂商（5 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-23 | [高通发布 Adreno 新驱动修复本地大模型掉速：30B 模型生成速度提升 350%，llama.cpp 同周适配 Adreno GPU](https://finance.sina.com.cn/tech/roll/2026-12-23/doc-inkfasht6786229.shtml) | 高通/新浪科技 |
| 2026-12-21 | [江波龙发布首款 LPDIMM 端侧 AI 内存：兼容标准 SODIMM 插槽，一颗 DRAM 驱动端侧 AI 设备](https://www.ithome.com/1/045/369.htm) | 江波龙/IT之家 |
| 2026-12-21 | [「端侧 AI ASIC 第一股」曦华科技启动招股：38.88 港元/股，感控芯片营收占比一年从 2.6% 升至 49.8%](https://www.cls.cn/detail/2567173) | 财联社/智通财经 |
| 2026-12-18 | [地平线发布征程 7P 与国内首个物理 AI 原生计算架构 BPU 黎曼：视觉链路延时降至 1/50，2027 年上市](https://www.ithome.com/1/043/934.htm) | 地平线/IT之家 |
| 2026-12-17 | [美光财报会：高端人形机器人需超 100GB DRAM，HBM 晶圆挤压效应升至 4:1，存储紧张或延续至 2028](https://www.thepaper.cn/newsDetail_forward_34727659) | 美光财报会/澎湃 |

### 手机厂商（2 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-22 | [REDMI Note 18 系列发布：AI 防诈全系标配、Pro Max 首搭跌倒风险预警，AI 功能下探 1784 元档](https://www.ithome.com/1/045/913.htm) | 小米/IT之家 |
| 2026-12-20 | [拆包发现 OpenAI 为三星开发「Hey ChatGPT」语音唤醒：打通日历相册笔记，直取系统级入口](https://www.ithome.com/1/045/036.htm) | AndroidAuthority/IT之家 |

### 大模型厂商（7 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-23 | [面壁首届 Tech Day 三连发：MiniCPM-o 5.5 全双工全模态刷新开源 SOTA，AgentCPM 让智能体进入生产](https://www.ithome.com/1/046/442.htm) | 面壁智能/IT之家 |
| 2026-12-22 | [月之暗面发布首个 Flash 模型 Kimi K3.2 Flash：百万词元上下文，输出价降约 88%，适配昇腾与平头哥国产芯片](https://www.ithome.com/1/045/486.htm) | 月之暗面/财联社 |
| 2026-12-22 | [APUS 开源决策模型 Reflex 4：35B-A3B 稀疏架构、原生 1000 万 Token 上下文，端侧智能体迈入「本地决策」](http://www.ce.cn/cysc/newmain/yc/jsxw/202612/t20261222_3338645.shtml) | APUS/中国经济网 |
| 2026-12-21 | [中国移动发布具身基座模型「灵韬」TAO-0.5：4.5B 参数专攻家庭角色技能，削黄瓜成功率超 GR00T 十六个百分点](https://www.ithome.com/1/045/254.htm) | 中国移动/IT之家 |
| 2026-12-21 | [紫东太初开源 ZDTaichu5.1-4B 具身基座：物理世界理解＋长程任务规划，适配昇腾壁仞海光国产算力](https://www.stcn.com/article/detail/4389487.html) | 紫东太初/证券时报 |
| 2026-12-19 | [DeepSeek 披露 V4 系列生产环境 KV 缓存命中率：Pro 平均 97.6% 行业新高，100PiB 存储专做缓存](https://www.ithome.com/1/044/511.htm) | DeepSeek 3FS论文/IT之家 |
| 2026-12-18 | [Meta 开源 Muse Glimmer 1.5：30B 稠密本地智能体模型，24GB 显存单卡装下百万词元上下文](https://www.ithome.com/1/044/486.htm) | Meta官方/IT之家 |

### 行业动态（4 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-23 | [「卖三副退一副」：调查显示 AI 眼镜电商退货率约 30%、直播渠道达 40%—50%，续航与重量是主因](https://m.sohu.com/a/1118839775_250147) | 蓝鲸新闻/搜狐科技 |
| 2026-12-21 | [IDC：三季度全球智能眼镜出货 408.5 万台同比降 7.9%，中国市场降 22.4%，三千元以上占比接近翻倍](https://www.ithome.com/1/045/091.htm) | IDC/IT之家 |
| 2026-12-17 | [浙大博士生宣称「彻底解决 JEPA」：LeCun 到评论区围观，原版改口暂不开源，社区两天冒出两个开源复现](https://www.ithome.com/1/043/216.htm) | 雷峰网/IT之家 |
| 2026-12-17 | [Gartner：2026 年全球 AI PC 出货预计 1.43 亿台、占比约 55%，首次反超传统机型成主流](https://news.ifeng.com/c/8yvk4YOBq9t) | Gartner/凤凰科技 |

## 科研前沿（10 篇）

- **arXiv 新作跟踪（10 篇，预印本）**：[BlinkAgent: Rethinking On-Device VLM Inference for Low-Lat…](https://arxiv.org/abs/2612.26032)；[Build on Recall: Query-reusable Just-in-Time Construction …](https://arxiv.org/abs/2612.21580)；[A Calibrated Canary: Per-Input Verification for Sub-8-Bit …](https://arxiv.org/abs/2612.19731)；[Dynamic Model Placement for Edge LLM Inference: Benefits a…](https://arxiv.org/abs/2612.19725)；[FedIBS: Federated Vision-Language Adaptation via Intrinsic…](https://arxiv.org/abs/2612.18557)；[One Detector Can Catch Them All: Unified On-device AI Audi…](https://arxiv.org/abs/2612.19189)；[SHARD: Sub-Transformer Harnessing for Adaptive Resource-Aw…](https://arxiv.org/abs/2612.11081)；[Beyond Binary Benchmarks: Telemetry-Grounded Evaluation of…](https://arxiv.org/abs/2612.02758)；[Can Small Language Models Be Fine-Tuned to Reliably Reason…](https://arxiv.org/abs/2611.41807)；[Nexus: Empowering Every Device with Safe On-Device AI](https://arxiv.org/abs/2611.36245)

## 页面板块

① 近 7 天资讯（分类筛选卡片，点击看详情与配图）② 科研前沿（原文扩写中文介绍 + 论文结构图）③ 知识分享（每周知识点与排期 + 博客与厂商动态 + GitHub 端侧框架与高星仓库）

## 说明

- 每周更新，数据窗口严格为运行日往前 7 天；来源仅简体中文与英文；
- 论文收录标准：SCI 二区以上期刊 / CCF-B 以上会议；arXiv 新作以预印本标记跟踪（DBLP 核对 venue）；
- 数据更新于 2026-12-23。
