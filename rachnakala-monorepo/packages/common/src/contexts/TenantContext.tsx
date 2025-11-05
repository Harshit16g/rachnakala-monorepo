import React, { createContext, useContext, ReactNode } from 'react';
import { useTenant } from '../hooks/useTenant';

const TenantContext = createContext<ReturnType<typeof useTenant> | undefined>(undefined);

export const TenantProvider = ({ children }: { children: ReactNode }) => {
  const tenant = useTenant();
  return <TenantContext.Provider value={tenant}>{children}</TenantContext.Provider>;
};

export const useTenantContext = () => {
  const ctx = useContext(TenantContext);
  if (!ctx) throw new Error('useTenantContext must be used within TenantProvider');
  return ctx;
};

export default TenantContext;
