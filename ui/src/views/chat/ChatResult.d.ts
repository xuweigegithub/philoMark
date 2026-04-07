import { AnswerStatus } from './constant';
interface ChatResultProps {
    conversation: {
        role: 'user' | 'assistant';
        content: string;
    }[];
    answer: string;
    loading: boolean;
    thinking: keyof typeof AnswerStatus;
    onSearch: (input: string) => void;
    handleSearchAbort: () => void;
    setThinking: (thinking: keyof typeof AnswerStatus) => void;
}
declare const ChatResult: ({ conversation, answer, loading, thinking, onSearch, handleSearchAbort, setThinking }: ChatResultProps) => import("react/jsx-runtime").JSX.Element;
export default ChatResult;
//# sourceMappingURL=ChatResult.d.ts.map