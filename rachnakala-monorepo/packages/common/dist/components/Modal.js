"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Modal = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const Modal = ({ open, onClose, title, children }) => {
    if (!open)
        return null;
    return ((0, jsx_runtime_1.jsxs)("div", { className: "fixed inset-0 flex items-center justify-center z-50", children: [(0, jsx_runtime_1.jsx)("div", { className: "absolute inset-0 bg-black opacity-40", onClick: onClose }), (0, jsx_runtime_1.jsxs)("div", { className: "bg-white rounded shadow-lg z-10 max-w-lg w-full p-4", children: [title && (0, jsx_runtime_1.jsx)("div", { className: "text-lg font-semibold mb-2", children: title }), (0, jsx_runtime_1.jsx)("div", { children: children }), (0, jsx_runtime_1.jsx)("div", { className: "mt-4 text-right", children: (0, jsx_runtime_1.jsx)("button", { onClick: onClose, className: "px-3 py-1 rounded bg-gray-200", children: "Close" }) })] })] }));
};
exports.Modal = Modal;
exports.default = exports.Modal;
