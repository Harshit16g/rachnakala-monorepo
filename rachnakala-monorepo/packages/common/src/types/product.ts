export interface Product {
  id: string;
  tenantId: string;
  categoryId?: string;
  sku?: string;
  name: string;
  type?: string;
  price?: number;
  inventoryCount?: number;
}
