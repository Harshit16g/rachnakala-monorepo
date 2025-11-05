"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Input = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const Input = ({ label, ...rest }) => {
    return ((0, jsx_runtime_1.jsxs)("label", { className: "block", children: [label && (0, jsx_runtime_1.jsx)("span", { className: "text-sm text-gray-700 mb-1 block", children: label }), (0, jsx_runtime_1.jsx)("input", { ...rest, className: `w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary ${rest.className ?? ''}` })] }));
};
exports.Input = Input;
exports.default = exports.Input;
