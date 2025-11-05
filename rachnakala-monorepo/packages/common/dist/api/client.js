"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiClient = void 0;
const axios_1 = __importDefault(require("axios"));
const createApiClient = (baseURL) => {
    const resolvedBaseURL = baseURL ?? (typeof window !== 'undefined' ? process.env.NEXT_PUBLIC_API_URL : undefined);
    const api = axios_1.default.create({
        baseURL: resolvedBaseURL,
        timeout: 30000,
        headers: {
            'Content-Type': 'application/json'
        }
    });
    // Request interceptor: attach Authorization and X-Tenant-ID from localStorage
    api.interceptors.request.use((config) => {
        try {
            if (typeof window !== 'undefined') {
                const token = localStorage.getItem('accessToken');
                const tenantId = localStorage.getItem('tenantId');
                if (token) {
                    config.headers = config.headers || {};
                    config.headers.Authorization = `Bearer ${token}`;
                }
                if (tenantId) {
                    config.headers = config.headers || {};
                    config.headers['X-Tenant-ID'] = tenantId;
                }
            }
        }
        catch (err) {
            // ignore localStorage errors
        }
        return config;
    });
    // Response interceptor: global error handling
    api.interceptors.response.use((res) => res, (error) => {
        const status = error?.response?.status;
        if (status === 401) {
            try {
                if (typeof window !== 'undefined') {
                    localStorage.removeItem('accessToken');
                    localStorage.removeItem('user');
                    // Redirect to login
                    window.location.href = '/auth/login';
                }
            }
            catch (e) {
                // ignore
            }
        }
        return Promise.reject(error);
    });
    return api;
};
exports.apiClient = createApiClient();
exports.default = exports.apiClient;
