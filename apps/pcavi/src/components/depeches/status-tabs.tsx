'use client';

/**
 * StatusTabs — Onglets de statut pour les dépêches
 */

import { cn } from '@avi/ui';

export type DepecheStatus = 'all' | 'brouillon' | 'soumise' | 'a_valider' | 'validee' | 'rejetee' | 'archivee';

interface StatusTab {
  id: DepecheStatus;
  label: string;
  count: number;
}

interface StatusTabsProps {
  activeTab: DepecheStatus;
  onTabChange: (tab: DepecheStatus) => void;
  counts: Record<DepecheStatus, number>;
}

export function StatusTabs({ activeTab, onTabChange, counts }: StatusTabsProps) {
  const tabs: StatusTab[] = [
    { id: 'all', label: 'Toutes', count: counts.all },
    { id: 'brouillon', label: 'Brouillons', count: counts.brouillon },
    { id: 'soumise', label: 'Soumises', count: counts.soumise },
    { id: 'a_valider', label: 'À valider', count: counts.a_valider },
    { id: 'validee', label: 'Validées', count: counts.validee },
    { id: 'rejetee', label: 'Rejetées', count: counts.rejetee },
  ];

  return (
    <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-xl overflow-x-auto">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            'flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg whitespace-nowrap transition-all',
            activeTab === tab.id
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/50'
          )}
        >
          {tab.label}
          <span
            className={cn(
              'flex h-5 min-w-[1.25rem] items-center justify-center rounded-full px-1.5 text-xs font-semibold',
              activeTab === tab.id
                ? 'bg-[#2273BB] text-white'
                : 'bg-gray-200 text-gray-600'
            )}
          >
            {tab.count}
          </span>
        </button>
      ))}
    </div>
  );
}

