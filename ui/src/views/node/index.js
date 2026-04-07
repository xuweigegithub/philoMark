'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useKBDetail } from "@/provider/kb-provider";
import { Stack } from "@mui/material";
import { useTiptapEditor } from "ct-tiptap-editor";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import Catalog from "./Catalog";
import DocAnchor from "./DocAnchor";
import DocContent from "./DocContent";
const Doc = ({ node: defaultNode, nodeList }) => {
    const { id: defaultId } = useParams();
    const { kb_id } = useKBDetail();
    const [id, setId] = useState(defaultId || '');
    const [node, setNode] = useState(defaultNode);
    const [headings, setHeadings] = useState([]);
    const [maxH, setMaxH] = useState(0);
    const editorRef = useTiptapEditor({
        content: node?.content || '',
        editable: false,
    });
    const getData = useCallback(async (id) => {
        try {
            const res = await fetch(`/share/v1/node/detail?id=${id}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'x-kb-id': kb_id || '',
                }
            });
            const result = await res.json();
            setNode(result.data);
        }
        catch (error) {
            console.error('Error fetching document content:', error);
        }
    }, [kb_id]);
    useEffect(() => {
        if (node) {
            if (editorRef) {
                editorRef.setContent(node?.content || '').then((headings) => {
                    setHeadings(headings);
                    setMaxH(Math.min(...headings.map(h => h.heading)));
                });
            }
        }
    }, [node]);
    useEffect(() => {
        getData(id);
    }, [id, getData]);
    return _jsxs(Stack, { direction: 'row', alignItems: 'stretch', sx: { mt: 12, position: 'relative', zIndex: 1 }, children: [nodeList && _jsx(Catalog, { activeId: id, nodes: nodeList, onChange: setId }), node && _jsx(DocContent, { info: node, editorRef: editorRef }), node && _jsx(DocAnchor, { title: node?.name, headings: headings, maxH: maxH })] });
};
export default Doc;
//# sourceMappingURL=index.js.map