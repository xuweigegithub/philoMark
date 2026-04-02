import type { PlatformBridge } from '../../bridge';

/**
 * VS Code implementation of PlatformBridge.
 * Translates bridge.invoke() calls into vscode.postMessage().
 */

interface VsCodeApi {
  postMessage(message: unknown): void;
  getState(): unknown;
  setState(state: unknown): void;
}

declare function acquireVsCodeApi(): VsCodeApi;

export class VsCodeBridge implements PlatformBridge {
  private vscode: VsCodeApi;

  constructor() {
    this.vscode = acquireVsCodeApi();
  }

  async invoke(command: string, payload?: Record<string, unknown>): Promise<void> {
    this.vscode.postMessage({ command, ...payload });
  }
}
