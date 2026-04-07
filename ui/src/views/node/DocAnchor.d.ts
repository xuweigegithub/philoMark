interface DocAnchorProps {
    title: string;
    headings: {
        id: string;
        title: string;
        heading: number;
    }[];
    maxH: number;
}
declare const DocAnchor: ({ title, headings, maxH }: DocAnchorProps) => import("react/jsx-runtime").JSX.Element;
export default DocAnchor;
//# sourceMappingURL=DocAnchor.d.ts.map