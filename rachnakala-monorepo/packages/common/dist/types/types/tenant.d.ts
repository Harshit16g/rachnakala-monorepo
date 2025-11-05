export interface TenantConfig {
    [key: string]: any;
}
export interface Tenant {
    id: string;
    domain: string;
    name: string;
    config?: TenantConfig;
}
//# sourceMappingURL=tenant.d.ts.map