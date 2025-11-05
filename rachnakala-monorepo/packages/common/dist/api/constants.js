"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DOMAIN_ENDPOINTS = exports.API_ENDPOINTS = exports.API_PREFIX = void 0;
exports.API_PREFIX = '/api/v1';
exports.API_ENDPOINTS = {
    auth: {
        login: `${exports.API_PREFIX}/auth/login`,
        me: `${exports.API_PREFIX}/auth/me`,
        logout: `${exports.API_PREFIX}/auth/logout`
    },
    products: {
        list: `${exports.API_PREFIX}/products`,
        detail: (id) => `${exports.API_PREFIX}/products/${id}`
    },
    orders: {
        list: `${exports.API_PREFIX}/orders`,
        detail: (id) => `${exports.API_PREFIX}/orders/${id}`
    },
    customers: {
        list: `${exports.API_PREFIX}/customers`,
        detail: (id) => `${exports.API_PREFIX}/customers/${id}`
    },
    bulkQuotations: {
        list: `${exports.API_PREFIX}/bulk-quotations`,
        detail: (id) => `${exports.API_PREFIX}/bulk-quotations/${id}`
    }
};
exports.DOMAIN_ENDPOINTS = {
    admin: {
        dashboard: `${exports.API_PREFIX}/admin/dashboard`
    },
    sales: {
        pipeline: `${exports.API_PREFIX}/sales/pipeline`
    },
    support: {
        tickets: `${exports.API_PREFIX}/support/tickets`
    }
};
