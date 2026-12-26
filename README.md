# 端侧AI每周情报站 · Edge AI Weekly

> 每周只收**最近 7 天**的端侧 AI / AI 硬件 / 科研论文动态 ｜ [在线阅读](https://zzzzhenyu-spec.github.io/edgeai-weekly/)

## 2026 · 第 53 期（2026.12.20 — 2026.12.26 · 近 7 天）

**近 7 天导读**：近 7 天聚焦：开源旗舰与具身基建是本周两条主线——智谱开源 GLM-5.4 权重（754B 总参、智谱首款 Loop Transformer 架构，发布到开源仅隔一个月，MXFP8 量化上架 Hugging Face 并适配昇腾）把开源榜天花板再推一档，与面壁 Tech Day 三连发（MiniCPM-o 5.5 全双工全模态实时交互评测 75.1 分压过豆包与 Gemini 4 Live、AgentCPm 智能体生产系统、Explore 4B 开源）、Kimi K3.2 Flash（AA 43 分居同价位最高、适配昇腾与平头哥）连成「开源+轻量+国产算力」的完整战线。具身智能进入基础设施竞赛：Figure AI 公布全球最大机器人学习研究中心 The Loop——400 台人形机器人同场练家务、每 5 分钟汇总一次群体经验，把数据飞轮从「采集」升级到「共学」；月之暗面被曝正式组建具身智能团队（约 10 人、购机械臂建实验室），与灵韬 TAO-0.5、紫东 ZDTaichu5.1-4B、Reflex 4 的国产具身密集发布同频。软件栈与数据侧：高通 Adreno 新驱动修复 30B 本地模型掉速（生成速度回升 350%）、llama.cpp 打通 Adreno GPU 路径——端侧体验下限在工程稳定性；AI 眼镜进入「数据对账期」（IDC 出货降 7.9% 但 3000 元以上占比近翻倍、蓝鲸调查退货率电商约 30%），2027 年胜负手在 30 克以下整机与全天续航；江波龙 LPDIMM 让端侧内存可插拔升级，REDMI Note 18 把 AI 防诈打进 1529 元档，「Hey ChatGPT」拆包曝光与曦华招股（端侧 AI ASIC 第一股）仍在窗口。 今日新增：智谱开源 GLM-5.4 权重（754B Loop Transformer 旗舰、MXFP8 上架、vLLM 当日支持）、Figure AI 公布 The Loop 研究中心（400 台人形机器人群体共学）、晚点曝月之暗面组建具身智能团队（购机械臂建实验室）；点名对账补收四卡：小团子 App（李笛 4B 端侧认知模型+多智能体 Harness，30 日留存超 40%）、三校开源 4B 机器人智能体 TurboRUA（LIBERO 74.7% 超 27B PEAR）、AIVELA Ring Pro 免订阅 AI 戒指（日本 Makuake 上架）、VILO 发布健康智能体系统 Signal OS 与 R1 戒指（续航目标 16 天）；本周论文换血 10 篇（端侧量化预取、闪存向量检索、边缘 KV 迁移、竞争感知推理、SLM 在岗学习等）。 今日新增：荷兰法院叫停 Meta 智能眼镜在荷销售（GDPR 违规立即停售、每日罚 10 万欧元，全球最严 AI 眼镜司法禁令）、范式智能开源 4B 端侧机器人规划模型 Phai-E1（无网长程规划、LIBERO 平均 0.53→0.75）、AI 纪要硬件公司 Plaud 被曝放弃中国内地市场（进入仅 15 个月、多部门裁员——AI 硬件第一波退潮信号）。 今日新增：谷歌联手通用汽车重塑 OnStar 助手（车云混合架构——车辆控制端侧本地执行、开放推理上云、断网可回退，首发 2027 款凯迪拉克 LYRIQ；圣诞尾周国内无重大发布，当日以产业动态占位）。

## 近 7 天速览

### 行业关注事件（3 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-24 | [Figure AI 公布全球最大机器人学习研究中心 The Loop：400 台人形机器人同场练家务，每 5 分钟汇总一次群体经验](https://www.ithome.com/1/046/735.htm) | Figure AI/IT之家 |
| 2026-12-24 | [荷兰法院叫停 Meta 智能眼镜在荷销售：违反 GDPR 未经同意处理路人数据，1 月 18 日起每日罚 10 万欧元](https://www.ithome.com/1/047/182.htm) | 荷兰法院/IT之家 |
| 2026-12-22 | [OpenAI 发布 Voyager 计划首发模型 GPT-Ada：AI 从零设计 RISC-V 核心吞吐达参考 5 倍，帮 Kimi 砍掉 7200 万美元硬件账单](https://www.ithome.com/1/045/470.htm) | OpenAI/IT之家 |

### 端侧Agent（3 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-25 | [范式智能开源 4B 端侧机器人规划模型 Phai-E1：无网环境长程任务规划，官方称逼近云端旗舰直驱方案](https://www.qbitai.com/2026/12/519396.html) | 范式智能/量子位 |
| 2026-12-23 | [三校联合开源 4B 机器人智能体 TurboRUA：LIBERO 74.7% 超越 27B PEAR，43 小时训练省 76% 算力](https://www.c114.net.cn/ainews/162389.html) | 上海交大等/机器之心 |
| 2026-12-21 | [小冰之父李笛推出「小团子」App：4B 端侧认知模型搭多智能体 Harness，内测 30 日留存超 40%](https://www.ithome.com/1/045/194.htm) | 明日新程/IT之家 |

### AI硬件（4 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-25 | [AI 纪要硬件公司 Plaud 被曝放弃中国内地市场：进入仅 15 个月，5 分钟会议宣布退出、多部门裁员](https://www.ithome.com/1/047/610.htm) | 雷峰网鲸犀/IT之家 |
| 2026-12-24 | [AIVELA Ring Pro 免订阅 AI 戒指上架日本 Makuake：249 美元，OFN 手势控手机+双 AI 健康助手](https://www.vrtuoluo.cn/546801.html) | AIVELA/VR陀螺 |
| 2026-12-21 | [Oura 大中华区团队创业 VILO：发布健康智能体系统 Signal OS 与智能戒指 R1，续航目标 16 天](https://www.36kr.com/p/4121476587409673) | VILO/36氪 |
| 2026-12-20 | [LG 公布 gram Pro 2027 AI：16 英寸整机 990 克，ExaOne 3.5 端侧模型与实时转写装进超轻薄本](https://www.ithome.com/1/044/812.htm) | LG/IT之家 |

### 芯片厂商（3 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-23 | [高通发布 Adreno 新驱动修复本地大模型掉速：30B 模型生成速度提升 350%，llama.cpp 同周适配 Adreno GPU](https://finance.sina.com.cn/tech/roll/2026-12-23/doc-inkfasht6786229.shtml) | 高通/新浪科技 |
| 2026-12-21 | [江波龙发布首款 LPDIMM 端侧 AI 内存：兼容标准 SODIMM 插槽，一颗 DRAM 驱动端侧 AI 设备](https://www.ithome.com/1/045/369.htm) | 江波龙/IT之家 |
| 2026-12-21 | [「端侧 AI ASIC 第一股」曦华科技启动招股：38.88 港元/股，感控芯片营收占比一年从 2.6% 升至 49.8%](https://www.cls.cn/detail/2567173) | 财联社/智通财经 |

### 手机厂商（2 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-22 | [REDMI Note 18 系列发布：AI 防诈全系标配、Pro Max 首搭跌倒风险预警，AI 功能下探 1784 元档](https://www.ithome.com/1/045/913.htm) | 小米/IT之家 |
| 2026-12-20 | [拆包发现 OpenAI 为三星开发「Hey ChatGPT」语音唤醒：打通日历相册笔记，直取系统级入口](https://www.ithome.com/1/045/036.htm) | AndroidAuthority/IT之家 |

### 大模型厂商（7 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-24 | [晚点独家：月之暗面正式组建具身智能团队，购机械臂建专门实验室，大模型厂商入局具身再下一城](https://www.ithome.com/1/047/100.htm) | 晚点LatePost/IT之家 |
| 2026-12-23 | [面壁首届 Tech Day 三连发：MiniCPM-o 5.5 全双工全模态刷新开源 SOTA，AgentCPM 让智能体进入生产](https://www.ithome.com/1/046/442.htm) | 面壁智能/IT之家 |
| 2026-12-23 | [智谱开源 GLM-5.4 权重：754B 总参 Loop Transformer 旗舰上架 Hugging Face，MXFP8 量化、vLLM 当日支持](https://tech.ifeng.com/c/8z6EUrTtFbD) | 智谱/凤凰科技 |
| 2026-12-22 | [月之暗面发布首个 Flash 模型 Kimi K3.2 Flash：百万词元上下文，输出价降约 88%，适配昇腾与平头哥国产芯片](https://www.ithome.com/1/045/486.htm) | 月之暗面/财联社 |
| 2026-12-22 | [APUS 开源决策模型 Reflex 4：35B-A3B 稀疏架构、原生 1000 万 Token 上下文，端侧智能体迈入「本地决策」](http://www.ce.cn/cysc/newmain/yc/jsxw/202612/t20261222_3338645.shtml) | APUS/中国经济网 |
| 2026-12-21 | [中国移动发布具身基座模型「灵韬」TAO-0.5：4.5B 参数专攻家庭角色技能，削黄瓜成功率超 GR00T 十六个百分点](https://www.ithome.com/1/045/254.htm) | 中国移动/IT之家 |
| 2026-12-21 | [紫东太初开源 ZDTaichu5.1-4B 具身基座：物理世界理解＋长程任务规划，适配昇腾壁仞海光国产算力](https://www.stcn.com/article/detail/4389487.html) | 紫东太初/证券时报 |

### 行业动态（3 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-26 | [谷歌联手通用汽车重塑 OnStar 助手：车云混合架构，本地指令端侧执行、断网可回退，首发凯迪拉克 LYRIQ](https://www.ithome.com/1/047/967.htm) | 谷歌云×通用/IT之家 |
| 2026-12-23 | [「卖三副退一副」：调查显示 AI 眼镜电商退货率约 30%、直播渠道达 40%—50%，续航与重量是主因](https://m.sohu.com/a/1118839775_250147) | 蓝鲸新闻/搜狐科技 |
| 2026-12-21 | [IDC：三季度全球智能眼镜出货 408.5 万台同比降 7.9%，中国市场降 22.4%，三千元以上占比接近翻倍](https://www.ithome.com/1/045/091.htm) | IDC/IT之家 |

## 科研前沿（10 篇）

- **arXiv 新作跟踪（10 篇，预印本）**：[AquaPIC: Boosting On-device LLM Quantization via Prefetchi…](https://arxiv.org/abs/2612.36316)；[Efficient On-Device Vector Retrieval with Matryoshka Adapt…](https://arxiv.org/abs/2612.36185)；[Compressed KV Cache Migration for Low-Latency Edge LLM Han…](https://arxiv.org/abs/2612.33777)；[LociNav: Pose-Indexed Visual Caching and Retrieval for Ite…](https://arxiv.org/abs/2612.30051)；[Contention-Aware On-Device LLM Inference with Quality-Pred…](https://arxiv.org/abs/2612.27983)；[WeLA: Everything as Evidence for Local Personal Agents](https://arxiv.org/abs/2612.28175)；[FaithKV: Diagnosing and Mitigating Faithfulness Collapse i…](https://arxiv.org/abs/2612.28330)；[How Much Can Small Language Models Learn on the Job? Measu…](https://arxiv.org/abs/2612.28037)；[Mobilizing Patient Outcome Analysis by Small Language Mode…](https://arxiv.org/abs/2612.27546)；[SCAMBRIDGE: Bridging Language Models and Humans in Scam De…](https://arxiv.org/abs/2612.26774)

## 页面板块

① 近 7 天资讯（分类筛选卡片，点击看详情与配图）② 科研前沿（原文扩写中文介绍 + 论文结构图）③ 知识分享（每周知识点与排期 + 博客与厂商动态 + GitHub 端侧框架与高星仓库）

## 说明

- 每周更新，数据窗口严格为运行日往前 7 天；来源仅简体中文与英文；
- 论文收录标准：SCI 二区以上期刊 / CCF-B 以上会议；arXiv 新作以预印本标记跟踪（DBLP 核对 venue）；
- 数据更新于 2026-12-26。
