import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { AuthProvider } from '@rachnakala/common/contexts/AuthContext';
import { TenantProvider } from '@rachnakala/common/contexts/TenantContext';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'RachnaKala - Storefront',
  description: 'Handcrafted with love',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <TenantProvider>{children}</TenantProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
