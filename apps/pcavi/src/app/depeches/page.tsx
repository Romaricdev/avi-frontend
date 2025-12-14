'use client';

/**
 * Page Dépêches — Liste avec tabs et vues multiples
 * Type A: Page opérationnelle
 */

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Plus, Search, SlidersHorizontal, X } from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { 
  DepechesTable, 
  DepechesCards,
  DepechesKanban,
  Pagination,
  StatusTabs,
  ViewSwitcher,
  type DepecheStatus,
  type ViewMode,
  type Depeche,
} from '@/components/depeches';
import { mockDepeches } from '@/lib/mock-data';

export default function DepechesPage() {
  const [activeTab, setActiveTab] = useState<DepecheStatus>('all');
  const [activeView, setActiveView] = useState<ViewMode>('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  // Calculer les compteurs par statut
  const counts = useMemo(() => {
    const all = mockDepeches.length;
    const countByStatus = (status: Depeche['statut']) => 
      mockDepeches.filter(d => d.statut === status).length;
    
    return {
      all,
      brouillon: countByStatus('brouillon'),
      soumise: countByStatus('soumise'),
      a_valider: countByStatus('a_valider'),
      validee: countByStatus('validee'),
      rejetee: countByStatus('rejetee'),
      archivee: countByStatus('archivee'),
    };
  }, []);

  // Filtrer les dépêches
  const filteredDepeches = useMemo(() => {
    let result = [...mockDepeches];
    
    // Filtrer par statut
    if (activeTab !== 'all') {
      result = result.filter(d => d.statut === activeTab);
    }
    
    // Filtrer par recherche
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(d => 
        d.titre.toLowerCase().includes(query) ||
        d.entite.toLowerCase().includes(query) ||
        d.signataire.toLowerCase().includes(query)
      );
    }
    
    return result;
  }, [activeTab, searchQuery]);

  return (
    <MainLayout
      title="Dépêches"
      breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Dépêches' }]}
      pageType="operational"
    >
      {/* Page Header */}
      <div className="flex flex-col gap-4 mb-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm text-gray-500">
            {filteredDepeches.length} dépêche{filteredDepeches.length > 1 ? 's' : ''} 
            {activeTab !== 'all' && ` • Filtre: ${activeTab.replace('_', ' ')}`}
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <ViewSwitcher activeView={activeView} onViewChange={setActiveView} />
          <Link
            href="/rediger"
            className="btn btn-primary"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Nouvelle dépêche</span>
          </Link>
        </div>
      </div>

      {/* Status Tabs */}
      <div className="mb-4">
        <StatusTabs 
          activeTab={activeTab} 
          onTabChange={setActiveTab}
          counts={counts}
        />
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col gap-3 mb-6 sm:flex-row sm:items-center">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher par titre, entité, signataire..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input pl-10 pr-10"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Filters toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`btn ${showFilters ? 'btn-primary' : 'btn-secondary'}`}
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filtres
        </button>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="card p-4 mb-6 animate-slide-up">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">
                Entité
              </label>
              <select className="input">
                <option value="">Toutes les entités</option>
                <option value="mincom">MINCOM</option>
                <option value="minader">MINADER</option>
                <option value="minsante">MINSANTE</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">
                Catégorie
              </label>
              <select className="input">
                <option value="">Toutes les catégories</option>
                <option value="communique">Communiqué</option>
                <option value="note">Note de service</option>
                <option value="rapport">Rapport</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">
                Date début
              </label>
              <input type="date" className="input" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">
                Date fin
              </label>
              <input type="date" className="input" />
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-gray-100">
            <button className="btn btn-ghost">Réinitialiser</button>
            <button className="btn btn-primary">Appliquer</button>
          </div>
        </div>
      )}

      {/* Content View */}
      {activeView === 'table' && (
        <DepechesTable depeches={filteredDepeches} />
      )}
      
      {activeView === 'cards' && (
        <DepechesCards depeches={filteredDepeches} />
      )}
      
      {activeView === 'kanban' && (
        <DepechesKanban depeches={filteredDepeches} />
      )}

      {/* Pagination (not for Kanban) */}
      {activeView !== 'kanban' && filteredDepeches.length > 0 && (
        <Pagination currentPage={1} totalPages={Math.ceil(filteredDepeches.length / 10)} />
      )}
    </MainLayout>
  );
}
