export declare function addOpacityToColor(color: string, opacity: number): string;
/**
 * 判断当前页面是否在iframe中
 * @returns {boolean} 如果在iframe中返回true，否则返回false
 */
export declare function isInIframe(): boolean;
export declare const copyText: (text: string, callback?: () => void) => void;
export declare function getOrigin(req: any): string;
export declare const extractHeadings: (html: string) => {
    title: string;
    heading: 1 | 2 | 3 | 4 | 5 | 6;
    id: string;
}[];
//# sourceMappingURL=index.d.ts.map