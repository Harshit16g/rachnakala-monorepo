"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const formatters_1 = require("../utils/formatters");
test('formatCurrency formats INR', () => {
    const out = (0, formatters_1.formatCurrency)(1234);
    expect(typeof out).toBe('string');
});
test('formatDate returns string for date input', () => {
    const out = (0, formatters_1.formatDate)('2020-01-01T00:00:00Z');
    expect(typeof out).toBe('string');
});
