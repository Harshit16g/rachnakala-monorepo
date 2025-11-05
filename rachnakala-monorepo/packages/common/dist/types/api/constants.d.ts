export declare const API_PREFIX = "/api/v1";
export declare const API_ENDPOINTS: {
    auth: {
        login: string;
        me: string;
        logout: string;
    };
    products: {
        list: string;
        detail: (id: string) => string;
    };
    orders: {
        list: string;
        detail: (id: string) => string;
    };
    customers: {
        list: string;
        detail: (id: string) => string;
    };
    bulkQuotations: {
        list: string;
        detail: (id: string) => string;
    };
};
export declare const DOMAIN_ENDPOINTS: {
    admin: {
        dashboard: string;
    };
    sales: {
        pipeline: string;
    };
    support: {
        tickets: string;
    };
};
//# sourceMappingURL=constants.d.ts.map