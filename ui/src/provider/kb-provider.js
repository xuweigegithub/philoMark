"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext } from 'react';
export const KBDetailContext = createContext({
    kbDetail: undefined,
    kb_id: undefined,
});
export const useKBDetail = () => useContext(KBDetailContext);
export default function KBProvider({ children, kbDetail, kb_id, }) {
    return _jsx(KBDetailContext.Provider, { value: { kbDetail, kb_id }, children: children });
}
//# sourceMappingURL=kb-provider.js.map