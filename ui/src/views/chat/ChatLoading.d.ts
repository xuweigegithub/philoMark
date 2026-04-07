import { AnswerStatus } from "./constant";
interface ChatLoadingProps {
    thinking: keyof typeof AnswerStatus;
    onClick?: () => void;
}
declare const ChatLoading: ({ thinking, onClick }: ChatLoadingProps) => import("react/jsx-runtime").JSX.Element;
export default ChatLoading;
//# sourceMappingURL=ChatLoading.d.ts.map