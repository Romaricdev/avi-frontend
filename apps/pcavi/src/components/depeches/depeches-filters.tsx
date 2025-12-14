'use client';

/**
 * DepechesFilters — Filtres pour les listes de dépêches
 * Version simplifiée, les filtres avancés sont dans la page
 */

import { Search, X } from 'lucide-react';
import { useState } from 'react';

interface DepechesFiltersProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
}

export function DepechesFilters({ 
  onSearch, 
  placeholder = "Rechercher une dépêche..." 
}: DepechesFiltersProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    onSearch?.(value);
  };

  const clearSearch = () => {
    setSearchQuery('');
    onSearch?.('');
  };

  return (
    <div className="relative max-w-md">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
      <input
        type="text"
        placeholder={placeholder}
        value={searchQuery}
        onChange={(e) => handleSearch(e.target.value)}
        className="input pl-10 pr-10"
      />
      {searchQuery && (
        <button
          onClick={clearSearch}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
