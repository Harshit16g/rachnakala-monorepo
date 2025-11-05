export const API_PREFIX = '/api/v1';

export const API_ENDPOINTS = {
  auth: {
    login: `${API_PREFIX}/auth/login`,
    me: `${API_PREFIX}/auth/me`,
    logout: `${API_PREFIX}/auth/logout`
  },
  products: {
    list: `${API_PREFIX}/products`,
    detail: (id: string) => `${API_PREFIX}/products/${id}`
  },
  orders: {
    list: `${API_PREFIX}/orders`,
    detail: (id: string) => `${API_PREFIX}/orders/${id}`
  },
  customers: {
    list: `${API_PREFIX}/customers`,
    detail: (id: string) => `${API_PREFIX}/customers/${id}`
  },
  bulkQuotations: {
    list: `${API_PREFIX}/bulk-quotations`,
    detail: (id: string) => `${API_PREFIX}/bulk-quotations/${id}`
  }
};

export const DOMAIN_ENDPOINTS = {
  admin: {
    dashboard: `${API_PREFIX}/admin/dashboard`
  },
  sales: {
    pipeline: `${API_PREFIX}/sales/pipeline`
  },
  support: {
    tickets: `${API_PREFIX}/support/tickets`
  }
};
