import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import LoadingIcon from '@/assets/images/loading.png';
import { Box, Stack } from "@mui/material";
import Image from 'next/image';
import { AnswerStatus } from "./constant";
const ChatLoading = ({ thinking, onClick }) => {
    return _jsxs(Stack, { direction: onClick ? 'row-reverse' : 'row', alignItems: 'center', gap: 1, sx: {
            color: 'text.tertiary',
            fontSize: 12,
        }, onClick: () => onClick?.(), children: [_jsxs(Stack, { direction: onClick ? 'row-reverse' : 'row', alignItems: 'center', sx: { position: 'relative' }, children: [_jsx(Image, { src: LoadingIcon.src, alt: 'loading', width: 20, height: 20, style: { animation: 'loadingRotate 1s linear infinite' } }), _jsx(Box, { sx: { width: 6, height: 6, bgcolor: 'primary.main', borderRadius: '1px', position: 'absolute', top: 7, left: 7 } })] }), _jsx(Box, { sx: { lineHeight: 1 }, children: AnswerStatus[thinking] })] });
};
export default ChatLoading;
//# sourceMappingURL=ChatLoading.js.map