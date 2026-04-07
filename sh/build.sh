#!/usr/bin/env bash
#
# 一键构建脚本 — 编译共享 UI 包、打包 VS Code 扩展和 IntelliJ 插件
#
# Usage:
#   ./sh/build.sh          # 构建全部
#   ./sh/build.sh ui       # 只构建共享 UI 包
#   ./sh/build.sh vscode   # 只构建 VS Code 扩展
#   ./sh/build.sh ide      # 只构建 IntelliJ 插件

set -euo pipefail

# 项目根目录
ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m'

info()    { echo -e "${CYAN}[INFO]${NC} $*"; }
success() { echo -e "${GREEN}[OK]${NC}   $*"; }
warn()    { echo -e "${YELLOW}[WARN]${NC} $*"; }
fail()    { echo -e "${RED}[FAIL]${NC} $*"; exit 1; }

# ──────────────────────────────────────────────
# Step 1: 构建共享 UI 包（含 VS Code 和 IDE 的 webview 产物）
# ──────────────────────────────────────────────
build_ui() {
  info "构建共享 UI 包 (ui/) ..."
  cd "$ROOT_DIR/ui"
  npm install --silent --legacy-peer-deps
  npm run build
  success "共享 UI 包构建完成"
  info "  └─ dist/vscode/webview.js (VS Code webview)"
  info "  └─ dist/ide/index.html    (IntelliJ webview)"
}

# ──────────────────────────────────────────────
# Step 2: 构建 VS Code 扩展 (.vsix)
# ──────────────────────────────────────────────
build_vscode() {
  info "构建 VS Code 扩展 (vscode/) ..."
  cd "$ROOT_DIR/vscode"
  npm install --silent --legacy-peer-deps

  # Webpack 只编译 extension.ts + 复制 ui/dist/vscode/webview.js
  npm run package

  # 打包 .vsix（需要 Node >= 20）
  local NODE20_DIR=""
  for dir in "$HOME/.nvm/versions/node"/v2[0-9]*/  "$HOME/.nvm/versions/node"/v[3-9]*/; do
    if [ -d "$dir" ]; then
      NODE20_DIR="$dir"
    fi
  done

  mkdir -p "$ROOT_DIR/dist/vscode"

  if [ -n "$NODE20_DIR" ]; then
    info "使用 ${NODE20_DIR##*/} 打包 .vsix ..."
    echo "y" | PATH="${NODE20_DIR}bin:$PATH" npx -y @vscode/vsce package --no-dependencies -o "$ROOT_DIR/dist/vscode/"
    success "VS Code .vsix 打包完成 → dist/vscode/"
  else
    cp -r dist/* "$ROOT_DIR/dist/vscode/"
    warn "未找到 Node >= 20，跳过 .vsix 打包"
    success "VS Code 扩展构建完成 → dist/vscode/ (webpack 产物)"
  fi
}

# ──────────────────────────────────────────────
# Step 3: 构建 IntelliJ 插件 (.zip)
# ──────────────────────────────────────────────
build_ide() {
  info "构建 IntelliJ 插件 (ide/) ..."
  cd "$ROOT_DIR/ide"
  rm -f build/distributions/*.zip

  # Gradle buildPlugin 会从 ui/dist/ide/ 复制 webview 资源
  ./gradlew buildPlugin

  ZIP_FILE=$(ls -t build/distributions/*.zip 2>/dev/null | head -n 1)
  if [ -n "$ZIP_FILE" ]; then
    mkdir -p "$ROOT_DIR/dist/ide"
    cp "$ZIP_FILE" "$ROOT_DIR/dist/ide/"
    success "IntelliJ 插件打包完成 → dist/ide/$(basename "$ZIP_FILE")"
  else
    success "IntelliJ 插件构建完成 → ide/build/"
  fi
}

# ──────────────────────────────────────────────
# Main
# ──────────────────────────────────────────────
main() {
  local target="${1:-all}"

  echo ""
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  echo "  🚀 PhiloMark / 帮你写 — 构建脚本"
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  echo ""

  mkdir -p "$ROOT_DIR/dist"

  case "$target" in
    ui)
      build_ui
      ;;
    vscode)
      build_ui
      build_vscode
      ;;
    ide)
      build_ui
      build_ide
      ;;
    all|"")
      build_ui
      build_vscode
      build_ide
      ;;
    *)
      fail "未知目标: $target (可选: ui, vscode, ide, all)"
      ;;
  esac

  echo ""
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  success "全部构建完成! 输出目录: dist/"
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  echo ""

  if [ -d "$ROOT_DIR/dist" ]; then
    info "构建产物:"
    find "$ROOT_DIR/dist" -type f -exec ls -lh {} \; 2>/dev/null | awk '{print "  " $NF " (" $5 ")"}'
  fi
}

main "$@"
