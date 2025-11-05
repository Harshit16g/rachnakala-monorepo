export * from './tenant';
export * from './user';
export * from './customer';
export * from './product';
export * from './order';
export * from './bulkQuotation';
export * from './address';
export interface ApiResponse<T = any> {
    data: T;
    message?: string;
}
export interface PaginationParams {
    page?: number;
    pageSize?: number;
    sortBy?: string;
}
export interface PaginatedResponse<T = any> {
    items: T[];
    total: number;
    page: number;
    pageSize: number;
}
//# sourceMappingURL=index.d.ts.map