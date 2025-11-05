export interface Customer {
  id: string;
  tenantId: string;
  email: string;
  loyaltyPoints?: number;
  customerTier?: string;
  name?: string;
}
