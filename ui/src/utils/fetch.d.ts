type SSECallback<T> = (data: T) => void;
type SSEErrorCallback = (error: Error) => void;
type SSECompleteCallback = () => void;
interface SSEClientOptions {
    url: string;
    headers?: Record<string, string>;
    onOpen?: SSECompleteCallback;
    onError?: SSEErrorCallback;
    onComplete?: SSECompleteCallback;
}
declare class SSEClient<T> {
    private options;
    private controller;
    private reader;
    private textDecoder;
    private buffer;
    constructor(options: SSEClientOptions);
    subscribe(body: BodyInit, onMessage: SSECallback<T>): void;
    private processChunk;
    unsubscribe(): void;
}
export default SSEClient;
//# sourceMappingURL=fetch.d.ts.map