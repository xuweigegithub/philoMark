# PhiloMark VS Code Extension

VS Code 扩展框架，负责：
- 注册命令（`philomark.welcome`, `philomark.helloWorld`）
- 管理 Webview Panel（欢迎页）和 Webview View（侧边栏）
- 加载 `ui/` 构建的 `webview.js`

> **注意**：所有 UI 代码在 `../ui/` 目录。本目录不含任何 React/前端代码。

## 开发

```bash
# 编译（需先构建 ui/）
npm run compile

# 调试：在 VS Code 中按 F5
```

## 构建

```bash
# 推荐使用根目录一键脚本
cd .. && ./sh/build.sh vscode
```
