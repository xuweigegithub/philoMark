'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Box, Divider, Stack } from "@mui/material";
import { TiptapReader } from 'ct-tiptap-editor';
const DocContent = ({ info, editorRef }) => {
    if (!editorRef)
        return null;
    return _jsxs(Stack, { sx: { width: 'calc(100% - 500px)', wordBreak: 'break-all', color: 'text.primary', px: 3 }, children: [_jsx(Box, { sx: {
                    fontSize: 32,
                    lineHeight: '40px',
                    fontWeight: '700',
                }, children: info?.name }), _jsx(Divider, { sx: { my: 3 } }), _jsx(Box, { sx: {
                    mb: 8
                }, children: _jsx(TiptapReader, { editorRef: editorRef }) })] });
};
export default DocContent;
//# sourceMappingURL=DocContent.js.map