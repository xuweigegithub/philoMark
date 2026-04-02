//@ts-check

'use strict';

const path = require('path');
const fs = require('fs');

//@ts-check
/** @typedef {import('webpack').Configuration} WebpackConfig */

/**
 * Copy pre-built webview.js from ui/dist/vscode/ into vscode/dist/
 * This replaces the old webpack webview build — all webview code now lives in ui/
 */
class CopyWebviewPlugin {
  apply(compiler) {
    compiler.hooks.afterEmit.tapAsync('CopyWebviewPlugin', (_compilation, callback) => {
      const src = path.resolve(__dirname, '../ui/dist/vscode/webview.js');
      const dest = path.resolve(__dirname, 'dist/webview.js');
      if (fs.existsSync(src)) {
        fs.copyFileSync(src, dest);
      } else {
        console.warn('[CopyWebviewPlugin] webview.js not found at', src);
        console.warn('  Run "npm run build" in ui/ first.');
      }
      callback();
    });
  }
}

/** @type WebpackConfig */
const extensionConfig = {
  target: 'node', // VS Code extensions run in a Node.js-context
  mode: 'none',

  entry: './src/extension.ts',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'extension.js',
    libraryTarget: 'commonjs2'
  },
  externals: {
    vscode: 'commonjs vscode'
  },
  resolve: {
    extensions: ['.ts', '.js']
  },
  module: {
    rules: [
      {
        test: /\.ts$/,
        exclude: /node_modules/,
        use: [
          {
            loader: 'ts-loader'
          }
        ]
      }
    ]
  },
  plugins: [new CopyWebviewPlugin()],
  devtool: 'nosources-source-map',
  infrastructureLogging: {
    level: "log",
  },
};

module.exports = [extensionConfig];