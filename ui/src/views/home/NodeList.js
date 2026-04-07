import { jsx as _jsx } from "react/jsx-runtime";
import { useKBDetail } from "@/provider/kb-provider";
import { Stack } from "@mui/material";
import NodeCard from "./NodeCard";
const NodeList = () => {
    const { kbDetail } = useKBDetail();
    return _jsx(Stack, { direction: "row", flexWrap: "wrap", gap: 2, sx: { mt: '60px', mb: 10 }, children: kbDetail?.recommend_nodes?.map((item) => (_jsx(NodeCard, { node: item }, item.id))) });
};
export default NodeList;
//# sourceMappingURL=NodeList.js.map