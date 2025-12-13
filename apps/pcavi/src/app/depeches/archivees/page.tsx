/**
 * Page Archivées — Dépêches archivées
 */

import { MainLayout } from '@/components/layout';
import { DepechesTable, DepechesFilters, Pagination } from '@/components/depeches';
import { getDepechesByStatus } from '@/lib/mock-data';

export default function ArchiveesPage() {
  const depeches = getDepechesByStatus('archivee');

  return (
    <MainLayout
      title="Archives"
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Dépêches', href: '/depeches' },
        { label: 'Archives' },
      ]}
    >
      <div className="mb-4">
        <p className="text-sm text-gray-500">
          {depeches.length} dépêche(s) archivée(s)
        </p>
      </div>

      <DepechesFilters />
      <DepechesTable depeches={depeches} />
      <Pagination currentPage={1} totalPages={1} />
    </MainLayout>
  );
}

