import { createContext, useContext } from 'react';

/**
 * Platform-agnostic communication bridge.
 *
 * VS Code implements this via `acquireVsCodeApi().postMessage()`
 * IntelliJ implements this via JCEF injected `window.__bridge_xxx` functions.
 *
 * Components call `useBridge().invoke('newFile')` without knowing the platform.
 */
export interface PlatformBridge {
  /**
   * Invoke a command on the host IDE.
   * @param command - The command name (e.g., 'newFile', 'openDocs')
   * @param payload - Optional payload data
   */
  invoke(command: string, payload?: Record<string, unknown>): Promise<void>;
}

/**
 * React Context for dependency-injecting the platform bridge.
 * Each platform's entry point wraps <App /> in <BridgeProvider value={...}>.
 */
export const BridgeContext = createContext<PlatformBridge | null>(null);

/**
 * Hook to access the platform bridge from any shared component.
 * Throws if used outside a BridgeProvider — catches wiring bugs early.
 */
export function useBridge(): PlatformBridge {
  const bridge = useContext(BridgeContext);
  if (!bridge) {
    throw new Error(
      'useBridge() must be used inside a <BridgeContext.Provider>. ' +
        'Make sure your platform entry point provides a bridge implementation.'
    );
  }
  return bridge;
}
