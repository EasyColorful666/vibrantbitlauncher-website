/* 站点文案与结构化数据（zh 为主，en 为对照） */

export const SITE = {
  brand: 'Vibrantbit',
  brandSuffix: 'Launcher',
  repo: 'https://github.com/EasyColorful666/VibrantbitLauncher.New',
  releases: 'https://github.com/EasyColorful666/VibrantbitLauncher.New/releases',
  issues: 'https://github.com/EasyColorful666/VibrantbitLauncher.New/issues',
  version: '1.0.15.0',
  releasedAt: '2026-12-06',
  accent: '#0078D4'
}

/* 下载清单：与 .github/workflows/release.yml 的构建矩阵一一对应 */
export const PLATFORMS = [
  {
    id: 'windows',
    icon: 'monitor',
    name: { zh: 'Windows', en: 'Windows' },
    arch: { zh: 'Windows 10 / 11，64 位', en: 'Windows 10 / 11, 64-bit' },
    assets: [
      { rid: 'win-x64', arch: 'x64', file: 'VibrantbitLauncher-win-x64.zip', fmt: 'zip', note: { zh: '解压即用', en: 'Unzip and run' } }
    ]
  },
  {
    id: 'linux',
    icon: 'terminal',
    name: { zh: 'Linux', en: 'Linux' },
    arch: { zh: '常见发行版，glibc 2.31 以上', en: 'Common distros, glibc 2.31+' },
    assets: [
      { rid: 'linux-x64', arch: 'x64', file: 'VibrantbitLauncher-linux-x64.tar.gz', fmt: 'tar.gz', note: { zh: 'x86_64 / AMD64', en: 'x86_64 / AMD64' } },
      { rid: 'linux-arm64', arch: 'ARM64', file: 'VibrantbitLauncher-linux-arm64.tar.gz', fmt: 'tar.gz', note: { zh: 'aarch64 / 树莓派', en: 'aarch64 / Raspberry Pi' } }
    ]
  },
  {
    id: 'macos',
    icon: 'command',
    name: { zh: 'macOS', en: 'macOS' },
    arch: { zh: 'macOS 12 以上', en: 'macOS 12 or later' },
    assets: [
      { rid: 'osx-arm64', arch: 'Apple 芯片', file: 'VibrantbitLauncher-osx-arm64.tar.gz', fmt: 'tar.gz / .app', note: { zh: 'M 系列芯片', en: 'M-series chips' } },
      { rid: 'osx-x64', arch: 'Intel', file: 'VibrantbitLauncher-osx-x64.tar.gz', fmt: 'tar.gz / .app', note: { zh: 'Intel 的 Mac', en: 'Intel Macs' } }
    ]
  }
]

export const SECTION_KIND = {
  新增: { key: 'new', zh: '新增', en: 'New' },
  新增功能: { key: 'new', zh: '新增', en: 'New' },
  修复: { key: 'fix', zh: '修复', en: 'Fix' },
  修正: { key: 'fix', zh: '修正', en: 'Fix' },
  变更: { key: 'change', zh: '变更', en: 'Change' },
  调整: { key: 'change', zh: '调整', en: 'Change' },
  改进: { key: 'improve', zh: '改进', en: 'Improve' },
  界面: { key: 'ui', zh: '界面', en: 'UI' },
  界面设计: { key: 'ui', zh: '界面', en: 'UI' },
  说明: { key: 'note', zh: '说明', en: 'Note' },
  已知: { key: 'note', zh: '已知', en: 'Known' }
}

export const CONTENT = {
  zh: {
    langLabel: 'EN',
    nav: {
      features: '功能',
      why: '参数',
      download: '下载',
      changelog: '更新日志',
      faq: '常见问题',
      credits: '贡献者'
    },
    actions: {
      download: '下载',
      releases: 'GitHub Releases',
      source: '源码',
      readChangelog: '全部更新日志',
      more: '看更早的版本',
      collapse: '收起',
      expand: '展开',
      allVersions: '在 GitHub 上看全部版本'
    },
    hero: {
      eyebrow: '自研界面框架 · .NET 10 · AGPL-3.0',
      title: 'Minecraft',
      titleAccent: '启动器。',
      desc: '装版本、装模组、管账号、开联机，一个窗口里做完。界面跑在自己写的 UI 框架上，Windows、Linux 和 macOS 都有对应的包。',
      primary: '下载',
      secondary: '去 GitHub 看看',
      tabs: [
        { id: 'home', label: '启动页' },
        { id: 'account', label: '账户' },
        { id: 'download', label: '下载中心' }
      ],
      caption: '截图来自启动器实际界面。',
      facts: ['自研界面框架，不依赖现成 UI 库', '不含运行时，需 .NET 10', 'AGPL-3.0 开源']
    },
    features: {
      kicker: '功能',
      title: '主要功能',
      sub: '装游戏、装模组、进服务器，用到的都在这。',
      items: [
        { icon: 'sparkles', title: '自研界面框架', desc: '界面不是搭在现成 UI 库上的：布局、绘制、文本、输入、窗口全部自己做，材质也自己做 —— 标题栏和侧栏那层磨砂玻璃是真的去读背后像素再糊一遍，不是贴一张模糊图。' },
        { icon: 'layers', title: '启动页就是主页', desc: '打开就是版本列表，选一个，点下面的「启动游戏」。右边常驻快捷设置：Minecraft 文件夹、Java 路径、外观亮色或深蓝，不用翻设置页。' },
        { icon: 'boxes', title: '下载中心', desc: '左栏分游戏版本、社区资源、Java 三块，社区资源下面还有模组、整合包、数据包、资源包、光影。搜版本时会显示「显示 103 / 共 920 个版本」。' },
        { icon: 'download', title: '安装版本', desc: '原版和 Forge、NeoForge、Fabric、Quilt 共用一套安装流程，需要的库和资源会自己下完；连不上官方源时走 BMCLAPI。' },
        { icon: 'package', title: '模组', desc: '在 Modrinth 里搜，选中就装进指定的版本；缺的前置模组会一起列出来。' },
        { icon: 'userRound', title: '账户', desc: '微软正版、外置验证服务器、离线名字三种都能加。启动时用哪个账户，在这一页选。' },
        { icon: 'coffee', title: '版本设置与工具箱', desc: '版本列表每行都有工具箱和设置：开模组目录、存档目录、导入模组和压缩包，改内存、JVM 参数、窗口大小。配装码能把版本、加载器、模组清单和参数压成一段码，别人拿码就能照着重装一套。' },
        { icon: 'network', title: '联机', desc: '内置 EasyTier 虚拟局域网。建房的人填一个密钥，别人填同一个就能连进来，不用公网 IP。' },
        { icon: 'shield', title: '出问题能查', desc: '崩溃后能读报告、指出是哪个模组；资源缺失可以补全，版本文件也能查完整性，不用整个重装。' }
      ]
    },
    why: {
      kicker: '参数',
      title: '技术参数',
      sub: '运行环境、支持范围、许可，都在这一页说清楚。',
      cols: ['项目', '说明'],
      rows: [
        { label: '运行环境', ours: '框架依赖的单文件发布，机器上要有 .NET 10 运行时' },
        { label: '模组来源', ours: 'Modrinth' },
        { label: '账号', ours: '微软正版、离线名字、Yggdrasil 外置登录' },
        { label: '界面', ours: '自研框架 Vibrant.UI：SkiaSharp 自绘，Win32 / X11 / AppKit 后端，亮暗主题与主题色可改' },
        { label: '联机', ours: '内置 EasyTier 虚拟局域网，不用公网 IP' },
        { label: '许可', ours: 'AGPL-3.0' }
      ],
      matrix: {
        title: { zh: '平台与架构', en: 'Platforms and architectures' },
        sub: { zh: '五个构建目标，覆盖 Windows、Linux 与 macOS。', en: 'Five build targets across Windows, Linux and macOS.' },
        foot: { zh: '个构建目标', en: 'build targets' },
        groups: [
          {
            os: 'Windows',
            note: { zh: '10 / 11，64 位', en: '10 / 11, 64-bit' },
            archs: ['x64']
          },
          {
            os: 'Linux',
            note: { zh: 'glibc 2.31 以上', en: 'glibc 2.31+' },
            archs: ['x64', 'ARM64']
          },
          {
            os: 'macOS',
            note: { zh: '12 以上', en: '12 or later' },
            archs: ['Apple 芯片', 'Intel']
          }
        ]
      }
    },
    download: {
      kicker: '下载',
      title: '下载',
      sub: 'Windows 用 zip，Linux 用 tar.gz，macOS 用 tar.gz（里面是 .app）。包内不含运行时，需要先装 .NET 10。',
      latest: '最新版',
      published: '发布于',
      form: '不含运行时',
      note: '解压就能开，前提是机器上已经有 .NET 10 运行时。加速节点只换下载线路，文件还是同一份。',
      rid: '架构',
      file: '文件',
      format: '格式',
      action: '下载',
      all: '去 GitHub 看全部版本和校验值',
      history: '历史版本',
      historyNote: '只有最新版在你这台机器上出问题才需要用旧版，文件同样来自 GitHub 官方 Release。',
      historyMore: '展开全部',
      historyLess: '收起',
      historyEmpty: '暂时只拿到最新版，去 GitHub 看更早的版本',
      missing: '该版本没有这个文件',
      dialog: {
        title: '选择下载方式',
        close: '关闭',
        direct: '直连 GitHub',
        directNote: '从 github.com 官方地址下载，国内可能很慢',
        v4: 'GH V4 加速',
        v4Note: '经 gh-proxy.com 中转，一般最快',
        v6: 'GH V6 加速',
        v6Note: '经 v6.gh-proxy.com 中转，V4 不通时换这个',
        hint: '加速节点只做中转，文件仍来自 GitHub 官方 Release，校验值不变。',
        runtime: '这个包不含运行时，没装 .NET 10 会起不来。'
      }
    },
    changelog: {
      kicker: '更新日志',
      title: '最近改了什么',
      sub: '版本号、日期、这次动了哪些地方。',
      latest: '最新',
      count: '项改动',
      total: '共 {n} 个版本',
      more: '看更早的版本',
      source: '数据来自仓库里的 CHANGELOG.md',
      empty: '还没记'
    },
    faq: {
      kicker: '答疑',
      title: '常见问题',
      sub: '没写到的，去 Issues 问。',
      items: [
        { q: 'macOS 上提示「已损坏，无法打开」？', a: '这是 Gatekeeper 对「从浏览器下载、又不是 App Store 签名」的包的标准反应。双击包里的 install.command 跑一次就好：它会去掉下载隔离属性并做一次本地签名。还是不行就在「终端」里手动执行 xattr -dr com.apple.quarantine /Applications/VibrantbitLauncher.app 和 codesign --force --deep --sign - /Applications/VibrantbitLauncher.app。' },
        { q: '要自己装 Java 或 .NET 吗？', a: 'Java 不用，.NET 10 要先装。发布包不含运行时，去 dotnet.microsoft.com 下个 Desktop Runtime 装一次即可；Java 会按游戏版本自动下载，不想用自动下的可以在设置里指到本地 JDK。' },
        { q: '支持哪些加载器？', a: 'Forge、NeoForge、Fabric、Quilt 和原版。Forge 和 NeoForge 的 maven 在国内经常连不上，会自己换 BMCLAPI 镜像。' },
        { q: '愚人节版本怎么回事？', a: 'Mojang 清单里没这个分类，15w14a、24w14potato 这些都写成 snapshot。启动器按 id 单独认了 8 个，不然它们会混在测试版里。' },
        { q: '能导入别的启动器的实例吗？', a: '标准 .minecraft 的版本目录放进 versions 就行；版本页也能导入模组和 zip。整合包支持 mrpack 和 zip，装的时候会把缺的资源补上。' },
        { q: '联机要公网 IP 吗？', a: '不要。EasyTier 走 P2P，建房的人定一个密钥，其他人填同一个就进同一个房间。' },
        { q: '下载太慢怎么办？', a: '设置里把 BMCLAPI 镜像打开，下载并发、分块数、重试次数也能调。' },
        { q: '有问题去哪说？', a: 'GitHub Issues。把设置页里「打开日志目录」的日志和崩溃报告带上，查起来快很多。' }
      ]
    },
    credits: {
      kicker: '贡献者',
      title: '这个启动器是谁做的',
      sub: '两个人，一个写启动器，一个一起把它打磨到能用。',
      people: [
        {
          name: '阳路相逢',
          role: { zh: '开发者', en: 'Developer' },
          avatar: 'avatars/yang.jpg',
          bio: {
            zh: '项目定架构、跑发布，大部分核心代码和 UI 设计都是他肝出来的。',
            en: 'Sets the architecture and runs the releases. Most of the core code and the UI design came out of his hands.'
          }
        },
        {
          name: '叶冷',
          role: { zh: '开发者贡献', en: 'Contributor' },
          avatar: 'avatars/ye.jpg',
          bio: {
            zh: 'UI 设计、修 Bug、解决疑难杂症。',
            en: 'UI design, bug fixes, and the weird edge cases nobody else wanted to touch.'
          }
        }
      ]
    },
    footer: {
      mark: 'Vibrantbit',
      tagline: '跨平台 Minecraft 启动器，AGPL-3.0 开源。',
      cols: [
        {
          title: '产品',
          links: [
            { label: '功能', href: '#features' },
            { label: '下载', href: '#download' },
            { label: '更新日志', href: '#changelog' },
            { label: '常见问题', href: '#faq' }
          ]
        },
        {
          title: '资源',
          links: [
            { label: 'GitHub Releases', href: 'https://github.com/EasyColorful666/VibrantbitLauncher.New/releases', external: true },
            { label: 'CHANGELOG.md', href: 'https://github.com/EasyColorful666/VibrantbitLauncher.New/blob/main/CHANGELOG.md', external: true },
            { label: 'Modrinth', href: 'https://modrinth.com', external: true },
            { label: 'BMCLAPI', href: 'https://bmclapidoc.bangbang93.com/', external: true }
          ]
        },
        {
          title: '项目',
          links: [
            { label: 'GitHub', href: 'https://github.com/EasyColorful666/VibrantbitLauncher.New', external: true },
            { label: '问题反馈', href: 'https://github.com/EasyColorful666/VibrantbitLauncher.New/issues', external: true },
            { label: '界面框架', href: 'https://github.com/EasyColorful666/VibrantbitLauncher.New/tree/main/VibrantUI', external: true },
            { label: '.NET 10', href: 'https://dotnet.microsoft.com', external: true }
          ]
        }
      ],
      meta: '© 2026 Vibrantbit Launcher',
      built: '自研框架 · .NET 10 · AGPL-3.0',
      disclaimer: '这不是 Minecraft 官方服务，也没经过 Mojang 或 Microsoft 批准。Minecraft 是 Mojang Synergies AB 的商标。'
    }
  },

  en: {
    langLabel: '中文',
    nav: {
      features: 'Features',
      why: 'Specs',
      download: 'Download',
      changelog: 'Changelog',
      faq: 'FAQ',
      credits: 'Credits'
    },
    actions: {
      download: 'Download',
      releases: 'GitHub Releases',
      source: 'Source',
      readChangelog: 'Full changelog',
      more: 'Older releases',
      collapse: 'Collapse',
      expand: 'Show',
      allVersions: 'All releases on GitHub'
    },
    hero: {
      eyebrow: 'Custom UI framework · .NET 10 · AGPL-3.0',
      title: 'Minecraft',
      titleAccent: 'launcher.',
      desc: 'Install versions, add mods, manage accounts, start a LAN session — one window. The interface runs on a UI framework written from scratch; builds for Windows, Linux and macOS.',
      primary: 'Download',
      secondary: 'See it on GitHub',
      tabs: [
        { id: 'home', label: 'Home' },
        { id: 'account', label: 'Accounts' },
        { id: 'download', label: 'Downloads' }
      ],
      caption: 'Screenshots taken from the actual launcher.',
      facts: ['Custom UI framework, no off-the-shelf UI library', 'Requires .NET 10', 'AGPL-3.0']
    },
    features: {
      kicker: 'Features',
      title: 'What it does',
      sub: 'Installing the game, adding mods, joining a server — all in one window.',
      items: [
        { icon: 'sparkles', title: 'A UI framework of its own', desc: 'The interface is not built on an off-the-shelf UI library: layout, drawing, text, input and windowing are all implemented in-house, materials included — the frosted glass on the title bar reads the pixels behind it and blurs them, instead of sliding a pre-blurred picture underneath.' },
        { icon: 'layers', title: 'The home page is a launch page', desc: 'It opens on your version list: pick one, press Play. Quick settings stay on the right — Minecraft folder, Java path, light or dark-blue appearance — so you do not have to dig through Settings.' },
        { icon: 'boxes', title: 'Downloads hub', desc: 'The left rail splits into game versions, community content (mods, modpacks, data packs, resource packs, shaders) and Java. Searching shows "showing 103 of 920 versions".' },
        { icon: 'download', title: 'Install versions', desc: 'Vanilla and Forge, NeoForge, Fabric, Quilt share one install flow. Libraries and assets are fetched automatically, with a BMCLAPI fallback when official hosts are unreachable.' },
        { icon: 'package', title: 'Mods', desc: 'Search Modrinth and install into a chosen version; missing dependencies are listed along with it.' },
        { icon: 'userRound', title: 'Accounts', desc: 'Microsoft, an external auth server, or a plain offline name. Pick which one to launch with on this page.' },
        { icon: 'coffee', title: 'Instance tools and settings', desc: 'Each row has a toolbox and a settings button: open the mod or save folder, import mods and archives, change memory, JVM arguments and window size. A loadout code packs the version, loader, mod list and JVM arguments into one string that someone else can paste to rebuild the same setup.' },
        { icon: 'network', title: 'Multiplayer', desc: 'EasyTier is built in. The host sets a key and anyone entering the same key joins the same virtual LAN — no public IP needed.' },
        { icon: 'shield', title: 'When it breaks', desc: 'Crash reports are read down to the mod at fault, missing assets can be restored and version files verified, without reinstalling everything.' }
      ]
    },
    why: {
      kicker: 'Specs',
      title: 'Technical details',
      sub: 'Runtime, supported range and licence, all in one place.',
      cols: ['Item', 'Detail'],
      rows: [
        { label: 'Runtime', ours: 'Framework-dependent single file; .NET 10 must be installed' },
        { label: 'Mod source', ours: 'Modrinth' },
        { label: 'Accounts', ours: 'Microsoft, offline, Yggdrasil' },
        { label: 'Interface', ours: 'Custom framework Vibrant.UI: self-drawn with SkiaSharp, Win32 / X11 / AppKit backends, light and dark themes, editable accent colour' },
        { label: 'Multiplayer', ours: 'EasyTier virtual LAN built in, no public IP needed' },
        { label: 'Licence', ours: 'AGPL-3.0' }
      ],
      matrix: {
        title: { zh: 'Platforms and architectures', en: 'Platforms and architectures' },
        sub: { zh: 'Five build targets across Windows, Linux and macOS.', en: 'Five build targets across Windows, Linux and macOS.' },
        foot: { zh: 'build targets', en: 'build targets' },
        groups: [
          {
            os: 'Windows',
            note: { zh: '10 / 11, 64-bit', en: '10 / 11, 64-bit' },
            archs: ['x64']
          },
          {
            os: 'Linux',
            note: { zh: 'glibc 2.31+', en: 'glibc 2.31+' },
            archs: ['x64', 'ARM64']
          },
          {
            os: 'macOS',
            note: { zh: '12 or later', en: '12 or later' },
            archs: ['Apple silicon', 'Intel']
          }
        ]
      }
    },
    download: {
      kicker: 'Download',
      title: 'Download',
      sub: 'Windows ships as zip, Linux as tar.gz, macOS as tar.gz with an .app inside. The runtime is not bundled — install .NET 10 first.',
      latest: 'Latest',
      published: 'Released',
      form: 'No runtime',
      note: 'Unzip and run, provided .NET 10 is already installed. Mirrors only change the route, not the file.',
      rid: 'Target',
      file: 'File',
      format: 'Format',
      action: 'Get',
      all: 'All releases and checksums on GitHub',
      history: 'Previous versions',
      historyNote: 'Only needed when the latest build misbehaves on your machine. Files come from the same official GitHub releases.',
      historyMore: 'Show all',
      historyLess: 'Collapse',
      historyEmpty: 'Only the latest build is available here — see GitHub for older ones',
      missing: 'Not in this release',
      dialog: {
        title: 'Choose a download route',
        close: 'Close',
        direct: 'GitHub direct',
        directNote: 'Official github.com link, often slow from mainland China',
        v4: 'GH V4 mirror',
        v4Note: 'Relayed via gh-proxy.com, usually the fastest',
        v6: 'GH V6 mirror',
        v6Note: 'Relayed via v6.gh-proxy.com, try this when V4 fails',
        hint: 'Mirrors only relay the request. The file still comes from the official GitHub release, so checksums are unchanged.',
        runtime: 'This build ships without a runtime — it will not start until .NET 10 is installed.'
      }
    },
    changelog: {
      kicker: 'Changelog',
      title: 'What changed',
      sub: 'Version, date, and what actually moved this time.',
      latest: 'Latest',
      count: 'changes',
      total: '{n} releases',
      more: 'Older releases',
      source: 'Generated from CHANGELOG.md in the repository',
      empty: 'Nothing yet'
    },
    faq: {
      kicker: 'FAQ',
      title: 'Questions',
      sub: 'Anything missing? Ask in Issues.',
      items: [
        { q: 'Do I need to install Java or .NET?', a: 'Java no, .NET 10 yes. The package ships without a runtime — install the Desktop Runtime from dotnet.microsoft.com once. Java is downloaded to match the game version; if you would rather use your own, point Settings at a local JDK.' },
        { q: 'On macOS I get "is damaged and can\u2019t be opened".', a: 'That is Gatekeeper reacting to a browser-downloaded bundle that is not signed by a registered developer. Run the install.command inside the archive once — it strips the quarantine attribute and re-signs the app locally. If it still refuses, run xattr -dr com.apple.quarantine /Applications/VibrantbitLauncher.app and codesign --force --deep --sign - /Applications/VibrantbitLauncher.app in Terminal.' },
        { q: 'Which loaders work?', a: 'Forge, NeoForge, Fabric, Quilt and vanilla. Forge and NeoForge maven hosts are often unreachable in mainland China, so it switches to the BMCLAPI mirror.' },
        { q: 'What are the April Fools versions?', a: 'Mojang\'s manifest has no such category — 15w14a, 24w14potato and friends are tagged as snapshots. The launcher recognises the eight by id so they do not clutter the snapshot list.' },
        { q: 'Can it import instances from another launcher?', a: 'A standard .minecraft version folder can go into versions, and the version page imports mods and zip archives. Modpacks work as mrpack or zip, with missing assets restored during install.' },
        { q: 'Does multiplayer need a public IP?', a: 'No. EasyTier runs peer to peer: the host picks a key, and anyone entering the same key joins the same room.' },
        { q: 'Downloads are slow, what can I do?', a: 'Turn on the BMCLAPI mirror in Settings; download concurrency, chunk count and retry count are adjustable there too.' },
        { q: 'Where do I report problems?', a: 'GitHub Issues. Attach the logs and crash report from "Open log folder" in Settings and it is much quicker to trace.' }
      ]
    },
    credits: {
      kicker: 'Credits',
      title: 'Who builds this launcher',
      sub: 'Two people: one writes the launcher, the other helps make it something you can actually use.',
      people: [
        {
          name: '阳路相逢',
          role: { zh: 'Developer', en: 'Developer' },
          avatar: 'avatars/yang.jpg',
          bio: {
            zh: 'Sets the architecture and runs the releases. Most of the core code and the UI design came out of his hands.',
            en: 'Sets the architecture and runs the releases. Most of the core code and the UI design came out of his hands.'
          }
        },
        {
          name: '叶冷',
          role: { zh: 'Contributor', en: 'Contributor' },
          avatar: 'avatars/ye.jpg',
          bio: {
            zh: 'UI design, bug fixes, and the weird edge cases nobody else wanted to touch.',
            en: 'UI design, bug fixes, and the weird edge cases nobody else wanted to touch.'
          }
        }
      ]
    },
    footer: {
      mark: 'Vibrantbit',
      tagline: 'A cross-platform Minecraft launcher, AGPL-3.0.',
      cols: [
        {
          title: 'Product',
          links: [
            { label: 'Features', href: '#features' },
            { label: 'Download', href: '#download' },
            { label: 'Changelog', href: '#changelog' },
            { label: 'FAQ', href: '#faq' }
          ]
        },
        {
          title: 'Resources',
          links: [
            { label: 'GitHub Releases', href: 'https://github.com/EasyColorful666/VibrantbitLauncher.New/releases', external: true },
            { label: 'CHANGELOG.md', href: 'https://github.com/EasyColorful666/VibrantbitLauncher.New/blob/main/CHANGELOG.md', external: true },
            { label: 'Modrinth', href: 'https://modrinth.com', external: true },
            { label: 'BMCLAPI', href: 'https://bmclapidoc.bangbang93.com/', external: true }
          ]
        },
        {
          title: 'Project',
          links: [
            { label: 'GitHub', href: 'https://github.com/EasyColorful666/VibrantbitLauncher.New', external: true },
            { label: 'Issues', href: 'https://github.com/EasyColorful666/VibrantbitLauncher.New/issues', external: true },
            { label: 'UI framework', href: 'https://github.com/EasyColorful666/VibrantbitLauncher.New/tree/main/VibrantUI', external: true },
            { label: '.NET 10', href: 'https://dotnet.microsoft.com', external: true }
          ]
        }
      ],
      meta: '© 2026 Vibrantbit Launcher',
      built: 'Custom UI framework · .NET 10 · AGPL-3.0',
      disclaimer: 'This is not an official Minecraft service and is not approved by or associated with Mojang or Microsoft. Minecraft is a trademark of Mojang Synergies AB.'
    }
  }
}
