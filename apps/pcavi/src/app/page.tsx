/**
 * Dashboard PCAVI — Page d'accueil
 * Type B: Page analytique avec hero et KPIs
 */

import { MainLayout } from '@/components/layout';
import { 
  HeroSection, 
  KPICards, 
  ActivityTimeline, 
  QuickActions,
  UpcomingDeadlines,
} from '@/components/dashboard';

export default function DashboardPage() {
  return (
    <MainLayout title="Tableau de bord" pageType="analytical">
      {/* Hero Section */}
      <HeroSection userName="Jean" pendingCount={12} />

      {/* KPI Cards */}
      <KPICards />

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Activity Timeline - Takes 2 columns */}
        <div className="lg:col-span-2">
          <ActivityTimeline />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <QuickActions />

          {/* Upcoming Deadlines */}
          <UpcomingDeadlines />
        </div>
      </div>
    </MainLayout>
  );
}
