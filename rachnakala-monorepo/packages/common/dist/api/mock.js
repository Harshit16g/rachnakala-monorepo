"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mockOrders = exports.mockProducts = exports.mockDelay = void 0;
const mockDelay = (ms) => new Promise((r) => setTimeout(r, ms));
exports.mockDelay = mockDelay;
exports.mockProducts = Array.from({ length: 10 }).map((_, i) => ({
    id: `prod-${i + 1}`,
    tenantId: `tenant-1`,
    categoryId: `cat-${(i % 3) + 1}`,
    sku: `SKU-${1000 + i}`,
    name: `Sample Product ${i + 1}`,
    type: i % 2 === 0 ? 'simple' : 'configurable',
    price: 100 + i * 10,
    inventoryCount: 50 - i
}));
exports.mockOrders = Array.from({ length: 5 }).map((_, i) => ({
    id: `order-${i + 1}`,
    tenantId: `tenant-1`,
    customerId: `cust-${(i % 3) + 1}`,
    orderNumber: `ORD-${2025000 + i}`,
    status: ['paid', 'shipped', 'delivered'][i % 3],
    totalAmount: 200 + i * 50,
    createdAt: new Date(Date.now() - i * 86400000).toISOString()
}));
