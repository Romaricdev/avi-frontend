/**
 * Page Rejetées — Dépêches rejetées
 */

import { MainLayout } from '@/components/layout';
import { DepechesTable, DepechesFilters, Pagination } from '@/components/depeches';
import { getDepechesByStatus } from '@/lib/mock-data';

export default function RejeteesPage() {
  const depeches = getDepechesByStatus('rejetee');

  return (
    <MainLayout
      title="Dépêches rejetées"
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Dépêches', href: '/depeches' },
        { label: 'Rejetées' },
      ]}
    >
      <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4">
        <p className="text-sm text-red-800">
          {depeches.length} dépêche(s) rejetée(s) — Veuillez consulter les motifs de rejet
        </p>
      </div>

      <DepechesFilters />
      <DepechesTable depeches={depeches} />
      <Pagination currentPage={1} totalPages={1} />
    </MainLayout>
  );
}

