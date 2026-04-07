'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { StyledAnchor } from "@/components/StyledHTML";
import { Ellipsis } from "ct-mui";
import { useEffect, useState } from "react";
const HeadingSx = [
    { fontSize: 14, fontWeight: 400, color: 'text.secondary' },
    { fontSize: 14, fontWeight: 400, color: 'text.tertiary' },
    { fontSize: 14, fontWeight: 400, color: 'text.disabled' },
];
const DocAnchor = ({ title, headings, maxH }) => {
    const levels = Array.from(new Set(headings.map(it => it.heading).sort((a, b) => a - b))).slice(0, 3);
    const [activeId, setActiveId] = useState('');
    useEffect(() => {
        const showHeader = headings.filter(header => levels.includes(header.heading));
        const handleScroll = () => {
            const offset = 100;
            const scrollPosition = window.scrollY + offset;
            const activeHeader = showHeader.find(header => {
                const element = document.getElementById(header.id);
                if (!element)
                    return false;
                const elementTop = element.getBoundingClientRect().top + window.scrollY;
                return elementTop >= scrollPosition;
            });
            if (activeHeader) {
                setActiveId(activeHeader.id);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [headings]);
    const handleClick = (e, id) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            const offset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };
    return _jsxs(StyledAnchor, { children: [title && _jsx(Ellipsis, { arrow: true, sx: {
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    color: 'text.secondary',
                }, children: title }), headings.filter(it => levels.includes(it.heading)).map((heading) => {
                const idx = levels.indexOf(heading.heading);
                return _jsx(Ellipsis, { arrow: true, sx: {
                        cursor: 'pointer',
                        ml: (idx + 1) * 2,
                        ...HeadingSx[idx],
                        color: activeId === heading.id ? 'primary.main' : HeadingSx[idx].color,
                        ':hover': {
                            color: 'primary.main'
                        }
                    }, onClick: (e) => handleClick(e, heading.id), children: heading.title }, heading.id);
            })] });
};
export default DocAnchor;
//# sourceMappingURL=DocAnchor.js.map