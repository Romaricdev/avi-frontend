/**
 * Page Brouillons — Dépêches en brouillon
 */

import { MainLayout } from '@/components/layout';
import { DepechesTable, DepechesFilters, Pagination } from '@/components/depeches';
import { getDepechesByStatus } from '@/lib/mock-data';

export default function BrouillonsPage() {
  const depeches = getDepechesByStatus('brouillon');

  return (
    <MainLayout
      title="Brouillons"
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Dépêches', href: '/depeches' },
        { label: 'Brouillons' },
      ]}
    >
      <div className="mb-4">
        <p className="text-sm text-gray-500">
          {depeches.length} brouillon(s) en cours
        </p>
      </div>

      <DepechesFilters />
      <DepechesTable depeches={depeches} />
      <Pagination currentPage={1} totalPages={1} />
    </MainLayout>
  );
}

