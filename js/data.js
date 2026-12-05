/* ============================================================
 * 端侧AI每周情报站 · 数据文件（滚动窗口 · 以运行日为终点的近 7 天 · 周日快照归档见 js/archive/manifest.js）
 * 每周更新流程（Python 脚本，本地需 Python 3.10+）：
 *   python scripts\fetch_papers.py      # arXiv 论文候选
 *   python scripts\fetch_news.py        # RSS 资讯候选(默认近7天)
 *   python scripts\check_dblp.py        # DBLP 核对 venue
 *   python scripts\find_article.py "关键词..."  # 定位真实文章URL
 *   python scripts\fetch_paper_figs.py  # 抓取论文结构图(arXiv HTML版)
 * 收录规则：资讯只收最近一周(运行日往前7天)的事件，超出窗口的
 * 厂商动态不放卡片(由厂商雷达标注覆盖)；来源只用简体中文或英文。
 * 字段：url=阅读原文(具体文章页)；image=详情配图(og:image或正文图, 必配——
 *       源站被墙/无图时换用第三方报道图源并标明图源, 不得空图上站)
 * ============================================================ */
const WEEKLY_DATA = {

  meta: {
    issue: "2026 · 第 50 期",
    weekRange: "2026.11.29 — 2026.12.05 · 近 7 天",
    updated: "2026-12-05",
    status: "rolling",
    editorsNote: "近 7 天聚焦：端侧开源双发开卷——阿里开源 Qwen4 代际首个开放权重 35B-A3B（3-bit 量化 18GB 内存可跑、单任务成本降六分之五），面壁智能开源原生端侧智能体基座 MiniCPM5-15B-A2.5B（iPhone 18 Pro Max 解码 52 token/s、3GB 内存档 30 token/s），MiniMax 发布 2.74T 开源旗舰 M4（权重几周内开放、国产芯片高效推理），微信 AI 开源端侧统一模型 WePM（一套骨干撑检索/生成/决策、约 8GB 权重）。本地 AI 与机器人「大脑」同场：NVIDIA 在 GTC 华盛顿连发 OpenShell 智能体沙箱、8 台 DGX Spark 集群跑 816B 开源模型与开放机器人模型组合（Alpamayo 2 Edge 2B＋GR00T 2 早期访问）。谷歌 Gemini 4 Live 实时语音首音频延迟 0.39 秒、70 多种语言同传（12 月 10 日随眼镜首发）；清华系聆芯智语全双工 LingX-Live-1 在 τ-Voice 2.0 拿到 80.7%、超过 GPT-Live-1；阶跃 Step 5 正式版 AA 指数 40 分；腾讯混元 Hy4 flash 量化权重 64GB Mac mini 可跑；亚马逊 Ergo 开放权重对标性价比；腾讯另开源具身系统 Apexio-1.0（认知成本降约 74%、长程任务成功率 95%）。终端大件密集：PICO Space Pro 回归（264g 分体式、15999 元起）、Meta 首款 AI 随身设备 Muse Charm（299 美元、5G 独立在线）、小米 AI 眼镜 Pro 开启预定（12 月 10 日与安卓 XR 眼镜撞档）、Claude 登上 Apple Watch、奔驰把 Meta AI 眼镜接进车机、魅族「AI 小方块」入网（4 英寸屏＋Flyme AIOS 的非手机端侧硬件）。智能体入口升温：OPPO×阿里「智能终端＋个人智能体」、魅族 Flyme AI 工作模式一键切换千问办公/WorkBuddy/百度搭子。芯片与车载：高通宣布打造独立 AI 协处理器（近存计算、目标 2028 年手机本地跑千亿参数模型）、特斯拉被曝取消 AI4.5 车载芯片、炬芯存算一体出货数百万颗、九识世界模型＋VLA 全量上车万台。监管坐标：DeepSeek 发布开源 AI 风险管理政策（L1/L2/L3 三级标准、最强模型公开权重须先过安全条件）、腿式机器人出口管制（12 月 29 日施行）、奥地利校园智能眼镜禁令。\n今日新增：高通独立 AI 协处理器、DeepSeek 开源风险管理政策、腾讯具身智能系统 Apexio-1.0、魅族 AI 小方块、LingX-Live-1 全双工语音模型、微信 AI 开源端侧统一模型 WePM。",

  },

  /* ---------------- 板块一：本周资讯（仅最近一周） ---------------- */
news: [
{
id: "n390", cat: "芯片厂商", source: "凤凰科技/IT之家", date: "2026-12-05",
      title: "高通宣布为手机/平板打造独立 AI 协处理器：近存计算架构，目标 2028 年本地跑千亿参数模型",
      summary: "12 月 5 日中文多源报道（凤凰科技/快科技/搜狐/IT 之家；源头为高通 CEO 安蒙在瑞银全球科技与 AI 大会的透露、Android Headline 12 月 4 日首发）：高通正为智能手机与平板打造专用独立 AI 协处理器——作为辅助计算单元承接繁重 AI 运算，采用高带宽计算技术、处理核心贴近内存部署（近存计算思路），缩短数据传输路径以提升响应、降低延迟与功耗。目标 2028 年手机本地运行 1000 亿参数模型并实现全天候续航；芯片有望在 2027 年 3 月 MWC 推出。安蒙称本地 AI 不会取代云端，但可离线运行智能体与多步骤工作流。",
      detail: "场合：高通 CEO 克里斯蒂亚诺·安蒙在瑞银全球科技与人工智能大会透露；Android Headline 12 月 4 日博文，中文 12 月 5 日多源跟进。\n架构：高带宽计算技术＋处理核心靠近内存（近存计算思路）——缩短数据传输路径、降延迟与功耗。\n目标：2028 年手机本地运行 1000 亿参数规模模型，全天候电池续航。\n节奏：有望 2027 年 3 月 MWC 面向手机与平板推出。\n定位：辅助计算单元承接重 AI 负载；本地不取代云端，支持离线智能体与多步骤后台工作流。\n对照：现旗舰第六代骁龙 8 超级至尊版内置 Hexagon NPU，端侧最高可跑 300 亿参数——独立协处理器把上限抬一个数量级。\n端侧视角：SoC 内置 NPU 跑到 30B 之后，高通把下一级算力做成独立伴芯——近存计算直指内存带宽这堵端侧最贵的墙；「本地千亿参数」若兑现，手机侧智能体的离线多步工作流才真正成立；MWC 2027 是第一个验收点。",
      tags: ["高通", "AI协处理器", "近存计算", "千亿参数", "MWC"],
      url: "https://tech.ifeng.com/c/8yalAynMZgF",
      image: "images/news/n390.jpg",
      imageCap: "高通独立 AI 协处理器（图源：凤凰科技）",
      highlight: true
    },

{
id: "n386", cat: "大模型厂商", source: "智东西/阿里千问", date: "2026-12-04",
      title: "阿里开源 Qwen4-35B-A3B：Qwen4 代际首个开放权重，3-bit 量化 18GB 内存可跑",
      summary: "12 月 4 日阿里开源 Qwen4-35B-A3B（智东西当日报道；魔搭社区与 HuggingFace 上架，Apache 2.0 可免费商用）：MoE 总参 35B、每 token 激活约 3B（另有 3.8B 口径在部分报道并存，如实标注；256 个专家、每层激活 8 个路由专家＋1 个共享专家，另含 200 亿参数 n-gram 嵌入模块与 20 亿参数多 token 预测模块），线性注意力与稀疏注意力混合架构，原生 100 万 token 上下文与原生多模态。经 Unsloth 3-bit 量化后 18GB 内存＋20GB SSD 即可运行，24GB 统一内存的消费级设备可跑；RTX 3090 上 4-bit 量化实测 123.3 token/s。Artificial Analysis 智能指数 25 分（对比组 Inkling 2 Mini、Nanbeige4.3-33B、Qwen3.8-27B 各 20 分）；单任务成本 0.55 美元、约为上代 Qwen3.8-27B 的六分之一。API 每百万 token 输入 0.4 元、输出 2.4 元。",
      detail: "发布：12 月 4 日开源；此前 11 月 16 日阿里发布 2.4 万亿参数闭源旗舰 Qwen4-Max 并预告中小尺寸陆续开源——35B-A3B 是 Qwen4 代际首款开放权重。\n架构：MoE，总参 35B、激活约 3B（部分报道为 3.8B，口径并存）；256 个专家，每层 8 路由＋1 共享；200 亿参数 n-gram 嵌入＋20 亿参数 MTP 模块；线性＋稀疏混合注意力。\n本地运行：Unsloth 3-bit 量化 18GB 内存＋20GB SSD；24GB 统一内存消费级设备（M4 Mac mini、MacBook Air）可跑；RTX 3090 4-bit 123.3 token/s、双 V100 79.5 token/s；SGLang、vLLM、llama.cpp、Ollama 已适配。\n成绩（官方口径）：AA 智能指数 25 分；对 Inkling 2 Mini 11 项胜出 1 项持平；12 项评测 6 项超 Qwen3.8-Flash-Next——Terminal Bench 4.1、APEX Agents v1.1、GPQA、FrontierCode-AA 2.0（16.1 对 27.1）仍有差距，如实标注。\n成本：单任务 0.55 美元（约为 Qwen3.8-27B 的六分之一）；API 输入 0.4 元/输出 2.4 元每百万 token、缓存命中 0.02 元；另将经千问 AI 平台基于平头哥真武芯片提供推理服务。\n端侧视角：旗舰代际的「开放中小尺寸」第一次把 1M 上下文＋原生多模态压进 18GB 内存——35B/A3B 的稀疏度配上 3-bit 量化，让手机之外的一切消费级设备都成了目标机型；0.55 美元单任务成本与真武芯片推理服务，等于把端云两侧的价格锚同时往下打。",
      tags: ["阿里", "千问", "Qwen4", "开源", "端侧推理"],
      url: "https://zhidx.com/p/617310.html",
      image: "images/news/n386.jpg",
      imageCap: "Qwen4-35B-A3B（图源：QwenLM GitHub）",
      highlight: true
    },

{
id: "n385", cat: "大模型厂商", source: "IT之家/面壁智能", date: "2026-12-04",
      title: "面壁智能开源 MiniCPM5-15B-A2.5B：原生端侧智能体基座，iPhone 18 Pro Max 解码 52 token/s",
      summary: "12 月 4 日面壁智能发布并开源新一代原生端侧智能体基座 MiniCPM5-15B-A2.5B（IT 之家/北京商报/CNMO 多源）：总参 150 亿、每 token 激活约 25 亿的 MoE。AA-Index 得分 11 分、位列 20B 以下模型第一；CMO 2026 决赛 123/126 分获官方金牌认定、IMO 2026 自测 32 分达金牌线——官方称首个「双奥数金牌」端侧模型（均为官方宣称口径）。iPhone 18 Pro Max 无内存限制解码 52 token/s、约 3GB 内存下借原生预取路由达 30 token/s；可接入 Opencode、Codex、Claude Code 等智能体框架；权重上架 HuggingFace 与魔搭社区。",
      detail: "发布：12 月 4 日，面壁智能；IT 之家、北京商报、CNMO 当日多源报道。\n架构：总参 15B、激活约 2.5B（MoE）；定位「原生端侧智能体基座」——高阶推理与通用智能体能力并重。\n成绩（官方口径）：AA-Index 11 分（20B 以下第一）；CMO 2026 决赛 123/126 官方金牌；IMO 2026 自测 32 分达金牌线——首个双奥数金牌端侧模型。\n端侧性能：iPhone 18 Pro Max 解码 52 token/s（无内存限制）；约 3GB 内存下 30 token/s（原生预取路由技术）。\n生态：可接入 Opencode、Codex、Claude Code、DeepSeek Harness、WorkBuddy 等框架；HuggingFace 与魔搭社区开放下载（MiniCPM5 系列此前已有 1B 与 2B 稠密版本）。\n端侧视角：15B/A2.5B 卡在「手机 SoC 吃得下」的上沿——3GB 内存档 30 token/s 意味着中端机也有份；「智能体基座」补的正是端侧 Agent 的模型层空白：运行时与生态入口就位后，缺的就是这种手机能跑的智能体底座。",
      tags: ["面壁智能", "MiniCPM5", "端侧智能体", "开源", "MoE"],
      url: "https://tech.ifeng.com/c/8ya72R0mG2K",
      image: "images/news/n385.jpg",
      imageCap: "MiniCPM5-15B-A2.5B（图源：OpenBMB GitHub）",
      highlight: true
    },

{
id: "n389", cat: "端侧Agent", source: "IT之家", date: "2026-12-04",
      title: "魅族 Flyme AI 助手新增工作模式：对话内切换千问办公、腾讯 WorkBuddy 与百度搭子",
      summary: "12 月 4 日魅族 AI 助手 v13.2.0 上线「工作模式」（IT 之家/IT 时代网/搜狐三源）：可在对话中把智能体切换为千问办公、腾讯 WorkBuddy 或百度搭子，定位「开放协同的系统级移动 AI 办公入口」。配套新增多角色声音识别的录音转写与谈话摘要、对话网页分享、手机状态控制（关机重启/亮度音量）等；适用于 Flyme 12.7 用户。三家接入的均为云端智能体服务，端云架构未披露。",
      detail: "更新：12 月 4 日，AI 助手 v13.2.0 更新日志；IT 之家、IT 时代网、搜狐当日三源报道。\n工作模式：对话内切换千问办公、腾讯 WorkBuddy、百度搭子——开放协同的系统级移动 AI 办公入口。\n配套：录音转写（多角色声音识别＋谈话摘要）；对话内容网页分享；状态控制（关机/重启、亮度、音量）；通知播报可指定蓝牙设备；全局语音气泡 UI。\n门槛：Flyme 12.7；AI 助手 App 内检查更新获取。\n端侧视角：手机系统助手做「多智能体聚合入口」——厂商自研助手不再单打，改为把三方办公智能体装进系统级对话框；与本周 OPPO×阿里个人智能体合作同向，入口之争从「接哪家模型」升级为「接一排智能体」。",
      tags: ["魅族", "Flyme AI", "智能体入口", "千问办公", "WorkBuddy"],
      url: "https://www.ithome.com/1/037/120.htm",
      image: "images/news/n389.jpg",
      imageCap: "Flyme AI 助手工作模式（图源：IT 之家）",
      highlight: false
    },

{
id: "n394", cat: "AI硬件", source: "量子位/腾讯", date: "2026-12-04",
      title: "腾讯开源具身智能系统 Apexio-1.0：认知成本降约 74%，长程任务成功率 95%",
      summary: "12 月 4 日腾讯发布并开源具身智能系统 Hy-Embodied-Apexio-1.0（量子位/智源社区/证券日报网多源）：分层协同框架——感知行动层持续在线、不间断捕捉环境与机体信号并执行动作预判，上层认知模块与底层高效协作解锁机器人持续自主运行。认知成本较基线降低约 74%，长程任务成功率达 95%，RoboTwin 2.0 基准平均成功率 79.4%；已开源并扩展机器人与人类操作预训练数据。",
      detail: "发布：12 月 4 日，腾讯；量子位、智源社区、证券日报网等报道。\n架构：分层协同——感知行动层常驻在线（环境＋机体信号、动作预判），上层认知模块按需介入。\n成绩：认知成本降约 74%；长程任务成功率 95%；RoboTwin 2.0 平均成功率 79.4%。\n开源：已开源，扩展机器人与人类操作预训练数据。\n场景：家庭与工厂柔性操作等连续运行场景；真机＋仿真双验证。\n端侧视角：「认知成本」第一次被当成具身系统的第一指标——常驻感知层省的是算力账，95% 长程成功率靠分层而非堆参数；对算力受限的端侧机器人，这套「便宜地一直醒着」的架构比更大的模型更实用。",
      tags: ["腾讯", "具身智能", "分层架构", "开源", "RoboTwin"],
      url: "https://www.qbitai.com/2026/12/514888.html",
      image: "images/news/n394.jpg",
      imageCap: "腾讯 Apexio-1.0（图源：量子位）",
      highlight: false
    },

{
id: "n387", cat: "AI硬件", source: "财联社/爱范儿", date: "2026-12-03",
      title: "Meta 发布首款 AI 随身设备 Muse Charm：299 美元钥匙扣大小，配 5G 可脱离手机独立在线",
      summary: "12 月 3 日 Meta 正式发布 Muse Charm（财联社/新浪财经/爱范儿多源）：首款专为个人 AI 智能体 Muse 打造的硬件——钥匙扣/秒表大小，约 2 英寸 OLED 触摸屏、前后双摄像头、指纹识别与扬声器；配对后可脱离手机独立在线运行，美国用户附赠一年 Verizon 5G 网络服务。支持实时语音交互，可自定义 Muse 的名字、外观与声音，能代用户订餐、网购、整理日程等智能体任务；售价 299 美元。",
      detail: "发布：12 月 3 日，Meta；财联社、新浪财经、爱范儿、EET 中国等当日报道。\n硬件：钥匙扣/秒表大小；约 2 英寸 OLED 触摸屏；前后双摄像头；指纹识别；扬声器；可脱离手机独立在线（美国附赠一年 Verizon 5G）。\n智能体：Muse 个人 AI 智能体——实时语音交互；自定义名字、外观与声音；代订餐、网购、日程整理等 Agent 任务。\n定价：299 美元。\n背景：扎克伯格将其视为下一代流量入口的押注；发布前 PYMNTS 等已预热 12 月上市窗口。\n端侧视角：AI 硬件的「第二形态」之争——眼镜之外，口袋钥匙扣用 5G 独立在线绕开手机依赖；推理在云端、入口在端上，与 AI 眼镜同属随身智能体入口赛道，299 美元的定价比眼镜更激进。",
      tags: ["Meta", "Muse Charm", "AI硬件", "随身设备", "智能体"],
      url: "https://www.cls.cn/detail/2552584",
      image: "images/news/n387.jpg",
      imageCap: "Meta Muse Charm（图源：爱范儿）",
      highlight: false
    },

{
id: "n388", cat: "AI硬件", source: "IT之家/搜狐科技", date: "2026-12-03",
      title: "小米 AI 眼镜 Pro 开启 1 元预定：爆料称 12 月 10 日与小米 18 同台、与安卓 XR 眼镜撞档",
      summary: "12 月 3 日小米 AI 眼镜旗舰新品在官网开启 1 元预定（附 Xiaomi Tag UWB、米家旅行箱、爱奇艺会员三选一）。爆料称新品定名「小米 AI 眼镜 Pro」、预计 12 月 10 日与小米 18 标准版同台发布——恰与三星/谷歌 Android XR 眼镜美韩开售同日。爆料口径：或搭载 5000 万像素摄像头与眼动追踪，主控为 BES2800＋高通 AR1+；上一代 2025 年 6 月发布（1999 元起、40 克、1200 万像素）。规格以发布会为准。",
      detail: "节点：12 月 3 日官网 1 元预定开启（赠品三选一含 Xiaomi Tag UWB）。\n爆料口径（未经官方确认，如实标注）：定名 AI 眼镜 Pro；12 月 10 日与小米 18 同台发布；5000 万像素摄像头、眼动追踪；BES2800＋高通 AR1+ 主控。\n对照：上代 2025 年 6 月发布，1999 元起、40 克、1200 万像素第一人称拍摄。\n格局：12 月 10 日同日三星/谷歌 Android XR 眼镜在美韩开售——AI 眼镜旺季正面撞档。\n端侧视角：预定开启是本体发布的第一信号；Xiaomi Tag UWB 配件预告空间交互野心，BES2800＋高通 AR1+ 双主控是低功耗音频线与算力线的典型分工——端侧 AI 能力口径留待 12 月 10 日发布会核实。",
      tags: ["小米", "AI眼镜", "预定", "UWB", "12月10日"],
      url: "https://www.sohu.com/a/1109994795_121423427",
      image: "images/news/n388.jpg",
      imageCap: "小米 AI 眼镜 Pro（图源：搜狐科技）",
      highlight: false
    },

{
id: "n368", cat: "行业关注事件", source: "阿里云官方/IT之家", date: "2026-12-03",
      title: "OPPO 与阿里深化战略合作：聚焦「智能终端＋个人智能体」，小布助手已可调用支付宝 200 项服务",
      summary: "12 月 3 日阿里云官方宣布，OPPO 与阿里巴巴深化战略合作——共同探索下一代「智能终端＋个人智能体」业务形态，合作覆盖千问（Qwen）生态开放与大模型领域。OPPO 小布助手目前已支持调用支付宝 200 项服务能力；新京报、21 世纪经济报道、第一财经、IT 之家多家报道。",
      detail: "发布：12 月 3 日，阿里云官方公众号，OPPO 与阿里巴巴深化战略合作。\n方向：下一代「智能终端＋个人智能体」业务形态、千问生态开放、大模型领域。\n基础：双方此前已在模型、AI 云、AI 服务生态与企业 AI 提效领域合作；小布助手已接入支付宝 200 项服务能力。\n端侧视角：手机厂与模型厂的战略绑定，正从「旗舰模型上机」走向「个人智能体＋服务生态开放」——千问把支付宝级服务能力开放给终端侧智能体调用，补的是端侧 Agent 落地最难的一块「服务接口」。",
      tags: ["OPPO", "阿里巴巴", "千问", "个人智能体", "战略合作"],
      url: "https://www.ithome.com/1/036/223.htm",
      image: "images/news/n368.jpg",
      imageCap: "OPPO 与阿里巴巴深化战略合作（图源：IT 之家）",
      highlight: true
    },

{
id: "n369", cat: "芯片厂商", source: "The Information/IT之家", date: "2026-12-03",
      title: "The Information：特斯拉取消 AI4.5 车载 AI 芯片，评估以 Optimus 用 AI5/AI6 芯片补位",
      summary: "12 月 3 日 The Information 报道（IT 之家等转载，未经特斯拉官宣）：马斯克因 AI4.5 开发中的内存带宽瓶颈终止该项目——约十天前他曾在 X 表示因内存价格高企计划把内存从 32GB 缩至 24GB，但调整未能解决技术障碍。下一步评估原本面向 Optimus 机器人与数据中心设计的 AI5/AI6 芯片能否适配汽车平台；车载计算机升级暂失下一步方向，短期内继续依赖现有 AI4，FSD 迭代节奏承压。",
      detail: "消息源：The Information（引述知情人士），IT 之家 12 月 3 日转载，多家媒体跟进。\n取消原因：AI4.5 开发遇内存带宽瓶颈；马斯克此前拟将内存 32GB 缩至 24GB 未解。\n补位方向：评估 AI5/AI6（原设计对象为 Optimus 人形机器人与数据中心）的车用适配，车规安全要求更严苛或需额外保障措施。\n影响：车载计算机升级断层，AI4 继续扛旗，FSD 功能迭代与承诺的不确定性上升。\n端侧视角：车端推理芯片路线动荡期——旗舰车载算力迭代断档，给舱驾一体的国产芯片与端侧推理优化方案留出窗口期。",
      tags: ["特斯拉", "车载AI芯片", "AI4.5", "The Information", "FSD"],
      url: "https://www.ithome.com/1/036/099.htm",
      image: "images/news/n369.jpg",
      imageCap: "特斯拉车载 AI 芯片路线调整（图源：IT 之家）",
      highlight: false
    },

{
id: "n396", cat: "大模型厂商", source: "品玩/凤凰科技", date: "2026-12-03",
      title: "微信 AI 开源端侧统一模型 WePM：一套骨干支撑检索、生成与决策，约 8GB 权重顶三个专用模型",
      summary: "12 月 3 日消息（品玩/凤凰科技，微信 AI 官方披露）：微信研究团队提出并开源端侧统一多模态模型系列 WePM（WePocketModel），发布 4B 与 2B 两个规格的 MLX 与 GGUF 版本——检索表征、内容生成与决策三类任务共享同一个视觉—语言骨干，以约 8GB 权重覆盖三类能力，较「三个专用模型各装一份」的常驻权重减少 61.9%。团队提出异构能力密度（HCD）指标，称 WePM 的 HCD 达专用模型组合的 2.64 倍（自报口径）；在覆盖 76 个基准的三类能力评测中，WePM-4B 同量级平均成绩居首。已开源并在本地设备跑通个人助理与游戏助手两类演示。",
      detail: "发布：12 月 3 日；微信研究团队（微信 AI），品玩、凤凰科技报道。\n仓库：GitHub Tencent/WePocketModel；HuggingFace tencent/wepocketmodel 合集（许可证以仓库为准，报道未载明）。\n规格：4B／2B；MLX（Apple Silicon）＋ GGUF（纯 CPU 可跑）双格式。\n统一性：检索表征＋内容生成＋决策共享一套视觉—语言骨干；约 8GB 权重，较专用模型组合常驻权重减少 61.9%。\n评测（团队自报）：HCD 异构能力密度为专用组合 2.64 倍；检索与生成五组任务联合得分 38.15→52.74；76 个基准三类能力评测 WePM-4B 同量级平均第一。\n方法：MGVB（信息粒度冲突）、ULKD（监督形式冲突）、SEMO（优化节奏冲突）。\n演示：本地设备跑通个人助理与游戏助手两类应用。\n端侧视角：端侧最痛的不是单模型跑不动，而是「检索一个模型、生成一个模型、决策再一个模型」把内存切走三份——WePM 把三类能力压回一套骨干，等于给手机上的智能体常驻内存减负六成；MLX＋GGUF 双格式意味着 Mac 与纯 CPU 设备都在目标画像里。微信亲自下场做端侧底座，信号比参数本身更重要。",
      tags: ["微信AI", "WePM", "端侧模型", "统一骨干", "开源"],
      url: "https://www.pingwest.com/w/320192",
      image: "images/news/n396.jpg",
      imageCap: "WePM 端侧统一模型（图源：品玩）",
      highlight: false
    },

{
id: "n391", cat: "大模型厂商", source: "IT之家/C114", date: "2026-12-03",
      title: "DeepSeek 发布开源 AI 风险管理政策：设 L1/L2/L3 三级标准，最强模型开源将过「安检」",
      summary: "12 月 3 日 DeepSeek 发布开源 AI 风险管理政策文件（IT 之家/C114/极客公园/36氪多源）：制定三级风险管理标准与对应发布策略——L1（同类中风险较低）可正常开源；L2 需附加安全措施后开源；L3 为红线，模型在特定风险领域达到或超过全球前沿水平时，须满足更严格安全条件才能公开权重。政策聚焦网络攻击、化学与生物、有害操纵、失控四类系统性风险，逐类开展评测、阈值与风险估计——被解读为「不是所有模型都能无条件开源」，为未来更强模型的开源设门槛。",
      detail: "发布：12 月 3 日；IT 之家、C114、极客公园、36氪、钛媒体等多源报道。\n分级：L1 正常开源／L2 附加安全措施后开源／L3 红线——特定领域达到或超过全球前沿水平，须满足更严格安全条件才能公开权重。\n风险面：网络攻击、化学与生物、有害操纵、失控四类系统性风险，全生命周期开展评测、设定阈值与风险估计。\n解读：媒体称「梁文锋设安全红线」「DeepSeek 改写开源规则」——最强模型开源前先过「安检」。\n端侧视角：全球最具影响力的开源权重玩家之一给自己立规矩——开放权重生态从「全放」转向「分级放行」，端侧部署方未来拿到的权重可能带着风险等级标签；对本地部署生态，L3 级模型的获取条件与合规成本值得提前纳入选型视野。",
      tags: ["DeepSeek", "开源治理", "风险管理", "安全红线"],
      url: "https://www.ithome.com/1/036/622.htm",
      image: "images/news/n391.jpg",
      imageCap: "DeepSeek 开源风险管理政策（图源：IT 之家）",
      highlight: false
    },

{
id: "n384", cat: "大模型厂商", source: "MiniMax开放平台/香港经济日报", date: "2026-12-03",
      title: "MiniMax 发布开源旗舰 M4：总参 2.74T、每 token 激活约 66B，1M 上下文原生多模态",
      summary: "12 月 3 日晚间，MiniMax M4 上线开放平台的模型发布页、API 文档与定价页：总参数 2.74T（部分页面并存 3T 口径，如实标注）、每 token 激活约 66B、100 万 token 上下文、输出 100+ token/s；从预训练起联合处理文本、图像与视频（原生多模态 MoE），主打长程编码与软件工程。API 定价输入 0.8 美元、输出 3.1 美元每百万 token（缓存读取 0.05 美元），媒体口径约为 Claude Opus 5.5 的五分之一（厂商对比）。官方称新架构降低对 HBM 的依赖、可在多种硬件生态上释放算力；官方定位开源旗舰，截至发稿 HuggingFace 仓库仍为受限状态（401），权重公开进度以官方渠道为准。港股 MiniMax 盘中一度涨逾 20%。",
      detail: "发布：12 月 3 日晚间，MiniMax 开放平台模型发布页/概览/定价页同步出现 M4 条目。\n规格：总参 2.74T（3T 口径在部分页面并存）、激活约 66B/token、1M 上下文、输出 100+ token/s；上代 M3 为总参 428B、激活 23B。\n多模态：预训练起联合文本/图像/视频的原生多模态 MoE。\n定价：输入 0.8 美元/输出 3.1 美元每百万 token、缓存读取 0.05 美元；约为 Claude Opus 5.5 五分之一的对比为媒体口径。\n架构：官方称降低对 HBM 的依赖、跨硬件芯片生态释放算力——「算力约束下扩展超大模型的智能前沿」；12 月 4 日财联社、21 世纪经济报道跟进称已在国产芯片上实现高效推理。\n开源：官方定位开源旗舰，已上线 MiniMax API、M Plan 与 MiniMax Code 三端；官方材料称权重将在几周内开放，截至发稿 HuggingFace 仓库仍返回 401 受限，公开进度以官方渠道为准。\n市场：港股 MiniMax（00100）盘中一度涨逾 20%（香港经济日报）。\n端侧视角：2.74T 是云端尺度的开源旗舰，按生态级开源例外收录——「降低 HBM 依赖」的架构叙事对端侧是间接利好（HBM 正是端侧跑大模型最贵的墙）；激活 66B 的稀疏度也意味着消费级本地部署需等官方轻量线（Flash/量化变体）才有意义。",
      tags: ["MiniMax", "开源旗舰", "多模态", "MoE", "长上下文"],
      url: "https://platform.minimax.cn/docs/release-notes/models",
      image: "images/news/n384.jpg",
      imageCap: "MiniMax 开源旗舰 M4（图源：HuggingFace MiniMaxAI）",
      highlight: true
    },

{
id: "n370", cat: "AI硬件", source: "澎湃新闻/VR陀螺", date: "2026-12-02",
      title: "字节 PICO 时隔两年多发布旗舰 MR 头显 Space Pro：头显 264g 分体式设计，15999 元起",
      summary: "12 月 2 日 PICO 正式发布新一代旗舰 MR 分体式空间计算设备 Space Pro（澎湃/财联社/36氪/VR陀螺多源）：头显仅重 264 克、搭配独立计算盒；16GB 内存，第三代 Oryon 8 核 CPU 与 Adreno 840 GPU。定价：16GB+256GB 版 15999 元（首销价 13499 元）、512GB 版 17499 元（首销价 14999 元）；内置字节两大 AI 模型；由千余人团队历时四年打造，是 PICO 迄今最贵产品。",
      detail: "发布：12 月 2 日，多源确认（澎湃新闻、财联社、36氪、VR陀螺）。\n形态：分体式——264g 头显＋独立计算盒；16GB 内存、第三代 Oryon 8 核 CPU、Adreno 840 GPU。\n定价：16GB+256GB 15999 元、512GB 17499 元；首销前五日每天限量 1000 台享 13499/14999 元首销价并赠 888 元配件礼包。\n背景：千余人团队四年打造，沉寂两年多后回归，定价为上一代三倍以上，面向高端 MR 市场。\n端侧视角：分体式把算力移入计算盒、头显端做轻，是 MR 旗舰的「端侧减负」路线；15999 元定价指向专业与开发者市场而非大众普及，与 Meta Quest 的消费级路线错位竞争。",
      tags: ["PICO", "字节跳动", "MR头显", "空间计算", "Space Pro"],
      url: "https://www.thepaper.cn/newsDetail_forward_34613538",
      image: "images/news/n370.jpg",
      imageCap: "PICO Space Pro（图源：VR陀螺）",
      highlight: true
    },

{
id: "n371", cat: "大模型厂商", source: "Google官方博客", date: "2026-12-02",
      title: "谷歌发布 Gemini 4 Live 与 Live Translate：首音频延迟 0.39 秒，70 多种语言实时同传",
      summary: "Google 官方博客 12 月 2 日：实时语音模型 Gemini 4 Live 首音频延迟降至 0.39 秒（较 Gemini 3.8 Live 快 3 倍以上），Tau Voice v2 评测得分 79.6%（此前 65.1%），支持可调 thinking levels 处理多步推理任务；Gemini 4 Live Translate 支持 70 多种语言实时翻译，初始翻译等待从 3 秒多降至 2 秒内并带自动回声消除。即日登陆 Gemini App 与翻译 App（全球）、Google Meet；API 与 AI Studio 开放预览；12 月 10 日随三星/谷歌智能眼镜在美国与韩国首发落地。",
      detail: "发布：12 月 2 日，Google 官方博客。\nLive：首音频延迟 0.39 秒；Tau Voice v2 得分 79.6%（上代 65.1%）；2000 多种预设语音；自定义声音复制（限 API Tier 3 项目）；主动视频与实时视觉回应。\nTranslate：70 多种语言；初始等待 2 秒内（此前 3 秒多）；自动回声消除。\n渠道：Gemini App、Search Live（数周内全球）、翻译 App（Android/iOS）、Google Meet、Antigravity、AI Studio 与 Gemini Live API（预览）；企业版 API 即将推出；全部音频带 SynthID 水印。\n端侧视角：旗舰实时模型的落地终端清单里，智能眼镜与手机并列第一梯队——12 月 10 日眼镜首发（美韩）是「云端实时模型＋近端硬件」组合的第一次大规模消费级验证；模型本体为云端交付，端的价值在麦克风链路与低延迟交互。",
      tags: ["谷歌", "Gemini 4 Live", "实时语音", "实时翻译", "智能眼镜"],
      url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/",
      image: "images/news/n371.jpg",
      imageCap: "Gemini 4 Live 与 Live Translate（图源：Google 官方博客）",
      highlight: true
    },

{
id: "n372", cat: "AI硬件", source: "NVIDIA Newsroom/IT之家", date: "2026-12-02",
      title: "NVIDIA 在 GTC 发布开放机器人模型组合：Alpamayo 2 Edge 2B 边缘导航，GR00T 2 早期访问即将开放",
      summary: "NVIDIA Newsroom（GTC Washington 12 月 1—3 日会场发布）：Alpamayo 2 Edge——20 亿参数开放边缘模型，把自主移动能力从乘用车扩展到工业车辆、人形机器人、移动机器人与四足机器人，机器人专用版本于 12 月 1 日当周发布、支持室内外导航；通用人形机器人基础模型 GR00T 2 早期访问即将开放（此前 CoRL 发布口径：观看 5 次演示任务成功率约 95%）。富士康将把 GR00T 2 用于服务器制造自动化，西门子正在评估测试，卡特彼勒基于 Alpamayo 2 Edge 构建自主工程设备能力。",
      detail: "场合：GTC Washington D.C.（12 月 1—3 日），NVIDIA Newsroom 发布开放企业/产业模型组合。\nAlpamayo 2 Edge：2B 参数开放边缘模型；自主导航（感知环境、绕障规划路径）；从乘用车扩展到工业车辆/人形/移动/四足机器人；机器人专用版 12 月 1 日当周发布，支持室内外。\nGR00T 2：通用人形基础模型；CoRL 11 月 9 日首发口径——零示范 50 项任务中 40 项至少成功一次、每任务 1 次示范平均成功率 71%、5 次示范约 95%；本次宣布早期访问即将开放。\n落地：富士康（服务器制造自动化）、西门子（工业场景评估测试）、卡特彼勒（自主工程设备）；同场另有通过 TÜV 安全认证的 IGX Thor 机器人芯片消息。\n端侧视角：机器人「大脑」的开放权重＋边缘化（2B 导航模型）——把智驾级自主移动栈下放到四足与人形本体，是端侧 AI 在手机、PC 之后的第三条增长曲线。",
      tags: ["NVIDIA", "GR00T 2", "Alpamayo 2 Edge", "人形机器人", "GTC"],
      url: "https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries",
      image: "images/news/n372.jpg",
      imageCap: "NVIDIA 开放模型组合（图源：NVIDIA Newsroom）",
      highlight: false
    },

{
id: "n373", cat: "端侧Agent", source: "36氪/网易科技", date: "2026-12-02",
      title: "Claude 正式登陆 Apple Watch：抬手即可双向语音对话，需 watchOS 26 及以上",
      summary: "Anthropic 12 月 2 日宣布 Claude 登陆 Apple Watch（36氪/网易/智东西多源）：直接在手表上开口提问、收听回答，无需打字；可继续最近聊天或发起新语音对话；设置支持切换模型、选择语音/语言、调整语速。系统要求 watchOS 26 及以上，通过 iPhone 版 Claude 应用更新附带安装；据报道上线约一周后将追加 Voice Calling 实时语音通话。",
      detail: "发布：12 月 2 日，Anthropic 宣布，36氪、网易科技、智东西等当日报道。\n功能：双向语音对话（抬手提问、收听回答）；延续既有对话或新起语音；模型/语音/语言/语速可切换。\n门槛：watchOS 26+；经 iPhone 端 Claude 应用附带安装；Voice Calling 实时语音约一周后跟进（媒体报道口径）。\n端侧视角：AI 助手「上表」潮——手表形态拼的是麦克风链路、延迟与功耗预算，推理仍在云端，「端」在这里是入口与传感器而非算力；对 Apple Watch 生态，第三方大模型原生入驻补上了 Siri AI 之外的另一个常驻选项。",
      tags: ["Claude", "Anthropic", "Apple Watch", "语音助手", "watchOS"],
      url: "https://www.163.com/dy/article/LD4THVKG051191D6.html",
      image: "images/news/n373.jpg",
      imageCap: "Claude 登陆 Apple Watch（图源：网易科技）",
      highlight: false
    },

{
id: "n358", cat: "大模型厂商", source: "IT之家/亚马逊", date: "2026-12-02",
      title: "亚马逊发布开放权重模型 Ergo：主攻智能体与编码，自称比 Kimi K3.1 Pro 快 50%、成本约低 10%",
      summary: "亚马逊在拉斯维加斯年度大会上发布开放权重模型 Ergo——「专为现实工作设计的能动推理模型」，面向企业智能体与软件开发：亚马逊口径下在 DeepSWE、AutomationBench-AA、Terminal-Bench Science 0.1 等智能体基准表现优异，七个编程基准居美国开放权重模型第一（全部开放权重模型中第一或第二）；零售到芯片设计的实际任务测试称优于全部测过的开放权重模型及 GPT-5.5 与 Opus 4.8。定价口径：AI SWE 任务平均 14.3 分钟、1.41 美元，较 Kimi K3.1 Pro 快 50%、成本约低 10%；Bedrock 托管输入 1 美元/百万 Token、输出 3 美元。权重已上 HuggingFace（Amazon-FMR/Ergo）。",
      detail: "发布：12 月 2 日（当地时间周二），拉斯维加斯年度大会；合并簇 4 个域名 4 条报道。\n定位：能动推理模型（agentic reasoning），面向企业智能体与软件开发。\n基准（均为亚马逊口径，未经第三方验证）：DeepSWE/AutomationBench-AA/Terminal-Bench Science 0.1 智能体基准表现优异；七个编程基准居美国开放权重第一；实际任务（零售到芯片设计）称优于全部测过的开放权重模型及 GPT-5.5、Opus 4.8。\n对比：AI SWE 平均每任务 14.3 分钟、1.41 美元（约 9.4 元）——较 Kimi K3.1 Pro 快 50%、成本低约 10%（亚马逊口径）。\n托管：Amazon Bedrock 每秒超 400 输出 Token；输入 1 美元/百万 Token、输出 3 美元/百万 Token。\n权重：HuggingFace（Amazon-FMR/Ergo）；开源协议未披露。\n未知：媒体报道未提参数规模与本地运行硬件需求（此前「1.1 万亿参数」说法未经官方口径确认，不采信）。\n端侧视角：云计算巨头第一次把「开放权重＋对标中国性价比模型」当成发布会叙事——直接点名 Kimi K3.1 Pro 比快慢比价格，说明国产开源的定价锚已经打到了 AWS 的主场。对端侧的直接意义仍待验证：权重开放但参数与本地部署口径未公布，它目前是「可私有部署的云端级模型」而非端侧模型；真正值得盯的是许可证条款与后续是否出小尺寸变体。",
      tags: ["亚马逊", "Ergo", "开放权重", "智能体", "编码模型"],
      url: "https://www.ithome.com/1/035/434.htm",
      image: "images/news/n358.jpg",
      imageCap: "亚马逊 Ergo 开放权重模型（图源：IT之家）",
      highlight: false
    },

{
id: "n359", cat: "AI硬件", source: "IT之家/小米机器人", date: "2026-12-02",
      title: "小米开源具身多视角生成与编辑模型 Robotics-U1：1 小时真实示教把未见任务成功率从 0% 提到 88.9%",
      summary: "小米机器人发布并开源 Xiaomi-Robotics-U1——具身领域首个通用具身多视角生成与编辑模型：把「基于机器人状态的多视角场景生成」与「基于指令的通用多视角编辑」统一进同一模型，一句自然语言可同时作用于头部与双腕的多路 RGB 观测，支持迁移/替换/添加/移除/移动五类编辑。用于真机数据增广：小样本设置（每任务 1-8 小时示教）下，用 U1 编辑数据训练 Xiaomi-Robotics-1 VLA 模型，未见环境任务成功率从 11.1% 升至 82.2%；仅 1 小时数据的任务从 0% 升至 88.9%（120 次真机试验）。自建评测集中总分、指令遵循、多视角一致性三项均超 Nano Banana 2.1、GPT-Image-2.5 等 9 个通用编辑模型。",
      detail: "发布：12 月 2 日，小米机器人（Xiaomi Robotics）；IT之家报道。\n能力：多视角场景生成（基于机器人状态）＋通用多视角编辑（基于指令）统一于一个模型；一句指令同时作用于头部与双腕多路 RGB 观测；五类编辑——迁移（颜色/材质/光照）、替换、添加、移除、移动。\n用途：真机数据增广，提升机器人策略的分布外（OOD）表现。\n真机验证（120 次试验）：小样本（每任务 1-8 小时真实示教）下，U1 编辑数据训练 Xiaomi-Robotics-1 VLA——未见环境任务成功率 11.1%→82.2%；仅 1 小时数据的任务（调味瓶收纳、水果装袋）0%→88.9%。\n评测：自建多视角编辑评测集，对比 9 个通用编辑模型（含 Nano Banana 2.1、GPT-Image-2.5-Sunburst 等），总分/指令遵循/多视角一致性三项均最高。\n开源：项目主页、技术报告（arXiv 2612.01730）、GitHub 代码、HuggingFace 与 ModelScope 权重全部开放。\n端侧视角：1 小时示教 + 合成增广就能把未见任务从零教会——这组数字直击具身智能最贵的成本项（真机数据采集）；与蚂蚁灵波的空间记忆（记环境）、宇树遥操（采轨迹）拼在一起看，国产具身的「数据工程」栈正在成形：记忆、遥操、生成增广各占一层。U1 的多视角统一在真机训练里跑通，也说明生成模型开始从「演示视频」变成「数据工厂」。",
      tags: ["小米", "具身智能", "多视角生成", "数据增广", "开源"],
      url: "https://www.ithome.com/1/035/837.htm",
      image: "images/news/n359.jpg",
      imageCap: "Xiaomi-Robotics-U1 编辑效果（图源：IT之家/小米）",
      highlight: false
    },

{
id: "n395", cat: "大模型厂商", source: "网易科技/智源社区", date: "2026-12-02",
      title: "清华系聆芯智语发布全双工语音模型 LingX-Live-1：τ-Voice 2.0 得分 80.7% 超 GPT-Live-1",
      summary: "12 月 2 日清华产学研孵化的聆芯智语推出自研全双工实时语音交互大模型 LingX-Live-1（网易科技/智源社区报道）：在 AA 语音智能体任务评测 τ-Voice 2.0 中得分 80.7%、超过 GPT-Live-1 的 80.4%；对话动态能力评测 98.8%（28 个模型中排第二）；航空/零售/电信三类客服场景分别为 76.7%/70.7%/94.7%。原生全双工 Thinker–Talker 架构，边听边说边办事，能区分「嗯」是附和还是抢话；前后台推理解耦，后台 Harness 承担记忆、任务管理与定时提醒。以企业级 API 服务，未开源。",
      detail: "发布：12 月 2 日；网易科技、智源社区报道（团队此前 9 月已推出 LingX-TTS）。\n成绩：τ-Voice 2.0 得分 80.7%（GPT-Live-1 为 80.4%，榜单展示的厂商前列口径）；Conversational Dynamics 98.8%、28 个模型中排第二；航空/零售/电信客服场景 76.7%/70.7%/94.7%。\n架构：原生全双工 Thinker–Talker；前后台推理解耦——前台处理简单查询与工具调用，后台 Harness 承担记忆、任务管理与定时提醒，支持多任务并行；打断理解（区分附和与抢话）。\n团队：创始人黄民烈——清华计算机系长聘教授、2027 年度 IEEE Fellow 提名口径；曾创办聆心智能（后被智谱收购），2026 年 5 月二次创业成立聆芯智语。\n渠道：lingx.cn 可体验；企业级 API 服务，未开源。\n端侧视角：全双工语音赛道从巨头独跑变「清华系＋初创」混战——与 GPT-Live-1 差 0.3 个百分点的意义不在名次，而在国产小团队第一次在 τ-Voice 这类实测榜上够到第一梯队；前后台解耦＋Harness「后台办事」的架构，正是手机与眼镜上语音智能体需要的形态。",
      tags: ["聆芯智语", "全双工", "语音交互", "τ-Voice", "清华"],
      url: "https://www.163.com/dy/article/LD5OV2GD0556D8SL.html",
      image: "images/news/n395.jpg",
      imageCap: "LingX-Live-1（图源：网易科技）",
      highlight: false
    },

{
id: "n393", cat: "AI硬件", source: "IT之家/C114", date: "2026-12-02",
      title: "魅族回应新机入网：非手机而是端侧 AI 硬件「AI 小方块」，4 英寸屏配 Flyme AIOS",
      summary: "魅族型号 M2621Q 设备完成工信部入网（支持 4G）引发「魅族手机复活」猜测，官方回应：并非传统手机，而是端侧 AI 硬件「AI 小方块」，目前处于系统端测试阶段、预计很快上市（IT 之家/C114/蓝鲸新闻多源）。产品搭载 4 英寸屏幕、运行 Flyme AIOS，主打 AI 协同办公——在本地完成部分模型推理与交互；保护壳已先行登陆众筹平台。魅族国内手机业务此前已基本停止，该品被视为其转型 AI 硬件的重要单品。",
      detail: "入网：型号 M2621Q，支持 4G；工信部入网引发新机猜测。\n回应：非传统手机，为端侧 AI 硬件「AI 小方块」，系统端测试中、预计很快上市。\n配置：4 英寸屏幕；Flyme AIOS；主打 AI 协同办公，本地完成部分模型推理与交互。\n花絮：保护壳先在众筹平台上线。\n背景：魅族国内手机业务基本停止后的 AI 硬件转型单品。\n端侧视角：手机厂停更手机后的第一条活路是袖珍 AI 终端——与 Meta Muse Charm（口袋随身）、PANDAER 豆小宝 Pocket AI（青少年）拼出「非手机端侧设备」新品类带；4 英寸屏＋Flyme AIOS 意味着它更像带屏智能体口袋机而非智能音箱，上市定价与端云分工待观测。",
      tags: ["魅族", "AI小方块", "端侧AI硬件", "Flyme AIOS", "入网"],
      url: "https://www.ithome.com/1/035/712.htm",
      image: "images/news/n393.jpg",
      imageCap: "魅族 AI 小方块入网信息（图源：IT 之家）",
      highlight: false
    },

{
id: "n374", cat: "大模型厂商", source: "IT之家/开源中国", date: "2026-12-01",
      title: "阶跃星辰发布 Step 5 正式版：Artificial Analysis 智能指数升至 40 分，更省 Token 但价格未涨",
      summary: "12 月 1 日阶跃星辰正式发布新一代旗舰基座模型 Step 5 并即日在阶跃开放平台、阿里云百炼、OpenRouter 上架（IT 之家/开源中国/搜狐多源）：稀疏 MoE 架构总参数约 600B、每 token 激活约 27B，面向 Agentic Work（AI 编程、软件工程与知识工作）；第三方 Artificial Analysis 综合智能指数升至 40 分，较 9 月发布的 Preview 版明显提升；推理消耗 token 更少、单任务成本更低，价格未上涨。此前该模型曾以「HungerG」代号匿名上线实测收集开发者反馈。",
      detail: "发布：12 月 1 日，阶跃星辰；即日上架阶跃开放平台、阿里云百炼、OpenRouter。\n架构：稀疏 MoE，总参约 600B、激活约 27B；定位 Agentic Work——AI 编程、软件工程、专业知识工作。\n评测：Artificial Analysis 综合智能指数 40 分（Preview 为 9 月发布）；推理 token 消耗下降带来单任务成本降低，价格未涨。\n沿革：Preview 版 10 月中发布；早期版本曾以「HungerG」代号与 Qoder、OpenCode 合作匿名上线实测，B 站实测视频证实 HungerG 即 Step 5 预览版。\n端侧视角：600B 旗舰为云端口径，按重要云端资讯例外收录；「更少 token 完成同一任务」的成本曲线下移，直接利好端云混合架构里「重活上云」一端的性价比；阶跃在终端侧的下一个看点是正式版之后的轻量化与上机动作。",
      tags: ["阶跃星辰", "Step 5", "旗舰模型", "MoE", "智能体"],
      url: "https://www.ithome.com/1/034/836.htm",
      image: "images/news/n374.jpg",
      imageCap: "阶跃星辰 Step 5（图源：IT 之家）",
      highlight: false
    },

{
id: "n375", cat: "AI硬件", source: "量子位/新浪财经", date: "2026-12-01",
      title: "九识智能世界模型＋VLA 方案全量上车：约万台无人车软件升级，安全接管相关指标优化约 40%",
      summary: "12 月 1 日九识智能宣布高阶防御驾驶方案全量上车（量子位/新浪财经/搜狐多源）：覆盖所有已售、已租及搭载九识智驾套件的车辆（约万台无人配送车），通过软件与云端服务升级实现、无需更换硬件或增加传感器；依托 APEX 基座世界模型＋VLA＋因果推理协同，重点提升对「鬼探头」、视野遮挡等长尾风险场景的认知与处置，同类型场景验证中安全接管相关指标优化约 40%；城市车队超 5000 台、覆盖 50 城。",
      detail: "发布：12 月 1 日，九识智能；量子位、新浪财经、搜狐、汽车之家等报道。\n方案：APEX 基座世界模型＋VLA（视觉-语言-动作）＋因果推理协同；面向「鬼探头」等长尾场景的防御驾驶；双 Orin 计算平台算力仍有余量，纯软件与云端服务升级。\n规模：约万台无人车全量覆盖；城市车队超 5000 台、覆盖 50 城。\n数据：真实数据与仿真数据比约 10:1，目标逐步到 1:1、未来以仿真为主。\n端侧视角：L4 落地的现实路径——不换硬件、靠模型升级榨干存量算力；世界模型＋VLA 让存量车队「越开越安全」，是软件定义安全在无人配送上的规模化样本。",
      tags: ["九识智能", "世界模型", "VLA", "无人配送车", "L4"],
      url: "https://www.qbitai.com/2026/12/514312.html",
      image: "images/news/n375.jpg",
      imageCap: "九识无人配送车队（图源：量子位）",
      highlight: false
    },

{
id: "n376", cat: "芯片厂商", source: "EET电子工程专辑/IT时代网", date: "2026-12-01",
      title: "炬芯科技：存算一体端侧 AI 芯片累计出货数百万颗，2026 上半年此类芯片营收占比超 25%",
      summary: "12 月 1 日 EET 电子工程专辑报道：炬芯科技（688049.SH）基于模数混合 SRAM 存内计算（MMSCIM）技术的 CPU＋DSP＋AI NPU 三核异构端侧 AI 芯片累计出货量已达数百万颗；ATS323X、ATS286X、ATS362X 三大系列面向私有无线音频、蓝牙 AI 音频等应用（无线麦克风、游戏耳机、蓝牙音箱、家庭影院等）；据品途补充口径，搭载存算一体 NPU 的芯片 2026 上半年营收占比超 25%；第二代存内计算芯片预计明年实现多品牌、多品类落地。",
      detail: "口径：12 月 1 日 EET 电子工程专辑、IT 时代网、腾讯新闻等报道。\n架构：模数混合 SRAM 存内计算（MMSCIM）＋CPU＋DSP＋AI NPU 三核异构。\n系列与应用：ATS323X（私有无线音频）、ATS286X（蓝牙 AI 音频）、ATS362X——覆盖无线麦克风、游戏耳机、蓝牙/派对音箱、家庭影院等低功耗音频与穿戴场景。\n进展：累计出货数百万颗；2026 上半年存算一体 NPU 芯片营收占比超 25%（品途口径）；ATS3231 获 2026 强芯 TOP100 架构创新奖；第二代存内计算芯片明年多品牌落地。\n端侧视角：存内计算从论文指标走到「数百万颗」真实出货——低功耗音频与穿戴场景先行兑现，是端侧推理能效路线上已商业化的国产样本；下一步看 NPU 占比能否从音频类外溢到视觉与 Agent 场景。",
      tags: ["炬芯科技", "存算一体", "端侧AI芯片", "MMSCIM", "出货量"],
      url: "https://www.itsdw.cn/news/55667.html",
      image: "images/news/n376.jpg",
      imageCap: "炬芯存算一体端侧 AI 芯片（图源：IT 时代网）",
      highlight: false
    },

{
id: "n377", cat: "AI硬件", source: "Google官方博客/IT之家", date: "2026-12-01",
      title: "Android XR 智能眼镜上市倒计时：谷歌配套 App 上架，12 月 10 日美韩开售 395 美元起",
      summary: "12 月 1 日谷歌上架 Android XR 智能眼镜配套应用（支持安卓与 iOS，并披露将支持 Pixel Watch 与 Fitbit Air 手势操控）。三星/谷歌智能眼镜 12 月 10 日在美国与韩国开售：Gentle Monster 系列 6 款 449 美元起、Warby Parker 系列 3 款 395 美元起（11 月 12 日官宣定价），预订已开启；镜框约 41 克、续航最长 9 小时（充电盒可再充 7 次）、1200 万像素超广角相机，内置 Gemini 支持实时翻译与导航。",
      detail: "节点：配套 App 12 月 1 日上架（谷歌应用商店，支持 Android 与 iOS）；眼镜 12 月 10 日美韩开售，预订已开启（官宣定价为 11 月 12 日口径）。\n产品：Gentle Monster 系列 6 款 449 美元起、Warby Parker 系列 3 款（Alden/Reid/Wren）395 美元起；约 41g 镜框；续航最长 9 小时＋充电盒 7 次；1200 万像素超广角相机；Gemini 实时翻译（70 多种语言）、导航、Guided Vision。\n操控：支持 Pixel Watch 与 Fitbit Air 手势操控，替代专用腕部控制器。\n端侧视角：Android XR 阵营的首个量产检验点——谷歌把手机 OS 的生态打法复制到眼镜，配套 App 双平台（含 iOS）上架是入口卡位；12 月 10 日后看真实销量与开发者生态跟进，首批开发者机型 XREAL Project Aura 同期在路上。",
      tags: ["Android XR", "三星", "谷歌", "智能眼镜", "Gentle Monster"],
      url: "https://blog.google/innovation-and-ai/technology/xr-ar/google-intelligent-eyewear-collections-pre-order",
      image: "images/news/n377.jpg",
      imageCap: "谷歌智能眼镜系列（图源：Google 官方博客）",
      highlight: false
    },

{
id: "n378", cat: "AI硬件", source: "奔驰官方/IT之家", date: "2026-12-01",
      title: "奔驰×Meta 达成合作：AI 眼镜首次深度接入车机，导航/通话/语音助手 2027 年起上车",
      summary: "12 月 1 日双方官宣（奔驰官方新闻稿/IT之家/凤凰科技，多源确认）：梅赛德斯-奔驰成为首个把 Meta AI 眼镜直接整合进车辆软件的车企——导航提示、电话通话、短信与奔驰 AI 助手回应直接经眼镜播放；音乐、广播等媒体内容仍走车内音响；通话中可在眼镜与车载音频系统间无缝切换。适用于搭载 MB.OS 的车型，2027 年初起陆续开通。",
      detail: "官宣：12 月 1 日，奔驰官方新闻稿；IT之家、凤凰科技、Motor1 等当日报道。\n分工：眼镜端——导航提示、电话、短信、奔驰 AI 助手回应；车内音响——音乐/广播等媒体；两者可灵活切换，通话不中断媒体播放。\n门槛：搭载 MB.OS 车型；2027 年初起陆续开通。\n端侧视角：AI 眼镜的落地场景从骑行、运动扩展到座舱——眼镜成为车内交互入口、与车载音响分工协作，是生态卡位而非算力故事；对国内座舱生态（鸿蒙座舱等）是可对照的接口范式。",
      tags: ["奔驰", "Meta", "AI眼镜", "MB.OS", "车机互联"],
      url: "https://media.mbusa.com/news/mercedes-benz-and-meta-announce-strategic-collaboration-to-integrate-ai-glasses-into-the-in-car-experience",
      image: "images/news/n378.jpg",
      imageCap: "奔驰与 Meta 宣布合作（图源：梅赛德斯-奔驰官方）",
      highlight: false
    },

{
id: "n360", cat: "大模型厂商", source: "财联社/DeepSeek官方仓库", date: "2026-12-01",
      title: "DeepSeek 开源 DeepInfer 昇腾生产级推理代码：已在生产环境承接 V4.1 Flash 真实流量，首字时延 277ms",
      summary: "DeepSeek 12 月 1 日宣布开源 DeepInfer 在华为昇腾平台上的生产级推理代码（deepseek-ai/DeepInfer 仓库，Apache-2.0），系统性优化核心算子、通信与内存管理、推理流程与任务调度。官方口径：该版本已在生产环境承接 DeepSeek V4.1 Flash 的大规模用户流量——昇腾 950DT-PC16 UBL128 上平均 98.44K Tokens 输入、缓存命中 97.20% 时，P50 首字时延 277ms、单流输出 137.9 Tokens/s。官方同一张数据表里的「某竞品」对应为 205ms 与 238.9 Tokens/s，昇腾版本各项指标约为其 34% 至 74%。",
      detail: "开源：12 月 1 日 DeepSeek 官宣，仓库 deepseek-ai/DeepInfer（Apache-2.0）；支持 NVIDIA SM100 GPU 与华为昇腾 950 NPU（aarch64 主机），CANN 要求 9.3；当前开源版本提供离线推理能力，完整在线服务所需的 KV cache 系统、P/D 分离部署与负载均衡组件未包含在内。\n优化：系统性优化核心算子、通信与内存管理、推理流程与任务调度；官方 README 列出融合注意力、FP8 einsum 输出、原生 DeepSelect、UDMA 优化的 EPLB 专家调度、1G 大页 KV cache 分配等昇腾 950DT 专项。\n实测（官方数据图）：芯片昇腾 950DT-PC16 UBL128、模型 DeepSeek V4.1 Flash、观测时段北京时间 12 月 1 日 16:00—18:00；平均输入 98.44K Tokens、缓存命中率 97.20%；P50 首字时延 277ms（P90 459ms）、单流输出 137.9 Tokens/s、decode 每卡吞吐 7.409K Tokens/s；KV cache 不活跃后保存大于 72 小时。\n对照：同一张官方数据表的「某竞品」列为首字时延 205ms、单流 238.9 Tokens/s、decode 每卡吞吐 17.84K Tokens/s、每卡每小时收入 318.1 元（昇腾 117.9 元，均按闲时价格、prefill 按 80% 负载折算）；竞品官方未点名。DeepSeek 称昇腾平台实现了「全球第一梯队的低延迟和经济性」——按表内数字，昇腾 950DT 单卡各项约为竞品的 34% 至 74%。\n沿革：DeepInfer 框架本身 10 月 20 日已开源，9 月 30 日 DeepSeek 还开源过面向昇腾的 TileLang 昇腾版、DeepGEMM、DeepEP、FlashMLA 等底层组件；本次新增的是整合后的生产级昇腾推理代码与 950DT 线上实测数据。\n端侧视角：这是云端推理基础设施的开源，与端侧没有直接关系，但它给出了两个对端侧有用的锚点——一是国产算力跑顶级 MoE 模型的真实单卡水位（首字 277ms、单流 138 Tokens/s），做端云协同时可以据此估算云端环节的体验下限；二是官方把昇腾与竞品放在同一张表里公开差距，这种数据透明在推理框架层是稀缺信号。DeepInfer 同仓支持两大硬件平台并给出 8 卡 prefill＋64 卡 decode 的部署配方，私有化端云一体方案的选型空间随之变大。",
      tags: ["DeepSeek", "DeepInfer", "昇腾", "开源", "推理"],
      url: "https://github.com/deepseek-ai/DeepInfer",
      image: "images/news/n360.jpg",
      imageCap: "DeepInfer 昇腾 950DT 上 DeepSeek V4.1 Flash 的 decode 吞吐与交互性权衡曲线（图源：DeepSeek 官方仓库）",
      highlight: false
    },

{
id: "n361", cat: "芯片厂商", source: "IT之家/SamMobile", date: "2026-12-01",
      title: "消息称三星开发端侧 AI 专用存储 zNAND-O：拟用 400 层以上 V10 NAND，2028 年开始交付样品",
      summary: "据韩媒 ZDNet Korea 与 The Bell 援引业内人士消息，三星正在开发面向端侧 AI 的下一代存储方案 zNAND-O：拟采用 400 层以上堆叠的 V10 NAND 闪存，以 4 层或 8 层 Die 堆叠、硅通孔（TSV）垂直互联与单层单元（SLC）架构换取速度、可靠性与能效，计划 2028 年开始交付样品。报道称 V10 NAND 今年下半年启动初步量产、月产能仅约 5000 至 1 万片晶圆，三星拟把它留给高端端侧 AI 设备而非通用消费级 SSD。三星未就时间表与用途作官方表态。",
      detail: "信源与口径：12 月 1 日韩媒 ZDNet Korea 与 The Bell 援引业内人士披露，IT之家、SamMobile 当日跟进；三星曾在 2026 年 8 月的 FMS 2026 展台展示过 zNAND-O 概念模型（「O」指 on-device AI，定位介于 DRAM 与传统 NAND 之间、目标位密度约为 DRAM 的 10 倍），本次新增的是层数、出样时间与用途口径，均属消息人士口径、三星未官宣。\n架构与工艺：基于 400 层以上（430 层）V10 NAND，以 4 层或 8 层 Die 堆叠并用 TSV 垂直连接，采用 SLC 架构以提高数据可靠性和处理速度；TSV 可缩短数据传输路径。\n产能与定位：V10 NAND 已于今年下半年启动初步量产，月产能据称仅约 5000 至 1 万片晶圆；报道称因初期成本高，在通用 SSD 市场缺乏竞争力，三星拟优先用于旗舰端侧 AI 设备（媒体举例 Galaxy S Ultra 等），为 V10 NAND 开辟高附加值应用市场。\n未披露：接口标准（UFS 或 PCIe）、带宽、单颗容量与商业化量产时间表在已核实信源中均未披露。\n端侧视角：端侧 AI 本地推理的瓶颈正在从算力转向「内存墙」——DRAM 容量贵、传统 NAND 延迟高，模型权重与长上下文缓存两头受限。zNAND-O 想在两者之间切出一个中间存储层：用 SLC＋TSV＋高堆叠密度同时兼顾容量与 I/O 速度，本质上是为端侧大模型定制的存储层级。2028 年才出样意味着它瞄准的是下一代旗舰 AI 手机而不是当下产品；真正决定成败的是接口与带宽——那才是它能否缓解本地大模型加载瓶颈的关键。",
      tags: ["三星", "zNAND-O", "V10 NAND", "TSV", "存储"],
      url: "https://www.ithome.com/1/035/201.htm",
      image: "images/news/n361.jpg",
      imageCap: "三星在 FMS 2026 展台展示 zHBM 与 zNAND-O（图源：SamMobile）",
      highlight: false
    },

{
id: "n362", cat: "AI硬件", source: "Tacit官方/PR Newswire", date: "2026-12-01",
      title: "Tacit 推出无声语音头戴耳机：无线电波读口型转文字，499 美元，融资 9350 万美元、Arm 高通三星亚马逊参投",
      summary: "旧金山初创公司 Tacit 12 月 1 日走出隐身，宣布累计融资 9350 万美元并开放首款无声语音头戴耳机 Founder Edition 预订：定价 499 美元（可退订金 99 美元），预计 2027 年秋季在美国发货、以通过 FCC 设备认证为前提。耳机不配摄像头，而是在两侧耳罩嵌入低功耗无线电传感器，捕捉用户默读时的唇、舌、下颌运动，由 AI 模型解码为文字、AI 提示词或语音指令——官方称需连接 iPhone 或 Mac 处理，推理在终端本地还是云端未披露。",
      detail: "发布与定价：12 月 1 日开放美国本土预订，Founder Edition 售价 499 美元、可退订金 99 美元，预计 2027 年秋季发货；硬件配 38mm 动圈单元、主动降噪与通透模式、8 麦克风波束成形阵列、蓝牙 5.4 与 USB-C 音频，续航与重量未披露。\n传感原理：两侧耳罩泡棉内嵌厚度不到 1mm 的天线与微型无线电传感器，发射功率低于常规真无线耳机的蓝牙射频，利用无线电波穿透组织感知摄像头拍不到的舌部与口腔内部动作；官方称只识别口型、不读心，出声与默读均可。\n端云与边界：官方 FAQ 明确它「不是独立的 AI 设备」，需连接兼容设备处理无声语音，首发配套应用只面向 iPhone 和 Mac；官网与新闻稿均未说明模型推理是在相连终端本地执行还是上传云端，正式隐私条款将在发货前公布。\n数据与性能：官方称模型基于超 8 万小时、数千名参与者的语音数据训练，目标是首次佩戴免个人校准，封闭测试正扩至数百人；量产版的准确率、延迟与支持语言均未披露，技术日志只给出 2024 年 1 月早期原型的 10 词基准 5% 词错率、60 词基准低于 10%。\n融资与团队：PR Newswire 新闻稿披露累计融资 9350 万美元，财务投资方含 Khosla Ventures、General Catalyst、Greylock Partners 等，战略投资方为 Amazon Alexa Fund、Arm、Qualcomm Ventures、Samsung NEXT 与 In-Q-Tel；公司 2023 年创立于旧金山，约 50 人，两位联合创始人均为斯坦福神经科学博士。\n端侧视角：Tacit 切中的是可穿戴 AI 交互的长期痛点——公共场合不便开口说话，手机打字又慢；摄像头读唇有功耗与隐私顾虑，低功耗射频传感则能直接塞进耳机这类年出货数亿台的头戴形态。战略股东里同时出现 Arm、高通创投、三星 NEXT 与亚马逊 Alexa Fund，说明芯片与终端大厂在押注「新的低功耗端侧感知入口」。但从端侧落地看，真正决定可用性的解码延迟、开放词表词错率、能否在手机或电脑本地离线推理以及续航都还是空白，2027 年秋季的发货又悬于 FCC 射频认证，离规模商用还有一段验证期。",
      tags: ["Tacit", "无声语音", "头戴耳机", "无线电", "端侧"],
      url: "https://www.prnewswire.com/news-releases/tacit-launches-the-worlds-first-platform-for-silent-speech-302953394.html",
      image: "images/news/n362.jpg",
      imageCap: "Tacit Founder Edition 无声语音头戴耳机（图源：Tacit 官方）",
      highlight: false
    },

{
id: "n351", cat: "AI硬件", source: "NVIDIA官方博客", date: "2026-12-01",
      title: "NVIDIA 在 GTC 华盛顿发布本地 AI 系统组合：OpenShell 智能体沙箱运行时，8 台 DGX Spark 组集群本地跑 816B 开源模型",
      summary: "NVIDIA 在 GTC Washington D.C. 大会（12 月 1—3 日）宣布本地 AI 系统组合更新：发布 OpenShell——开放、安全的智能体运行时，把智能体放进沙箱按用户自定义安全策略运行（如编码智能体只能在指定仓库内编辑测试）；NVIDIA Sync 现支持最多 8 台 DGX Spark 组成集群，配合 ConnectX-7 互联可本地运行 816B 参数的 Meta Muse Spark Open，8 节点预训练 8.965 亿参数模型提速超 7 倍。配套：RTX Spark 笔记本获得实验性 Linux 支持（Ubuntu/Omarchy）；预告 Nemotron 4 Super（长时编码与企业知识智能体，明年初）与首个「决策模型」Nemotron 3.5 Decision（8B，本月晚些发布）；确认 Inkling 2 Mini 配 Unsloth 3-bit 量化可在 16GB 显存运行。",
      detail: "场合：GTC Washington D.C.（12 月 1—3 日），NVIDIA 官方博客 12 月 1 日发布。\nOpenShell：开放、安全的智能体运行时（agent runtime）——智能体在沙箱中以用户自定义安全策略运行；编码智能体可在指定仓库内自由编辑测试而系统其余部分受保护；以 beta 形式登陆 Perplexity Portable Computer（Windows 应用）；ServiceNow Arc 桌面智能体从底层基于 OpenShell 构建（用 NVIDIA NeMo Switchyard 模型路由）。\n集群：NVIDIA Sync 支持最多 8 台 DGX Spark——本地运行 816B 参数的 Meta Muse Spark Open；单机最高 1 petaflop AI 算力；8 节点预训练 8.965 亿参数 nanochat 提速超 7 倍；ConnectX-7 QSFP 直连最多 4 台、8 台需交换机。\nLinux：RTX Spark 笔记本实验性支持 Ubuntu 与 Omarchy（华硕、戴尔机型），官方提示兼容性因设备而异。\n模型：Nemotron 4 Super（家族首个，面向长时编码与企业知识工作智能体，2027 年初）；Nemotron 3.5 Decision（首个「决策模型」，8B，做请求分类/工具选择/升级处理，本月晚些发布，可经 vLLM 在 DGX Spark/Station/RTX PRO 6000 本地跑）；Thinking Machines Inkling 2 Mini（26.4B 循环架构）配 Unsloth 3-bit 量化 16GB 显存可跑；Meta Muse Spark Open 816B 有单/双 DGX Station 与 8 台 DGX Spark 推理方案。\n端侧视角：NVIDIA 正在把「本地 AI」从单机玩具做成可组网的私有算力体系——8 台 Spark 集群跑 816B 开源权重，等于把云端旗舰模型搬回机房；OpenShell 则补上智能体时代缺的那块「运行时安全」：智能体可以自主干活，但被沙箱与自定义策略圈住。对企业，这两件事合起来是「数据不出楼」的完整故事；对华强北，Spark 集群化的二手生态可以预期了。",
      tags: ["NVIDIA", "GTC DC", "OpenShell", "DGX Spark", "本地AI"],
      url: "https://blogs.nvidia.com/blog/local-ai-openshell-rtx-spark-gtc-dc/",
      image: "images/news/n351.jpg",
      imageCap: "NVIDIA 本地 AI 系统组合（图源：NVIDIA 官方博客）",
      highlight: true
    },

{
id: "n356", cat: "大模型厂商", source: "量子位/百度文心", date: "2026-12-01",
      title: "百度开源文心 Unlimited SVG：0.5B 激活参数把图片重绘成可编辑矢量代码，本地可跑",
      summary: "百度文心多模态团队开源 Unlimited SVG——输入一张普通图片，输出可编辑的 SVG 矢量代码：支持梗图、论文架构图、建筑图与机械 CAD 工程图重绘，具备「遮挡推理」（被遮挡部分先画完整再叠加）。混合专家架构下每生成一个 Token 仅激活约 0.5B 参数；借助 DeepEncoder 可把 2048×2048 图片压缩为 1024 个视觉 Token，SVG 代码超 1 万 Token 仍可实时生成。权重上架 HuggingFace 与 GitHub，本地可运行（媒体对比口径：展现出 GPT-6.2 Astra、Claude Fable 5.2 级模型才有的图片重绘能力——非官方基准）。",
      detail: "发布：12 月 1 日（百度文心多模态团队技术 Blog，量子位/雷峰网当日报道）。\n能力：图片→可编辑 SVG 矢量代码——梗图、论文架构图（如 Transformer 图）、建筑图、机械 CAD 工程图重绘；「遮挡推理」：被前景遮挡的部分先画完整再叠加（技术 Blog 称「显式视觉逻辑」）。\n架构：MoE，每 Token 仅激活约 0.5B 参数；DeepEncoder 把 2048×2048 图片压为 1024 个视觉 Token；SVG 超 1 万 Token 仍可实时生成。\n开源：HuggingFace（baidu/Unlimited-SVG）、GitHub、技术报告站全部开放；本地可运行（具体硬件要求未披露）。\n对照（媒体口径，非官方基准）：图片重绘能力对标 GPT-6.2 Astra、Claude Fable 5.2 级闭源模型。\n端侧视角：0.5B 激活把「看懂图」的成本压到了玩具级——而输出的是可编辑矢量而非像素，意味着它是生产力工具（CAD 图纸扫描、论文图重制、涉密图纸本地处理）而非玩具 demo；与 DeepSeek-OCR 的 DeepEncoder 路线一脉相承，说明「视觉 Token 压缩」正在成为国产小模型的标准起手式。本地可跑＋涉密场景适配，是继 WePocketModel 之后又一个明确冲着端侧落地去的开源多模态。",
      tags: ["百度", "Unlimited SVG", "0.5B", "多模态", "开源"],
      url: "https://www.qbitai.com/2026/12/514133.html",
      image: "images/news/n356.jpg",
      imageCap: "Unlimited SVG 图片重绘效果（图源：量子位）",
      highlight: false
    },

{
id: "n379", cat: "大模型厂商", source: "千问官方仓库/搜狐", date: "2026-11-30",
      title: "阿里千问开源 Qwen-Audio-Jev：把音频判断做成统一接口，Base 350 亿 MoE＋Tiny 流式 160ms",
      summary: "11 月 30 日阿里千问语音团队开源 Qwen-Audio-Jev——音频决策模型，无需转写或解析文本，一次前向推理直接输出判断结果（类别、概率或评分）：Base 版基于混合专家架构、总参数约 350 亿；Tiny 版可按 160 毫秒音频步长更新流式判断。模型在 Qwen-3.1-ASR-Flash-Next 基础上增加专用 Jev 决策头，统一 CHOICE/NOUL/SCORE 任务形式；Base 与 Tiny 双版权重及配套推理代码开源。",
      detail: "开源：11 月 30 日，QwenLM/Qwen-Audio 仓库；搜狐、OpenAI-Hub 等报道。\n原理：生成式 Audio LLM 改造为 Question-conditioned 判别模型——Qwen-3.1-ASR-Flash-Next 底座＋Jev 决策头；统一 CHOICE（类别）/NOUL（非上述）/SCORE（评分）任务形式，一次前向出结果。\n版本：Base 版 MoE 总参约 350 亿；Tiny 版 160ms 音频步长流式更新判断。\n命名：Jev 源自拉丁语 judicāre（判断）。\n端侧视角：把「听」从「转写再理解」的管线压缩成端到端判别接口——Tiny 的 160ms 流式步长面向实时端侧场景（语音质检、驾驶监测、可穿戴唤醒一类），是音频侧生态级开源的关键拼图。",
      tags: ["千问", "Qwen-Audio-Jev", "音频模型", "开源", "流式推理"],
      url: "https://github.com/QwenLM/Qwen-Audio",
      image: "images/news/n379.jpg",
      imageCap: "Qwen-Audio-Jev（图源：QwenLM GitHub）",
      highlight: false
    },

{
id: "n383", cat: "行业关注事件", source: "商务部公告/金杜解读", date: "2026-11-30",
      title: "商务部、海关总署对部分腿式机器人相关物项实施出口管制：公告 2026 年第 63 号，12 月 29 日起施行",
      summary: "11 月 30 日《商务部 海关总署公告 2026 年第 63 号》发布：对部分腿式机器人及一体化关节、专用软件和技术实施出口管制，自 2026 年 12 月 29 日起正式施行，《两用物项出口管制清单》同步更新。出口相关物项须向商务部申请出口许可；官方口径称相关物项军民两用属性明显、管制精准划定红线，民用轻型产品不受影响。宇树科技等厂商回应称影响有限。",
      detail: "公告：《商务部 海关总署公告 2026 年第 63 号》，11 月 30 日发布、12 月 29 日施行。\n范围：部分腿式机器人及一体化关节、专用软件和技术。\n程序：出口需向商务部申请许可；对填报信息完整性存疑的海关依法质疑，质疑期间不予放行。\n解读：金杜律所等称军民两用属性明显、红线精准，民用轻型产品不受影响；财联社、IT 之家等报道。\n市场：宇树科技盘中跌超 8%（境外收入占比超四成），宇树、优必选回应称影响有限、正在评估。\n端侧视角：具身硬件成为出口管制标的——继算力芯片之后，「关节与运动能力」进入两用物项清单；对国产腿式机器人厂商，海外收入结构与合规成本进入重估期，供应链本地化叙事反而强化。",
      tags: ["出口管制", "腿式机器人", "商务部", "两用物项", "宇树"],
      url: "https://www.mofcom.gov.cn/zwgk/zcfb/art/2026/art_15dd5d4a7e144c8ebbe2ce80f446d05f.html",
      image: "images/news/n383.jpg",
      imageCap: "腿式机器人出口管制公告（图源：IT 之家）",
      highlight: false
    },

{
id: "n363", cat: "手机厂商", source: "智东西/小米官方仓库", date: "2026-11-30",
      title: "小米宣布开源 4B 多模态模型 Xiaomi-Lens-0：指代分割平均 cIoU 81.4%，是 HyperOS 4「灵感球」的视觉定位底座",
      summary: "小米 11 月 30 日宣布发布并开源 4B 多模态模型 Xiaomi-Lens-0——以 Qwen3.5-4B 为基座，单一模型覆盖指代定位、指代分割、推理分割、细粒度感知、具身指称、多示例定位六类视觉任务，把「目标指代」与「推理依据」落到画面的具体区域。官方口径下 RefCOCO、RefCOCO+、RefCOCOg 共 8 个评测子集平均 Prec@0.5 达 92.9%（比基座高 5.6 个百分点），分割评测平均 cIoU 81.4%。模型权重、推理与评测代码、两阶段训练代码已全部开放（Apache-2.0），落地功能是 HyperOS 4 与超级小爱 2.0 的灵感球，已上线小米 18 Fold、REDMI K100 等机型。",
      detail: "发布：11 月 30 日小米宣布发布并开源；其 GitHub 仓库提交记录与技术报告（arXiv 2610.23279）显示工程自 10 月中旬已在推进，本次为官方集中官宣并公布落地功能。\n架构：以 Qwen3.5-4B 为基座，仅新增一个特殊标记与轻量掩码解码器（单层 Transformer、线性投影、两层转置卷积），新增参数不到总参数的 2%，无需 SAM 类独立分割编码器——同一骨干既生成文字又解码分割掩码。\n基准（官方口径）：RefCOCO、RefCOCO+ 与 RefCOCOg 共 8 个评测子集平均 Prec@0.5 92.9%、比基座高 5.6 个百分点（RefCOCOg Test 以 92.4% 位列第二，仅次于 Youtu-VL-4B）；分割评测平均 cIoU 81.4%，12 个对比模型中 8 个子集最高；COCO 2017 多实例定位 F1@mIoU 63.9%，17 个对比模型中第一；自建 LensBench 含 1200 个配对单元、4800 条指令。\n短板：全景多目标场景 cIoU 从显式指令的 71.8% 降到 48.9%，隐式指代仍是难点。\n开源：HuggingFace 与 ModelScope 权重、推理与评测代码、两阶段训练代码、LensBench 数据集，许可证 Apache-2.0；官方仓库只给出 CUDA GPU（bf16）与 vLLM 部署说明。\n落地：支撑 HyperOS 4 与超级小爱 2.0 的灵感球「一拖一句话」——把球拖到目标位置说出需求，系统把截图、拖拽坐标和语音指令一同上传云端，由 Lens-0 衍生并适配业务的指代定位能力结合页面信息圈定目标；已上线小米 18 Fold、REDMI K100 等机型。\n端侧视角：灵感球的分工是端侧只做采集（截图、坐标、语音），定位推理放在云端——说明像素级指代理解暂时还超出手机 NPU 的实时能力圈；但小米把 4B 权重和两阶段训练配方全部开放，且架构上只多了不到 2% 的参数，等于给「指代定位」这一能力留了下沉到端侧的接口。与本周百度开源的 Unlimited SVG（0.5B 激活）对照看，国产厂商正在把「小而专」的视觉模型当成手机系统功能的标准配件，端侧或量化版本官方暂未披露、值得跟踪。",
      tags: ["小米", "Xiaomi-Lens-0", "灵感球", "多模态模型", "开源"],
      url: "https://github.com/xiaomi-research/xiaomi-lens-0",
      image: "images/news/n363.jpg",
      imageCap: "Xiaomi-Lens-0 架构：大语言模型骨干同时输出文字与掩码潜变量，掩码解码器生成像素级分割（图源：小米官方仓库）",
      highlight: false
    },

{
id: "n364", cat: "AI硬件", source: "IT之家/9to5Google", date: "2026-11-30",
      title: "Nothing 预披露 Ear (note) 配套应用 Essential：自动转录＋说话人识别＋MCP 连接器，12 月 8 日随耳机登陆 Android、iOS 与桌面",
      summary: "Nothing 11 月 30 日在 X 平台预披露首款 AI 耳机 Ear (note) 的配套应用 Essential：12 月 8 日随耳机同步推出，登陆 Android、iOS 与桌面端，不再局限于 Nothing 手机。按官方与多家媒体口径，Ear (note) 由充电盒（超级麦克风可录 5 米外音频）录制面对面会议、耳机本体录制通话，录音自动进入 Essential 完成转录；应用提供说话人识别与 Voice ID（分清谁说了什么）、摘要与待办、会前简报、Ask Essential 检索，以及生态首个 MCP 连接器，可把待办、日程与笔记同步给 Claude、ChatGPT 等外部 AI。次日 ElevenLabs 确认转录由其云端模型 Scribe v3 完成。",
      detail: "披露与平台：11 月 30 日 Nothing 官方账号在 X 平台发长帖预披露 Essential（脱胎于此前仅限 Nothing 手机的 Essential Space），12 月 8 日随无屏设计的 Ear (note) 正式发布，覆盖 Android、iOS 与桌面端；桌面端具体支持的系统未披露。\n录制分工：充电盒配有实体 TALK 键、录音键与升级版超级麦克风（拾音最远约 5 米），负责录制面对面会议；耳机本体负责录制通话；全部录音汇入 Essential 的统一资料库。\n核心功能：自动转录与要点摘要；说话人标签与 Voice ID，区分各发言人以及用户本人的发言；跨对话提取可分享的待办清单；同步日历并结合历史笔记生成会前简报（官方口号「prep in five, not thirty」）；跨笔记与语音备忘录的上下文检索 Ask Essential；生态首个 MCP 连接器，把待办、日程、笔记同步至 Claude、ChatGPT 等外部 AI 工具。\n转录引擎：12 月 1 日 ElevenLabs 官方博客确认，Ear (note) 每段录音均由其云端语音转文字模型 Scribe v3 转录并做说话人分离。\n未披露：哪些功能首发上线、哪些稍后推出，支持语言清单，MCP 首批对接的应用，免费转录额度与订阅定价；Nothing 也未在此次披露中说明音频本地处理与数据存储地域。\n端侧视角：Nothing 在把常驻佩戴的真无线耳机和充电盒改造成面向 AI 的「上下文采集层」——相比 Plaud 那类单功能录音卡，耳机兼顾通话录制、桌面拾音与日常听音，少带一件硬件；配套应用同时开放 Android、iOS 与桌面，是在打破手机品牌的围墙。但从端云分工看，它仍是「端侧硬件采集＋云端模型转写」的架构，本地不承担核心语音识别——长期体验将取决于云端转录的订阅成本、5 米远场拾音在嘈杂环境下的准确率，以及 MCP 把私人录音开放给外部智能体后的隐私边界。12 月 8 日发布会是下一个观察点。",
      tags: ["Nothing", "Essential", "Ear (note)", "说话人", "MCP 连接器"],
      url: "https://www.ithome.com/1/035/342.htm",
      image: "images/news/n364.jpg",
      imageCap: "Nothing Ear (note) 耳机、可录音充电盒与 Essential 应用界面（图源：Nothing 官方）",
      highlight: false
    },

{
id: "n365", cat: "行业关注事件", source: "高通官方/新浪财经", date: "2026-11-30",
      title: "高通发布 1.2 万人个人 AI 可穿戴报告：超 60% 用户每周用 AI，智能眼镜用户达 84%，近 60% 要求数据私密",
      summary: "高通发布《消费者洞察报告：个人 AI 在智能可穿戴设备中的兴起》中文版——调研于 2026 年 2 月覆盖美国、英国、德国、中国、印度、巴西六大市场共 12,000 名可穿戴设备现有用户与意向购买者。报告显示，超 60% 的现有用户每周至少使用一次 AI，分设备看智能手机 90%、智能眼镜 84%、智能手表 71% 已把 AI 用成交互的一部分；65% 至 70% 对多设备协同的个人 AI 生态有浓厚兴趣，消费者愿为 AI 特性额外支付 40 至 55 美元；同时近 60% 要求数据保持私密或共享前须经本人许可，信任成为普及门槛。",
      detail: "调研口径：高通官方口径，2026 年 2 月执行，美、英、德、中、印、巴六大市场共 12,000 名受访者（现有用户与计划未来 12 个月内购买的意向购买者）；英文版 10 月已上线，中文版报告与国内媒体报道自 11 月 30 日起集中发布。\n使用与佩戴：超 60% 现有用户每周至少使用一次 AI，其中智能手机用户 90%、智能眼镜 84%、智能手表 71%、真无线耳塞 65%、智能吊坠 61%；日均佩戴时长智能手表约 9 小时、戒指项链吊坠约 8 小时、音频眼镜 6 小时、智能眼镜 5 小时。\n生态与付费：约 70% 对能用语音自然交互、无缝管理多设备的 AI 助手有浓厚兴趣，65% 至 70% 对多设备可穿戴生态感兴趣；消费者愿为 AI 特性额外支付 40 至 55 美元，五项功能里「增强型 AI 助手/智能体 AI」付费意愿最高（兴趣 61%、付费意愿占比 72%、平均溢价 48 美元）。\n信任与平台：近 60% 希望可穿戴数据保持私密或每次共享须经本人许可（现有用户 31% 要求全部保密、22% 要求逐次许可）；受访者对生态赋能者偏好分散——AI 提供商 25%、操作系统 20%、设备品牌 20%、处理器品牌 19%，但了解骁龙的赋能作用后 77% 表示采用意愿提升。\n边界：中文版报告全文未出现「设备端 AI 处理」表述，重点在个人 AI 的载体形态、隐私诉求与付费意愿；骁龙平台被定位为支撑这一转变的技术底座（厂商口径）。\n端侧视角：这份报告给「可穿戴是个人 AI 的下一入口」补上了付费侧的证据——用户不只感兴趣，还愿意为增强型 AI 助手多付约 48 美元。更关键的是近 60% 的强隐私诉求：手表、戒指、眼镜采集的是语音、位置与生理信号，贴身数据一旦必须先上云才能用，信任门槛就跨不过去；报告里智能手表 9 小时、眼镜 5 小时的佩戴时长，也划定了这类设备对低功耗常驻感知的硬约束。对端侧 AI 的含义是，本地处理与跨手表、耳机、眼镜、手机的低功耗协同层，会先于模型能力成为个人 AI 可穿戴的胜负手。",
      tags: ["高通", "个人AI", "可穿戴设备", "智能眼镜", "骁龙"],
      url: "https://www.qualcomm.cn/content/dam/qcomm-martech/dm-assets/documents/files/personal-ai-research-report-cn.pdf",
      image: "images/news/n365.jpg",
      imageCap: "高通《个人 AI 在智能可穿戴设备中的兴起》报告官方配图（图源：高通）",
      highlight: false
    },

{
id: "n366", cat: "AI硬件", source: "快科技/IT之家", date: "2026-11-30",
      title: "PANDAER 联名豆小宝发布青少年 Pocket AI 终端：内置豆包语音助手，2.14 英寸屏＋抽拉旋转摄像头，众筹 799 元起",
      summary: "11 月 30 日，热爱科技（DreamGoGo）举办「GoGo 有料第 3 期」上新活动，PANDAER 联合豆小宝（DouBuddy）发布面向青少年的随身 Pocket AI 终端，定位介于儿童电话手表与智能手机之间：手表形态可腕戴、挂脖、手持，2.14 英寸 480×480 AMOLED 触控屏、可前后各旋转 90° 的 500 万像素抽拉式摄像头、900mAh 电池，侧边实体 AI 键一键唤起内置豆包等大模型能力的语音助手 Dora，支持语音交互与视觉识别。零售价 999 元，众筹价 799 元起，预计 2027 年 1 月中旬陆续发货。",
      detail: "发布：11 月 30 日热爱科技（DreamGoGo）「GoGo 有料第 3 期」上新活动，由豆小宝创始人 James 与热爱科技创始人、前魅族 CMO 万志强联合发布；PANDAER 团队源自魅族 PANDAER 及 AI 业务。\n形态：介于儿童电话手表与成人智能手机之间的青少年随身 AI 终端，腕戴、挂脖、手持三用；另有 PANDAER × DouBuddy 联名定制款（熊猫耳造型、黑白蓝配色）。\n配置：2.14 英寸 480×480 AMOLED 触控屏；表冠集成 500 万像素抽拉式摄像头，前后各可旋转 90°；900mAh 电池、磁吸充电；IP67 防尘防水；翱捷科技 ASR8601C 四核 1.5GHz 处理器，2GB+16GB 与 3GB+32GB 两档，运行 64 位 Android 8.1；Nano SIM 三网 4G、蓝牙 5.0、北斗定位。\n能力：语音助手 Dora 内置豆包等大模型能力，一键语音交互＋摄像头视觉识别；整合少年得到、刘冠奇口语课等学习资源；官方称设位置、内容、社交三重安全防护。报道未说明模型在本地还是云端运行。\n定价：零售价 999 元，众筹价 799 元起、另设 999 元档位，含耳机的组合购 849 元；经 DreamGoGo 热爱众筹与 bilibili 会员购众筹发售，预计 2027 年 1 月中旬陆续发货。\n端侧视角：ASR8601C 这类入门级四核 SoC 跑不动大模型，豆包能力必然来自云端，端侧承担的是语音采集、摄像头视觉输入、屏幕呈现和那颗实体 AI 键——它验证的是「低算力终端＋云侧大模型＋教育内容」能否在 799 元价位立住，把 AI 硬件的年龄分段再往下切了一层（电话手表之后、智能手机之前）。对端侧厂商可借鉴的是交互入口设计（一键 AI 键、抽拉旋转摄像头）与家长管控这类本地合规功能，而不是本地推理能力。",
      tags: ["豆小宝", "PANDAER", "Pocket AI", "豆包", "众筹"],
      url: "https://news.mydrivers.com/1/1169/1169775.htm",
      image: "images/news/n366.jpg",
      imageCap: "PANDAER × DouBuddy 联名款豆小宝 Pocket AI 终端（图源：IT之家）",
      highlight: false
    },

{
id: "n352", cat: "AI硬件", source: "财经（独家）/财联社", date: "2026-11-30",
      /* highlight 2026-12-04 摘除：窗口高亮回补至 4-8 区间，让位当日开源双发 */
      title: "《财经》独家：智元完成数十亿元新融资，估值超 600 亿元，国家人工智能大基金等在列",
      summary: "据《财经》杂志独家报道，智元机器人完成新一轮数十亿元人民币融资，估值超 600 亿元——较 10 月上一轮的约 500 亿元再度攀升；投资方包括国家队背景的国家人工智能大基金等，股东阵容进一步多元化。天眼查显示智元至今已完成 12 轮融资，估值轨迹为 2024 年 9 月约 70 亿元 → 2025 年 3 月约 150 亿元 → 2026 年 10 月约 500 亿元 → 本轮超 600 亿元。截至发稿智元官方暂无正式回应（消息级口径）。",
      detail: "消息：12 月 1 日《财经》杂志独家报道（证券时报/财联社/投资界等当日转载），事件日 11 月 30 日；合并簇 6 个域名 7 条报道。\n规模：数十亿元人民币；估值超 600 亿元（上轮约 500 亿元）。\n资方：含国家队背景的国家人工智能大基金等；智元累计 12 轮融资。\n轨迹：2024-09 约 70 亿元 → 2025-03 约 150 亿元 → 2026-10 约 500 亿元 → 本轮超 600 亿元（媒体整理口径）。\n动向（12 月 1 日多源跟进）：腾讯混元研究员谭旭被曝带约百人团队加入智元、负责具身模型研发（36氪等多源；腾讯与智元双方暂未官宣）。\n注意：智元官方暂无正式回应——消息级，非官宣。\n端侧视角：具身智能的资本竞赛进入「国家队进场」阶段——智元一年半估值从 70 亿到 600 亿涨了 8 倍，节奏与优必选 Walker S3 的量产发布（11-29）、三星董事会原型（11-29）同频：本体厂商的估值锚正在从「能演示」切换到「能量产」。混元百人团队若确认流入，补的是「大脑」短板——600 亿之后的下一个考验是交付数字而非融资轮次。",
      tags: ["智元", "融资", "估值600亿", "具身智能", "国家队"],
      url: "https://www.cls.cn/detail/2549541",
      image: "images/news/n352.jpg",
      imageCap: "智元机器人（图源：搜狐/财经）",
      highlight: false
    },

{
id: "n353", cat: "大模型厂商", source: "千问官方/阿里云", date: "2026-11-30",
      title: "千问发布全双工实时语音模型 Qwen-Audio-3.1-Live：双流交错架构「边听、边说、边办事」，能接住打断",
      summary: "阿里千问发布全双工实时语音模型 Qwen-Audio-3.1-Live——采用双流交错架构，把用户语音流与模型发言状态放在同一条时间线上持续生成，同时学习「说什么」与「什么时候说」：能听懂停顿、接住打断，用户可在模型回答时继续补充信息，主打「边听、边说、边办事」。官方列出的应用场景含智能客服、移动办公、同声传译、车载语音、具身机器人与实时数字人。注意：该系列目前仅开放云端 API（QwenCloud 新加坡区与阿里云百炼），暂未开放模型权重。",
      detail: "发布：11 月 30 日（千问官方；合并簇 8 个域名 11 条报道）。\n架构：双流交错——用户语音（A 流）与模型发言状态（S 流）在同一条时间线上持续生成，同时学习内容与时机；支持误停灵活接话、插话让话。\n场景（官方列举）：智能客服、移动办公、教育培训、同声传译、车载语音、具身机器人、AI 陪伴、实时数字人。\n开放口径：仅云端 API（QwenCloud 新加坡区、阿里云百炼北京/新加坡区）——暂无开源权重（媒体口径，需关注后续开放动向）。\n端侧视角：全双工是语音交互从「对讲机」变「同事」的分水岭——此前多数语音助手是半双工（说完才听），打断与补充只能靠唤醒词绕行；双流交错把「听与说同时进行」做成模型原生能力，车载、机器人这类时延敏感场景最受益。但要注意口径：这一代只开放云端 API，端侧全双工（离线也能边听边说）仍是空白——谁先把全双工塞进端侧小模型，谁就拿下机器人与车载的语音入口。",
      tags: ["千问", "Qwen-Audio", "全双工", "语音模型", "实时交互"],
      url: "https://speechhome.com/blogs/algorithm/2127351864457564160",
      image: "images/news/n353.jpg",
      imageCap: "Qwen-Audio-3.1-Live 架构示意（图源：SpeechHome）",
      highlight: false
    },

{
id: "n354", cat: "芯片厂商", source: "36氪（独家）/财联社", date: "2026-11-30",
      title: "端侧 AI 芯片公司影微创新完成 C 轮融资：半年累计融资超 20 亿元，端侧芯片出货量已突破千万颗",
      summary: "36氪独家报道：端侧大模型 AI 芯片公司影微创新完成超 10 亿元 C 轮融资（诚通深改领投），半年内累计融资超 20 亿元；其端侧 AI 芯片出货量已突破千万颗。财联社等多源跟进报道。此前 11 月 28 日该消息曾以单源稿出现，本轮获多源确认。",
      detail: "融资：C 轮超 10 亿元（诚通深改领投，36氪独家）；半年累计超 20 亿元；合并簇 5 个域名 5 条报道（财联社/投资界等跟进）。\n业务：端侧大模型 AI 芯片；出货量已突破千万颗（公司口径）。\n端侧视角：千万颗出货是端侧 AI 芯片赛道第一个量产级里程碑——此前多数端侧芯片公司的「出货」停留在模组与样机；半年 20 亿融资叠加国家队此前对具身与端侧的密集下注，说明资本对「端侧算力国产化」的定价已从故事转为订单。值得跟踪的下一问：千万颗装进了什么设备（家电？玩具？音箱？）——这决定它是消费电子的隐形冠军还是又一个讲故事的公司。",
      tags: ["影微创新", "端侧AI芯片", "C轮融资", "出货千万", "国产芯片"],
      url: "https://36kr.com/newsflashes/4093358092485125",
      image: "images/news/n354.jpg",
      imageCap: "影微创新融资报道（图源：凤凰财经）",
      highlight: false
    },

{
id: "n355", cat: "行业关注事件", source: "IT之家", date: "2026-11-30",
      title: "奥地利宣布 2027 年夏季学期起禁止在学校佩戴智能眼镜：欧洲监管围堵的第四国",
      summary: "奥地利宣布将从 2027 年夏季学期开始禁止在学校佩戴智能眼镜——成为继韩国（高考作弊风波）、德国（消协起诉 Meta）、荷兰（入禀法院求禁售）之后，第四个对 AI 眼镜出台限制措施的国家，也是首个直接立法针对校园场景的欧洲国家。欧洲「录制提示」从卖点变准入门槛的趋势进一步坐实。",
      detail: "决定：奥地利自 2027 年夏季学期起禁止在学校佩戴智能眼镜（11 月 30 日报道，2 个域名）。\n背景：韩国（11-22 教育部长官因高考 AI 作弊风波辞职）、德国（11-24 消协起诉 Meta 与依视路陆逊梯卡）、荷兰（11-26 三机构入禀法院求禁售 Meta 眼镜、12 月中旬简易判决）——奥地利为第四国、首个立法针对校园的欧洲国家。\n端侧视角：校园是智能眼镜监管的第一个「制度性禁区」——考试公平、未成年人保护给禁令提供了最硬的正当性；对厂商的含义是明确的：教育市场在产品定义层面就要考虑「可禁用模式」（镜头物理遮断、教师端管理），否则整块市场直接出局。四国连击之后，欧盟层面的统一规则只是时间问题。",
      tags: ["奥地利", "智能眼镜", "校园禁令", "监管", "欧洲"],
      url: "https://www.ithome.com/1/034/303.htm",
      image: "images/news/n355.jpg",
      imageCap: "奥地利校园智能眼镜禁令报道（图源：IT之家）",
      highlight: false
    },

{
id: "n357", cat: "端侧Agent", source: "腾讯官方/IT之家", date: "2026-11-30",
      title: "腾讯发布 AI 原生语音助手 Chatterfly：四端首发、鸿蒙版在路上，「不必想好，开口就好」",
      summary: "腾讯正式发布 AI 原生语音助手 Chatterfly——基于天籁语音技术，首发覆盖 macOS、Windows、iOS、Android 四端（官网可直接下载），鸿蒙版标注「即将发布」。支持语音＋键盘双模式输入、上下文理解与任务执行，语音翻译模式一键唤起；首期上线六项「语音＋Skills」场景技能：工作汇报、会议纪要、项目推进、营销文案、备忘与待办、VibeCoding 提示词优化，主打办公创作场景。与千问 Qwen-Audio-3.1-Live 同日窗口，语音助手赛道一天内迎来两家主线玩家。",
      detail: "发布：11 月 30 日（腾讯官方；IT之家/腾讯新闻/钛媒体等报道）。\n平台：macOS、Windows、iOS、Android 四端同步上线；鸿蒙版「即将发布」；官网 chatterfly.tencent.com。\n能力：语音＋键盘双模式输入；上下文理解、意图与场景识别、任务执行；语音翻译一键唤起。\nSkills：首期六项——工作汇报、会议纪要、项目推进、营销文案、备忘与待办、VibeCoding 提示词优化（覆盖即时通讯、邮件等办公场景）。\n定位：天籁语音技术底座；口号「不必想好，开口就好」；钛媒体评价其「只落一格」——押注办公创作场景的边界选择。\n端侧视角：千问把全双工做进模型层（API），腾讯把语音助手做成产品层（四端 App）——同日窗口的两条路线恰好互补：模型厂商卖能力，终端厂商卖场景。值得注意的是鸿蒙版「稍后到来」的排期：语音助手正在成为操作系统级入口，谁先进系统层谁拿默认位；六项 Skills 全是办公场景，说明腾讯先抢的是「打工人桌面」而非随身硬件。",
      tags: ["腾讯", "Chatterfly", "语音助手", "AI办公", "四端"],
      url: "https://www.ithome.com/1/034/342.htm",
      image: "images/news/n357.jpg",
      imageCap: "腾讯 Chatterfly 发布（图源：IT之家）",
      highlight: false
    },

{
id: "n348", cat: "AI硬件", source: "IT之家/新浪科技", date: "2026-11-29",
      title: "优必选发布新一代工业人形机器人 Walker S3：算力 2070 TOPS、8 小时作业双电池热插拔，供应链国产化率超 93%",
      summary: "优必选今日发布全新一代工业人形机器人 Walker S3，官方口径「更轻、更快、更强壮、更聪明」：身高 174 厘米、重 59.3 公斤（下降 14.29%，航空级轻量化材料），全身 51 个自由度、全新髋关节设计、2m/s 拟人行走；算力提升 500% 达 2070 TOPS，由 VLA 大模型驱动，新任务适配效率提升超 50%。工程侧线束数量下降 66%、螺丝减少 50%，模块化快拆使故障修复时间下降 76%；单次作业 8 小时，双电池支持 30 秒热插拔补能。报道称其供应链全链条国产化率超 93%。",
      detail: "发布：11 月 29 日（官方发布，IT之家/新浪科技等 7 个域名当日报道）。\n本体：身高 174 厘米、重 59.3 公斤（较上代下降 14.29%），航空级轻量化材料；全身 51 DoF；全新髋关节结构，2m/s 拟人行走。\n算力：提升 500%，达 2070 TOPS；VLA 大模型驱动，新任务适配效率提升超 50%；9 目分布式全景矩阵＋3MP 双目立体视觉，识别精度提升 46%；自研拟人灵巧手运动精度提升 22%。\n工程：线束数量下降 66%、螺丝减少 50%；手臂与末端执行器模块化快拆快换，故障修复时间下降 76%；车规级零部件标准，总装复杂度降低 40%，部署效率提升 38%（开箱即开工）。\n续航：单次作业 8 小时；双电池 30 秒热插拔补能。\n供应链：报道称全链条国产化率超 93%（媒体转述官方口径）。\n演示：同日媒体演示报道含搬运担架、绳索下滑等作业场景（新浪科技口径）。\n未披露：量产与交付计划、价格。\n端侧视角：2070 TOPS 的本体算力把「工业人形」的端侧预算又推高一档——VLA 模型上新任务适配快 50% 意味着换产线不必回炉重训；而真正值得同行紧张的是工程账：线束-66%、螺丝-50%、修复时间-76% 是量产成本与可维护性的硬指标，93% 国产化率则把关税与供应链风险的敏感度降到最低。与三星同日的董事会原型展示对照：一家把机器人当量产工业品打磨，一家还在向董事会证明原型可行。",
      tags: ["优必选", "Walker S3", "工业人形", "VLA", "国产化率"],
      url: "https://www.ithome.com/1/034/100.htm",
      image: "images/news/n348.jpg",
      imageCap: "Walker S3 发布（图源：IT之家）",
      highlight: false
    },

{
id: "n349", cat: "AI硬件", source: "路透社/凤凰科技", date: "2026-11-29",
      title: "路透：三星人形机器人原型已向董事会展示，明年 1 月 CES 公开亮相，主打「进厂打工」",
      summary: "据路透社援引知情人士：三星电子上周在首尔机器人研发中心向董事会展示了人形机器人原型（联席 CEO 卢泰文到场），计划在明年 1 月拉斯维加斯 CES 上首次公开展示，演示重点为全身控制与手臂、手部的抓取操作。配套口径：三星已完成人形机器人业务核心架构、CTO 尹章铉统筹研发、软件主导全流程；应用主打「进厂打工」——优先部署三星自有工厂，呼应其 2030 年 AI 自主工厂计划。韩媒称灵巧手或配备 40 个电机，「全天候不下班」。注意：此事为知情人士消息，非三星官方确认。",
      detail: "消息：11 月 29 日路透社报道，援引知情人士（非三星官方确认）；IT之家/凤凰科技/财联社等当日转引，合并簇 3 个域名 4 条报道。\n展示：上周于首尔机器人研发中心向董事会演示原型，联席 CEO 卢泰文到场；演示重点为全身控制能力、手臂与手部抓取和操作物体。\n计划：明年 1 月（CES 2027）拉斯维加斯首次公开展示。\n架构：已完成人形机器人业务核心架构，CTO 尹章铉统筹研发，软件主导全流程。\n应用：主打「进厂打工」——原型优先用于三星自有工厂；呼应今年初提出的 2030 年将国内外工厂改造为 AI 自主工厂计划（分阶段引入人形制造机器人）。\n细节（韩媒口径）：灵巧手或配备 40 个电机；定位「全天候不下班的机器人」。\n背景：今年 7 月成立机器人体验事业部（RX）直接向卢泰文汇报；实验室负责人称产线部署成功率须达 99.99%；2024 年已成为 Rainbow Robotics 最大股东。\n端侧视角：继灵巧手 20 电机曝光（11-25）后，40 电机的口径与「董事会原型」说明三星人形从爆料走向实物节点——但与优必选同日发布量产级 Walker S3 对照，差距是代际的：一个在向董事会证明「能做」，一个在公布线束与螺丝的量产账。CES 2027 的首秀成色，要看它带去的是原型还是产线计划。",
      tags: ["三星", "人形机器人", "CES 2027", "路透社", "进厂打工"],
      url: "https://tech.ifeng.com/c/8yRi4Mz2NHN",
      image: "images/news/n349.jpg",
      imageCap: "三星人形机器人灵巧手方案（图源：VR陀螺）",
      highlight: false
    }
  ],
papers: [
    {
      id: "p28", group: "recent", cat: "能效与评测", date: "2026-12-01",
      title: "Beyond Binary Benchmarks: Telemetry-Grounded Evaluation of On-Device Computer-Using Agents",
      authors: "Samreen Anjum, Muhammad Saad, Ibrahim AbuAlhaol 等",
      venue: "arXiv:2612.02758", level: "预印本",
      summary: "小语言模型是端侧计算机操作智能体（CUA）的天然组件——数据留在本地、离线可用、没有按 token 计费的云成本。但在数据中心 GPU 上测的过/不过榜单，说明不了智能体在客户端硬件上「真能跑」。本文用遥测框架在两档硬件（从 H100 服务器到工作站 PC）上刻画 UI-TARS 系列 CUA 在 OSWorld 上的表现，逐记录每步延迟、token 增长、显存构成与 GPU 利用率，找出三类瓶颈。",
      detail: "对象：UI-TARS CUA 家族，OSWorld 基准。\n硬件：H100 服务器与工作站 PC 两档。\n遥测：逐步延迟、token 增长、VRAM 构成、GPU 利用率。\n发现：长上下文服务引擎下暴露三类瓶颈（非权重开销为摘要明确给出的第一类）。\n端侧视角：「榜单分到实机可用」的鸿沟再次被量化——这次对象是 GUI 智能体本身；随手机厂商个人智能体密集上线，遥测式评测（延迟/显存/利用率）应成为端侧 Agent 的验收标准而非榜单分。",
      tags: ["端侧智能体", "实机评测", "遥测", "GUI智能体"],
      url: "https://arxiv.org/abs/2612.02758"
    },
    {
      id: "p29", group: "recent", cat: "安全与隐私", date: "2026-11-30",
      title: "Access Control for Agentic AI: From Permissions to Effects",
      authors: "Feng Wei, Guojun Xiong",
      venue: "arXiv:2611.40914", level: "预印本",
      summary: "AI 智能体不只是「请求权限」，它在「选择请求什么」——决定需要哪些访问、披露与外部效应的是智能体的计划而非用户，且计划随任务展开不断修订。六十年访问控制设计（访问矩阵、RBAC、ABAC、使用控制、零信任）都预设受保护请求集合由可信代码固定——智能体打破了这个前提。本文梳理该领域谱系，识别出智能体撕开授权语法的七道裂缝（自拟可执行意图等）。",
      detail: "命题：授权对象从「固定代码」变成「会自己改计划的智能体」。\n谱系：访问矩阵→RBAC/ABAC/使用控制/零信任，均预设请求集合固定。\n贡献：识别七道裂缝（self-authored execution 等沿授权语法展开）。\n端侧视角：与 OpenShell 智能体沙箱运行时同题——当个人智能体获得跨应用执行权，「按效果而非按权限授权」会成为端侧 Agent 安全设计的新语法；这篇给出了理论框架层的第一张地图。",
      tags: ["智能体安全", "访问控制", "授权", "零信任"],
      url: "https://arxiv.org/abs/2611.40914"
    },
    {
      id: "p30", group: "recent", cat: "推理与系统", date: "2026-11-30",
      title: "Can Small Language Models Be Fine-Tuned to Reliably Reason about Cardinal Directions?",
      authors: "Dimitrios Andreakis, Robert E. Blackwell, Anthony G. Cohn 等",
      venue: "arXiv:2611.41807", level: "预印本",
      summary: "此前研究发现小语言模型在 cardinal direction（方位基点）推理上准确率显著低于大模型——这直接阻碍在资源受限边缘设备上部署空间感知智能体（实时具身机器人、本地导航代理）。本文用 11 部分受控消融实验研究小模型能否经微调可靠掌握方位推理，给出「可训到什么程度」的系统性答案。",
      detail: "问题：SLM 方位推理能力差距阻碍边缘端空间智能体部署。\n方法：11 部分受控诊断消融，微调前后对照。\n场景：实时具身机器人、本地导航代理。\n端侧视角：空间推理是导航类端侧 Agent 的地基能力——模型可以小，但「左右东西」错一步任务就失败；把这类基础能力做成可微调、可诊断的清单，是端侧小模型工程化的必要一步。",
      tags: ["小语言模型", "空间推理", "微调", "导航智能体"],
      url: "https://arxiv.org/abs/2611.41807"
    },
    {
      id: "p31", group: "recent", cat: "推理与系统", date: "2026-11-30",
      title: "Small Models Think Better When They Reflect Polycontexturally",
      authors: "Habiba Sarhan, Simon Hegelich, Morteza Shahrezaye 等",
      venue: "arXiv:2611.41253", level: "预印本",
      summary: "在单一估值框架内加长思维链或增加投票数，测试时计算已现边际递减——更长的链会漂移、会用更高置信度重述前提。本文换了一个变量：跨不可化约立场的反思结构。提出面向小语言模型的两层架构——反思引擎把输入递归拆分为三种视角（客观/主观/概念）及其两两分歧边界，再把最外层叶节点整合为一份摘要；路由器让语言模型逐条判断。",
      detail: "动机：单一框架内加测试时计算边际递减，长链漂移。\n架构：两层——反思引擎（三视角递归拆分＋分歧边界＋叶节点整合）＋路由器逐条裁决。\n对象：小语言模型。\n端侧视角：端侧小模型拼不起参数量，就得拼「思考的结构」——这条路线不依赖超长思维链的算力堆叠，把反思拆成可路由的小步，天然适合在受限设备上以可控成本换取推理质量。",
      tags: ["小语言模型", "测试时计算", "反思架构", "推理质量"],
      url: "https://arxiv.org/abs/2611.41253"
    },
    {
      id: "p32", group: "recent", cat: "推理与系统", date: "2026-11-30",
      title: "Enhancing sLLM Translation for the Construction Domain via Fine-tuning and Retrieval-Augmented Generation",
      authors: "Min-Young Yu, Hanul Kim",
      venue: "arXiv:2611.40458", level: "预印本",
      summary: "工地项目经理与外籍劳工之间的沟通障碍是严重安全隐患——通用翻译应用误读建筑术语（包括日源工地行话），错误可能成为重大事故的潜伏诱因。本文提出实时领域翻译系统：小语言模型（sLLM）＋检索增强生成；用 LLM 合成数据构建以 50 个关键术语为中心的 750 句韩英平行语料。",
      detail: "场景：建筑工地韩英实时翻译（安全风险驱动）。\n方法：sLLM＋RAG；LLM 合成 750 句韩英平行语料、覆盖 50 个关键术语。\n目标：实时、可离线的领域翻译。\n端侧视角：垂直领域小模型是端侧最务实的落地形态——通用模型卷榜单，工地、医疗、维修这些「错一个词就出事」的场景要的是术语级可靠＋离线可用；合成数据构建领域语料的路线对小团队可复制。",
      tags: ["小语言模型", "领域翻译", "RAG", "离线推理"],
      url: "https://arxiv.org/abs/2611.40458"
    },
    {
      id: "p33", group: "recent", cat: "推理与系统", date: "2026-11-28",
      title: "ReCoNav: On-Demand Compensation for Quantized Vision-and-Language Navigation",
      authors: "Ruizhe Xie, Hao Chen, Yichen Zhang 等",
      venue: "arXiv:2611.39103", level: "预印本",
      summary: "在资源受限机器人上部署视觉-语言导航（VLN）模型要平衡推理成本与导航性能：低比特量化省存储，但数值近似会改变动作与后续轨迹；低秩残差补偿能恢复保真度，但每个决策点都补的计算代价持续存在。ReCoNav 观察：未补偿与补偿预测之间的动作分歧随动作不确定性上升——据此在决策层做按需的保真度恢复。",
      detail: "权衡：低比特量化伤轨迹 vs 逐点补偿太贵。\n观察：动作分歧随不确定性增大。\n方案：决策级按需补偿——只在不确定处触发低秩残差补偿。\n端侧视角：量化模型的「按需补偿」思路对一切端侧部署通用——错误不是均匀分布的，把算力花在不确定的决策点上；这与投机解码「只在需要时请大模型」是同一个资源分配哲学。",
      tags: ["量化", "视觉语言导航", "按需补偿", "机器人"],
      url: "https://arxiv.org/abs/2611.39103"
    },
    {
      id: "p34", group: "recent", cat: "安全与隐私", date: "2026-11-26",
      title: "Nexus: Empowering Every Device with Safe On-Device AI",
      authors: "Pavan C Shekar, Aswanth Krishnan, Arpit Jain",
      venue: "arXiv:2611.36245", level: "预印本",
      summary: "手机、笔记本等日常设备已能离线跑语言模型，但算力受限、内存通常只有 8—32GB，且一个设备装得下的模型另一个未必——为给定设备选对「模型＋文件格式＋精度」组合很难，选错甚至可能让设备无法恢复。现有工作只优化单个环节（量化或运行时），内存适配估算工具又从不真正运行模型。本文给出端到端路径：先做安全检查再做排序，交付选定的组合。",
      detail: "问题：8—32GB 异构设备上「模型＋格式＋精度」组合选择难，选错有变砖风险。\n缺口：单环节优化互不衔接；内存估算工具不真跑模型。\n方案：端到端——安全检查先行，再排序交付选定组合。\n端侧视角：把「部署」本身当产品做——端侧 AI 的下一亿用户不一定会用 llama.cpp 参数表；一个先验安全、按设备约束自动出方案的部署器，是端侧生态从极客走向默认配置的关键一环。",
      tags: ["端侧部署", "内存适配", "量化选择", "安全检查"],
      url: "https://arxiv.org/abs/2611.36245"
    },
    {
      id: "p35", group: "recent", cat: "能效与评测", date: "2026-11-26",
      title: "Efficient domain-adaptation of Whisper on resource constrained devices",
      authors: "Dionysios Koulouris, Ilias Maglogiannis",
      venue: "arXiv:2611.36405", level: "预印本",
      summary: "移动语音识别长期两难：依赖昂贵且需领域调优的云端设施，或部署领域适配差的通用端侧模型。边缘设备算力的演进为弥合这一差距打开新空间——本文提出面向离线端侧推理的高效方法，在现代微调技术加持下把基础语音模型领域适配到资源受限设备，在受限边缘硬件上逼近资源密集云系统的识别精度。",
      detail: "两难：云端领域调优贵 vs 通用端侧模型领域差。\n路线：基础模型（Whisper）微调＋算法优化，面向离线端侧推理。\n目标：边缘硬件上逼近云端精度。\n端侧视角：语音是端侧最成熟也最卷的模态——这周业界的热点是音频决策模型（直接输出判断的音频接口），学术线则在补「领域适配＋离线」的工程课；两条线合起来，端侧语音栈正在闭环。",
      tags: ["语音识别", "Whisper", "领域适配", "离线推理"],
      url: "https://arxiv.org/abs/2611.36405"
    },
    {
      id: "p36", group: "recent", cat: "端侧智能体", date: "2026-11-16",
      title: "Building Fully On-Device GUI Agents with Mobile NPUs",
      authors: "Zhe Dong, Guanyu Cai, Yuchen Jiang 等",
      venue: "arXiv:2611.20772", level: "预印本",
      summary: "移动 GUI 智能体越来越多用于自动化日常手机操作，但多数现有系统仍依赖云端模型或远程推理——重复通信延迟、隐私暴露、依赖网络可用性。现代智能手机集成的 NPU 为全端侧 LLM 推理提供了理想基底，但直接把常规 GUI 智能体管线搬上手机 NPU 并不高效：GUI 智能体推理本质上是「长输入、短输出」负载，而常规智能体把大量算力花在别处。",
      detail: "动机：摆脱云端依赖（延迟/隐私/离线），用手机 NPU 跑全端侧 GUI 智能体。\n观察：GUI 智能体=长输入短输出负载，常规管线低效。\n方向：面向 NPU 特性重排推理管线。\n端侧视角：GUI 智能体是个人智能体的执行手——「全端侧」意味着手机上的自动化操作不再把屏幕内容送云；这篇把「负载形态（长入短出）」当作系统设计第一约束，与本周遥测评测的端侧 CUA 研究构成一体两面：一个测得清，一个跑得动。",
      tags: ["GUI智能体", "手机NPU", "端侧推理", "自动化"],
      url: "https://arxiv.org/abs/2611.20772"
    },
    {
      id: "p37", group: "recent", cat: "安全与隐私", date: "2026-11-12",
      title: "Metal Sandbox: Isolated Execution and Command Scheduling for GPU Coding Agents on Apple Silicon",
      authors: "Haozhe Wang, Lina Chen, Fanqi Wan 等",
      venue: "arXiv:2611.17294", level: "预印本",
      summary: "端侧推理需要能高效利用本地加速器的算子内核；训练与评测「生成 Apple Metal 内核」的模型受益于 macOS 原生工具与并发智能体会话——这些会话在模型请求、开发命令与 GPU 执行间交替，导致 roll-out 期间 GPU 大量空闲。Metal Sandbox 提供这类基础设施：受限的按实例文件访问、原生命令执行与跨互联 Mac 的命令级调度，每个智能体保留自己的工作区与私有开发环境。",
      detail: "场景：Apple Silicon 上训练/评测生成 Metal 内核的 GPU 编码智能体。\n痛点：智能体会话交替请求/开发/执行，GPU 空闲率高。\n方案：受限按实例文件访问＋原生命令执行＋跨互联 Mac 命令级调度。\n端侧视角：端侧 AI 的「本地智能体工厂」基建——当编码智能体可以全天候在本地集群上跑训练与评测，隔离与调度就是第一安全问题；与 OpenShell 的沙箱思路呼应，只是对象从通用智能体换成 GPU 内核开发者。",
      tags: ["沙箱隔离", "GPU智能体", "Apple Silicon", "命令调度"],
      url: "https://arxiv.org/abs/2611.17294"
    },
  ],

knowledge: {
    /* 每周一个知识点（KNOWLEDGE_PLAN.md 16 讲周更，2026-10-25 首期）：weekly 只放元数据+lesson 指针，
       正文与配图在 knowledge/ 子项目（lessons/lesson-NN.js + assets/），点开卡片按需加载 */
    weekly: { no: 4, lesson: 4,
      week: "2026.11.17 — 11.22",
      title: "经典量化算法 II：AWQ 与 SmoothQuant——不切维度，把激活的难题搬给权重",
      hook: "切 0.5% 维度出去养 FP16，终究不优雅——这对论文发现了矩阵乘里一对「互逆旋钮」：激活除以 s、权重乘上 s，输出分毫不变，量化难度却从激活搬进了权重。SmoothQuant 搬完两头全压整数（W8A8），AWQ 用激活幅度护住 1% 命门通道（W4A16）。",
      next: "第 5 讲 · GGUF 与 k-quants：Q4_K_M 们是什么；FP4/FP8 低比特前沿"
    },
    plan: [
      { no: 1, title: "大模型是怎么装进手机的：一次端侧推理的完整旅程", week: "已完结 · 10.16—10.25" },
      { no: 2, title: "量化入门：从 FP16 到 4-bit——定点表示、对称/非对称、PTQ 与 QAT", week: "已完结 · 10.26—11.01" },
      { no: 3, title: "经典量化算法 I：LLM.int8() 与 GPTQ——异常值与 Hessian 量化", week: "已完结 · 11.03—11.09" },
      { no: 4, title: "经典量化算法 II：AWQ 与 SmoothQuant——激活感知的权重缩放", week: "本周 · 11.17 上线（原排 11.15，快照夜顺延）" },
      { no: 5, title: "GGUF 与 k-quants：Q4_K_M 们是什么；FP4/FP8 低比特前沿", week: "顺延（正文待写）" },
      { no: 6, title: "推理框架全景：从 llama.cpp 到 MNN 的选型地图", week: "11.29" },
      { no: 7, title: "投机解码：小模型起草、大模型验证的提速术", week: "12.06" },
      { no: 8, title: "KV 缓存的攻防：PagedAttention、KV 量化、GQA/MLA", week: "12.13" },
      { no: 9, title: "FlashAttention 与算子优化：「会算」不如「会搬」", week: "12.20" },
      { no: 10, title: "端侧 MoE：总参数很大、每次只算一点", week: "12.27" },
      { no: 11, title: "小模型是怎么炼成的：蒸馏、剪枝与数据配方", week: "2027.01.03" },
      { no: 12, title: "端云协同与模型路由：小大模型分工的艺术", week: "01.10" },
      { no: 13, title: "NPU 编译器：模型是怎么「翻译」给芯片的", week: "01.17" },
      { no: 14, title: "端侧多模态：视觉编码器上手机的难题", week: "01.24" },
      { no: 15, title: "端侧 Agent 运行时与安全（MCP、TEE）", week: "01.31" },
      { no: 16, title: "能效与评测：怎么科学衡量「端侧跑得好不好」", week: "02.07" }
    ],
    resources: [
      { group: "厂商官方博客", name: "Apple Machine Learning Research", type: "厂商研究博客", letter: "A",
        text: "AFM 系列技术报告、端侧训练与适配的一手资料。",
        url: "https://machinelearning.apple.com",
        intro: "苹果的官方机器学习研究博客，发表 Apple Intelligence 背后的基础模型（AFM 系列）技术报告、端侧优化的第一手细节，以及 ML 团队的论文解读。\n代表作：《Introducing Apple's On-Device and Server Foundation Models》（2024，首次公开 3B 端侧模型的架构与训练后优化）、《Updates to Apple's Foundation Models》（2025）与 AFM 3 第三代报告（2026）。\n适合谁：想了解工业界最强端侧模型如何炼成（后训练、蒸馏、适配器、评测方法）的工程师与研究者。文章全部免费、无需注册。" },
      { group: "厂商官方博客", name: "Qualcomm AI Hub & Blog", type: "厂商研究博客", letter: "Q",
        text: "数百个端侧优化模型一键部署到骁龙平台，量化、编译与异构计算的工程实践大全。",
        url: "https://aihub.qualcomm.com",
        intro: "高通官方的端侧 AI 开发者门户 + 研究博客：AI Hub 收录数百个已在骁龙平台优化（量化/编译/算子调优）的模型，可一键部署到真机；博客侧持续输出 NPU 架构、量化实践与端侧智能体（Agentic AI）的技术文章。\n看点：Hexagon NPU 的编程模型与最佳实践、Snapdragon Summit 后的模型支持更新、端侧 Stable Diffusion / LLM 的官方示例代码。\n适合谁：做安卓端侧部署、需要「模型-芯片」联合调优的移动端工程师。" },
      { group: "厂商官方博客", name: "Google DeepMind / Developers Blog", type: "厂商研究博客", letter: "G",
        text: "Gemini Nano、AICore 与 Android 端侧 AI 的官方进展；AICORE API 与 ML Kit 的端侧能力说明中心。",
        url: "https://blog.google/technology/ai/",
        intro: "Google 官方 AI 博客（DeepMind + Developers 合流），端侧相关内容集中在：Gemini Nano 与 Android AICore 的每次更新、ML Kit / MediaPipe 的端侧能力（Generative AI API 一行代码调用内置小模型）、以及 Gemma 开源系列的发布说明。\n看点：Gemma 系列开源模型的发布与变体（含面向端侧的轻量版）、Chrome / Android 内置 AI 能力路线图。\n适合谁：安卓生态开发者，以及跟踪「系统级内置模型」路线的从业者。" },
      { group: "厂商官方博客", name: "NVIDIA Technical Blog", type: "厂商技术博客", letter: "N",
        text: "Jetson 边缘平台、TensorRT 模型优化与 Isaac 机器人的官方一手工程文章。",
        url: "https://developer.nvidia.com/blog",
        intro: "NVIDIA 开发者技术博客（更新极勤，日均多篇），端侧相关集中在 Jetson 系列（Orin/Thor）的平台与模型部署文章、TensorRT / TensorRT-LLM 的推理优化实践、TAO 工具链与 Isaac 机器人边缘侧应用。\n看点：Jetson 新品与 JetPack 软件栈更新、开源模型在边缘设备上的官方部署指南。\n适合谁：做边缘盒子、机器人、智能摄像头方向，需要 GPU 边缘算力部署的工程师。文章量大，建议按 Jetson / TensorRT 关键词筛选阅读。" },
      { group: "厂商官方博客", name: "Microsoft DevBlogs · DirectX/DirectML", type: "厂商技术博客", letter: "M",
        text: "Windows AI 芯片路线的一手阵地：DirectML 在各家 NPU/GPU 上的端侧推理更新。",
        url: "https://devblogs.microsoft.com/directx/",
        intro: "微软 DevBlogs 的 DirectX 频道，Windows 端侧 AI 的底层通道——DirectML（DirectX 之上的机器学习推理层）与 Windows AI 平台的更新在此首发；Copilot+ PC 本地模型栈（ONNX Runtime + DirectML 执行提供方）的底层进展也常在此披露。\n看点：DirectML 新特性（NPU 支持范围、驱动级 AI 加速）、Windows AI 相关 API 演进。\n适合谁：做 Windows 平台（AI PC / Copilot+ PC）端侧推理与 NPU 适配的工程师。" },
      { group: "个人博客", name: "Tri Dao", type: "个人博客", letter: "T",
        text: "FlashAttention 作者，专注高效注意力与推理 Kernel；端侧推理框架大量复用他的工作。",
        url: "https://tridao.me",
        intro: "Tri Dao（普林斯顿，FlashAttention / FlashDecoding / Mamba 共同作者）的个人主页与博客，主题是高效深度学习：注意力变体、IO 感知的 Kernel 设计、长上下文推理优化。\n看点：FlashAttention 系列论文与博客讲解——端侧推理框架（llama.cpp、MLC 等）的注意力实现大量建立在他的工作之上；对理解「推理为什么快/慢」的底层逻辑极有价值。\n适合谁：做推理 Kernel 与模型架构优化的工程师与研究者。" },
      { group: "个人博客", name: "Simon Willison", type: "个人博客", letter: "S",
        text: "LLM 应用实践的一手笔记，工具调用、提示工程与安全议题跟踪，更新勤、观点实。",
        url: "https://simonwillison.net",
        intro: "Django 联合创始人 Simon Willison 的博客，近五年几乎每天更新 LLM 应用实践笔记：新模型发布的一手上手测评、工具调用（tool use）与提示工程实践、LLM 安全（提示注入等）议题跟踪。\n看点：每款重要模型发布当天他几乎都会给出实测；llm 命令行工具与 Datasette 生态的作者；对「本地/端侧运行模型」也有大量实操记录（Ollama/llama.cpp 场景）。\n适合谁：把 LLM 真正用进产品的工程师；想跟进模型生态变化但没时间刷推的人——他的博客就是高信噪比的过滤器。" },
      { group: "个人博客", name: "Sebastian Raschka", type: "个人博客 · AI工程Newsletter", letter: "R",
        text: "《Build a Large Language Model (From Scratch)》作者，LLM 架构与量化的第一线拆解，端侧工程师的进阶读物。",
        url: "https://magazine.sebastianraschka.com",
        intro: "威斯康星大学教授、《Build a Large Language Model (From Scratch)》作者，Newsletter《Ahead of AI》约半月一更（2026-09 实测持续更新中）。\n看点：LLM 架构演进长文拆解（KV 缓存共享、MoE、推理效率）、量化技术系列、本地 coding agent 实操——与端侧部署直接相关的主题密度很高；代码级讲解是其招牌。\n适合谁：想理解「模型为什么这么设计、怎么压得更小」底层逻辑的端侧工程师。" },
      { group: "个人博客", name: "Interconnects (Nathan Lambert)", type: "个人博客 · 开源模型Newsletter", letter: "L",
        text: "开源/开放权重模型生态的第一时间解读：Qwen、Gemma、Llama 每次发布都有结构化分析，端侧小模型的「上游水源」。",
        url: "https://www.interconnects.ai",
        intro: "Allen AI 前研究经理、RLHF 重要推动者 Nathan Lambert 的 Newsletter，周更（2026-09 实测每周多篇）。\n看点：开源权重模型（Qwen / Gemma / Llama / DeepSeek）发布的逐家对比、模型许可与开源政策分析、定期「Open Models Reading List」汇总——端侧小模型的源头动态多在这里第一时间出现。\n适合谁：需要判断「开源模型格局往哪走」的从业者；做端侧模型选型前的背景功课。" },
      { group: "中文媒体 · 公众号", name: "智东西", type: "中文媒体 · 微信公众号同名", letter: "智",
        text: "AI 产业一线媒体，AI 硬件发布会与芯片供应链深度报道的主力中文信源。",
        url: "https://www.zhidx.com",
        intro: "国内头部 AI 产业媒体（微信公众号同名推送，网站 RSS 直连已接入本站抓取池），强项在硬件与产业链：AI 手机、AI 眼镜等发布会的一手报道、芯片与供应链的深度稿件、创业公司与商业化动态。\n看点：国产 AI 硬件新品的报道常快于综合媒体，产业分析类长文质量稳定；AI 眼镜、机器人、智能座舱等垂直条线有专题整理。\n适合谁：需要产业侧视角（竞争格局、供应链、商业化）补充技术视角的从业者。" },
      { group: "中文媒体 · 公众号", name: "爱范儿", type: "中文媒体 · 微信公众号同名", letter: "爱",
        text: "消费科技媒体，AI 眼镜/耳机等新硬件的真机实测与体验报告密度最高。",
        url: "https://www.ifanr.com",
        intro: "老牌消费科技媒体（微信公众号同名，RSS 直连已接入本站抓取池），报道视角偏产品与体验：AI 眼镜、AI 耳机、AI 手机的新品真机上手与长测是其强项，发布会现场报道稳定。\n看点：新形态 AI 硬件的「实际可用性」评价（续航、佩戴、翻译效果实测）多源于此；旗下 APPSO 专注手机 AI 功能与效率工具体验。\n适合谁：关心端侧 AI 硬件「用起来怎么样」而不仅是参数的产品与市场同学。" },
      { group: "中文媒体 · 公众号", name: "量子位", type: "中文媒体 · 微信公众号同名", letter: "量",
        text: "AI 资讯与模型发布第一时间的中文报道，公众号与网站同步更新，追踪国内外端侧动态的高频信源。",
        url: "https://www.qbitai.com",
        intro: "国内头部 AI 资讯媒体之一（微信公众号同名推送），以快、覆盖全著称：海内外模型发布当天出中文报道，端侧方向常见 MiniCPM、Qwen 小模型、骁龙/天玑 NPU、AI 手机等选题。\n看点：模型发布快讯 + 榜单解读（Artificial Analysis 等指数的中文转述多引自此）、产品实测类稿件质量稳定。\n适合谁：需要每天 5 分钟扫一遍 AI 圈动态的从业者；官网可按标签检索历史文章。" },
      { group: "中文媒体 · 公众号", name: "36氪", type: "中文媒体 · 微信公众号同名", letter: "3",
        text: "科技产业报道，端侧 AI 的产业侧视角（融资、商业化、竞争格局）的主要来源之一。",
        url: "https://www.36kr.com",
        intro: "头部科技产业媒体（微信公众号同名），端侧相关内容偏商业视角：厂商竞争格局分析（如此前《「端侧AI战事」升级》系列）、创业公司融资、AI 手机/AI 硬件的产业链报道。\n看点：深度产业稿件 + 上市公司财报解读（瑞芯微/全志等端侧芯片股的财报分析多见于此）。\n适合谁：关心「端侧 AI 怎么赚钱、谁在投」的从业者与投资人；技术与产业视角与本站资讯板块互补。" },
      { group: "中文媒体 · 公众号", name: "电子工程专辑 EETimes China", type: "中文媒体 · 公众号同名", letter: "电",
        text: "半导体产业深度媒体，端侧芯片（瑞芯微 / 展锐 / 全志 / 海思）动态与供应链跟踪的首选中文信源。",
        url: "https://www.eet-china.com",
        intro: "老牌半导体产业媒体（微信公众号同名），强项在芯片层：SoC 架构解析、NPU 算力对比、供应链与工艺节点报道，国产端侧芯片厂商（瑞芯微、紫光展锐、全志、海思）的动态跟踪密度远高于泛科技媒体。\n看点：新品发布的技术拆解、工程师社区讨论、供应链数据。\n适合谁：需要看懂「端侧 AI 的算力从哪来」的硬件工程师与产业分析师。" },
      { group: "中文媒体 · 公众号", name: "IT之家", type: "中文媒体 · 微信公众号同名", letter: "I",
        text: "消费科技快讯，手机厂商端侧 AI 功能与新机动态的快速信源。",
        url: "https://www.ithome.com",
        intro: "国内更新最快的消费科技资讯站之一（微信公众号同名），手机厂商的端侧 AI 功能上线、系统更新（ColorOS/原系统/MagicOS 的 AI 特性）、新机曝光与发布第一手快讯多源于此。\n看点：更新频率极高、带官方配图；适合作为 RSS 订阅源做每日扫描。\n适合谁：关注「端侧 AI 功能今天上了什么新」的产品与运营同学。" },
      { group: "社区与平台", name: "Hugging Face Blog", type: "平台官方博客", letter: "H",
        text: "开源模型与端侧部署的一线实践：SmolLM 端侧小模型、量化工具链与新模型发布的第一手说明。",
        url: "https://huggingface.co/blog",
        intro: "Hugging Face 官方博客，开源生态的「发射台」：新模型与新功能的第一手发布说明、量化与推理优化的工程实践、以及 SmolLM 端侧小模型系列的设计文章。\n看点：SmolLM 端侧模型的发布与技术报告解读、transformers 生态的量化工具链（bitsandbytes / GPTQ / AWQ 集成）、与合作伙伴的手机/浏览器端侧落地案例。\n适合谁：所有做端侧模型选型与部署的工程师——配套的 Daily Papers 榜单也是发现社区热点论文的风向标。" },
      { group: "端侧工具链官方", name: "PyTorch Blog", type: "工具链官方博客", letter: "P",
        text: "ExecuTorch 端侧运行时与 torchao 量化的第一手发布说明与工程实践。",
        url: "https://pytorch.org/blog",
        intro: "PyTorch 官方博客（更新极勤），端侧相关集中在 ExecuTorch——PyTorch 官方的端侧部署运行时（模型导出、量化、委托到 CPU/DSP/NPU 后端）的版本说明与教程，以及 torchao 量化技术、iOS/Android 移动端官方示例。\n看点：ExecuTorch 新版本与后端委托（XNNPACK / CoreML / QNN 等）支持进展、模型压缩与量化的官方实践。\n适合谁：从 PyTorch 训练生态向移动/嵌入式部署模型的工程师——训练侧到端侧的最短官方路径。" },
      { group: "端侧工具链官方", name: "Ollama Blog", type: "工具链官方博客", letter: "O",
        text: "本地大模型运行时的版本动态与新模型支持说明，本地部署事实标准的风向标。",
        url: "https://ollama.com/blog",
        intro: "Ollama 官方博客。Ollama 把 llama.cpp 级的本地推理封装成「一条命令跑模型」的体验，是个人开发者本地跑大模型的事实标准（macOS/Linux/Windows 全平台）。\n看点：新版本的功能演进（多模态、工具调用、并发与上下文管理）与新模型上架说明——某端侧级模型首发可用常在这里最先出现。\n适合谁：在本地/私有环境部署开源模型的开发者与企业 IT；跟踪「本地大模型易用性」演进的产品经理。" },
      { group: "端侧工具链官方", name: "端侧工具链 Release 雷达", type: "Release 聚合 · 每日跟踪", letter: "R",
        text: "14 个核心端侧项目的官方版本发布动态：本地推理/量化、移动端运行时、CV 框架、离线语音。",
        url: "https://github.com/topics/on-device",
        intro: "聚合端侧开源工具链的官方 Release Notes：本地推理与量化（llama.cpp、Ollama、MLX）、移动端运行时（ExecuTorch、LiteRT、MediaPipe、coremltools）、推理格式与引擎（ONNX、ONNX Runtime、OpenVINO）、国产 CV 框架（ncnn、MNN）、离线语音（whisper.cpp、sherpa-onnx）。\n看点：重要版本的第一时间信号——新硬件后端支持、量化格式演进、新模型能力接入；其中 llama.cpp 为日更构建，日常小版本仅留痕、里程碑版本才进资讯板块。\n适合谁：想一眼看全「端侧工具链这周谁发了什么版」的工程师。" }
    ]
  }
};
