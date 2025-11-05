"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useTenant = void 0;
const useTenant = () => {
    const getTenantId = () => {
        try {
            if (typeof window !== 'undefined') {
                return localStorage.getItem('tenantId') || undefined;
            }
        }
        catch (e) {
            return undefined;
        }
        return undefined;
    };
    const getTenantDomain = () => {
        try {
            if (typeof window !== 'undefined') {
                return window.location.hostname;
            }
        }
        catch (e) {
            return undefined;
        }
        return undefined;
    };
    return {
        tenantId: getTenantId(),
        tenantDomain: getTenantDomain()
    };
};
exports.useTenant = useTenant;
