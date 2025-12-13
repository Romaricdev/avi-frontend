/**
 * QuickActions — Actions rapides Dashboard
 */

import Link from 'next/link';
import { PenSquare, ClipboardCheck, FileSearch, Upload } from 'lucide-react';

const actions = [
  {
    label: 'Rédiger une dépêche',
    description: 'Créer une nouvelle dépêche',
    href: '/rediger',
    icon: PenSquare,
    color: 'bg-[#2273BB] hover:bg-[#1a5a94]',
  },
  {
    label: 'À valider',
    description: 'Voir les dépêches en attente',
    href: '/depeches/a-valider',
    icon: ClipboardCheck,
    color: 'bg-amber-500 hover:bg-amber-600',
  },
  {
    label: 'Librairie',
    description: 'Rechercher une dépêche',
    href: '/librairie',
    icon: FileSearch,
    color: 'bg-gray-600 hover:bg-gray-700',
  },
  {
    label: 'Importer',
    description: 'Importer un document',
    href: '/rediger/importer',
    icon: Upload,
    color: 'bg-green-600 hover:bg-green-700',
  },
];

export function QuickActions() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white">
      <div className="border-b border-gray-100 px-5 py-4">
        <h3 className="font-semibold text-gray-900">Actions rapides</h3>
      </div>
      <div className="grid grid-cols-2 gap-3 p-4">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.label}
              href={action.href}
              className={`flex flex-col items-center rounded-lg p-4 text-white transition-colors ${action.color}`}
            >
              <Icon className="mb-2 h-6 w-6" />
              <span className="text-center text-sm font-medium">
                {action.label}
              </span>
              <span className="mt-0.5 text-center text-xs opacity-80">
                {action.description}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

