export type SiteLocale = "en" | "zh";

export interface DemoCue {
  id: number;
  time: string;
  secs: number;
  original: string;
  translation: string;
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
    htmlLang: "en" | "zh-CN";
  };
  nav: {
    workflow: string;
    features: string;
    architecture: string;
    download: string;
    github: string;
    switchLangLabel: string;
    switchLangHref: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    downloadMac: string;
    downloadWin: string;
    downloadGeneric: string;
    viewGithub: string;
    specs: string[];
    demoHint: string;
  };
  demo: {
    libraryTitle: string;
    videoTitle: string;
    videoMeta: string;
    tabSubtitles: string;
    tabSummary: string;
    transcribe: string;
    translate: string;
    export: string;
    subtitleSize: string;
    hidePanel: string;
    showPanel: string;
    copySummary: string;
    copied: string;
    cues: DemoCue[];
    summaryTitle: string;
    summaryBullets: string[];
    summaryHighlights: { time: string; text: string }[];
  };
  workflow: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: {
      num: string;
      title: string;
      desc: string;
      tag: string;
    }[];
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: {
      id: string;
      title: string;
      desc: string;
      meta: string;
    }[];
  };
  providers: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cloudLabel: string;
    localLabel: string;
  };
  architecture: {
    eyebrow: string;
    title: string;
    subtitle: string;
    metrics: { value: string; label: string; detail: string }[];
    folderTreeTitle: string;
    folderTreeCaption: string;
  };
  download: {
    eyebrow: string;
    title: string;
    subtitle: string;
    macTitle: string;
    macDesc: string;
    macBtn: string;
    winTitle: string;
    winDesc: string;
    winBtn: string;
    allReleases: string;
    faqTitle: string;
    faqs: { q: string; a: string }[];
  };
  footer: {
    tagline: string;
    releases: string;
    issues: string;
    license: string;
  };
}

export const CONTENT: Record<SiteLocale, SiteContent> = {
  en: {
    meta: {
      title: "Subra — Native Video Library, Offline Whisper & AI Bilingual Subtitles",
      description:
        "Download videos from YouTube & X, transcribe offline with local Whisper + Metal GPU, and translate bilingual subtitles with 20+ AI providers. Built natively with Rust.",
      htmlLang: "en",
    },
    nav: {
      workflow: "Workflow",
      features: "Features",
      architecture: "Privacy & Speed",
      download: "Download",
      github: "GitHub",
      switchLangLabel: "中文",
      switchLangHref: "/zh/",
    },
    hero: {
      badge: "Native Rust Desktop App · macOS & Windows",
      titleLine1: "Your local video library,",
      titleLine2: "with offline Whisper & AI subtitles.",
      subtitle:
        "Import local videos or download from YouTube & X via yt-dlp. Transcribe completely offline on your GPU, translate line-by-line with 20+ AI models, and watch with cinema-grade bilingual subtitles.",
      downloadMac: "Download for macOS",
      downloadWin: "Download for Windows",
      downloadGeneric: "Download Subra",
      viewGithub: "Star on GitHub",
      specs: [
        "~15 MB Native Binary (Not Electron)",
        "100% Local Whisper + Metal GPU",
        "Plain-Folder Library · Zero Lock-in",
      ],
      demoHint: "Try it live — click cues, resize subtitles (A- / A+), toggle panels, or inspect AI Summary",
    },
    demo: {
      libraryTitle: "Subra Library",
      videoTitle: "Building Fast Native Desktop Apps with Rust",
      videoMeta: "1920×1080 · 14:28 · 184 MB",
      tabSubtitles: "Subtitles (5)",
      tabSummary: "AI Summary",
      transcribe: "Transcribe",
      translate: "Translate",
      export: "Export",
      subtitleSize: "Subtitle Size",
      hidePanel: "Hide Panel",
      showPanel: "Subtitles & AI",
      copySummary: "Copy",
      copied: "Copied",
      cues: [
        {
          id: 0,
          time: "00:12",
          secs: 12,
          original: "Most video tools force you to upload gigabytes to the cloud just to get subtitles.",
          translation: "大多数视频工具都会迫使你把几个 GB 的视频上传到云端，只为了生成字幕。",
        },
        {
          id: 1,
          time: "00:18",
          secs: 18,
          original: "With local Whisper running on Apple Metal, transcription finishes in seconds right on your disk.",
          translation: "借助运行在 Apple Metal 上的本地 Whisper，转录几秒内就能直接在你的硬盘上完成。",
        },
        {
          id: 2,
          time: "00:25",
          secs: 25,
          original: "Then concurrent AI translation turns every segment into natural bilingual subtitles with local caching.",
          translation: "随后通过并发 AI 翻译和本地缓存，将每一句都转化为自然流畅的双语字幕。",
        },
        {
          id: 3,
          time: "00:33",
          secs: 33,
          original: "Your videos, covers, SRT files, and markdown summaries stay as plain folders you own forever.",
          translation: "你的视频、封面、SRT 字幕与 Markdown 总结都以普通文件夹保存，永久属于你自己。",
        },
        {
          id: 4,
          time: "00:41",
          secs: 41,
          original: "Double-click for distraction-free fullscreen, or export bilingual SRT, VTT, and TXT in one click.",
          translation: "双击画面进入沉浸全屏，或一键导出双语 SRT、VTT 与纯文本字幕。",
        },
      ],
      summaryTitle: "TL;DR · summary.md",
      summaryBullets: [
        "Offline-first pipeline: yt-dlp ingestion + FFmpeg audio extraction + whisper-cli Metal GPU transcription.",
        "Indexed JSON batching with 3-pass automatic retry eliminates dropped or misaligned subtitle lines.",
        "Plain-folder library layout ensures every asset remains readable without proprietary databases.",
      ],
      summaryHighlights: [
        { time: "00:12", text: "Why local-first video workflows beat cloud uploads" },
        { time: "00:25", text: "Concurrent AI translation with persistent sentence caching" },
        { time: "00:33", text: "Zero lock-in folder storage & bilingual export" },
      ],
    },
    workflow: {
      eyebrow: "WORKFLOW",
      title: "From raw link to bilingual clarity in three steps.",
      subtitle:
        "Subra orchestrates yt-dlp, FFmpeg, whisper-cli, and your preferred AI provider into one cohesive native workspace.",
      steps: [
        {
          num: "01",
          title: "Ingest from anywhere",
          desc: "Drop local MP4, MOV, MKV, or WebM files—or paste a YouTube or X link. Subra fetches metadata, extracts a crisp cover frame, and detects existing subtitles automatically.",
          tag: "yt-dlp · FFmpeg · Proxy Ready",
        },
        {
          num: "02",
          title: "Transcribe offline on your GPU",
          desc: "Pick from 6 Whisper GGML models (Tiny to Large v3 Turbo) with one-click downloads. Watch real-time progress and live sentence-by-sentence streaming as Whisper runs locally.",
          tag: "whisper-cli · Metal GPU · Private",
        },
        {
          num: "03",
          title: "Translate & summarize with AI",
          desc: "Connect OpenAI, Gemini, Claude, DeepSeek, Ollama, or any OpenAI-compatible endpoint. Indexed JSON batching + 3-pass auto-retry ensures zero missing lines, backed by a persistent local cache.",
          tag: "20+ Providers · Smart Context · Cache",
        },
      ],
    },
    features: {
      eyebrow: "CRAFTED FOR WATCHING",
      title: "Every detail tuned for long-form focus.",
      subtitle:
        "No bloated webviews or sluggish Chrome tabs. Just crisp native controls, silky panel transitions, and keyboard-first playback.",
      cards: [
        {
          id: "fullscreen",
          title: "Cinema Fullscreen & Auto-Hide Controls",
          desc: "Double-click the video or press F to enter native fullscreen. Playback controls smoothly fade and glide away after 2.5s of stillness, while floating subtitles settle neatly below.",
          meta: "Double-click · F · Auto-hide",
        },
        {
          id: "subtitles",
          title: "Live Subtitle Sizing & Export",
          desc: "Adjust bilingual subtitle size (12px–32px) right from the inspector with instant preview and persistence. Export SRT, VTT, or TXT in Bilingual, Original, or Translation mode.",
          meta: "12–32px · SRT / VTT / TXT",
        },
        {
          id: "sidebars",
          title: "Silky Animated Dual Sidebars",
          desc: "Collapse the navigation sidebar or the resizable subtitle inspector with 60fps quartic ease-out transitions—zero text reflow jank while watching.",
          meta: "60fps · Resizable · Keyboard",
        },
        {
          id: "deps",
          title: "One-Click Dependency Setup",
          desc: "Subra automatically checks yt-dlp, FFmpeg, whisper-cli, and Whisper models on launch, with built-in one-click installation on both macOS and Windows.",
          meta: "macOS & Windows · Self-healing",
        },
      ],
    },
    providers: {
      eyebrow: "BRING YOUR OWN MODEL",
      title: "Works with 20+ cloud & local AI providers.",
      subtitle:
        "Use your own API key with zero markup—or run 100% locally with Ollama and LM Studio. Customize prompts, concurrency, reasoning effort, and custom headers.",
      cloudLabel: "Cloud & OpenAI-Compatible APIs",
      localLabel: "100% Local Inference",
    },
    architecture: {
      eyebrow: "NATIVE ARCHITECTURE",
      title: "Built with Rust. Owned by your filesystem.",
      subtitle:
        "No Electron bundle, no opaque SQLite lock-in, no account required. Every video lives in a clean folder you can inspect, back up, or sync with anything.",
      metrics: [
        {
          value: "~15 MB",
          label: "Native App Size",
          detail: "Compiled Rust + Native Shell instead of shipping a 200 MB browser.",
        },
        {
          value: "0 Bytes",
          label: "Video Uploaded",
          detail: "Media and Whisper transcription never leave your machine.",
        },
        {
          value: "4",
          label: "Built-in Languages",
          detail: "Full UI localization for English, Simplified & Traditional Chinese, and Japanese.",
        },
      ],
      folderTreeTitle: "Subra Library.subra/",
      folderTreeCaption: "Plain files on disk. Open in Finder or Explorer anytime.",
    },
    download: {
      eyebrow: "GET SUBRA",
      title: "Ready to upgrade how you watch & learn?",
      subtitle:
        "Free and open-source on GitHub. Download the native build for your platform and start transcribing in minutes.",
      macTitle: "macOS (Apple Silicon)",
      macDesc: "Native arm64 build with Metal GPU acceleration for Whisper.",
      macBtn: "Download macOS (.zip)",
      winTitle: "Windows (x64)",
      winDesc: "Native installer with automatic dependency check & setup.",
      winBtn: "Download Windows",
      allReleases: "Browse all releases & source on GitHub →",
      faqTitle: "Frequently Asked Questions",
      faqs: [
        {
          q: "Do I need to install yt-dlp, FFmpeg, or Whisper manually?",
          a: "No. On first launch, Subra checks your environment and offers a one-click installer for missing components and Whisper models on macOS and Windows.",
        },
        {
          q: "Does Subra require a subscription or cloud account?",
          a: "Never. Subra is local-first and BYOK (Bring Your Own Key). Transcription is completely free and offline via Whisper; for AI translation and summaries, connect your own API key or run Ollama locally for free.",
        },
        {
          q: "Why are some subtitles never missed during AI translation?",
          a: "Subra sends indexed JSON batches with a 3-pass automatic repair loop (batch 10 → batch 4 → single-line fallback) and caches every translated sentence locally so progress is never lost.",
        },
        {
          q: "Where are my videos and subtitles stored?",
          a: "In a plain folder you choose (defaulting to ~/Movies/Subra Library.subra). Every video has its own folder containing the video file, cover.jpg, .srt subtitles, summary.md, and item.json.",
        },
      ],
    },
    footer: {
      tagline: "Native local video library, offline Whisper transcription & AI bilingual subtitles.",
      releases: "Releases",
      issues: "Feedback / Issues",
      license: "Open Source on GitHub",
    },
  },

  zh: {
    meta: {
      title: "Subra — 原生本地视频库、离线 Whisper 转录与 AI 双语字幕",
      description:
        "支持本地导入与 YouTube / X 视频下载，离线 Whisper GPU 极速转录，20+ AI 模型并发翻译双语字幕与视频总结。基于 Rust 原生构建。",
      htmlLang: "zh-CN",
    },
    nav: {
      workflow: "工作流",
      features: "核心特性",
      architecture: "隐私与架构",
      download: "下载安装",
      github: "GitHub",
      switchLangLabel: "EN",
      switchLangHref: "/",
    },
    hero: {
      badge: "Rust 原生桌面应用 · macOS & Windows",
      titleLine1: "你的本地视频库，",
      titleLine2: "离线 Whisper 与 AI 双语字幕一步到位。",
      subtitle:
        "本地导入或通过 yt-dlp 一键下载 YouTube / X 视频；在你的本机 GPU 上完全离线完成语音转录，接入 20+ 云端与本地 AI 模型并发翻译双语字幕，沉浸式全屏观看。",
      downloadMac: "下载 macOS 版",
      downloadWin: "下载 Windows 版",
      downloadGeneric: "立即下载 Subra",
      viewGithub: "前往 GitHub",
      specs: [
        "~15 MB 原生安装包（非 Electron）",
        "100% 本地离线 Whisper + Metal GPU",
        "纯文件夹媒体库 · 零数据库锁定",
      ],
      demoHint: "可直接在下方体验 — 点击字幕跳转、点击 A-/A+ 调节字号、收起侧栏或查看 AI 总结",
    },
    demo: {
      libraryTitle: "Subra 媒体库",
      videoTitle: "使用 Rust 构建极速原生桌面应用",
      videoMeta: "1920×1080 · 14:28 · 184 MB",
      tabSubtitles: "字幕 (5)",
      tabSummary: "AI 总结",
      transcribe: "语音转录",
      translate: "AI 翻译",
      export: "导出",
      subtitleSize: "字幕大小",
      hidePanel: "隐藏侧栏",
      showPanel: "字幕与 AI",
      copySummary: "复制",
      copied: "已复制",
      cues: [
        {
          id: 0,
          time: "00:12",
          secs: 12,
          original: "Most video tools force you to upload gigabytes to the cloud just to get subtitles.",
          translation: "大多数视频工具都会迫使你把几个 GB 的视频上传到云端，只为了生成字幕。",
        },
        {
          id: 1,
          time: "00:18",
          secs: 18,
          original: "With local Whisper running on Apple Metal, transcription finishes in seconds right on your disk.",
          translation: "借助运行在 Apple Metal 上的本地 Whisper，转录几秒内就能直接在你的硬盘上完成。",
        },
        {
          id: 2,
          time: "00:25",
          secs: 25,
          original: "Then concurrent AI translation turns every segment into natural bilingual subtitles with local caching.",
          translation: "随后通过并发 AI 翻译和本地缓存，将每一句都转化为自然流畅的双语字幕。",
        },
        {
          id: 3,
          time: "00:33",
          secs: 33,
          original: "Your videos, covers, SRT files, and markdown summaries stay as plain folders you own forever.",
          translation: "你的视频、封面、SRT 字幕与 Markdown 总结都以普通文件夹保存，永久属于你自己。",
        },
        {
          id: 4,
          time: "00:41",
          secs: 41,
          original: "Double-click for distraction-free fullscreen, or export bilingual SRT, VTT, and TXT in one click.",
          translation: "双击画面进入沉浸全屏，或一键导出双语 SRT、VTT 与纯文本字幕。",
        },
      ],
      summaryTitle: "核心摘要 · summary.md",
      summaryBullets: [
        "纯本地优先工作流：yt-dlp 下载入库 + FFmpeg 音频提取 + whisper-cli Metal GPU 离线转录。",
        "编号键值 JSON 批次 + 三轮自动补漏重试机制，彻底告别字幕漏翻与错位。",
        "开放的纯文件夹存储结构，视频、字幕和笔记随时可用 Finder / Explorer 直接管理。",
      ],
      summaryHighlights: [
        { time: "00:12", text: "为什么本地优先的视频工作流远胜云端上传" },
        { time: "00:25", text: "并发 AI 翻译与持久化句子级本地缓存" },
        { time: "00:33", text: "零锁定的文件夹存储与多格式双语字幕导出" },
      ],
    },
    workflow: {
      eyebrow: "三步工作流",
      title: "从视频链接到双语字幕，一气呵成。",
      subtitle:
        "Subra 将 yt-dlp、FFmpeg、whisper-cli 与你喜爱的 AI 模型无缝整合进一个轻快的原生桌面工作区。",
      steps: [
        {
          num: "01",
          title: "多源导入与一键下载",
          desc: "拖入本地 MP4 / MOV / MKV / WebM，或直接粘贴 YouTube / X 链接。自动抓取元数据、提取高清封面，并识别已有字幕文件。",
          tag: "yt-dlp · FFmpeg · 支持代理",
        },
        {
          num: "02",
          title: "本机 GPU 离线语音转录",
          desc: "内置 6 款 Whisper GGML 模型（Tiny 到 Large v3 Turbo）一键下载。转录时实时展示进度条与逐句上屏字幕，音视频全程不离开本机。",
          tag: "whisper-cli · Metal GPU · 隐私安全",
        },
        {
          num: "03",
          title: "AI 并发翻译与视频总结",
          desc: "支持 OpenAI、Gemini、Claude、DeepSeek、Ollama 等 20+ 服务商。编号键值 JSON 批次配合三轮自动补漏重试与本地缓存，快、准、不漏句。",
          tag: "20+ 服务商 · 智能上下文 · 本地缓存",
        },
      ],
    },
    features: {
      eyebrow: "为沉浸观看打磨",
      title: "每一处交互细节，都为长视频学习而生。",
      subtitle:
        "告别臃肿的浏览器套壳，享受原生快捷键、丝滑侧栏动效与电影级的全屏字幕体验。",
      cards: [
        {
          id: "fullscreen",
          title: "沉浸式全屏 & 控件自动隐藏",
          desc: "双击视频画面或按 F 键进入原生全屏。鼠标静止 2.5 秒后播放控件平滑淡出下沉，悬浮字幕同步下移，不挡画面、零跳动。",
          meta: "双击全屏 · F 快捷键 · 自动隐藏动画",
        },
        {
          id: "subtitles",
          title: "实时调节字幕大小 & 一键导出",
          desc: "在右侧字幕栏随时通过 A- / A+ 调节字号（12px–32px）并自动记住设置；支持导出双语、仅原文或仅译文的 SRT / VTT / TXT 文件。",
          meta: "12–32px 持久化 · SRT / VTT / TXT",
        },
        {
          id: "sidebars",
          title: "60fps 丝滑双侧栏动画",
          desc: "左侧导航栏与右侧可拖拽字幕栏均支持一键丝滑收起与展开，采用四次缓出曲线与防重排布局，展开瞬间零卡顿。",
          meta: "60fps 动效 · 自由拖拽宽度",
        },
        {
          id: "deps",
          title: "开箱即用 · 依赖一键安装",
          desc: "启动自动检测 yt-dlp、FFmpeg、whisper-cli 与 Whisper 模型状态，缺失组件在 macOS 与 Windows 上均可一键自动安装。",
          meta: "macOS & Windows · 自动检测",
        },
      ],
    },
    providers: {
      eyebrow: "自由接入模型",
      title: "内置 20+ 云端与本机 AI 服务商。",
      subtitle:
        "自带 API Key（BYOK）零中间加价，也支持 Ollama 与 LM Studio 纯本地免费推理。支持自定义提示词、最大并发数、推理强度与请求头。",
      cloudLabel: "云端与 OpenAI 兼容接口",
      localLabel: "100% 本机离线推理",
    },
    architecture: {
      eyebrow: "原生架构与隐私",
      title: "Rust 原生驱动，文件完全归你所有。",
      subtitle:
        "没有 200MB 的 Electron 浏览器外壳，没有封闭数据库，无需注册账号。每个视频都是硬盘上一个清清爽爽的普通文件夹。",
      metrics: [
        {
          value: "~15 MB",
          label: "原生安装包体积",
          detail: "Rust + Native Shell 原生编译，启动迅速、内存占用极低。",
        },
        {
          value: "0 字节",
          label: "视频上传云端",
          detail: "视频文件与 Whisper 语音识别 100% 在本机完成。",
        },
        {
          value: "4 种语言",
          label: "原生多语言界面",
          detail: "完整内置简体中文、繁体中文、英文与日文界面，随系统自动切换。",
        },
      ],
      folderTreeTitle: "Subra Library.subra/",
      folderTreeCaption: "全部为明文普通文件，随时可用 Finder / 资源管理器备份或迁移。",
    },
    download: {
      eyebrow: "立即获取",
      title: "升级你的视频观看与学习方式。",
      subtitle:
        "已在 GitHub 开源发布。下载对应系统的原生安装包，几分钟内即可开始离线转录与双语字幕体验。",
      macTitle: "macOS (Apple Silicon)",
      macDesc: "原生 arm64 构建，支持 Apple Metal GPU 加速 Whisper 语音转录。",
      macBtn: "下载 macOS 版 (.zip)",
      winTitle: "Windows (x64)",
      winDesc: "原生桌面安装包，内置组件自检与一键依赖安装。",
      winBtn: "下载 Windows 版",
      allReleases: "前往 GitHub 查看全部版本与源码 →",
      faqTitle: "常见问题",
      faqs: [
        {
          q: "需要自己手动配置 yt-dlp、FFmpeg 和 Whisper 吗？",
          a: "不需要。首次启动时 Subra 会自动检测本机环境，在 macOS 和 Windows 上均支持一键安装缺失组件和下载 Whisper 模型。",
        },
        {
          q: "Subra 需要付费订阅或注册账号吗？",
          a: "完全不需要。Subra 开源免费，采用本地优先 + 自带密钥（BYOK）模式。语音转录完全离线免费；AI 翻译与总结可填入你自己的 API Key，或直接免费连接本机 Ollama。",
        },
        {
          q: "AI 翻译长视频字幕时，如何避免漏翻或错位？",
          a: "Subra 采用带编号键值的 JSON 批次协议，并在主批次完成后自动执行三轮补漏重试（10 条 → 4 条 → 单条兜底），同时每条译文都会持久化到本地缓存，省钱且不会漏翻。",
        },
        {
          q: "我的视频和字幕文件保存在哪里？",
          a: "保存在你指定的本地普通文件夹中（默认位于 ~/Movies/Subra Library.subra）。每个视频对应一个独立子文件夹，内含视频文件、cover.jpg、.srt 字幕、summary.md 与 item.json。",
        },
      ],
    },
    footer: {
      tagline: "原生本地视频库、离线 Whisper 转录与 AI 双语字幕工具。",
      releases: "版本发布",
      issues: "问题与反馈",
      license: "GitHub 开源项目",
    },
  },
};

export const CLOUD_PROVIDERS = [
  { id: "openai", name: "OpenAI", icon: "/providers/openai.svg" },
  { id: "anthropic", name: "Anthropic", icon: "/providers/anthropic.svg" },
  { id: "gemini", name: "Google Gemini", icon: "/providers/gemini.svg" },
  { id: "deepseek", name: "DeepSeek", icon: "/providers/deepseek.svg" },
  { id: "openrouter", name: "OpenRouter", icon: "/providers/openrouter.svg" },
  { id: "xai", name: "xAI Grok", icon: "/providers/xai.svg" },
  { id: "mistral", name: "Mistral", icon: "/providers/mistral.svg" },
  { id: "groq", name: "Groq", icon: "/providers/groq.svg" },
  { id: "qwen", name: "Qwen", icon: "/providers/qwen.svg" },
  { id: "kimi", name: "Kimi", icon: "/providers/kimi.svg" },
  { id: "zhipu", name: "Zhipu GLM", icon: "/providers/zhipu.svg" },
  { id: "volcengine", name: "Volcengine", icon: "/providers/volcengine.svg" },
  { id: "siliconflow", name: "SiliconFlow", icon: "/providers/siliconflow.svg" },
  { id: "minimax", name: "MiniMax", icon: "/providers/minimax.svg" },
  { id: "openai-compatible", name: "OpenAI Compatible", icon: "/providers/openai-compatible.svg" },
];

export const LOCAL_PROVIDERS = [
  { id: "ollama", name: "Ollama", icon: "/providers/ollama.svg" },
  { id: "lmstudio", name: "LM Studio", icon: "/providers/lmstudio.svg" },
];
