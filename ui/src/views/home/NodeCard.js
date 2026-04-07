import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { IconFile, IconFolder } from "@/components/icons";
import { StyledCard } from "@/components/StyledHTML";
import { Box, Stack } from "@mui/material";
import { Ellipsis } from "ct-mui";
import Link from "next/link";
const NodeFolder = ({ node }) => {
    return _jsxs(Stack, { direction: "column", justifyContent: "space-between", sx: { cursor: 'pointer', height: '100%' }, children: [_jsxs(Stack, { direction: "row", spacing: 2, alignItems: "center", sx: { mb: 2, flexShrink: 0 }, children: [_jsx(IconFolder, {}), _jsx(Ellipsis, { sx: { fontSize: '18px', lineHeight: '26px' }, children: node.name })] }), _jsx(Box, { sx: { flex: 1 }, children: node.recommend_nodes && node.recommend_nodes.length > 0 &&
                    node.recommend_nodes
                        .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
                        .slice(0, 4)
                        .map(it => _jsx(Box, { sx: { color: 'text.secondary', '&:hover': { color: 'primary.main' } }, children: _jsx(Link, { href: `/node/${it.id}`, target: "_blank", children: _jsxs(Stack, { direction: "row", alignItems: 'center', gap: 1, sx: { fontSize: 14, lineHeight: '21px' }, children: [_jsx(IconFile, { sx: { mt: '-2px' } }), _jsx(Ellipsis, { children: it.name })] }) }) }, it.id)) }), _jsx(Stack, { direction: "row", gap: 2, justifyContent: "flex-end", sx: { mt: 2, flexShrink: 0 }, children: _jsx(Link, { href: `/node/${node.id}`, target: "_blank", children: _jsx(Box, { sx: {
                            color: 'primary.main', fontSize: 14, ':hover': {
                                fontWeight: 'bold'
                            }
                        }, children: "\u67E5\u770B\u66F4\u591A" }) }) })] });
};
const NodeFile = ({ node }) => {
    return _jsx(Link, { href: `/node/${node.id}`, target: "_blank", children: _jsxs(Stack, { direction: "column", justifyContent: "space-between", sx: { cursor: 'pointer', height: '100%' }, children: [_jsxs(Stack, { direction: "row", spacing: 2, alignItems: "center", sx: { mb: 2, flexShrink: 0 }, children: [_jsx(IconFile, {}), _jsx(Ellipsis, { sx: { fontSize: '18px', lineHeight: '26px' }, children: node.name })] }), _jsx(Box, { sx: { flex: 1 }, children: node.summary ? _jsx(Box, { className: "ellipsis-4", sx: { color: 'text.secondary', fontSize: 14 }, children: node.summary })
                        : _jsx(Box, { sx: { color: 'text.disabled', fontSize: 14 }, children: "\u6682\u65E0\u6458\u8981" }) }), _jsx(Stack, { direction: "row", gap: 2, justifyContent: "flex-end", sx: { mt: 2, flexShrink: 0 }, children: _jsx(Box, { sx: {
                            color: 'primary.main', fontSize: 14, ':hover': {
                                fontWeight: 'bold'
                            }
                        }, children: "\u67E5\u770B\u8BE6\u60C5" }) })] }) });
};
const DocCard = ({ node }) => {
    return _jsx(StyledCard, { sx: {
            width: 'calc((100% - 32px) / 3)',
            transition: 'all 0.3s ease',
            ':hover': {
                boxShadow: '0px 0px 10px 0px rgba(0, 0, 0, 0.1)',
            }
        }, children: node.type === 2 ? _jsx(NodeFile, { node: node }) : _jsx(NodeFolder, { node: node }) });
};
export default DocCard;
//# sourceMappingURL=NodeCard.js.map