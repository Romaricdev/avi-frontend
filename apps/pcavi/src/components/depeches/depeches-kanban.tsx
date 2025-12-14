'use client';

/**
 * DepechesKanban — Vue Kanban des dépêches
 */

import { CheckCircle, Clock, FileText, XCircle, MoreHorizontal } from 'lucide-react';
import { cn } from '@avi/ui';
import type { Depeche } from './depeches-table';

interface DepechesKanbanProps {
  depeches: Depeche[];
}

interface KanbanColumn {
  id: Depeche['statut'];
  label: string;
  icon: typeof FileText;
  headerClass: string;
  dotClass: string;
}

const columns: KanbanColumn[] = [
  { 
    id: 'brouillon', 
    label: 'Brouillons', 
    icon: FileText,
    headerClass: 'bg-gray-100 text-gray-700',
    dotClass: 'bg-gray-400',
  },
  { 
    id: 'soumise', 
    label: 'Soumises', 
    icon: Clock,
    headerClass: 'bg-blue-50 text-blue-700',
    dotClass: 'bg-blue-500',
  },
  { 
    id: 'a_valider', 
    label: 'À valider', 
    icon: Clock,
    headerClass: 'bg-amber-50 text-amber-700',
    dotClass: 'bg-amber-500',
  },
  { 
    id: 'validee', 
    label: 'Validées', 
    icon: CheckCircle,
    headerClass: 'bg-emerald-50 text-emerald-700',
    dotClass: 'bg-emerald-500',
  },
  { 
    id: 'rejetee', 
    label: 'Rejetées', 
    icon: XCircle,
    headerClass: 'bg-red-50 text-red-700',
    dotClass: 'bg-red-500',
  },
];

export function DepechesKanban({ depeches }: DepechesKanbanProps) {
  const getDepechesByStatus = (status: Depeche['statut']) => {
    return depeches.filter(d => d.statut === status);
  };

  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {columns.map((column) => {
        const columnDepeches = getDepechesByStatus(column.id);
        const Icon = column.icon;

        return (
          <div
            key={column.id}
            className="flex-shrink-0 w-[300px]"
          >
            {/* Column Header */}
            <div className={cn('rounded-t-xl px-4 py-3', column.headerClass)}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={cn('h-2.5 w-2.5 rounded-full', column.dotClass)} />
                  <span className="font-semibold text-sm">{column.label}</span>
                </div>
                <span className="flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-white/60 px-2 text-xs font-bold">
                  {columnDepeches.length}
                </span>
              </div>
            </div>

            {/* Column Content */}
            <div className="bg-gray-100/50 rounded-b-xl p-3 min-h-[400px] space-y-3">
              {columnDepeches.map((depeche, index) => (
                <div
                  key={depeche.id}
                  className="card p-4 cursor-pointer hover:shadow-md transition-all group animate-slide-up"
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-[10px] font-mono text-gray-400">
                      #DPC-{String(depeche.id).padStart(3, '0')}
                    </span>
                    <button className="rounded p-0.5 text-gray-400 hover:bg-gray-100 opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreHorizontal className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <h4 className="font-medium text-gray-900 text-sm line-clamp-2 mb-3 group-hover:text-[#2273BB] transition-colors">
                    {depeche.titre}
                  </h4>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gray-200 text-[9px] font-medium text-gray-600">
                        {depeche.signataire.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-xs text-gray-500 truncate max-w-[100px]">
                        {depeche.entite}
                      </span>
                    </div>
                    <span className="text-[10px] text-gray-400">{depeche.date}</span>
                  </div>
                </div>
              ))}

              {columnDepeches.length === 0 && (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <Icon className="h-8 w-8 text-gray-300 mb-2" />
                  <p className="text-xs text-gray-400">Aucune dépêche</p>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

