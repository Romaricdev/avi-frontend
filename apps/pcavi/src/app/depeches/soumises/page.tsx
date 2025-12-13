/**
 * Page Soumises — Dépêches soumises
 */

import { MainLayout } from '@/components/layout';
import { DepechesTable, DepechesFilters, Pagination } from '@/components/depeches';
import { getDepechesByStatus } from '@/lib/mock-data';

export default function SoumisesPage() {
  const depeches = getDepechesByStatus('soumise');

  return (
    <MainLayout
      title="Dépêches soumises"
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Dépêches', href: '/depeches' },
        { label: 'Soumises' },
      ]}
    >
      <div className="mb-4">
        <p className="text-sm text-gray-500">
          {depeches.length} dépêche(s) en attente de validation
        </p>
      </div>

      <DepechesFilters />
      <DepechesTable depeches={depeches} />
      <Pagination currentPage={1} totalPages={1} />
    </MainLayout>
  );
}

