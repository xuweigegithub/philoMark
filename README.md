# PhiloMark / 帮你写

> AI 驱动的协作式 Markdown 编辑器，支持 VS Code 和 IntelliJ IDEA 双平台。

## 项目架构

```
bangnixie/
├── ui/                              # 📦 共享 UI 包（所有前端代码）
│   ├── src/
│   │   ├── components/              #   共享 React 组件
│   │   │   ├── WelcomeView.tsx      #     欢迎页面
│   │   │   ├── WelcomeView.css
│   │   │   ├── SidebarView.tsx      #     侧边栏面板
│   │   │   └── SidebarView.css
│   │   ├── platforms/               #   平台入口 & 桥接
│   │   │   ├── vscode/              #     VS Code webview 入口
│   │   │   │   ├── index.tsx
│   │   │   │   └── vscode-bridge.ts
│   │   │   └── ide/                 #     IntelliJ JCEF 入口
│   │   │       ├── main.tsx
│   │   │       └── jcef-bridge.ts
│   │   ├── styles/
│   │   │   └── global.css           #   全局样式（Inter 字体、暗色主题）
│   │   ├── bridge.ts                #   PlatformBridge 接口定义
│   │   └── index.ts                 #   公共导出
│   ├── index.html                   #   IDE Vite 入口 HTML
│   ├── vite.config.ts               #   双目标 Vite 构建配置
│   ├── tsconfig.json
│   └── package.json
│
├── vscode/                          # 🔵 VS Code 扩展（仅框架代码）
│   ├── src/
│   │   ├── extension.ts             #   扩展入口（注册命令、视图）
│   │   ├── welcomePanel.ts          #   欢迎页 Webview Panel
│   │   ├── sidebarViewProvider.ts   #   侧边栏 Webview View
│   │   └── test/
│   │       └── extension.test.ts
│   ├── media/
│   │   └── sidebar-icon.svg         #   侧边栏图标
│   ├── webpack.config.js            #   仅编译 extension.ts
│   ├── package.json                 #   VS Code 扩展清单
│   └── tsconfig.json
│
├── ide/                             # 🟠 IntelliJ IDEA 插件（仅框架代码）
│   ├── src/main/
│   │   ├── kotlin/com/philomark/intellij/
│   │   │   ├── actions/             #   菜单动作
│   │   │   │   ├── HelloWorldAction.kt
│   │   │   │   └── WelcomeAction.kt
│   │   │   ├── toolwindow/          #   侧边栏工具窗口
│   │   │   │   └── PhiloMarkToolWindowFactory.kt
│   │   │   ├── welcome/             #   欢迎页 Editor
│   │   │   │   ├── WelcomePanel.kt
│   │   │   │   └── WelcomeEditorProvider.kt
│   │   │   ├── webview/             #   JCEF Webview 管理器
│   │   │   │   └── WebviewManager.kt
│   │   │   ├── services/            #   持久化设置
│   │   │   │   └── PhiloMarkSettingsService.kt
│   │   │   └── startup/             #   启动活动
│   │   │       └── WelcomeStartupActivity.kt
│   │   └── resources/
│   │       ├── META-INF/plugin.xml  #   插件描述文件
│   │       ├── icons/toolwindow.svg
│   │       └── webview/             #   ← 构建时从 ui/dist/ide/ 复制
│   ├── build.gradle.kts
│   ├── gradle.properties
│   └── settings.gradle.kts
│
├── sh/
│   └── build.sh                     # 🔧 一键构建脚本
│
└── dist/                            # 📤 构建产物（git ignored）
    ├── vscode/philomark-x.x.x.vsix
    └── ide/philomark-intellij-x.x.x.zip
```

## 核心设计

### 平台桥接模式

所有 UI 组件通过 `PlatformBridge` 接口与宿主通信，具体实现在运行时注入：

```
┌──────────────────────────────┐
│         ui/ (React)          │
│  ┌──────────┐ ┌───────────┐  │
│  │WelcomeView│ │SidebarView│  │
│  └────┬─────┘ └─────┬─────┘  │
│       └──────┬───────┘        │
│         useBridge()           │
│              │                │
│    ┌─────────┴─────────┐     │
│    │  PlatformBridge    │     │
│    └─────────┬─────────┘     │
└──────────────┼───────────────┘
       ┌───────┴───────┐
       ▼               ▼
 ┌───────────┐   ┌───────────┐
 │VsCodeBridge│   │ JcefBridge │
 │postMessage │   │window.__xxx│
 └───────────┘   └───────────┘
    VS Code       IntelliJ
```

### 构建流程

```
ui/ (Vite)
├── build:types    → dist/index.js + .d.ts    (TypeScript 类型)
├── build:vscode   → dist/vscode/webview.js   (IIFE, CSS-in-JS)
└── build:ide      → dist/ide/index.html+assets

vscode/ (Webpack)
└── extension.ts → dist/extension.js + 复制 webview.js → .vsix

ide/ (Gradle)
└── Kotlin → .jar + 复制 webview → .zip
```

## 快速开始

### 环境要求

| 工具 | 版本 |
|------|------|
| Node.js | >= 18 (打包 .vsix 需要 >= 20) |
| JDK | >= 17 |
| Gradle | 9.x (已内置 wrapper) |

### 一键构建

```bash
# 构建全部（VS Code + IntelliJ）
./sh/build.sh

# 单独构建
./sh/build.sh ui       # 只构建共享 UI
./sh/build.sh vscode   # 构建 VS Code 扩展
./sh/build.sh ide      # 构建 IntelliJ 插件
```

### 开发模式

```bash
# UI 开发（Vite dev server）
cd ui && npm run dev

# VS Code 扩展调试
# 在 VS Code 中打开 vscode/ 目录，按 F5 启动

# IntelliJ 插件调试
cd ide && ./gradlew runIde
```

### 安装产物

- **VS Code**: `dist/vscode/philomark-x.x.x.vsix` → VS Code 中执行 `Extensions: Install from VSIX`
- **IntelliJ**: `dist/ide/philomark-intellij-x.x.x.zip` → `Settings → Plugins → ⚙ → Install from Disk`

## 开发指南

### 修改 UI

所有 UI 代码集中在 `ui/` 目录。修改后：

1. 编辑 `ui/src/components/` 下的组件
2. 运行 `./sh/build.sh` 重新构建
3. 两个平台的 UI 自动同步更新

### 添加新组件

1. 在 `ui/src/components/` 创建组件
2. 在 `ui/src/index.ts` 中导出
3. 在 `ui/src/platforms/vscode/index.tsx` 和 `ui/src/platforms/ide/main.tsx` 中引入

### 添加新的桥接命令

1. 在组件中调用 `bridge.invoke('newCommand', { ... })`
2. VS Code 端：在 `sidebarViewProvider.ts` 或 `welcomePanel.ts` 的 `onDidReceiveMessage` 中处理
3. IntelliJ 端：在 `WebviewManager.kt` 中注册 `JBCefJSQuery` 处理

## 技术栈

| 模块 | 技术 |
|------|------|
| 共享 UI | React 18, TypeScript, Vite, CSS |
| VS Code 扩展 | VS Code Extension API, Webpack |
| IntelliJ 插件 | IntelliJ Platform SDK, Kotlin, JCEF, Gradle |

## 许可证

MIT
