import * as vscode from 'vscode';

export class PhiloMarkPanel {
  public static currentPanels: Map<string, PhiloMarkPanel> = new Map();

  private readonly _panel: vscode.WebviewPanel;
  private readonly _extensionUri: vscode.Uri;
  private readonly _viewType: string;
  private _disposables: vscode.Disposable[] = [];

  public static createOrShow(extensionUri: vscode.Uri, viewType: string, title: string, path?: string) {
    const column = vscode.window.activeTextEditor
      ? vscode.window.activeTextEditor.viewColumn
      : undefined;

    // If we already have a panel for this view, show it
    const existingPanel = PhiloMarkPanel.currentPanels.get(viewType);
    if (existingPanel) {
      if (path) {
        existingPanel._panel.webview.html = existingPanel._getHtmlForWebview(existingPanel._panel.webview, viewType, path);
      }
      existingPanel._panel.reveal(column);
      return;
    }

    // Otherwise, create a new panel
    const panel = vscode.window.createWebviewPanel(
      `philomark.${viewType}`,
      title,
      column || vscode.ViewColumn.One,
      {
        enableScripts: true,
        localResourceRoots: [vscode.Uri.joinPath(extensionUri, 'dist')],
      }
    );

    const newPanel = new PhiloMarkPanel(panel, extensionUri, viewType, path);
    PhiloMarkPanel.currentPanels.set(viewType, newPanel);
  }

  private constructor(panel: vscode.WebviewPanel, extensionUri: vscode.Uri, viewType: string, path?: string) {
    this._panel = panel;
    this._extensionUri = extensionUri;
    this._viewType = viewType;
    this._panel.webview.html = this._getHtmlForWebview(this._panel.webview, this._viewType, path);

    // Listen for when the panel is disposed
    this._panel.onDidDispose(() => this.dispose(), null, this._disposables);

    // Handle messages from the webview
    this._panel.webview.onDidReceiveMessage(
      (message) => {
        switch (message.command) {
          case 'openDocs':
            vscode.env.openExternal(
              vscode.Uri.parse('https://code.visualstudio.com/api')
            );
            return;
          case 'newFile':
            vscode.commands.executeCommand(
              'workbench.action.files.newUntitledFile'
            );
            return;
          case 'openApp':
            vscode.commands.executeCommand('philomark.app');
            return;
          case 'openAdmin':
            vscode.commands.executeCommand('philomark.admin');
            return;
          case 'openDiagram':
            vscode.commands.executeCommand('philomark.app', '/diagram/edit');
            return;
        }
      },
      null,
      this._disposables
    );
  }

  public dispose() {
    PhiloMarkPanel.currentPanels.delete(this._viewType);
    this._panel.dispose();
    while (this._disposables.length) {
      const d = this._disposables.pop();
      if (d) {
        d.dispose();
      }
    }
  }

  private _getHtmlForWebview(webview: vscode.Webview, viewType: string, path?: string): string {
    // Get the URI to the React bundle
    const scriptUri = webview.asWebviewUri(
      vscode.Uri.joinPath(this._extensionUri, 'dist', 'webview.js')
    );

    // Use a nonce to allowlist specific scripts
    const nonce = getNonce();

    return /*html*/ `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="Content-Security-Policy"
    content="default-src 'none';
      img-src ${webview.cspSource} https: data: blob:;
      style-src ${webview.cspSource} 'unsafe-inline' https://fonts.googleapis.com;
      font-src ${webview.cspSource} https://fonts.gstatic.com data:;
      script-src 'nonce-${nonce}';">
  <title>PhiloMark</title>
</head>
<body>
  <div id="root" data-view="${viewType}" ${path ? `data-path="${path}"` : ''}></div>
  <script nonce="${nonce}" src="${scriptUri}"></script>
</body>
</html>`;
  }
}

function getNonce(): string {
  let text = '';
  const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  for (let i = 0; i < 32; i++) {
    text += possible.charAt(Math.floor(Math.random() * possible.length));
  }
  return text;
}
