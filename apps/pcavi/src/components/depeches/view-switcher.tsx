'use client';

/**
 * ViewSwitcher — Basculer entre les vues Table, Cards, Kanban
 */

import { List, LayoutGrid, Columns } from 'lucide-react';
import { cn } from '@avi/ui';

export type ViewMode = 'table' | 'cards' | 'kanban';

interface ViewSwitcherProps {
  activeView: ViewMode;
  onViewChange: (view: ViewMode) => void;
}

export function ViewSwitcher({ activeView, onViewChange }: ViewSwitcherProps) {
  const views = [
    { id: 'table' as ViewMode, icon: List, label: 'Table' },
    { id: 'cards' as ViewMode, icon: LayoutGrid, label: 'Cards' },
    { id: 'kanban' as ViewMode, icon: Columns, label: 'Kanban' },
  ];

  return (
    <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-lg">
      {views.map((view) => {
        const Icon = view.icon;
        return (
          <button
            key={view.id}
            onClick={() => onViewChange(view.id)}
            className={cn(
              'flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-all',
              activeView === view.id
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            )}
            title={view.label}
          >
            <Icon className="h-4 w-4" />
            <span className="hidden sm:inline">{view.label}</span>
          </button>
        );
      })}
    </div>
  );
}

