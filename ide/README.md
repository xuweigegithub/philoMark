# PhiloMark IntelliJ IDEA Plugin

IntelliJ IDEA 插件框架，负责：
- 工具窗口（侧边栏）
- 欢迎页 Editor
- JCEF Webview 管理
- 持久化设置、启动活动、菜单动作

> **注意**：所有 UI 代码在 `../ui/` 目录。Gradle 构建时自动从 `ui/dist/ide/` 复制 webview 资源。

## 开发

```bash
# 编译（需先构建 ui/）
./gradlew buildPlugin

# 调试：启动沙箱 IDE
./gradlew runIde
```

## 构建

```bash
# 推荐使用根目录一键脚本
cd .. && ./sh/build.sh ide
```

## 项目结构

```
src/main/
├── kotlin/com/philomark/intellij/
│   ├── actions/          # 菜单动作
│   ├── toolwindow/       # 侧边栏工具窗口
│   ├── welcome/          # 欢迎页 Editor
│   ├── webview/          # JCEF Webview 管理器
│   ├── services/         # 持久化设置
│   └── startup/          # 启动活动
└── resources/
    ├── META-INF/plugin.xml
    └── webview/           # ← 构建时自动复制
```
