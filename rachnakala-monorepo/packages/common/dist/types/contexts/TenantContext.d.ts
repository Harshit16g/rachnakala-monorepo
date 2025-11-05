import React, { ReactNode } from 'react';
declare const TenantContext: React.Context<{
    tenantId: string | undefined;
    tenantDomain: string | undefined;
} | undefined>;
export declare const TenantProvider: ({ children }: {
    children: ReactNode;
}) => import("react/jsx-runtime").JSX.Element;
export declare const useTenantContext: () => {
    tenantId: string | undefined;
    tenantDomain: string | undefined;
};
export default TenantContext;
//# sourceMappingURL=TenantContext.d.ts.map