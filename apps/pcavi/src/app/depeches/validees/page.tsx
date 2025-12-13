/**
 * Page Validées — Dépêches validées
 */

import { MainLayout } from '@/components/layout';
import { DepechesTable, DepechesFilters, Pagination } from '@/components/depeches';
import { getDepechesByStatus } from '@/lib/mock-data';

export default function ValideesPage() {
  const depeches = getDepechesByStatus('validee');

  return (
    <MainLayout
      title="Dépêches validées"
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Dépêches', href: '/depeches' },
        { label: 'Validées' },
      ]}
    >
      <div className="mb-4">
        <p className="text-sm text-gray-500">
          {depeches.length} dépêche(s) validée(s) et publiée(s)
        </p>
      </div>

      <DepechesFilters />
      <DepechesTable depeches={depeches} />
      <Pagination currentPage={1} totalPages={1} />
    </MainLayout>
  );
}

