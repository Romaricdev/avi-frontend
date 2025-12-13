/**
 * Page Paramètres Langues
 */

import { Plus, Edit, Trash2, ArrowLeft, Globe } from 'lucide-react';
import Link from 'next/link';
import { MainLayout } from '@/components/layout';
import { cn } from '@avi/ui';

const langues = [
  { id: 1, code: 'fr', name: 'Français', isDefault: true, active: true },
  { id: 2, code: 'en', name: 'English', isDefault: false, active: true },
  { id: 3, code: 'de', name: 'Deutsch', isDefault: false, active: false },
  { id: 4, code: 'es', name: 'Español', isDefault: false, active: false },
];

export default function LanguesSettingsPage() {
  return (
    <MainLayout
      title="Gestion des langues"
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Paramètres', href: '/parametres' },
        { label: 'Langues' },
      ]}
    >
      <Link
        href="/parametres"
        className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-[#2273BB]"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour aux paramètres
      </Link>

      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Langues de publication
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Gérez les langues disponibles pour les dépêches
            </p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-lg bg-[#2273BB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1a5a94]">
            <Plus className="h-4 w-4" />
            Ajouter une langue
          </button>
        </div>

        <div className="space-y-3">
          {langues.map((langue) => (
            <div
              key={langue.id}
              className={cn(
                'flex items-center justify-between rounded-lg border p-4',
                langue.active
                  ? 'border-gray-200 bg-white'
                  : 'border-gray-100 bg-gray-50'
              )}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
                  <Globe className="h-5 w-5 text-gray-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-gray-900">{langue.name}</p>
                    <span className="rounded bg-gray-200 px-1.5 py-0.5 text-xs font-mono text-gray-600">
                      {langue.code.toUpperCase()}
                    </span>
                    {langue.isDefault && (
                      <span className="rounded-full bg-[#2273BB] px-2 py-0.5 text-xs font-medium text-white">
                        Par défaut
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={langue.active}
                    readOnly
                    className="h-4 w-4 rounded border-gray-300 text-[#2273BB]"
                  />
                  Actif
                </label>
                <button className="rounded p-1.5 text-gray-400 hover:bg-gray-200 hover:text-gray-600">
                  <Edit className="h-4 w-4" />
                </button>
                {!langue.isDefault && (
                  <button className="rounded p-1.5 text-gray-400 hover:bg-red-100 hover:text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}

