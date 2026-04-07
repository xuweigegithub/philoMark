import { jsx as _jsx } from "react/jsx-runtime";
import { useKBDetail } from "@/provider/kb-provider";
import { Box, Stack } from "@mui/material";
import Link from "next/link";
const QuestionList = () => {
    const { kbDetail } = useKBDetail();
    if (!kbDetail?.settings?.recommend_questions)
        return null;
    return _jsx(Stack, { direction: "row", alignItems: 'center', justifyContent: 'center', flexWrap: "wrap", gap: 2, sx: { mt: 3, mb: 10 }, children: kbDetail?.settings?.recommend_questions?.map((item) => (_jsx(Link, { href: `/chat?search=${item}`, target: "_blank", children: _jsx(Box, { sx: {
                    border: '1px solid',
                    borderRadius: '16px',
                    fontSize: 14,
                    color: 'text.secondary',
                    lineHeight: '32px',
                    height: '32px',
                    borderColor: 'divider',
                    px: 2,
                    cursor: 'pointer',
                    '&:hover': {
                        borderColor: 'primary.main',
                        color: 'primary.main',
                    }
                }, children: item }) }, item))) });
};
export default QuestionList;
//# sourceMappingURL=QuestionList.js.map