/**
 * Page Dépêches — Liste de toutes les dépêches
 */

import Link from 'next/link';
import { Plus } from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { DepechesTable, DepechesFilters, Pagination } from '@/components/depeches';
import { mockDepeches } from '@/lib/mock-data';

export default function DepechesPage() {
  return (
    <MainLayout
      title="Dépêches"
      breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Dépêches' }]}
    >
      {/* Header actions */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-500">
          {mockDepeches.length} dépêches au total
        </p>
        <Link
          href="/rediger"
          className="inline-flex items-center gap-2 rounded-lg bg-[#2273BB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1a5a94]"
        >
          <Plus className="h-4 w-4" />
          Nouvelle dépêche
        </Link>
      </div>

      {/* Filters */}
      <DepechesFilters />

      {/* Table */}
      <DepechesTable depeches={mockDepeches} />

      {/* Pagination */}
      <Pagination currentPage={1} totalPages={5} />
    </MainLayout>
  );
}

