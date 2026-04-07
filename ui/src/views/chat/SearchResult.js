import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { IconArrowUp } from "@/components/icons";
import { StyledCard } from "@/components/StyledHTML";
import { Box, Skeleton, Stack } from "@mui/material";
import { Ellipsis } from "ct-mui";
import Link from "next/link";
const SearchResult = ({ list, loading }) => {
    return _jsxs(Box, { sx: { width: 'calc((100% - 24px) * 0.4)' }, children: [_jsx(Box, { sx: {
                    fontSize: '20px',
                    fontWeight: '700',
                    lineHeight: '28px',
                    mb: 2,
                }, children: "\u641C\u7D22\u7ED3\u679C" }), _jsxs(StyledCard, { sx: {
                    p: 1.5,
                    height: 'calc(100vh - 226px)',
                    overflow: 'auto',
                }, children: [list.map((item, idx) => (_jsx(Box, { sx: {
                            borderBottom: idx === list.length - 1 ? 'none' : '1px dashed',
                            borderColor: 'divider',
                            mt: 1,
                            pb: 1,
                        }, children: _jsx(Link, { href: `/node/${item.node_id}`, target: "_blank", children: _jsxs(Stack, { direction: 'row', alignItems: 'center', gap: 3, justifyContent: 'space-between', sx: (theme) => ({
                                    borderRadius: '10px',
                                    px: 2,
                                    py: '14px',
                                    cursor: 'pointer',
                                    bgcolor: 'background.default',
                                    '&:hover': {
                                        bgcolor: 'background.paper',
                                        '.hover-primary': {
                                            color: theme.vars.palette.primary.main,
                                            fontWeight: '700',
                                        }
                                    }
                                }), children: [_jsxs(Box, { sx: { width: 'calc(100% - 80px)' }, children: [_jsx(Box, { className: 'hover-primary', sx: {
                                                    lineHeight: '24px',
                                                }, children: item.name }), _jsx(Ellipsis, { sx: { fontSize: 12, color: 'text.tertiary', lineHeight: '20px' }, children: item.summary })] }), _jsx(IconArrowUp, { className: 'hover-primary', sx: { color: 'text.tertiary', flexShrink: 0, fontSize: 16, transform: 'rotate(90deg)' } })] }) }) }, item.node_id))), loading && _jsx(Box, { sx: { mt: 1 }, children: _jsxs(Stack, { gap: 1, sx: {
                                borderRadius: '10px',
                                px: 2,
                                py: '14px',
                                cursor: 'pointer',
                                bgcolor: 'background.default',
                            }, children: [_jsx(Skeleton, { variant: "text", sx: { width: '40%', height: '24px' } }), _jsx(Skeleton, { variant: "text", sx: { width: '100%', height: '20px' } })] }) })] })] });
};
export default SearchResult;
//# sourceMappingURL=SearchResult.js.map