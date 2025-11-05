"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useAuth = void 0;
const react_1 = require("react");
const client_1 = require("../api/client");
const constants_1 = require("../api/constants");
const useAuth = () => {
    const [user, setUser] = (0, react_1.useState)(() => {
        try {
            if (typeof window !== 'undefined') {
                const raw = localStorage.getItem('user');
                return raw ? JSON.parse(raw) : null;
            }
        }
        catch (e) {
            return null;
        }
        return null;
    });
    const [loading, setLoading] = (0, react_1.useState)(false);
    const login = async (email, password) => {
        setLoading(true);
        try {
            const res = await client_1.apiClient.post(constants_1.API_ENDPOINTS.auth.login, { email, password });
            const token = res?.data?.token;
            const userData = res?.data?.user;
            if (token) {
                try {
                    localStorage.setItem('accessToken', token);
                    if (userData)
                        localStorage.setItem('user', JSON.stringify(userData));
                }
                catch (e) {
                    // ignore storage errors
                }
                setUser(userData ?? null);
            }
            return userData ?? null;
        }
        finally {
            setLoading(false);
        }
    };
    const logout = () => {
        try {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('user');
        }
        catch (e) { }
        setUser(null);
    };
    return {
        user,
        loading,
        login,
        logout,
    };
};
exports.useAuth = useAuth;
exports.default = exports.useAuth;
