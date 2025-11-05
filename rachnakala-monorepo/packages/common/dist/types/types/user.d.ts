export type UserRole = 'admin' | 'customer' | 'sales_agent' | 'support';
export interface User {
    id: string;
    tenantId: string;
    email: string;
    role: UserRole;
    name?: string;
}
//# sourceMappingURL=user.d.ts.map