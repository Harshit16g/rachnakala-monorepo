"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useFetch = void 0;
const react_1 = require("react");
const useFetch = (fetcher, deps = []) => {
    const [data, setData] = (0, react_1.useState)(null);
    const [isLoading, setLoading] = (0, react_1.useState)(false);
    const [error, setError] = (0, react_1.useState)(null);
    (0, react_1.useEffect)(() => {
        let mounted = true;
        setLoading(true);
        fetcher()
            .then((res) => {
            if (!mounted)
                return;
            setData(res);
        })
            .catch((err) => {
            if (!mounted)
                return;
            setError(err);
        })
            .finally(() => {
            if (!mounted)
                return;
            setLoading(false);
        });
        return () => {
            mounted = false;
        };
    }, deps);
    return { data, isLoading, error };
};
exports.useFetch = useFetch;
