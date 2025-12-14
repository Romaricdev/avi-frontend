'use client';

/**
 * MainLayout — Layout principal PCAVI
 * Adapte selon le type de page (A: Operationnel, B: Analytique, C: Immersif)
 * Gere letat collapsed de la sidebar
 */

import { useState, useEffect } from 'react';
import { Sidebar } from './sidebar';
import { Header } from './header';
import { cn } from '@avi/ui';

type PageType = 'operational' | 'analytical' | 'immersive' | 'A' | 'B' | 'C';

interface MainLayoutProps {
  children: React.ReactNode;
  title: string;
  breadcrumb?: { label: string; href?: string }[];
  pageType?: PageType;
  fullWidth?: boolean;
  noPadding?: boolean;
}

// Map short page types to full names
const normalizePageType = (type: PageType): 'operational' | 'analytical' | 'immersive' => {
  if (type === 'A') return 'operational';
  if (type === 'B') return 'analytical';
  if (type === 'C') return 'immersive';
  return type;
};

export function MainLayout({ 
  children, 
  title, 
  breadcrumb,
  pageType = 'operational',
  fullWidth = false,
  noPadding = false,
}: MainLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Persist collapsed state in localStorage
  useEffect(() => {
    const saved = localStorage.getItem('sidebar-collapsed');
    if (saved !== null) {
      setSidebarCollapsed(JSON.parse(saved));
    }
  }, []);

  const handleToggleCollapse = () => {
    const newState = !sidebarCollapsed;
    setSidebarCollapsed(newState);
    localStorage.setItem('sidebar-collapsed', JSON.stringify(newState));
  };

  const normalizedType = normalizePageType(pageType);

  const pageClasses = {
    operational: 'bg-gray-50',
    analytical: 'bg-gray-50',
    immersive: 'bg-white',
  };

  return (
    <div className={cn('min-h-screen', pageClasses[normalizedType])}>
      {/* Sidebar */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={handleToggleCollapse}
      />

      {/* Main content */}
      <div className={cn(
        'transition-all duration-300',
        sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'
      )}>
        {/* Header */}
        <Header
          title={title}
          breadcrumb={breadcrumb}
          onMenuClick={() => setSidebarOpen(true)}
          variant={normalizedType === 'immersive' ? 'minimal' : 'default'}
        />

        {/* Page content */}
        <main 
          className={cn(
            'w-full',
            !noPadding && 'p-4 lg:p-6',
            !fullWidth && 'max-w-[1600px] mx-auto',
          )}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
