/**
 * Page Paramètres Catégories
 */

import { Plus, Edit, Trash2, ArrowLeft, Tag } from 'lucide-react';
import Link from 'next/link';
import { MainLayout } from '@/components/layout';

const categories = [
  { id: 1, name: 'Communiqué', count: 45, color: '#2273BB' },
  { id: 2, name: 'Annonce', count: 32, color: '#059669' },
  { id: 3, name: 'Note de service', count: 28, color: '#7c3aed' },
  { id: 4, name: 'Rapport', count: 15, color: '#ea580c' },
  { id: 5, name: 'Directive', count: 12, color: '#dc2626' },
  { id: 6, name: 'Circulaire', count: 8, color: '#0891b2' },
  { id: 7, name: 'Décret', count: 5, color: '#4f46e5' },
  { id: 8, name: 'Arrêté', count: 3, color: '#be185d' },
];

const thematiques = [
  { id: 1, name: 'Politique', count: 34 },
  { id: 2, name: 'Économie', count: 28 },
  { id: 3, name: 'Social', count: 25 },
  { id: 4, name: 'Culture', count: 18 },
  { id: 5, name: 'Sport', count: 12 },
  { id: 6, name: 'Environnement', count: 8 },
];

export default function CategoriesSettingsPage() {
  return (
    <MainLayout
      title="Catégories et thématiques"
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Paramètres', href: '/parametres' },
        { label: 'Catégories' },
      ]}
    >
      <Link
        href="/parametres"
        className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-[#2273BB]"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour aux paramètres
      </Link>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Categories */}
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Catégories</h3>
            <button className="inline-flex items-center gap-1 rounded-lg bg-[#2273BB] px-3 py-1.5 text-sm font-medium text-white hover:bg-[#1a5a94]">
              <Plus className="h-4 w-4" />
              Ajouter
            </button>
          </div>

          <div className="space-y-2">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50 p-3"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: cat.color }}
                  />
                  <span className="font-medium text-gray-900">{cat.name}</span>
                  <span className="text-sm text-gray-500">({cat.count})</span>
                </div>
                <div className="flex gap-1">
                  <button className="rounded p-1 text-gray-400 hover:bg-gray-200 hover:text-gray-600">
                    <Edit className="h-4 w-4" />
                  </button>
                  <button className="rounded p-1 text-gray-400 hover:bg-red-100 hover:text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Thématiques */}
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Thématiques</h3>
            <button className="inline-flex items-center gap-1 rounded-lg bg-[#2273BB] px-3 py-1.5 text-sm font-medium text-white hover:bg-[#1a5a94]">
              <Plus className="h-4 w-4" />
              Ajouter
            </button>
          </div>

          <div className="space-y-2">
            {thematiques.map((theme) => (
              <div
                key={theme.id}
                className="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50 p-3"
              >
                <div className="flex items-center gap-3">
                  <Tag className="h-4 w-4 text-gray-400" />
                  <span className="font-medium text-gray-900">{theme.name}</span>
                  <span className="text-sm text-gray-500">({theme.count})</span>
                </div>
                <div className="flex gap-1">
                  <button className="rounded p-1 text-gray-400 hover:bg-gray-200 hover:text-gray-600">
                    <Edit className="h-4 w-4" />
                  </button>
                  <button className="rounded p-1 text-gray-400 hover:bg-red-100 hover:text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

