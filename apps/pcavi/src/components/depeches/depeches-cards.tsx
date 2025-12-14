'use client';

/**
 * DepechesCards — Vue en cartes des dépêches
 */

import { Eye, Edit, Trash2, CheckCircle, Clock, FileText, XCircle, Archive, MoreHorizontal } from 'lucide-react';
import { cn } from '@avi/ui';
import { useState } from 'react';
import type { Depeche } from './depeches-table';

interface DepechesCardsProps {
  depeches: Depeche[];
}

const statutConfig = {
  brouillon: { 
    label: 'Brouillon', 
    icon: FileText,
    className: 'bg-gray-100 text-gray-700 border-gray-200',
    accentColor: 'border-l-gray-400',
  },
  soumise: { 
    label: 'Soumise', 
    icon: Clock,
    className: 'bg-blue-50 text-blue-700 border-blue-200',
    accentColor: 'border-l-blue-500',
  },
  a_valider: { 
    label: 'À valider', 
    icon: Clock,
    className: 'bg-amber-50 text-amber-700 border-amber-200',
    accentColor: 'border-l-amber-500',
  },
  validee: { 
    label: 'Validée', 
    icon: CheckCircle,
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    accentColor: 'border-l-emerald-500',
  },
  rejetee: { 
    label: 'Rejetée', 
    icon: XCircle,
    className: 'bg-red-50 text-red-700 border-red-200',
    accentColor: 'border-l-red-500',
  },
  archivee: { 
    label: 'Archivée', 
    icon: Archive,
    className: 'bg-purple-50 text-purple-700 border-purple-200',
    accentColor: 'border-l-purple-500',
  },
};

export function DepechesCards({ depeches }: DepechesCardsProps) {
  const [openMenu, setOpenMenu] = useState<number | null>(null);

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {depeches.map((depeche, index) => {
        const statut = statutConfig[depeche.statut];
        const StatusIcon = statut.icon;

        return (
          <div
            key={depeche.id}
            className={cn(
              'card p-5 border-l-4 hover:shadow-md transition-all cursor-pointer group animate-slide-up',
              statut.accentColor
            )}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium border', statut.className)}>
                <StatusIcon className="h-3 w-3" />
                {statut.label}
              </span>
              
              <div className="relative">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenMenu(openMenu === depeche.id ? null : depeche.id);
                  }}
                  className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </button>
                {openMenu === depeche.id && (
                  <div className="absolute right-0 top-full z-10 mt-1 w-36 rounded-xl border border-gray-200 bg-white py-1 shadow-lg">
                    <button className="flex w-full items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      <Eye className="h-4 w-4" /> Voir
                    </button>
                    <button className="flex w-full items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      <Edit className="h-4 w-4" /> Modifier
                    </button>
                    <button className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50">
                      <Trash2 className="h-4 w-4" /> Supprimer
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Content */}
            <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#2273BB] transition-colors">
              {depeche.titre}
            </h3>
            
            <p className="text-sm text-gray-500 mb-4">
              {depeche.categorie}
            </p>

            {/* Footer */}
            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-200 text-[10px] font-medium text-gray-600">
                  {depeche.signataire.split(' ').map(n => n[0]).join('')}
                </div>
                <span className="text-xs text-gray-600">{depeche.entite}</span>
              </div>
              <span className="text-xs text-gray-400">{depeche.date}</span>
            </div>
          </div>
        );
      })}

      {depeches.length === 0 && (
        <div className="col-span-full py-12 text-center">
          <FileText className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">Aucune dépêche trouvée</p>
        </div>
      )}
    </div>
  );
}

