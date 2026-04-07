'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { IconFile, IconFolder } from "@/components/icons";
import { convertToTree } from "@/utils/drag";
import { Box, Stack } from "@mui/material";
import { Ellipsis } from "ct-mui";
const Catalog = ({ nodes, activeId, onChange }) => {
    const tree = convertToTree(nodes);
    const renderNode = (item) => (_jsxs(Box, { children: [_jsx(Box, { sx: {
                    lineHeight: '32px',
                    cursor: 'pointer',
                    color: activeId === item.id ? 'primary.main' : 'inherit',
                    fontWeight: activeId === item.id ? 'bold' : 'normal',
                    '&:hover': { color: 'primary.main' }
                }, children: _jsxs(Stack, { direction: "row", alignItems: "center", gap: 1, children: [item.type === 1 ? _jsx(IconFolder, { sx: { flexShrink: 0 } }) : _jsx(IconFile, { sx: { flexShrink: 0 } }), item.type === 2 ? _jsx(Box, { sx: { flex: 1, width: 0 }, children: _jsx(Ellipsis, { onClick: (event) => {
                                    event.stopPropagation();
                                    onChange(item.id);
                                    window.history.pushState(null, '', `/node/${item.id}`);
                                }, children: item.name }) }) : _jsx(Box, { sx: { flex: 1, width: 0 }, children: _jsx(Ellipsis, { children: item.name }) })] }) }), item.children && item.children.length > 0 && (_jsx(Box, { sx: { ml: 2.5 }, children: item.children.map((child) => renderNode(child)) }))] }, item.id));
    return _jsxs(Box, { sx: {
            width: 250,
            pr: 3,
            fontSize: 14,
            borderRight: '1px solid',
            borderColor: 'divider',
            lineHeight: '22px',
            color: 'text.primary',
        }, children: [_jsx(Box, { sx: {
                    fontSize: 16,
                    fontWeight: 'bold',
                    mb: 2,
                }, children: "\u76EE\u5F55" }), _jsx(Box, { children: tree.map((item) => renderNode(item)) })] });
};
export default Catalog;
//# sourceMappingURL=Catalog.js.map