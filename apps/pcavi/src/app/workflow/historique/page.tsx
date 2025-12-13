/**
 * Page Historique — Historique des workflows
 */

import { Calendar, Download, Filter } from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { cn } from '@avi/ui';

const historyData = [
  {
    id: 1,
    titre: 'Communiqué politique agricole',
    dateDebut: '10 Jan 2025',
    dateFin: '15 Jan 2025',
    duree: '5 jours',
    etapes: 7,
    statut: 'completed',
  },
  {
    id: 2,
    titre: 'Note de service #243',
    dateDebut: '08 Jan 2025',
    dateFin: '12 Jan 2025',
    duree: '4 jours',
    etapes: 5,
    statut: 'completed',
  },
  {
    id: 3,
    titre: 'Directive sécurité',
    dateDebut: '05 Jan 2025',
    dateFin: '10 Jan 2025',
    duree: '5 jours',
    etapes: 6,
    statut: 'rejected',
  },
  {
    id: 4,
    titre: 'Rapport annuel 2024',
    dateDebut: '01 Jan 2025',
    dateFin: '08 Jan 2025',
    duree: '7 jours',
    etapes: 7,
    statut: 'completed',
  },
];

export default function HistoriquePage() {
  return (
    <MainLayout
      title="Historique des workflows"
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Workflow', href: '/workflow' },
        { label: 'Historique' },
      ]}
    >
      {/* Filters */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-gray-400" />
          <input
            type="date"
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
          />
          <span className="text-gray-400">à</span>
          <input
            type="date"
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
          />
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
            <Filter className="h-4 w-4" />
            Filtrer
          </button>
          <button className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
            <Download className="h-4 w-4" />
            Exporter
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Document
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Date début
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Date fin
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Durée
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Étapes
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Statut
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {historyData.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-4 py-4">
                    <p className="font-medium text-gray-900">{item.titre}</p>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">
                    {item.dateDebut}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">
                    {item.dateFin}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">
                    {item.duree}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">
                    {item.etapes} étapes
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={cn(
                        'inline-flex rounded-full px-2.5 py-1 text-xs font-medium',
                        item.statut === 'completed'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      )}
                    >
                      {item.statut === 'completed' ? 'Terminé' : 'Rejeté'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </MainLayout>
  );
}

