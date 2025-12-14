import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ToastProvider } from '@/components/ui';
import { ClientWrapper } from '@/components/layout/client-wrapper';
import { SidebarProvider } from '@/components/layout/sidebar-context';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Admin AVI - Portail de Diffusion',
  description: 'Plateforme de diffusion des dépêches MINCOM AVI',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <ClientWrapper>
          <SidebarProvider>
            <ToastProvider>
              {children}
            </ToastProvider>
          </SidebarProvider>
        </ClientWrapper>
      </body>
    </html>
  );
}
