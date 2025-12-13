'use client';

/**
 * DepechesFilters — Filtres pour les listes de dépêches
 */

import { Search, Filter, X } from 'lucide-react';
import { useState } from 'react';

interface DepechesFiltersProps {
  onSearch?: (query: string) => void;
}

export function DepechesFilters({ onSearch: _onSearch }: DepechesFiltersProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="mb-4 space-y-3">
      {/* Search & Filter Toggle */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Search */}
        <div className="relative flex-1 sm:max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher une dépêche..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#2273BB] focus:outline-none focus:ring-2 focus:ring-[#2273BB]/20"
          />
        </div>

        {/* Filter Toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          <Filter className="h-4 w-4" />
          Filtres
          {showFilters && <X className="h-4 w-4" />}
        </button>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Statut */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-gray-700">
                Statut
              </label>
              <select className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#2273BB] focus:outline-none focus:ring-2 focus:ring-[#2273BB]/20">
                <option value="">Tous les statuts</option>
                <option value="brouillon">Brouillon</option>
                <option value="soumise">Soumise</option>
                <option value="a_valider">À valider</option>
                <option value="validee">Validée</option>
                <option value="rejetee">Rejetée</option>
                <option value="archivee">Archivée</option>
              </select>
            </div>

            {/* Entité */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-gray-700">
                Entité
              </label>
              <select className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#2273BB] focus:outline-none focus:ring-2 focus:ring-[#2273BB]/20">
                <option value="">Toutes les entités</option>
                <option value="mincom">MINCOM</option>
                <option value="primature">Primature</option>
                <option value="presidence">Présidence</option>
              </select>
            </div>

            {/* Date début */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-gray-700">
                Date début
              </label>
              <input
                type="date"
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#2273BB] focus:outline-none focus:ring-2 focus:ring-[#2273BB]/20"
              />
            </div>

            {/* Date fin */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-gray-700">
                Date fin
              </label>
              <input
                type="date"
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#2273BB] focus:outline-none focus:ring-2 focus:ring-[#2273BB]/20"
              />
            </div>
          </div>

          <div className="mt-4 flex justify-end gap-2">
            <button className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100">
              Réinitialiser
            </button>
            <button className="rounded-lg bg-[#2273BB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1a5a94]">
              Appliquer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

