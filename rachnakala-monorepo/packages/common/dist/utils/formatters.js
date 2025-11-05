"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatDate = exports.formatCurrency = void 0;
const formatCurrency = (amount, currency = 'INR') => {
    try {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
    }
    catch (e) {
        return `${amount}`;
    }
};
exports.formatCurrency = formatCurrency;
const formatDate = (date) => {
    if (!date)
        return '';
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toLocaleString('en-IN');
};
exports.formatDate = formatDate;
