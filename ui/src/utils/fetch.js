class SSEClient {
    options;
    controller;
    reader;
    textDecoder;
    buffer;
    constructor(options) {
        this.options = options;
        this.controller = new AbortController();
        this.reader = null;
        this.textDecoder = new TextDecoder();
        this.buffer = '';
    }
    subscribe(body, onMessage) {
        this.controller.abort();
        this.controller = new AbortController();
        const { url, headers, onOpen, onError, onComplete } = this.options;
        const timeoutDuration = 300000;
        const timeoutId = setTimeout(() => {
            this.unsubscribe();
            onError?.(new Error('Request timed out after 5 minutes'));
        }, timeoutDuration);
        fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'text/event-stream',
                ...headers,
            },
            body,
            signal: this.controller.signal,
        })
            .then(async (response) => {
            if (!response.ok) {
                clearTimeout(timeoutId);
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            if (!response.body) {
                clearTimeout(timeoutId);
                onError?.(new Error('No response body'));
                return;
            }
            onOpen?.();
            this.reader = response.body.getReader();
            while (true) {
                const { done, value } = await this.reader.read();
                if (done) {
                    clearTimeout(timeoutId);
                    onComplete?.();
                    break;
                }
                this.processChunk(value, onMessage);
            }
        })
            .catch((error) => {
            clearTimeout(timeoutId);
            if (error.name !== 'AbortError') {
                onError?.(error);
            }
        });
    }
    processChunk(chunk, callback) {
        if (!chunk)
            return;
        this.buffer += this.textDecoder.decode(chunk, { stream: true });
        const lines = this.buffer.split('\n');
        let currentData = '';
        let isDataLine = false;
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            if (line.startsWith('data: ')) {
                if (isDataLine) {
                    currentData += '\n';
                }
                currentData += line.slice(6);
                isDataLine = true;
            }
            else if (line === '') {
                if (isDataLine) {
                    try {
                        const data = JSON.parse(currentData);
                        callback(data);
                    }
                    catch (error) {
                        console.error(error);
                        this.options.onError?.(new Error('Failed to parse SSE data'));
                    }
                    currentData = '';
                    isDataLine = false;
                }
            }
        }
        this.buffer = lines[lines.length - 1];
    }
    unsubscribe() {
        this.controller.abort();
        if (this.reader) {
            this.reader.cancel();
        }
        this.options.onComplete?.();
    }
}
export default SSEClient;
//# sourceMappingURL=fetch.js.map