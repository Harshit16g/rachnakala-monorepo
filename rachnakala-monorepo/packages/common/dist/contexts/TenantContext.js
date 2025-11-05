"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useTenantContext = exports.TenantProvider = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const useTenant_1 = require("../hooks/useTenant");
const TenantContext = (0, react_1.createContext)(undefined);
const TenantProvider = ({ children }) => {
    const tenant = (0, useTenant_1.useTenant)();
    return (0, jsx_runtime_1.jsx)(TenantContext.Provider, { value: tenant, children: children });
};
exports.TenantProvider = TenantProvider;
const useTenantContext = () => {
    const ctx = (0, react_1.useContext)(TenantContext);
    if (!ctx)
        throw new Error('useTenantContext must be used within TenantProvider');
    return ctx;
};
exports.useTenantContext = useTenantContext;
exports.default = TenantContext;
