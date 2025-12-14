import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

import './globals.css';
import { ToastProvider } from '@/components/ui';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'PCAVI - Plateforme de Collecte',
  description: 'Plateforme interne de collecte MINCOM AVI',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <ToastProvider>
          {children}
        </ToastProvider>
      </body>
    </html>
  );
}
