'use client';

/**
 * MainLayout Admin AVI - Layout principal responsive
 * - Desktop (≥1280px): Sidebar visible, toutes fonctionnalités
 * - Tablette (768-1279px): Sidebar repliable avec toggle
 * - Mobile (<768px): Sidebar masquée, menu hamburger
 */

import { ReactNode } from 'react';
import { Sidebar } from './sidebar';
import { Header } from './header';
import { useSidebar } from './sidebar-context';
import { cn } from '@avi/ui';

interface MainLayoutProps {
  children: ReactNode;
  title?: string;
  breadcrumb?: { label: string; href?: string }[];
}

export function MainLayout({ children, title, breadcrumb }: MainLayoutProps) {
  const { isCollapsed, isMobileOpen, toggleCollapsed, toggleMobile, closeMobile } = useSidebar();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden animate-fade-in"
          onClick={closeMobile}
        />
      )}

      {/* Sidebar */}
      <Sidebar
        isCollapsed={isCollapsed}
        isMobileOpen={isMobileOpen}
        onToggle={toggleCollapsed}
        onCloseMobile={closeMobile}
      />

      {/* Main content */}
      <div
        className={cn(
          'transition-all duration-300 min-h-screen',
          // Desktop: pl basé sur collapsed state
          'xl:pl-64',
          isCollapsed && 'xl:pl-20',
          // Tablette: pl-20 toujours (sidebar collapsed par défaut)
          'md:pl-20',
          // Mobile: pas de padding left
          'pl-0'
        )}
      >
        {/* Header */}
        <Header
          title={title}
          breadcrumb={breadcrumb}
          onMobileMenuToggle={toggleMobile}
          isMobileMenuOpen={isMobileOpen}
        />

        {/* Page content */}
        <main className="p-4 md:p-6 max-w-[1600px] mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
