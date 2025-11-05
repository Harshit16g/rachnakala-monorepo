"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useAuthContext = exports.AuthProvider = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const client_1 = require("../api/client");
const constants_1 = require("../api/constants");
const AuthContext = (0, react_1.createContext)(undefined);
const AuthProvider = ({ children }) => {
    const [user, setUser] = (0, react_1.useState)(undefined);
    const [loading, setLoading] = (0, react_1.useState)(false);
    const login = async (email, password) => {
        setLoading(true);
        const res = await client_1.apiClient.post(constants_1.API_ENDPOINTS.auth.login, { email, password });
        const token = res?.data?.token;
        const userData = res?.data?.user;
        if (token) {
            try {
                localStorage.setItem('accessToken', token);
                if (userData) {
                    localStorage.setItem('user', JSON.stringify(userData));
                }
            }
            catch (e) { }
            setUser(userData);
        }
        setLoading(false);
    };
    const logout = () => {
        try {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('user');
        }
        catch (e) { }
        setUser(null);
    };
    return ((0, jsx_runtime_1.jsx)(AuthContext.Provider, { value: { user, loading, login, logout }, children: children }));
};
exports.AuthProvider = AuthProvider;
const useAuthContext = () => {
    const ctx = (0, react_1.useContext)(AuthContext);
    if (!ctx)
        throw new Error('useAuthContext must be used within AuthProvider');
    return ctx;
};
exports.useAuthContext = useAuthContext;
