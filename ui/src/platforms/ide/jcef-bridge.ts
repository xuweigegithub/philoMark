/// <reference types="vite/client" />
import type { PlatformBridge } from '../../bridge';

/**
 * JCEF Bridge adapter — wraps the existing JCEF communication layer
 * behind the shared PlatformBridge interface.
 */
export class JcefBridge implements PlatformBridge {
  constructor() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).__bridgeReceive = (
      _event: string,
      _data: string
    ) => {
      // Event handling can be added here when needed
    };
  }

  async invoke(command: string, payload: Record<string, unknown> = {}): Promise<void> {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const fn = (window as any)[`__bridge_${command}`];
    if (typeof fn === 'function') {
      try {
        (fn as (arg: string) => string | null)(JSON.stringify(payload));
      } catch (e) {
        console.error(`[JcefBridge] Error invoking "${command}":`, e);
      }
    } else {
      if (import.meta.env.DEV) {
        console.warn(`[JcefBridge] Command "${command}" not available (dev mode)`);
      } else {
        console.error(`[JcefBridge] Command "${command}" not found`);
      }
    }
  }
}
