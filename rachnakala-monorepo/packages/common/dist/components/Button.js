"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Button = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const Button = ({ variant = 'primary', children, ...rest }) => {
    const base = 'px-4 py-2 rounded focus:outline-none';
    const styles = {
        primary: 'bg-primary text-white',
        secondary: 'bg-secondary text-white',
        ghost: 'bg-transparent'
    };
    return ((0, jsx_runtime_1.jsx)("button", { className: `${base} ${styles[variant] || ''}`, ...rest, children: children }));
};
exports.Button = Button;
exports.default = exports.Button;
