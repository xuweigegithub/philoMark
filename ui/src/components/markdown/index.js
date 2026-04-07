import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { addOpacityToColor, copyText } from '@/utils';
import { Box, IconButton, useTheme } from '@mui/material';
import { Icon } from 'ct-mui';
import Image from 'next/image';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import SyntaxHighlighter from 'react-syntax-highlighter';
import { anOldHope } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import remarkBreaks from 'remark-breaks';
import remarkGfm from 'remark-gfm';
const MarkDown = ({ loading = false, content }) => {
    const theme = useTheme();
    const [showThink, setShowThink] = useState(false);
    let answer = content;
    if (!answer.includes('\n\n</think>')) {
        const idx = answer.indexOf('\n</think>');
        if (idx !== -1) {
            answer = content.slice(0, idx) + '\n\n</think>' + content.slice(idx + 9);
        }
    }
    if (content.length === 0)
        return null;
    return _jsx(Box, { className: 'markdown-body', sx: {
            fontSize: '14px',
            background: 'transparent',
            '#chat-thinking': {
                display: 'flex',
                alignItems: 'flex-end',
                gap: '16px',
                fontSize: '12px',
                color: 'text.tertiary',
                marginBottom: '40px',
                lineHeight: '20px',
                bgcolor: 'background.paper',
                padding: '16px',
                cursor: 'pointer',
                borderRadius: '10px',
                div: {
                    transition: 'height 0.3s',
                    overflow: 'hidden',
                    height: showThink ? 'auto' : '60px',
                },
            }
        }, children: _jsx(ReactMarkdown, { remarkPlugins: [remarkGfm, remarkBreaks], rehypePlugins: [
                rehypeRaw,
                [
                    rehypeSanitize,
                    {
                        tagNames: [
                            ...defaultSchema.tagNames,
                            'think',
                            'error'
                        ]
                    },
                ],
            ], components: {
                // @ts-ignore
                think: (props) => {
                    return _jsxs("div", { id: 'chat-thinking', children: [_jsx("div", { className: !showThink ? 'three-ellipsis' : '', ...props }), !loading && _jsx(IconButton, { size: 'small', onClick: () => setShowThink(!showThink), sx: {
                                    bgcolor: 'background.paper',
                                    ':hover': {
                                        bgcolor: addOpacityToColor(theme.palette.primary.main, 0.1),
                                        color: theme.palette.primary.main,
                                    }
                                }, children: _jsx(Icon, { type: 'icon-xiajiantou', sx: { fontSize: 18, flexShrink: 0, transform: showThink ? 'rotate(-180deg)' : 'rotate(0deg)' } }) })] });
                },
                error: (props) => {
                    return _jsx("div", { className: 'chat-error', ...props });
                },
                h1: (props) => _jsx("h2", { ...props }),
                a: ({ children, style, ...rest }) => (_jsx("a", { ...rest, target: "_blank", rel: "noopener noreferrer", style: {
                        color: theme.palette.primary.main,
                        textDecoration: 'underline',
                        ...style
                    }, children: children })),
                img: (props) => {
                    const { style, alt, src, width, height, ...rest } = props;
                    return (_jsx(Image, { alt: alt || 'markdown-img', src: (src || ''), ...rest, style: {
                            width: width || 'auto',
                            height: height || 'auto',
                            ...style,
                            borderRadius: '10px',
                            marginLeft: '5px',
                            boxShadow: '0px 0px 3px 1px rgba(0,0,5,0.15)',
                            cursor: 'pointer',
                        }, referrerPolicy: 'no-referrer' }));
                },
                code({ children, className, ...rest }) {
                    const match = /language-(\w+)/.exec(className || '');
                    return match ? (_jsx(SyntaxHighlighter, { showLineNumbers: true, ...rest, language: match[1] || 'bash', style: anOldHope, onClick: () => {
                            copyText(String(children).replace(/\n$/, ''));
                        }, children: String(children).replace(/\n$/, '') })) : (_jsx("code", { ...rest, className: className, onClick: () => {
                            copyText(String(children));
                        }, children: children }));
                },
            }, children: answer }) });
};
export default MarkDown;
//# sourceMappingURL=index.js.map