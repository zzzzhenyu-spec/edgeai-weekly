/* 自动生成: scripts/fetch_github.py (勿手改) · 端侧框架精选(curated, 星标实时) + 近120天高星新仓库(端侧相关,置顶除外) + 本周全站涨星Top10 */
window.GH_FRAMEWORKS = {
  "updated": "2026-12-21",
  "frameworks": [
    {
      "repo": "alibaba/MNN",
      "name": "MNN",
      "tags": [
        "推理引擎",
        "阿里"
      ],
      "one": "阿里轻量级端侧推理引擎，CV 与 LLM 通吃",
      "intro": "阿里开源的深度学习推理引擎，覆盖手机、嵌入式与 IoT 全场景，自带模型转换、量化与训练压缩工具链。\n端侧视角：既能跑传统 CV 模型也支持端侧大模型推理（MNN-LLM），安卓/iOS/离线场景一把梭，是国产端侧部署的头部选择。\n适合想在国内移动生态做本地推理的工程团队。",
      "url": "https://github.com/alibaba/MNN",
      "stars": 16822,
      "lang": "C++",
      "pushed": "2026-12-18",
      "updates": [
        {
          "v": "3.6.2",
          "d": "2026-10-29",
          "notes": [
            "MNN 3.6.2 版本发布说明",
            "发布日期: 2026年10月",
            "📦 安装: pip install mnn==3.6.2 ｜ PyPI"
          ]
        },
        {
          "v": "3.6.1",
          "d": "2026-07-23",
          "notes": [
            "3.6.1 正式版上线 PyPI（pip install mnn==3.6.1），3.6 系列稳定迭代",
            "GitHub Release 说明较简，工程动态以主干提交为主"
          ]
        }
      ]
    },
    {
      "repo": "Tencent/ncnn",
      "name": "ncnn",
      "tags": [
        "CV推理",
        "腾讯"
      ],
      "one": "手机端 CV 推理事实标准之一，无第三方依赖",
      "intro": "腾讯优图开源的手机端前向推理框架，零第三方依赖、包体小，CPU 指令级优化极深。\n端侧视角：移动端 CV 模型部署（检测/分割/超分）的老牌事实标准，与 MNN 同为国产端侧双雄；对 LLM 支持弱，定位偏传统 CV。\n适合对包体与 CPU 兼容性敏感的移动端 CV 项目。",
      "url": "https://github.com/Tencent/ncnn",
      "stars": 24220,
      "lang": "C++",
      "pushed": "2026-12-18",
      "updates": [
        {
          "v": "20261020",
          "d": "2026-10-20",
          "notes": [
            "编译版本，默认配置，android-ndk-r30，ohos-sdk-5.0.3，xcode 16.4，ubuntu-22.04，ubuntu-24.04，ubuntu-26.04…",
            "新增原生 batch 推理基础设施，Mat/VkMat、CPU/Vulkan 调度、C/Python 接口和 pnnx 转换同步扩展；Reshape 支持 batch 与普通维度之…",
            "Vulkan 后端新增 Convolution、ConvolutionDepthWise、InnerProduct、GEMM 的 int8 推理路径，配套 integer dot …"
          ]
        },
        {
          "v": "20260526",
          "d": "2026-05-26",
          "notes": [
            "预编译包更新：默认配置全平台构建——Android NDK r29、鸿蒙 SDK 5.0.3、Xcode 16.4、VS2015–2022、Ubuntu 22.04/24.04"
          ]
        }
      ]
    },
    {
      "repo": "Tencent/TNN",
      "name": "TNN",
      "tags": [
        "推理引擎",
        "腾讯"
      ],
      "one": "统一调度 CPU/GPU/NPU 的移动推理框架",
      "intro": "腾讯新一代推理框架，一套接口统一调用移动端 CPU、GPU 与 NPU，通过算子融合与半精度量化压延迟。\n端侧视角：承接 ncnn 之后的异构加速路线，是手机 NPU 时代国产部署的重要选项之一。\n适合需要在同一 App 内适配多档机型异构算力的团队。",
      "url": "https://github.com/Tencent/TNN",
      "stars": 4666,
      "lang": "C++",
      "pushed": "2025-05-09",
      "updates": [
        {
          "v": "v0.3.0",
          "d": "2021-04-26",
          "notes": [
            "最近一次正式 Release 较早（2021）：支持 Intel x86 与 NVIDIA GPU，补齐 LSTM/BERT 等 NLP 算子",
            "此后项目以主干维护为主，无新正式版号"
          ]
        }
      ]
    },
    {
      "repo": "PaddlePaddle/Paddle-Lite",
      "name": "Paddle Lite",
      "tags": [
        "推理引擎",
        "百度"
      ],
      "one": "飞桨端侧引擎，ARM/NPU 后端齐备",
      "intro": "百度飞桨的轻量化端侧推理引擎，支持 ARM CPU、Mali/Adreno GPU 与 NPU（含瑞芯微/华为等），配套 x2paddle 模型转换。\n端侧视角：飞桨体系模型的端侧出口，工业质检、移动端部署案例多；模型来自飞桨训练时链路最顺。\n适合已经在飞桨生态内的端侧落地项目。",
      "url": "https://github.com/PaddlePaddle/Paddle-Lite",
      "stars": 7293,
      "lang": "C++",
      "pushed": "2026-04-27",
      "updates": [
        {
          "v": "v2.14-rc",
          "d": "2024-07-19",
          "notes": [
            "适配 PaddleX 套件 4 场景、8 个 Paddle 3.0 beta 模型，端侧 Arm CPU 与 OpenCL GPU 可推理（PP-LCNet、MobileNetV3 等）",
            "此后以 v2.14 系列/nightly 为主，无新正式版号"
          ]
        },
        {
          "v": "v2.13-rc",
          "d": "2023-03-27",
          "notes": [
            "易用性提升: Windows、Linux、macOS 新增支持 Python 3.9/3.10，提供 x86 平台 Python 3.7/3.8/3.9/3.10 wheel 包，…",
            "性能优化：优化 Transformer 类模型在 Arm CPU 的性能，ERNIE 3.0-Medium，ERNIE 3.0-Mini，ERNIE 3.0-Micro，ERNIE…",
            "新硬件支持：MTK APU 新增支持 MT8188 芯片，适配 Picodet 与 TinyPose FP32 模型。"
          ]
        }
      ]
    },
    {
      "repo": "mindspore-ai/mindspore",
      "name": "MindSpore",
      "tags": [
        "全栈框架",
        "华为昇腾"
      ],
      "one": "华为昇思，Lite 子模块覆盖端侧与 NPU 亲和",
      "intro": "华为开源的深度学习框架，MindSpore Lite 子模块负责端侧推理，对麒麟 NPU 与昇腾硬件亲和最好。\n端侧视角：鸿蒙/麒麟设备上做本地推理的首选链路，训练-压缩-端侧部署一体化；小艺等系统级能力的工程底座之一。\n适合面向华为/鸿蒙生态的端侧 AI 团队。",
      "url": "https://github.com/mindspore-ai/mindspore",
      "stars": 4733,
      "lang": "C++",
      "pushed": "2026-12-21",
      "updates": []
    },
    {
      "repo": "google-ai-edge/LiteRT",
      "name": "LiteRT",
      "tags": [
        "端侧运行时",
        "谷歌"
      ],
      "one": "原 TensorFlow Lite，安卓端侧部署事实标准",
      "intro": "Google 的端侧推理运行时（原 TensorFlow Lite），支持 NNAPI/GPU/加速器委托，安卓装机量最大的端侧推理框架。\n端侧视角：安卓系统级 AI 能力（ML Kit、AICore 之外的自研路径）绕不开的基础设施；模型经 TFLite Converter 转换与量化。\n适合安卓端任何轻量级本地模型部署。",
      "url": "https://github.com/google-ai-edge/LiteRT",
      "stars": 3759,
      "lang": "C++",
      "pushed": "2026-12-21",
      "updates": [
        {
          "v": "v2.5.0",
          "d": "2026-12-17",
          "notes": [
            "v2.5.0（12-17）：桌面 SDK 包成型（ai-edge-litert-sdk-*），与本周谷歌联手英伟达/苹果/英特尔补三桌面加速后端相衔接"
          ]
        },
        {
          "v": "litert-quantizer-v0.13.0",
          "d": "2026-12-18",
          "notes": [
            "LiteRT Quantizer Release Notes: Version 0.13.0",
            "* Histogram calibration in Profiler based calibration mode: LiteRT Quantizer now supports …",
            "* Models without signatures: Calibration, quantization and validation now work on TFLite m…"
          ]
        }
      ]
    },
    {
      "repo": "pytorch/executorch",
      "name": "ExecuTorch",
      "tags": [
        "端侧运行时",
        "PyTorch"
      ],
      "one": "PyTorch 官方端侧运行时，torch.export 直达设备",
      "intro": "PyTorch 官方的端侧部署运行时：torch.export 导出模型，经 Ahead-of-Time 编译落到移动/嵌入式设备，与 Qualcomm QNN、Core ML 等后端委托打通。\n端侧视角：研究侧 PyTorch 模型「原样」上端侧的最短路径，量化与算子下沉持续演进。\n适合模型在 PyTorch 训练、要下到手机/可穿戴的团队。",
      "url": "https://github.com/pytorch/executorch",
      "stars": 5248,
      "lang": "Python",
      "pushed": "2026-12-21",
      "updates": [
        {
          "v": "v1.6.0",
          "d": "2026-11-12",
          "notes": [
            "v1.6.0（11-12）：NXP Neutron 生产就绪、TensorRT 后端 beta、LeRobot 策略上机"
          ]
        },
        {
          "v": "v1.5.1",
          "d": "2026-09-23",
          "notes": [
            "CMSIS-NN 升至 v8.0.0 并对齐 Arm runner 依赖；新增 get_thread_count() 公开 API"
          ]
        }
      ]
    },
    {
      "repo": "ml-explore/mlx",
      "name": "MLX",
      "tags": [
        "数组框架",
        "苹果"
      ],
      "one": "苹果官方 Apple silicon 本地推理框架",
      "intro": "苹果机器学习团队开源的数组计算框架与 LLM 推理栈，为统一内存架构设计，CPU/GPU 可混用同一块内存。\n端侧视角：Mac 本地大模型生态的事实基建之一（mlx-lm 之上长出 LM Studio 等产品），Apple silicon 跑大模型的「官方答案」。\n适合在 Mac 生态做本地推理与模型移植的工程师。",
      "url": "https://github.com/ml-explore/mlx",
      "stars": 29568,
      "lang": "C++",
      "pushed": "2026-12-20",
      "updates": [
        {
          "v": "v0.33.0",
          "d": "2026-12-18",
          "notes": [
            "v0.33.0（12-18）：JIT 编译器训练场景算子融合改进，自动微分路径更稳"
          ]
        },
        {
          "v": "v0.32.5",
          "d": "2026-11-25",
          "notes": [
            "* docs: Publishing a New Release by @zcbenz in https://github.com/ml-explore/mlx/pull/4691",
            "* Run update_bypass_list on push instead of pull_request by @zcbenz in https://github.com/…",
            "* Run the vector SDPA kernels at head_dim 256 on CUDA by @yanghaojin in https://github.com…"
          ]
        }
      ]
    },
    {
      "repo": "microsoft/onnxruntime",
      "name": "ONNX Runtime",
      "tags": [
        "推理引擎",
        "微软"
      ],
      "one": "跨平台推理引擎，端侧中间格式事实标准",
      "intro": "微软维护的高性能跨平台推理引擎，配合 ONNX 交换格式成为「各框架训练、统一部署」的中间层事实标准，提供 Mobile/Web/直连各 NPU 的执行提供者。\n端侧视角：模型跨端迁移（训练框架无关）的默认答案；Windows AI 与不少手机厂商部署链路里都有它。\n适合多框架来源模型、多目标平台的部署团队。",
      "url": "https://github.com/microsoft/onnxruntime",
      "stars": 236,
      "lang": "C++",
      "pushed": "2026-12-21",
      "updates": [
        {
          "v": "plugin-ep-webgpu/v0.6.0",
          "d": "2026-11-16",
          "notes": [
            "This release expands model and operator support, improves performance and numerical stabil…",
            "Model and operator support",
            "Added Or, Xor, Round, Sign, IsNaN, IsInf, Softsign, LpPool, and GlobalLpPool kernels. (336…"
          ]
        },
        {
          "v": "plugin-ep-cuda/v0.4.0",
          "d": "2026-11-14",
          "notes": [
            "This release brings CPU/GPU hybrid expert offloading, native GGUF/block-packed weight exec…",
            "INT2/INT3/INT4 and offline K-packed NVFP4 QMoE kernels, long-context and speculative-decod…",
            "reliability fixes to the ONNX Runtime CUDA Plugin EP. Highlights include session.moe.offlo…"
          ]
        }
      ]
    },
    {
      "repo": "openvinotoolkit/openvino",
      "name": "OpenVINO",
      "tags": [
        "推理引擎",
        "英特尔"
      ],
      "one": "Intel 端侧引擎，CPU/iGPU/NPU 一套 API",
      "intro": "Intel 的端侧推理与优化工具套件，一套 API 调度 x86 CPU、核显与 NPU，模型优化器负责转换与量化。\n端侧视角：AI PC（酷睿 Ultra NPU）与边缘盒子的官方路线，Windows/Linux 本地部署英特尔多核场景几乎默认选它。\n适合面向 AI PC 与 Intel 边缘硬件的应用。",
      "url": "https://github.com/openvinotoolkit/openvino",
      "stars": 13903,
      "lang": "C++",
      "pushed": "2026-12-21",
      "updates": [
        {
          "v": "2026.5.1",
          "d": "2026-12-09",
          "notes": [
            "2026.5.1（12-09）：CPU/GPU 预览 DFlash 2 投机解码——与 Meta Muse Glimmer 1.5 同款加速器进入 Intel 端侧栈"
          ]
        },
        {
          "v": "2026.5.0",
          "d": "2026-11-30",
          "notes": [
            "More Gen AI coverage and frameworks integrations to minimize code changes",
            "* New models supported:",
            "* MiniCPM5-2B, MiniCPM-V-4.7-1B, LFM3-1.7B, LFM3-VL-2B, MiniCPM-OCR-1.0"
          ]
        }
      ]
    },
    {
      "repo": "ggml-org/llama.cpp",
      "name": "llama.cpp",
      "tags": [
        "本地LLM",
        "GGUF"
      ],
      "one": "本地 LLM 推理事实标准，GGUF 量化生态源头",
      "intro": "Georgi Gerganov 发起的纯 C/C++ 大模型推理引擎，GGML/GGUF 量化格式的源头，CPU 也能跑大模型，日常小版本日更。\n端侧视角：本地大模型开源生态的地基——Ollama 等主流本地运行时底层都用它；新模型社区支持几乎第一时间到位。\n适合一切想离线跑 LLM 的设备与场景。",
      "url": "https://github.com/ggml-org/llama.cpp",
      "stars": 140021,
      "lang": "C++",
      "pushed": "2026-12-21",
      "updates": [
        {
          "v": "b13559",
          "d": "2026-12-20",
          "notes": [
            "model : add Quark (QuarkForCausalLM) (34041)",
            "* model : add Quark (QuarkForCausalLM)",
            "Quark is a 16-layer hybrid: 12 local layers that blend sliding-window"
          ]
        },
        {
          "v": "b13558",
          "d": "2026-12-20",
          "notes": [
            "opencl: perf optimization, int8 attention scores for head 512, shared score work at head 2…",
            "* opencl: int8 attention scores for head 512 in the coopmat flash-attention prefill",
            "Head 512 with f16 K/V (the global layers of gemma-4 E4B) stayed on the generic"
          ]
        }
      ]
    },
    {
      "repo": "apache/tvm",
      "name": "Apache TVM",
      "tags": [
        "编译器",
        "端侧部署"
      ],
      "one": "深度学习编译器，模型编译到各类端侧硬件",
      "intro": "Apache 顶级的深度学习编译器框架，把模型编译优化到 CPU/GPU/NPU 等各类硬件后端。\n端侧视角：编译器路线的端侧部署重镇——MLC LLM 即基于 TVM 把大模型编译上手机/浏览器；自动调优（auto-tuning）是它的独门能力。\n适合需要为新硬件/长尾硬件适配模型性能的团队。",
      "url": "https://github.com/apache/tvm",
      "stars": 13968,
      "lang": "Python",
      "pushed": "2026-12-21",
      "updates": [
        {
          "v": "v0.27.0.post1",
          "d": "2026-09-29",
          "notes": [
            "修复版：CUDA host bundling 支持低精度、tensor-map 与 cluster 内核"
          ]
        },
        {
          "v": "v0.27.0",
          "d": "2026-09-25",
          "notes": [
            "0.27 稳定版：TIR/CUDA 低精度与 tensor-map/cluster kernel 支持、Relax-ONNX Split initializer 修复（.post1 修 CUDA host bundling）"
          ]
        }
      ]
    },
    {
      "repo": "k2-fsa/sherpa-onnx",
      "name": "sherpa-onnx",
      "tags": [
        "离线语音",
        "Kaldi"
      ],
      "one": "端侧离线语音识别/合成框架",
      "intro": "Next-gen Kaldi 系的端侧语音框架，支持流式/离线 ASR、TTS、说话人识别，模型走 ONNX、无需联网服务。\n端侧视角：设备本地语音交互（眼镜/耳机/IoT）常用底座，跨安卓/iOS/Linux/嵌入式，配套模型生态完整。\n适合做离线语音助手与实时字幕类应用。",
      "url": "https://github.com/k2-fsa/sherpa-onnx",
      "stars": 16741,
      "lang": "C++",
      "pushed": "2026-12-20",
      "updates": [
        {
          "v": "mt-models",
          "d": "2026-12-17",
          "notes": [
            "mt-models（12-17）：VoxNexus-MT-0.6B 翻译模型 ONNX 化，端侧离线语音翻译再添一档"
          ]
        },
        {
          "v": "v2.0.4",
          "d": "2026-12-09",
          "notes": [
            "* Split bbpe hotwords only around CJK characters by @0z5a in https://github.com/k2-fsa/she…",
            "* Add ambivox to projects using sherpa-onnx by @whispem in https://github.com/k2-fsa/sherp…",
            "* Stop Supertonic TTS when the generation callback returns 0 by @XDcobra in https://github…"
          ]
        }
      ]
    },
    {
      "repo": "ggml-org/whisper.cpp",
      "name": "whisper.cpp",
      "tags": [
        "离线语音",
        "Whisper"
      ],
      "one": "Whisper 的 C/C++ 端侧移植，本地听写标配",
      "intro": "OpenAI Whisper 语音识别的纯 C/C++ 移植，量化后可在手机与笔记本上实时转写。\n端侧视角：本地听写/会议转写/字幕类应用的默认选择之一，与 llama.cpp 同社区同工程风格。\n适合一切需要离线语音转文字的端侧应用。",
      "url": "https://github.com/ggml-org/whisper.cpp",
      "stars": 56300,
      "lang": "C++",
      "pushed": "2026-12-11",
      "updates": [
        {
          "v": "v1.9.6",
          "d": "2026-11-23",
          "notes": [
            "例行版本更新：新版本已发布，更新日志自 v1.9.5 起；版本规则见 ggml-org 项目说明"
          ]
        },
        {
          "v": "v1.9.5",
          "d": "2026-10-06",
          "notes": [
            "维护版：ggml 同步升至 v0.26.0（nightly b5454）"
          ]
        }
      ]
    },
    {
      "repo": "google-ai-edge/mediapipe",
      "name": "MediaPipe",
      "tags": [
        "CV管线",
        "谷歌"
      ],
      "one": "谷歌端侧 CV/多模态管线框架",
      "intro": "Google 的跨平台端侧 ML 管线框架，内置人脸/手势/姿态等大量成品方案，图式编排（Graph）组装多模型流水线。\n端侧视角：安卓端 CV 能力（相机特效、手势交互）最常用的现成积木，也逐步接入 LLM/多模态任务。\n适合要快速集成成熟端侧 CV 能力的应用。",
      "url": "https://github.com/google-ai-edge/mediapipe",
      "stars": 38258,
      "lang": "C++",
      "pushed": "2026-12-18",
      "updates": [
        {
          "v": "v1.5.0",
          "d": "2026-12-18",
          "notes": [
            "v1.5.0（12-18）：BaseOptions::op_resolver 懒构造、裁剪未用 LiteRT 原生库，包体进一步瘦身"
          ]
        },
        {
          "v": "v1.4.0",
          "d": "2026-12-11",
          "notes": [
            "Remove unused drishti_framework_ios and buffer_convert dependencies from MediaPipe GPU and…",
            "Bazel changes",
            "Switch pffft Bazel http_archive from Bitbucket (410 Gone) to marton78/pffft v1.3.2 on GitH…"
          ]
        }
      ]
    },
    {
      "repo": "apple/coremltools",
      "name": "coremltools",
      "tags": [
        "工具链",
        "苹果"
      ],
      "one": "Core ML 模型转换与量化工具链",
      "intro": "苹果官方的 Core ML 模型转换/量化/优化工具，PyTorch 与 TF 模型经它变成 iOS 可用的 .mlmodel/mlpackage。\n端侧视角：iOS 端侧部署的必经之路——神经网络压缩（palettization/剪枝）与 ANE 适配都在这条链上。\n适合任何要把模型塞进 iPhone/iPad 的团队。",
      "url": "https://github.com/apple/coremltools",
      "stars": 5478,
      "lang": "Python",
      "pushed": "2026-09-30",
      "updates": [
        {
          "v": "9.0",
          "d": "2025-11-10",
          "notes": [
            "9.0 正式版：Python 3.13 支持、int8 输入输出、模型状态读写、iOS26/macOS26 部署目标"
          ]
        },
        {
          "v": "9.0b1",
          "d": "2025-07-28",
          "notes": [
            "最近 Release 为 2025 年 7 月的 9.0b1（模型 int8 输入输出、模型状态读写、iOS26 系列部署目标），此后以主干维护为主"
          ]
        }
      ]
    },
    {
      "repo": "airockchip/rknn-toolkit2",
      "name": "RKNN-Toolkit2",
      "tags": [
        "NPU工具链",
        "瑞芯微"
      ],
      "one": "瑞芯微 NPU 工具链，RK 系端侧盒子入口",
      "intro": "瑞芯微官方的 NPU 模型转换/量化/部署工具链，把 ONNX/PyTorch 模型编译为 RK3588/RK3576 等芯片的 NPU 指令。\n端侧视角：国产端侧开发板与盒子（AI 盒子、机器人、边缘小主机）跑本地模型的主流硬件入口之一。\n适合用 RK 系硬件做本地推理的极客与边缘设备团队。",
      "url": "https://github.com/airockchip/rknn-toolkit2",
      "stars": 3641,
      "lang": "C",
      "pushed": "2026-10-20",
      "updates": [
        {
          "v": "v2.5.0",
          "d": "2026-10-20",
          "notes": [
            "Update RKNN model encryption",
            "Support mini-runtime for RV1126B / RK3562 with mini_rknn model conversion",
            "Optimize CPU load for full runtime for multi-input/output models"
          ]
        },
        {
          "v": "v2.3.2",
          "d": "2025-04-09",
          "notes": [
            "最近公开 Release：RV1126B 平台支持、einsum/Norm 算子增强、自动混合精度；更新节奏随芯片 SDK 走"
          ]
        }
      ]
    },
    {
      "repo": "XiaoMi/mace",
      "name": "MACE",
      "tags": [
        "推理引擎",
        "小米"
      ],
      "one": "小米移动 AI 计算引擎，手机异构加速早期代表",
      "intro": "小米开源的移动端深度学习推理框架，针对手机 SoC 的 CPU/GPU/DSP 异构调度设计，早期端侧部署代表项目。\n端侧视角：手机厂商自研端侧框架开源的先行者，目前迭代节奏放缓，选型时更多作为参考实现。\n适合研究手机异构加速历史与老机型兼容场景。",
      "url": "https://github.com/XiaoMi/mace",
      "stars": 5051,
      "lang": "C++",
      "pushed": "2024-06-17",
      "updates": [
        {
          "v": "v1.1.1",
          "d": "2022-01-13",
          "notes": [
            "最近正式版为 2022 年（APU v4 ION buffer、Hexagon 库自动签名）——项目维护节奏已放缓，选型时注意"
          ]
        },
        {
          "v": "v1.0.4",
          "d": "2021-03-18",
          "notes": [
            "最近 Release 为 2021 年 3 月的 v1.0.4（MTK GPU 计算误差修复与预热优化），此后以主干维护为主"
          ]
        }
      ]
    }
  ]
};
window.GH_REPOS = {
  "updated": "2026-12-21",
  "repos": [
    {
      "name": "morluto/rea",
      "url": "https://github.com/morluto/rea",
      "stars": 505800,
      "desc": "Reverse engineer anything, Reimagine everything. RE anything from app behavior down to native binaries.   Discord:                  https://discord.gg/reatools",
      "lang": "TypeScript",
      "pushed": "2026-12-21",
      "pinned": true,
      "intro_cn": "通用逆向工程智能体：从应用与固件里「RE anything」——拆解、理解、再造。把过去人工啃二进制的活儿交给 agent 流水线，安全研究与移植复刻的双刃工具。"
    },
    {
      "name": "wangzan101/Mika",
      "url": "https://github.com/wangzan101/Mika",
      "stars": 11878,
      "desc": "An on-device AI agent for Android that operates apps and the web to get things done for you.",
      "lang": "Kotlin",
      "pushed": "2026-12-20",
      "intro_cn": "Android 端侧 AI agent：在手机上本地操作 App 与网页完成任务（发消息、下单、填表），无需云端——个人自动化从「脚本模拟点击」升级为「模型看屏幕办事」。"
    },
    {
      "name": "Edge0-AI/Edge0",
      "url": "https://github.com/Edge0-AI/Edge0",
      "stars": 11244,
      "desc": "Device-native foundation models: 145B on a laptop, 35B on a phone. Latent MoE, SSD-streamed weights, a router that predicts loads a step ahead. Mac, iPhone, Android, Windows.",
      "lang": "C++",
      "pushed": "2026-12-01",
      "intro_cn": "设备原生基座模型：145B 参数跑在笔记本上、35B 跑在手机上——Latent MoE 架构、权重从 SSD 流式加载、提前一步预测负载的路由，覆盖 Mac、iPhone、Android、Windows，是端侧大模型工程路线的高星新项目。"
    },
    {
      "name": "jesdga95/basalt",
      "url": "https://github.com/jesdga95/basalt",
      "stars": 8920,
      "desc": "Local inference engine optimized for NVIDIA Blackwell",
      "lang": "C++",
      "pushed": "2026-12-21",
      "intro_cn": "为 NVIDIA Blackwell 架构优化的本地推理引擎：吃满新显卡张量 core 的极简推理栈，RTX 50 系本地跑模型的性能向选择。"
    },
    {
      "name": "51bodila/all-uncensored-ai",
      "url": "https://github.com/51bodila/all-uncensored-ai",
      "stars": 8271,
      "desc": "Your own uncensored AI on your computer or phone. One command checks your device, picks the best ranked model, installs and tunes it in Ollama. Free, offline, private.",
      "lang": "Python",
      "pushed": "2026-12-18",
      "intro_cn": "本地无内容过滤 AI 一键部署清单：一条命令检查硬件并装好模型与运行时，电脑手机均可——「数据不出门」与「内容不受限」两个诉求的同源项目。"
    },
    {
      "name": "ARahim3/DigUp",
      "url": "https://github.com/ARahim3/DigUp",
      "stars": 7104,
      "desc": "Search your computer by what's in your files: photos, PDFs, documents, recordings, videos and code. On-device on Mac, Windows and Linux, built on Google DeepMind's EmbeddingGemma 2.",
      "lang": "Swift",
      "pushed": "2026-10-26",
      "intro_cn": "按内容搜本机文件：照片、PDF、文档、表格用语义检索直达——本地多模态索引替代文件名式翻找，端侧 RAG 的日用形态。"
    },
    {
      "name": "simplexai-labs/linger",
      "url": "https://github.com/simplexai-labs/linger",
      "stars": 7053,
      "desc": "Linger is An Open-Source Personal Agent That Runs Fully on Your PC.  We aim to break Big Tech’s grip on AI by bringing powerful local AI to everyday computers through efficient model–harness co-design, so everyone can run their own.",
      "lang": "TypeScript",
      "pushed": "2026-12-21",
      "intro_cn": "完全跑在 PC 上的开源个人 agent：日程、邮件、文件、浏览器一站式代管，全程离线可审计——「个人智能体」赛道的又一个社区样本。"
    },
    {
      "name": "incoai/splash",
      "url": "https://github.com/incoai/splash",
      "stars": 4619,
      "desc": "A local inference engine for Apple silicon, built around the model.",
      "lang": "C++",
      "pushed": "2026-12-20",
      "intro_cn": "Apple silicon 专用本地推理引擎：围绕模型而非硬件抽象层设计，Mac 上跑 LLM 的轻量新选项。"
    },
    {
      "name": "mw00/project-maya",
      "url": "https://github.com/mw00/project-maya",
      "stars": 4324,
      "desc": "Run GLM-5.3 (744B), DeepSeek-V4.1-Flash-1214 (748B), Inkling 2 Small (594B), MiniMax-M3.1-Flash (428B), GLM-5.3-Flash (321B), Hy4-Flash (220B), Ling-3.2-air (128B), Mistral 5 Nano (95B), Qwen4-35B-A3B (35B) and Inkling 2 Mini (26B) on your own GPUs - from 8 GB of VRAM, NVIDIA, AMD and Intel Arc, one dashboard, OpenAI- and Anthropic-compatible API.",
      "lang": "C++",
      "pushed": "2026-12-21",
      "intro_cn": "一张消费级显卡跑百亿亿级开源模型（GLM-5.3 744B、DeepSeek V4.1 Flash 748B、Inkling 2 Small 等）：分层卸载+量化组合拳，把「数据中心模型」搬进书房的工程实验。"
    },
    {
      "name": "iamajmeena/neonclipping",
      "url": "https://github.com/iamajmeena/neonclipping",
      "stars": 3721,
      "desc": "Paste a link, get captioned 9:16 clips in ~2 min. Free, local, open-source clipping engine (audio-first, YouTube captions, local LLM).",
      "lang": "Python",
      "pushed": "2026-12-06",
      "intro_cn": "贴链接出带字幕竖屏短视频，约 2 分钟一条：免费、本地、开源——本地多模态流水线（理解→剪辑→排版）的完整示范。"
    },
    {
      "name": "timoncool/YuE2-Studio",
      "url": "https://github.com/timoncool/YuE2-Studio",
      "stars": 3204,
      "desc": "Local AI song generator with an editable score — YuE2 on your GPU: full songs with vocals, sheet music, covers, exact replay. Native Windows app, no Python, installer with auto-update.",
      "lang": "TypeScript",
      "pushed": "2026-12-20",
      "intro_cn": "本地 AI 歌曲生成工作站：可编辑曲谱、GPU 全流程——YuE2 词曲演唱一体模型的生产力外壳。"
    },
    {
      "name": "simplexai-labs/PolyStrata",
      "url": "https://github.com/simplexai-labs/PolyStrata",
      "stars": 2992,
      "desc": "Run large AI models on your own PC: Qwen3.8-Flash-Next on Strata's engine, and GLM 5.3 Flash, DeepSeek V4 Flash, LFM2.5, Qwen3.6, Ornith 1.5, Gemma 4, Tiel Coder and MiniCPM-V on a second engine written for PolyStrata. One-click install for Windows and Linux, OpenAI/Anthropic API on localhost.",
      "lang": "C++",
      "pushed": "2026-12-20",
      "intro_cn": "在自己 PC 上跑大模型：基于 Strata 引擎跑 Qwen3.8-Flash-Next 等 MoE 模型，12GB 显存+大内存即可——分层卸载路线的封装产品化。"
    },
    {
      "name": "leemysw/yovoice",
      "url": "https://github.com/leemysw/yovoice",
      "stars": 2604,
      "desc": "Open-source local AI audio & music studio for macOS & Windows. TTS, voice cloning, songs with lyrics, and multi-track scores — 100% offline, zero API fees.",
      "lang": "TypeScript",
      "pushed": "2026-12-19",
      "intro_cn": "macOS/Windows 本地 AI 音频与音乐工作室：录音、编曲、生成一体，零云端依赖。"
    }
  ]
};
window.GH_TRENDING = {
  "updated": "2026-12-21",
  "mode": "weekly",
  "repos": [
    {
      "name": "stablyai/orca",
      "url": "https://github.com/stablyai/orca",
      "stars": 199625,
      "weekly": 16078,
      "desc": "Orca lets you run a fleet of bots with your own subscription (e.g. Claude Code, Grok, Agy, Codex). Available o",
      "lang": "TypeScript"
    },
    {
      "name": "morluto/rea",
      "url": "https://github.com/morluto/rea",
      "stars": 505799,
      "weekly": 6087,
      "desc": "Reverse engineer anything, Reimagine everything. RE anything from app behavior down to native binaries.   Disc",
      "lang": "TypeScript"
    },
    {
      "name": "DietrichGebert/ponytail",
      "url": "https://github.com/DietrichGebert/ponytail",
      "stars": 217290,
      "weekly": 3999,
      "desc": "Makes your AI agent think like the laziest senior dev in the room. The best code is the code you never wrote.",
      "lang": "JavaScript"
    },
    {
      "name": "debpalash/VoiceStudio",
      "url": "https://github.com/debpalash/VoiceStudio",
      "stars": 131756,
      "weekly": 3742,
      "desc": "VoiceStudio is the open-source, fully-local ElevenLabs alternative — voice cloning, voice design, video dubbin",
      "lang": "Python"
    },
    {
      "name": "obra/superpowers",
      "url": "https://github.com/obra/superpowers",
      "stars": 341391,
      "weekly": 3446,
      "desc": "An agentic skills framework & software development methodology that works.",
      "lang": "Shell"
    },
    {
      "name": "affaan-m/ECC",
      "url": "https://github.com/affaan-m/ECC",
      "stars": 325826,
      "weekly": 2830,
      "desc": "The agent harness performance optimization system. Skills, instincts, memory, security, and research-first dev",
      "lang": "JavaScript"
    },
    {
      "name": "deepseek-ai/deepseek-harness",
      "url": "https://github.com/deepseek-ai/deepseek-harness",
      "stars": 298033,
      "weekly": 2823,
      "desc": "DeepSeek Harness: Everything is a Plugin.",
      "lang": "TypeScript"
    },
    {
      "name": "NousResearch/hermes-agent",
      "url": "https://github.com/NousResearch/hermes-agent",
      "stars": 274934,
      "weekly": 2538,
      "desc": "The agent that grows with you",
      "lang": "Python"
    },
    {
      "name": "Leonxlnx/taste-skill",
      "url": "https://github.com/Leonxlnx/taste-skill",
      "stars": 131747,
      "weekly": 2388,
      "desc": "Agent skills that give coding agents taste: art direction, reference images and a browser check instead of gen",
      "lang": "JavaScript"
    },
    {
      "name": "pbakaus/impeccable",
      "url": "https://github.com/pbakaus/impeccable",
      "stars": 128963,
      "weekly": 2348,
      "desc": "The design vocabulary for your coding agent. Steer with polish and bolder, review with critique and audit, cat",
      "lang": "Rust"
    }
  ],
  "baseline": "2026-12-15"
};
