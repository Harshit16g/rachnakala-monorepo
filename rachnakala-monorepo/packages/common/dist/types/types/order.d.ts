export type OrderStatus = 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled' | 'returned';
export interface Order {
    id: string;
    tenantId: string;
    customerId: string;
    orderNumber: string;
    status: OrderStatus;
    totalAmount: number;
    createdAt?: string;
}
//# sourceMappingURL=order.d.ts.map