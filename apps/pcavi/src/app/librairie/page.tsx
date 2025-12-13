/**
 * Page Librairie — Recherche avancée des dépêches
 */

import { Search, Filter, Download, Calendar, Building2, Tag } from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { DepechesTable, Pagination } from '@/components/depeches';
import { mockDepeches } from '@/lib/mock-data';

export default function LibrairiePage() {
  return (
    <MainLayout
      title="Librairie"
      breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Librairie' }]}
    >
      {/* Search section */}
      <div className="mb-6 rounded-xl border border-gray-200 bg-white p-5">
        <h3 className="mb-4 font-semibold text-gray-900">Recherche avancée</h3>

        {/* Main search */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher par titre, contenu, signataire..."
            className="w-full rounded-lg border border-gray-300 py-3 pl-12 pr-4 text-gray-900 placeholder:text-gray-400 focus:border-[#2273BB] focus:outline-none focus:ring-2 focus:ring-[#2273BB]/20"
          />
        </div>

        {/* Filters grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Date range */}
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-gray-700">
              <Calendar className="h-3.5 w-3.5" />
              Période
            </label>
            <div className="flex gap-2">
              <input
                type="date"
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#2273BB] focus:outline-none"
              />
              <input
                type="date"
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#2273BB] focus:outline-none"
              />
            </div>
          </div>

          {/* Entité */}
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-gray-700">
              <Building2 className="h-3.5 w-3.5" />
              Entité
            </label>
            <select className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#2273BB] focus:outline-none">
              <option value="">Toutes</option>
              <option value="mincom">MINCOM</option>
              <option value="sgg">SGG</option>
              <option value="minfi">MINFI</option>
              <option value="minader">MINADER</option>
            </select>
          </div>

          {/* Catégorie */}
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-gray-700">
              <Tag className="h-3.5 w-3.5" />
              Catégorie
            </label>
            <select className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#2273BB] focus:outline-none">
              <option value="">Toutes</option>
              <option value="communique">Communiqué</option>
              <option value="annonce">Annonce</option>
              <option value="note">Note de service</option>
              <option value="rapport">Rapport</option>
              <option value="directive">Directive</option>
            </select>
          </div>

          {/* Statut */}
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-gray-700">
              <Filter className="h-3.5 w-3.5" />
              Statut
            </label>
            <select className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#2273BB] focus:outline-none">
              <option value="">Tous</option>
              <option value="validee">Validées</option>
              <option value="archivee">Archivées</option>
            </select>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-4 flex justify-between">
          <button className="text-sm text-gray-500 hover:text-gray-700">
            Réinitialiser les filtres
          </button>
          <div className="flex gap-2">
            <button className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
              <Download className="h-4 w-4" />
              Exporter
            </button>
            <button className="inline-flex items-center gap-2 rounded-lg bg-[#2273BB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1a5a94]">
              <Search className="h-4 w-4" />
              Rechercher
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-gray-500">
          <strong>{mockDepeches.length}</strong> résultats trouvés
        </p>
        <select className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm">
          <option>Plus récent</option>
          <option>Plus ancien</option>
          <option>Par titre A-Z</option>
          <option>Par titre Z-A</option>
        </select>
      </div>

      <DepechesTable depeches={mockDepeches} />
      <Pagination currentPage={1} totalPages={5} />
    </MainLayout>
  );
}

