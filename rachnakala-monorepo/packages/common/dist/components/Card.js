"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Card = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const Card = ({ title, children, ...rest }) => {
    return ((0, jsx_runtime_1.jsxs)("div", { className: `bg-white shadow-sm rounded p-4 ${rest.className ?? ''}`, ...rest, children: [title && (0, jsx_runtime_1.jsx)("h3", { className: "text-lg font-medium mb-2", children: title }), (0, jsx_runtime_1.jsx)("div", { children: children })] }));
};
exports.Card = Card;
exports.default = exports.Card;
