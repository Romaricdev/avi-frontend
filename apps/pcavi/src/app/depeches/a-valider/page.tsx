'use client';

/**
 * Page À valider — Dépêches à valider
 */

import { MainLayout } from '@/components/layout';
import { DepechesTable, DepechesFilters, Pagination } from '@/components/depeches';
import { getDepechesByStatus } from '@/lib/mock-data';

export default function AValiderPage() {
  const depeches = getDepechesByStatus('a_valider');

  return (
    <MainLayout
      title="À valider"
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Dépêches', href: '/depeches' },
        { label: 'À valider' },
      ]}
    >
      <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm text-amber-800">
          <strong>{depeches.length} dépêche(s)</strong> en attente de votre validation
        </p>
      </div>

      <DepechesFilters />
      <DepechesTable depeches={depeches} />
      <Pagination currentPage={1} totalPages={1} />
    </MainLayout>
  );
}

