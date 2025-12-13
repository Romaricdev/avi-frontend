'use client';

/**
 * DepechesTable — Tableau de dépêches réutilisable
 */

import { Eye, Edit, Trash2, MoreHorizontal } from 'lucide-react';
import { cn } from '@avi/ui';
import { useState } from 'react';

export interface Depeche {
  id: number;
  titre: string;
  statut: 'brouillon' | 'soumise' | 'a_valider' | 'validee' | 'rejetee' | 'archivee';
  entite: string;
  signataire: string;
  date: string;
  categorie: string;
}

interface DepechesTableProps {
  depeches: Depeche[];
  showActions?: boolean;
}

const statutConfig = {
  brouillon: { label: 'Brouillon', color: 'bg-gray-100 text-gray-700' },
  soumise: { label: 'Soumise', color: 'bg-blue-100 text-blue-700' },
  a_valider: { label: 'À valider', color: 'bg-amber-100 text-amber-700' },
  validee: { label: 'Validée', color: 'bg-green-100 text-green-700' },
  rejetee: { label: 'Rejetée', color: 'bg-red-100 text-red-700' },
  archivee: { label: 'Archivée', color: 'bg-purple-100 text-purple-700' },
};

export function DepechesTable({ depeches, showActions = true }: DepechesTableProps) {
  const [openMenu, setOpenMenu] = useState<number | null>(null);

  return (
    <>
      {/* Desktop Table */}
      <div className="hidden overflow-hidden rounded-xl border border-gray-200 bg-white md:block">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Titre
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Statut
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Entité
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Signataire
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Date
                </th>
                {showActions && (
                  <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {depeches.map((depeche) => {
                const statut = statutConfig[depeche.statut];
                return (
                  <tr
                    key={depeche.id}
                    className="transition-colors hover:bg-gray-50"
                  >
                    <td className="px-4 py-4">
                      <p className="font-medium text-gray-900">{depeche.titre}</p>
                      <p className="mt-0.5 text-xs text-gray-500">
                        {depeche.categorie}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={cn(
                          'inline-flex rounded-full px-2.5 py-1 text-xs font-medium',
                          statut.color
                        )}
                      >
                        {statut.label}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">
                      {depeche.entite}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">
                      {depeche.signataire}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-500">
                      {depeche.date}
                    </td>
                    {showActions && (
                      <td className="px-4 py-4">
                        <div className="flex items-center justify-end gap-1">
                          <button className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
                            <Eye className="h-4 w-4" />
                          </button>
                          <button className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="space-y-3 md:hidden">
        {depeches.map((depeche) => {
          const statut = statutConfig[depeche.statut];
          return (
            <div
              key={depeche.id}
              className="rounded-xl border border-gray-200 bg-white p-4"
            >
              <div className="mb-3 flex items-start justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">{depeche.titre}</h3>
                  <p className="mt-0.5 text-xs text-gray-500">{depeche.categorie}</p>
                </div>
                <div className="relative">
                  <button
                    onClick={() => setOpenMenu(openMenu === depeche.id ? null : depeche.id)}
                    className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100"
                  >
                    <MoreHorizontal className="h-5 w-5" />
                  </button>
                  {openMenu === depeche.id && (
                    <div className="absolute right-0 top-full z-10 mt-1 w-32 rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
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
              <div className="flex flex-wrap gap-2 text-xs">
                <span className={cn('rounded-full px-2 py-1 font-medium', statut.color)}>
                  {statut.label}
                </span>
                <span className="rounded-full bg-gray-100 px-2 py-1 text-gray-600">
                  {depeche.entite}
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
                <span>{depeche.signataire}</span>
                <span>{depeche.date}</span>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

