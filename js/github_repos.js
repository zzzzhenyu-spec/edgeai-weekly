/* 自动生成: scripts/fetch_github.py (勿手改) · 端侧框架精选(curated, 星标实时) + 近120天高星新仓库(端侧相关,置顶除外) + 本周全站涨星Top10 */
window.GH_FRAMEWORKS = {
  "updated": "2026-12-20",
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
      "stars": 16820,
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
      "stars": 24218,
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
      "stars": 4730,
      "lang": "C++",
      "pushed": "2026-12-18",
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
      "stars": 3751,
      "lang": "C++",
      "pushed": "2026-12-20",
      "updates": [
        {
          "v": "v2.5.0",
          "d": "2026-12-17",
          "notes": [
            "LiteRT Release Notes: Version 2.5.0",
            "Release and packing",
            "* Desktop package: ai-edge-litert-sdk-nvidia and qwen4 support: Introducing ai-edge-litert…"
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
      "stars": 5245,
      "lang": "Python",
      "pushed": "2026-12-20",
      "updates": [
        {
          "v": "v1.6.0",
          "d": "2026-11-12",
          "notes": [
            "* NXP Neutron is production-ready.",
            "* TensorRT backend in beta.",
            "* Robotics: LeRobot policies such as SmolVLA and pi0 now run correctly on CUDA, MLX, OpenV…"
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
      "stars": 29549,
      "lang": "C++",
      "pushed": "2026-12-20",
      "updates": [
        {
          "v": "v0.33.0",
          "d": "2026-12-18",
          "notes": [
            "Improved ops fusion in JIT compiler for training (https://github.com/ml-explore/mlx/pull/4…",
            "Automatic checkpointing in JIT compiler with MLX_COMPILE_RECOMPUTE=1 (https://github.com/m…",
            "Int8 NAX path for quantized matmul with MLX_ENABLE_INT8_QMM=1 (https://github.com/ml-explo…"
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
      "stars": 228,
      "lang": "C++",
      "pushed": "2026-12-20",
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
      "stars": 13901,
      "lang": "C++",
      "pushed": "2026-12-19",
      "updates": [
        {
          "v": "2026.5.1",
          "d": "2026-12-09",
          "notes": [
            "Preview: Added DFlash 2 speculative decoding on CPU and GPU",
            "Fixed issues:",
            "* 197788- fixed slow performance of llama-3.2-3b-instruct model in INT4 weights on NPU dev…"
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
      "stars": 139908,
      "lang": "C++",
      "pushed": "2026-12-20",
      "updates": [
        {
          "v": "b13526",
          "d": "2026-12-19",
          "notes": [
            "CUDA: group the Q heads for the indexed bias in the mma FA kernel on Turing and newer (339…",
            "* CUDA: group the Q heads for the indexed bias in the mma FA kernel on Turing and newer",
            "* CUDA: wrap padded Q heads with fastmodulo instead of copying the bias and sinks"
          ]
        },
        {
          "v": "b13525",
          "d": "2026-12-19",
          "notes": [
            "ggml : fix 1 + erf cancellation in the exact GELU (35117)",
            "* ggml : fix 1 + erf cancellation in the exact GELU",
            "Assisted-by: Claude Opus 5"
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
      "stars": 13967,
      "lang": "Python",
      "pushed": "2026-12-13",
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
      "stars": 16726,
      "lang": "C++",
      "pushed": "2026-12-20",
      "updates": [
        {
          "v": "mt-models",
          "d": "2026-12-17",
          "notes": [
            "VoxNexus MT 0.6B ONNX models",
            "This release contains ONNX conversions of VoxNexus-MT-0.6B, including FP32, INT8, and INT4…",
            "The model weights and tokenizer are not licensed under the Apache-2.0 license of sherpa-on…"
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
      "stars": 56275,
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
      "stars": 38244,
      "lang": "C++",
      "pushed": "2026-12-18",
      "updates": [
        {
          "v": "v1.5.0",
          "d": "2026-12-18",
          "notes": [
            "Lazily construct BaseOptions::op_resolver and prune unused native LiteRT and mediapipe::Im…",
            "Framework and core calculator improvements",
            "Support encoded audio bytes and sample-rate-aware PCM in C++ and C UniversalEmbedder."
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
      "stars": 5476,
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
      "stars": 3638,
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
      "stars": 5052,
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
  "updated": "2026-12-20",
  "repos": [
    {
      "name": "morluto/rea",
      "url": "https://github.com/morluto/rea",
      "stars": 504906,
      "desc": "Reverse engineer anything, Reimagine everything. RE anything from app behavior down to native binaries.   Discord:                  https://discord.gg/reatools",
      "lang": "TypeScript",
      "pushed": "2026-12-20",
      "pinned": true,
      "intro_cn": "用智能体做逆向工程：从 App 行为到原生二进制都能自动分析，接入 Ghidra 等反编译器与 MCP 协议——安全研究 × AI Agent 的爆款（编辑置顶：创建于 2026-04，超出 120 天新建窗口故不在搜索榜内）。"
    },
    {
      "name": "wangzan101/Mika",
      "url": "https://github.com/wangzan101/Mika",
      "stars": 11781,
      "desc": "An on-device AI agent for Android that operates apps and the web to get things done for you.",
      "lang": "Kotlin",
      "pushed": "2026-12-19",
      "intro_cn": "安卓端侧 AI 智能体：在手机本地运行，自动操作 App 与网页替你把事办成——on-device Agent（端侧推理 + 界面操作）方向的爆款。"
    },
    {
      "name": "Edge0-AI/Edge0",
      "url": "https://github.com/Edge0-AI/Edge0",
      "stars": 11064,
      "desc": "Device-native foundation models: 145B on a laptop, 35B on a phone. Latent MoE, SSD-streamed weights, a router that predicts loads a step ahead. Mac, iPhone, Android, Windows.",
      "lang": "C++",
      "pushed": "2026-12-01",
      "intro_cn": "设备原生基座模型：145B 参数跑在笔记本上、35B 跑在手机上——Latent MoE 架构、权重从 SSD 流式加载、提前一步预测负载的路由，覆盖 Mac、iPhone、Android、Windows，是端侧大模型工程路线的高星新项目。"
    },
    {
      "name": "jesdga95/basalt",
      "url": "https://github.com/jesdga95/basalt",
      "stars": 8671,
      "desc": "Local inference engine optimized for NVIDIA Blackwell",
      "lang": "C++",
      "pushed": "2026-12-20",
      "intro_cn": "针对 NVIDIA Blackwell 架构优化的本地推理引擎（C++）——本地大模型推理的新引擎之一；仓库描述与 topics 较简，细节以其 README 为准。"
    },
    {
      "name": "51bodila/all-uncensored-ai",
      "url": "https://github.com/51bodila/all-uncensored-ai",
      "stars": 8159,
      "desc": "Your own uncensored AI on your computer or phone. One command checks your device, picks the best ranked model, installs and tunes it in Ollama. Free, offline, private.",
      "lang": "Python",
      "pushed": "2026-12-18",
      "intro_cn": ""
    },
    {
      "name": "ARahim3/DigUp",
      "url": "https://github.com/ARahim3/DigUp",
      "stars": 7078,
      "desc": "Search your computer by what's in your files: photos, PDFs, documents, recordings, videos and code. On-device on Mac, Windows and Linux, built on Google DeepMind's EmbeddingGemma 2.",
      "lang": "Swift",
      "pushed": "2026-10-26",
      "intro_cn": "按「内容是什么」搜索本机文件：照片、PDF、文档、录音、视频、代码都能搜；基于谷歌 DeepMind 的 EmbeddingGemma 2 嵌入模型（底层 llama.cpp），在 Mac、Windows、Linux 上端侧运行——数据不出设备的本地语义搜索。"
    },
    {
      "name": "simplexai-labs/linger",
      "url": "https://github.com/simplexai-labs/linger",
      "stars": 7027,
      "desc": "Linger is An Open-Source Personal Agent That Runs Fully on Your PC.  We aim to break Big Tech’s grip on AI by bringing powerful local AI to everyday computers through efficient model–harness co-design, so everyone can run their own.",
      "lang": "TypeScript",
      "pushed": "2026-12-20",
      "intro_cn": "完全跑在你自己 PC 上的开源个人智能体：靠「模型 × 智能体框架」协同设计，把强大的本地 AI 带进普通电脑，让人人都能自建——不依赖云端大模型的本地 Agent 路线。"
    },
    {
      "name": "incoai/splash",
      "url": "https://github.com/incoai/splash",
      "stars": 4514,
      "desc": "A local inference engine for Apple silicon, built around the model.",
      "lang": "C++",
      "pushed": "2026-12-20",
      "intro_cn": "面向 Apple silicon 的本地推理引擎，围绕模型本身设计（topics 标注 Metal 与投机解码）——Mac 本地大模型推理生态的新选手。"
    },
    {
      "name": "mw00/project-maya",
      "url": "https://github.com/mw00/project-maya",
      "stars": 4278,
      "desc": "Run GLM-5.3 (744B), DeepSeek-V4.1-Flash-1214 (748B), Inkling 2 Small (594B), MiniMax-M3.1-Flash (428B), GLM-5.3-Flash (321B), Hy4-Flash (220B), Ling-3.2-air (128B), Mistral 5 Nano (95B), Qwen4-35B-A3B (35B) and Inkling 2 Mini (26B) on your own GPUs - from 8 GB of VRAM, NVIDIA, AMD and Intel Arc, one dashboard, OpenAI- and Anthropic-compatible API.",
      "lang": "C++",
      "pushed": "2026-12-20",
      "intro_cn": "在自己的 GPU 上跑 GLM-5.3（744B）、DeepSeek-V4.1-Flash（748B）、MiniMax-M3.1-Flash（428B）等千亿级模型：8 GB 显存起步，NVIDIA 与 AMD 都支持，一个面板管理并提供 OpenAI / Anthropic 兼容接口——本地推理跑超大 MoE 模型的代表项目。"
    },
    {
      "name": "iamajmeena/neonclipping",
      "url": "https://github.com/iamajmeena/neonclipping",
      "stars": 3702,
      "desc": "Paste a link, get captioned 9:16 clips in ~2 min. Free, local, open-source clipping engine (audio-first, YouTube captions, local LLM).",
      "lang": "Python",
      "pushed": "2026-12-06",
      "intro_cn": "粘贴一个链接，约 2 分钟出带字幕的 9:16 竖屏切片：免费、开源、全程本地——音频优先、支持 YouTube 字幕，并用本地 LLM（topics 标 faster-whisper / Ollama），PC 本地推理的内容生产工具。"
    },
    {
      "name": "timoncool/YuE2-Studio",
      "url": "https://github.com/timoncool/YuE2-Studio",
      "stars": 3178,
      "desc": "Local AI song generator with an editable score — YuE2 on your GPU: full songs with vocals, sheet music, covers, exact replay. Native Windows app, no Python, installer with auto-update.",
      "lang": "TypeScript",
      "pushed": "2026-12-19",
      "intro_cn": "本地 AI 写歌工具：YuE2 模型跑在你自己的 GPU 上，生成带人声的完整歌曲、可编辑乐谱与翻唱，并可精确复现；Windows 原生应用、免装 Python、安装包自带自动更新——本地推理落地消费级应用的例子。"
    },
    {
      "name": "simplexai-labs/PolyStrata",
      "url": "https://github.com/simplexai-labs/PolyStrata",
      "stars": 2941,
      "desc": "Run large AI models on your own PC: Qwen3.8-Flash-Next on Strata's engine, and GLM 5.3 Flash, DeepSeek V4 Flash, LFM2.5, Qwen3.6, Ornith 1.5, Gemma 4, Tiel Coder and MiniCPM-V on a second engine written for PolyStrata. One-click install for Windows and Linux, OpenAI/Anthropic API on localhost.",
      "lang": "C++",
      "pushed": "2026-12-19",
      "intro_cn": "在自己的 PC 上跑大模型：Qwen3.8-Flash-Next 走 Strata 引擎，GLM 5.3 Flash、DeepSeek V4 Flash、Gemma 4、MiniCPM-V 等走另一套自研引擎；Windows / Linux 一键安装，本地提供 OpenAI / Anthropic 兼容接口。"
    },
    {
      "name": "leemysw/yovoice",
      "url": "https://github.com/leemysw/yovoice",
      "stars": 2599,
      "desc": "Open-source local AI audio & music studio for macOS & Windows. TTS, voice cloning, songs with lyrics, and multi-track scores — 100% offline, zero API fees.",
      "lang": "TypeScript",
      "pushed": "2026-12-19",
      "intro_cn": "macOS / Windows 上的开源本地 AI 音频与音乐工作室：语音合成、声音克隆、带歌词的歌曲、多轨乐谱，100% 离线、零 API 费用——端侧语音与音乐生成的一体化桌面应用。"
    }
  ]
};
window.GH_TRENDING = {
  "updated": "2026-12-20",
  "mode": "weekly",
  "repos": [
    {
      "name": "stablyai/orca",
      "url": "https://github.com/stablyai/orca",
      "stars": 197033,
      "weekly": 16621,
      "desc": "Orca lets you run a fleet of bots with your own subscription (e.g. Claude Code, Grok, Agy, Codex). Available o",
      "lang": "TypeScript"
    },
    {
      "name": "morluto/rea",
      "url": "https://github.com/morluto/rea",
      "stars": 504906,
      "weekly": 6319,
      "desc": "Reverse engineer anything, Reimagine everything. RE anything from app behavior down to native binaries.   Disc",
      "lang": "TypeScript"
    },
    {
      "name": "DietrichGebert/ponytail",
      "url": "https://github.com/DietrichGebert/ponytail",
      "stars": 216732,
      "weekly": 4490,
      "desc": "Makes your AI agent think like the laziest senior dev in the room. The best code is the code you never wrote.",
      "lang": "JavaScript"
    },
    {
      "name": "obra/superpowers",
      "url": "https://github.com/obra/superpowers",
      "stars": 340951,
      "weekly": 3536,
      "desc": "An agentic skills framework & software development methodology that works.",
      "lang": "Shell"
    },
    {
      "name": "debpalash/VoiceStudio",
      "url": "https://github.com/debpalash/VoiceStudio",
      "stars": 130535,
      "weekly": 3352,
      "desc": "VoiceStudio is the open-source, fully-local ElevenLabs alternative — voice cloning, voice design, video dubbin",
      "lang": "Python"
    },
    {
      "name": "deepseek-ai/deepseek-harness",
      "url": "https://github.com/deepseek-ai/deepseek-harness",
      "stars": 297656,
      "weekly": 3075,
      "desc": "DeepSeek Harness: Everything is a Plugin.",
      "lang": "TypeScript"
    },
    {
      "name": "NousResearch/hermes-agent",
      "url": "https://github.com/NousResearch/hermes-agent",
      "stars": 274632,
      "weekly": 2879,
      "desc": "The agent that grows with you",
      "lang": "Python"
    },
    {
      "name": "affaan-m/ECC",
      "url": "https://github.com/affaan-m/ECC",
      "stars": 325217,
      "weekly": 2710,
      "desc": "The agent harness performance optimization system. Skills, instincts, memory, security, and research-first dev",
      "lang": "JavaScript"
    },
    {
      "name": "Leonxlnx/taste-skill",
      "url": "https://github.com/Leonxlnx/taste-skill",
      "stars": 131402,
      "weekly": 2382,
      "desc": "Agent skills that give coding agents taste: art direction, reference images and a browser check instead of gen",
      "lang": "JavaScript"
    },
    {
      "name": "pbakaus/impeccable",
      "url": "https://github.com/pbakaus/impeccable",
      "stars": 128582,
      "weekly": 2369,
      "desc": "The design vocabulary for your coding agent. Steer with polish and bolder, review with critique and audit, cat",
      "lang": "Rust"
    }
  ],
  "baseline": "2026-12-14"
};
