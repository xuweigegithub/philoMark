import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { resolve } from 'path'

const target = process.env.BUILD_TARGET // 'vscode' | 'ide'

const commonAlias = {
  '@': resolve(__dirname, 'src'),
  'next/navigation': resolve(__dirname, 'src/mocks/next-navigation.ts'),
  'next/image': resolve(__dirname, 'src/mocks/next-image.tsx'),
  'next/link': resolve(__dirname, 'src/mocks/next-link.tsx'),
  'next/font/local': resolve(__dirname, 'src/mocks/next-font.ts'),
  'next/headers': resolve(__dirname, 'src/mocks/next-headers.ts'),
};

// VS Code: single IIFE JS file with CSS injected at runtime
const vscodeConfig = defineConfig({
  plugins: [react(), cssInjectedByJsPlugin()],
  resolve: {
    alias: commonAlias
  },
  build: {
    outDir: 'dist/vscode',
    emptyOutDir: true,
    lib: {
      entry: resolve(__dirname, 'src/platforms/vscode/index.tsx'),
      formats: ['iife'],
      name: 'PhiloMarkWebview',
      fileName: () => 'webview.js',
    },
    rollupOptions: {
      // React & ReactDOM are bundled in (not external)
    },
    cssCodeSplit: false,
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
})

// IntelliJ: standard Vite build with index.html (for JCEF)
const ideConfig = defineConfig({
  plugins: [react(), viteSingleFile()],
  resolve: {
    alias: commonAlias
  },
  base: './', // Relative paths for JCEF local file loading
  build: {
    outDir: 'dist/ide',
    emptyOutDir: true,
    rollupOptions: {
      input: resolve(__dirname, 'index.html'),
    },
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
})

export default target === 'ide' ? ideConfig : vscodeConfig
