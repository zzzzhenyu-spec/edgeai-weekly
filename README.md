# 端侧AI每周情报站 · Edge AI Weekly

> 每周只收**最近 7 天**的端侧 AI / AI 硬件 / 科研论文动态 ｜ [在线阅读](https://zzzzhenyu-spec.github.io/edgeai-weekly/)

## 2026 · 第 54 期（2026.12.22 — 2026.12.28 · 近 7 天）

**近 7 天导读**：近 7 天聚焦：端侧算力供给与内存工程是本周两条硬主线——芯片侧三星 Exynos 2700 发布即量产（第二代 2nm GAA、NPU 智能体任务能效最高提升 50%）、华为海思开发者大会三连（不到 2 美元带 NPU 的穿戴 RISC-V 芯片 Hi3322V、星闪 Mesh 开放、开源鸿蒙硬件 13.5 亿台）、小鹏把自研图灵芯片拆出对外供芯的极睿智芯；内存墙三线同攻——雷克沙 SD/microSD 9.0（1.97GB/s 把 KV 缓存卸载到存储卡）、Fermion Neutrino-2（26.4B 推理模型压到 4.8GB、无风扇 MacBook Air 102 词元/秒）、云天励飞 Argus（KV Cache 1 bit 精度 SOTA）。模型侧开源 Flash 档三家混战——智谱 GLM-5.4（754B Loop Transformer）与蚂蚁百灵 Ling-3.3-flash（AA 41 分、适配真武芯片）相继开源，加上 Kimi K3.2 Flash，三家都在用「国产芯片适配清单」卡端侧生态位；面壁 Tech Day 三连发把端侧智能体推向系统级。车载智能体三答案同框：比亚迪给约 300 万天神之眼 C 用户免费 OTA 城市领航（车端基座 MoE-B6）、谷歌×通用 OnStar 车云混合、IDC 发布座舱大模型能力评估（中国已达 L3 任务自动化）。具身智能进入基础设施与对账期：Figure The Loop、TurboRUA 与 Phai-E1 开源、宇树开源 Dex5-S 灵巧手技能、Humanoid 进舍弗勒工厂、自变量具身 MaaS，赛迪与 IDC 给出产量 10 万台对出货 7 万台两套口径。监管与市场对账：荷兰法院叫停 Meta 眼镜在荷销售、儿童 AI 聊天玩具被亚马逊与 eBay 下架、Seerslab 破产与 Plaud 撤出内地标志 AI 硬件第一波退潮、美团「小美」个人智能体与 AI 钱包上线（500 元上限）。 今日新增：小鹏官宣芯片公司极睿智芯（专注大模型端侧推理、对外供芯，携斯年智驾与均联智行推图灵芯片 L4 重载方案）；云天励飞发布 KV Cache 极低比特压缩技术 Argus（1 bit 精度 SOTA、1.25 bit 近无损）；宇树开源 Dex5-S 转笔与视觉遥操（402°/s 转笔、单台 RGB 相机 30fps 裸手遥操）；自变量「衍进」升级为 MaaS（WALL-OSS-1.0 开放 API、商用支持本地与边缘部署）；比亚迪车端基座模型定名 MoE-B6（7B 教师蒸馏上车）已回填原卡。

## 近 7 天速览

### 行业关注事件（5 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-28 | [小鹏首次官宣芯片公司极睿智芯：专注大模型端侧推理、对外供芯，携斯年智驾与均联智行推图灵芯片 L4 重载方案](https://www.zhidx.com/p/624230.html) | 小鹏集团/智东西 |
| 2026-12-24 | [Figure AI 公布全球最大机器人学习研究中心 The Loop：400 台人形机器人同场练家务，每 5 分钟汇总一次群体经验](https://www.ithome.com/1/046/735.htm) | Figure AI/IT之家 |
| 2026-12-24 | [荷兰法院叫停 Meta 智能眼镜在荷销售：违反 GDPR 未经同意处理路人数据，1 月 18 日起每日罚 10 万欧元](https://www.ithome.com/1/047/182.htm) | 荷兰法院/IT之家 |
| 2026-12-24 | [儿童 AI 聊天玩具被平台下架：ABC 实测两款玩具给出化学武器配方与性话题，亚马逊澳洲启动品牌预审、eBay 全面禁售](https://www.aa.com.tr/en/economy/amazon-pulls-ai-toys-in-australia-over-child-safety-concerns/4169963) | ABC/阿纳多卢通讯社 |
| 2026-12-22 | [OpenAI 发布 Voyager 计划首发模型 GPT-Ada：AI 从零设计 RISC-V 核心吞吐达参考 5 倍，帮 Kimi 砍掉 7200 万美元硬件账单](https://www.ithome.com/1/045/470.htm) | OpenAI/IT之家 |

### 端侧Agent（2 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-25 | [范式智能开源 4B 端侧机器人规划模型 Phai-E1：无网环境长程任务规划，官方称逼近云端旗舰直驱方案](https://www.qbitai.com/2026/12/519396.html) | 范式智能/量子位 |
| 2026-12-23 | [三校联合开源 4B 机器人智能体 TurboRUA：LIBERO 74.7% 超越 27B PEAR，43 小时训练省 76% 算力](https://www.c114.net.cn/ainews/162389.html) | 上海交大等/机器之心 |

### AI硬件（2 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-25 | [AI 纪要硬件公司 Plaud 中国区巨震：被曝 5 分钟会议宣布放弃市场、多部门裁员，官方回应「战略调整而非退出」](https://www.ithome.com/1/047/610.htm) | 雷峰网鲸犀/IT之家 |
| 2026-12-24 | [AIVELA Ring Pro 免订阅 AI 戒指上架日本 Makuake：249 美元，OFN 手势控手机+双 AI 健康助手](https://www.vrtuoluo.cn/546801.html) | AIVELA/VR陀螺 |

### 芯片厂商（5 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-28 | [云天励飞发布 KV Cache 极低比特压缩技术 Argus：1 bit 精度 SOTA、1.25 bit 近无损，4B 模型 32K 上下文缓存从 4.5GiB 压到约 288MiB](http://stock.10jqka.com.cn/20261228/c683322468.shtml) | 云天励飞/证券时报 |
| 2026-12-26 | [华为海思发布穿戴 RISC-V 芯片 Hi3322V：双核 MCPU+自研 2.5D 图形引擎+Nano NPU 50 GOPS，支持星闪 2.0，价格不到 2 美元](https://www.ithome.com/1/047/896.htm) | 华为海思/IT之家 |
| 2026-12-24 | [雷克沙全球首发 SD/microSD 9.0 存储卡：PCIe Gen4 ×1 接口带宽 1.97GB/s，把大模型 KV 缓存与专家参数卸载到存储卡](https://www.ithome.com/1/047/333.htm) | 雷克沙/IT之家 |
| 2026-12-23 | [高通发布 Adreno 新驱动修复本地大模型掉速：30B 模型生成速度提升 350%，llama.cpp 同周适配 Adreno GPU](https://finance.sina.com.cn/tech/roll/2026-12-23/doc-inkfasht6786229.shtml) | 高通/新浪科技 |
| 2026-12-22 | [三星发布 Exynos 2700 并已量产：第二代 2nm GAA、十核 4.24GHz，NPU 智能体任务能效最高提升 50%，明年初上中国与北美以外市场的 Galaxy S27](https://www.ithome.com/1/045/542.htm) | 三星/IT之家 |

### 手机厂商（1 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-22 | [REDMI Note 18 系列发布：AI 防诈全系标配、Pro Max 首搭跌倒风险预警，AI 功能下探 1784 元档](https://www.ithome.com/1/045/913.htm) | 小米/IT之家 |

### 大模型厂商（8 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-28 | [自变量把具身平台「衍进」升级为 MaaS：开源基座 WALL-OSS-1.0 开放 API 调用，商用版支持本地与边缘部署](https://www.smarthey.com/detail/997175828764.html) | 自变量机器人/DoNews |
| 2026-12-26 | [蚂蚁百灵开源 Ling-3.3-flash：560B 总参激活 25B 登顶开源 Flash 档，适配平头哥真武 AI 芯片](https://zhidx.com/p/624120.html) | 蚂蚁百灵/智东西 |
| 2026-12-24 | [晚点独家：月之暗面正式组建具身智能团队，购机械臂建专门实验室，大模型厂商入局具身再下一城](https://www.ithome.com/1/047/100.htm) | 晚点LatePost/IT之家 |
| 2026-12-23 | [面壁首届 Tech Day 三连发：MiniCPM-o 5.5 全双工全模态刷新开源 SOTA，AgentCPM 让智能体进入生产](https://www.ithome.com/1/046/442.htm) | 面壁智能/IT之家 |
| 2026-12-23 | [智谱开源 GLM-5.4 权重：754B 总参 Loop Transformer 旗舰上架 Hugging Face，MXFP8 量化、vLLM 当日支持](https://tech.ifeng.com/c/8z6EUrTtFbD) | 智谱/凤凰科技 |
| 2026-12-23 | [Fermion Research 开源 Neutrino-2：26.4B 推理模型压到 4.8GB，16GB 无风扇 MacBook Air 跑出 102 词元/秒](https://www.tomshardware.com/tech-industry/artificial-intelligence/ai-startup-crams-26-4b-reasoning-model-into-4-8gb-file-for-fanless-macbook-air-and-8gb-nvidia-gpus-neutrino-2-hits-102-tokens-per-second-but-early-testers-report-endless-loops) | Fermion Research/Tom's Hardware |
| 2026-12-22 | [月之暗面发布首个 Flash 模型 Kimi K3.2 Flash：百万词元上下文，输出价降约 88%，适配昇腾与平头哥国产芯片](https://www.ithome.com/1/045/486.htm) | 月之暗面/财联社 |
| 2026-12-22 | [APUS 开源决策模型 Reflex 4：35B-A3B 稀疏架构、原生 1000 万 Token 上下文，端侧智能体迈入「本地决策」](http://www.ce.cn/cysc/newmain/yc/jsxw/202612/t20261222_3338645.shtml) | APUS/中国经济网 |

### 行业动态（10 条）

| 日期 | 要闻 | 来源 |
|------|------|------|
| 2026-12-28 | [宇树开源 Dex5-S 灵巧手两套新技能：可微世界模型加强化学习练出每秒 402° 转笔，单台 RGB 相机 30fps 裸手遥操](https://www.ithome.com/1/048/648.htm) | 宇树科技/IT之家 |
| 2026-12-27 | [比亚迪给约 300 万天神之眼 C 用户 OTA 推送城市领航纯视觉版：终身免费、不依赖高精地图，三批推送到明年 2 月底](https://www.ithome.com/1/048/226.htm) | 比亚迪/IT之家 |
| 2026-12-26 | [谷歌联手通用汽车重塑 OnStar 助手：车云混合架构，本地指令端侧执行、断网可回退，首发凯迪拉克 LYRIQ](https://www.ithome.com/1/047/967.htm) | 谷歌云×通用/IT之家 |
| 2026-12-26 | [海思星闪 Mesh 正式开放：候选信道 37 个、干扰中断时长仅为传统方案 1/8；开源鸿蒙智能硬件突破 13.5 亿台、星闪芯片出货超 3.8 亿颗](https://www.ithome.com/1/048/007.htm) | 华为海思/IT之家 |
| 2026-12-26 | [两家机构给人形机器人对账：赛迪称我国全年产量将破 10 万台、出货占全球九成以上，IDC 口径全球出货约 7 万台](https://www.ithome.com/1/047/869.htm) | 赛迪研究院/IT之家 |
| 2026-12-25 | [Oura 诉三星 Galaxy Ring 专利案初裁二度延期至 2027 年 1 月 11 日，双方在 ITC 交叉起诉、败诉方戒指或被禁止进口美国](https://www.ithome.com/1/047/258.htm) | IT之家 |
| 2026-12-25 | [韩国 AI 眼镜厂商 Seerslab 被宣告破产：眼镜软件与 4 项商标起拍 5.157 亿韩元，因欠约 1000 万韩元服务器费停服](https://www.vrtuoluo.cn/546805.html) | VR陀螺/搜狐 |
| 2026-12-25 | [英国 Humanoid 轮式人形机器人明年 1 月进驻舍弗勒两座德国工厂：每天须稳定运行 16 小时，英伟达芯片算 AI、博世代工](https://www.ithome.com/1/047/770.htm) | Humanoid/IT之家 |
| 2026-12-23 | [「卖三副退一副」：调查显示 AI 眼镜电商退货率约 30%、直播渠道达 40%—50%，续航与重量是主因](https://m.sohu.com/a/1118839775_250147) | 蓝鲸新闻/搜狐科技 |
| 2026-12-22 | [IDC 发布《智能座舱大模型能力评估，2026》：评三家方案商与五家车企，称中国智能座舱已达到 L3「任务自动化」水平](https://www.idc.com/resource-center/blog/%E5%BA%A7%E8%88%B1ai%E4%BB%8E%E5%90%AC%E5%BE%97%E6%87%82%E8%B5%B0%E5%90%91%E5%8A%9E%E5%BE%97%E6%88%90%EF%BC%9Aidc%E5%8F%91%E5%B8%83%E3%80%8A%E6%99%BA%E8%83%BD/) | IDC |

## 科研前沿（10 篇）

- **arXiv 新作跟踪（10 篇，预印本）**：[AquaPIC: Boosting On-device LLM Quantization via Prefetchi…](https://arxiv.org/abs/2612.36316)；[Efficient On-Device Vector Retrieval with Matryoshka Adapt…](https://arxiv.org/abs/2612.36185)；[Compressed KV Cache Migration for Low-Latency Edge LLM Han…](https://arxiv.org/abs/2612.33777)；[LociNav: Pose-Indexed Visual Caching and Retrieval for Ite…](https://arxiv.org/abs/2612.30051)；[Contention-Aware On-Device LLM Inference with Quality-Pred…](https://arxiv.org/abs/2612.27983)；[WeLA: Everything as Evidence for Local Personal Agents](https://arxiv.org/abs/2612.28175)；[FaithKV: Diagnosing and Mitigating Faithfulness Collapse i…](https://arxiv.org/abs/2612.28330)；[How Much Can Small Language Models Learn on the Job? Measu…](https://arxiv.org/abs/2612.28037)；[Mobilizing Patient Outcome Analysis by Small Language Mode…](https://arxiv.org/abs/2612.27546)；[SCAMBRIDGE: Bridging Language Models and Humans in Scam De…](https://arxiv.org/abs/2612.26774)

## 页面板块

① 近 7 天资讯（分类筛选卡片，点击看详情与配图）② 科研前沿（原文扩写中文介绍 + 论文结构图）③ 知识分享（每周知识点与排期 + 博客与厂商动态 + GitHub 端侧框架与高星仓库）

## 说明

- 每周更新，数据窗口严格为运行日往前 7 天；来源仅简体中文与英文；
- 论文收录标准：SCI 二区以上期刊 / CCF-B 以上会议；arXiv 新作以预印本标记跟踪（DBLP 核对 venue）；
- 数据更新于 2026-12-28。
