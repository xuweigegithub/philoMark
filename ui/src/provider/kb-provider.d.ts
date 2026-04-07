import { KBDetail } from '@/assets/type';
export declare const KBDetailContext: import("react").Context<{
    kbDetail?: KBDetail;
    kb_id?: string;
}>;
export declare const useKBDetail: () => {
    kbDetail?: KBDetail;
    kb_id?: string;
};
export default function KBProvider({ children, kbDetail, kb_id, }: {
    children: React.ReactNode;
    kbDetail?: KBDetail;
    kb_id?: string;
}): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=kb-provider.d.ts.map