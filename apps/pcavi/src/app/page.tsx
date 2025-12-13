/**
 * Dashboard PCAVI — Page d'accueil
 */

import { FileText, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { StatCard, RecentActivity, QuickActions } from '@/components/dashboard';

export default function DashboardPage() {
  return (
    <MainLayout title="Tableau de bord">
      {/* Stats Cards */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total dépêches"
          value={248}
          description="Toutes les dépêches"
          icon={FileText}
          variant="primary"
        />
        <StatCard
          title="En attente"
          value={12}
          description="À valider"
          icon={Clock}
          variant="warning"
          trend={{ value: 8, isPositive: false }}
        />
        <StatCard
          title="Validées"
          value={189}
          description="Publiées"
          icon={CheckCircle}
          variant="success"
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard
          title="Rejetées"
          value={5}
          description="Ce mois"
          icon={AlertCircle}
          variant="default"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Activity - Takes 2 columns */}
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>

        {/* Quick Actions - Takes 1 column */}
        <div>
          <QuickActions />
        </div>
      </div>
    </MainLayout>
  );
}
