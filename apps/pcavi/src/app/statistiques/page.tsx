'use client';

/**
 * Page Statistiques — Tableaux de bord analytiques avec export mockée
 */

import { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  FileText,
  Users,
  Clock,
  CheckCircle,
  Calendar,
  Download,
} from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { cn } from '@avi/ui';
import { useToast } from '@/components/ui';

const stats = [
  {
    label: 'Dépêches ce mois',
    value: 48,
    change: 12,
    isPositive: true,
    icon: FileText,
  },
  {
    label: 'Taux de validation',
    value: '94%',
    change: 3,
    isPositive: true,
    icon: CheckCircle,
  },
  {
    label: 'Délai moyen',
    value: '2.3j',
    change: 0.5,
    isPositive: false,
    icon: Clock,
  },
  {
    label: 'Utilisateurs actifs',
    value: 67,
    change: 5,
    isPositive: true,
    icon: Users,
  },
];

const monthlyData = [
  { month: 'Jan', value: 42 },
  { month: 'Fév', value: 38 },
  { month: 'Mar', value: 55 },
  { month: 'Avr', value: 47 },
  { month: 'Mai', value: 62 },
  { month: 'Jun', value: 51 },
  { month: 'Jul', value: 45 },
  { month: 'Aoû', value: 39 },
  { month: 'Sep', value: 58 },
  { month: 'Oct', value: 63 },
  { month: 'Nov', value: 52 },
  { month: 'Déc', value: 48 },
];

const topEntites = [
  { name: 'MINCOM', depeches: 124, pourcentage: 28 },
  { name: 'MINFI', depeches: 98, pourcentage: 22 },
  { name: 'SGG', depeches: 76, pourcentage: 17 },
  { name: 'MINADER', depeches: 64, pourcentage: 14 },
  { name: 'Autres', depeches: 82, pourcentage: 19 },
];

export default function StatistiquesPage() {
  const { showToast } = useToast();
  const [isExporting, setIsExporting] = useState(false);
  const maxValue = Math.max(...monthlyData.map((d) => d.value));

  const handleExport = async () => {
    setIsExporting(true);
    showToast('Génération du rapport en cours...', 'info');
    
    // Simulation de l'export
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsExporting(false);
    showToast('Rapport statistiques exporté avec succès', 'success');
  };

  return (
    <MainLayout
      title="Statistiques"
      breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Statistiques' }]}
    >
      {/* Period selector */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-gray-400" />
          <select className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm">
            <option>Ce mois</option>
            <option>Ce trimestre</option>
            <option>Cette année</option>
            <option>Personnalisé</option>
          </select>
        </div>
        <button 
          onClick={handleExport}
          disabled={isExporting}
          className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          {isExporting ? (
            <span className="h-4 w-4 border-2 border-gray-400/30 border-t-gray-600 rounded-full animate-spin" />
          ) : (
            <Download className="h-4 w-4" />
          )}
          {isExporting ? 'Export en cours...' : 'Exporter le rapport'}
        </button>
      </div>

      {/* Stats cards */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-xl border border-gray-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">{stat.label}</span>
                <div className="rounded-lg bg-[#2273BB]/10 p-2">
                  <Icon className="h-4 w-4 text-[#2273BB]" />
                </div>
              </div>
              <div className="mt-3 flex items-end justify-between">
                <span className="text-3xl font-bold text-gray-900">
                  {stat.value}
                </span>
                <span
                  className={cn(
                    'flex items-center gap-0.5 text-sm font-medium',
                    stat.isPositive ? 'text-green-600' : 'text-red-600'
                  )}
                >
                  {stat.isPositive ? (
                    <TrendingUp className="h-4 w-4" />
                  ) : (
                    <TrendingDown className="h-4 w-4" />
                  )}
                  {stat.change}%
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Chart */}
        <div className="lg:col-span-2 rounded-xl border border-gray-200 bg-white p-5">
          <h3 className="mb-4 font-semibold text-gray-900">
            Dépêches par mois
          </h3>
          {/* Simple bar chart */}
          <div className="flex h-64 items-end gap-2">
            {monthlyData.map((data) => (
              <div
                key={data.month}
                className="flex flex-1 flex-col items-center gap-2"
              >
                <div
                  className="w-full rounded-t bg-[#2273BB] transition-all hover:bg-[#1a5a94]"
                  style={{ height: `${(data.value / maxValue) * 100}%` }}
                  title={`${data.value} dépêches`}
                />
                <span className="text-xs text-gray-500">{data.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top entities */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h3 className="mb-4 font-semibold text-gray-900">
            Top entités
          </h3>
          <div className="space-y-4">
            {topEntites.map((entite) => (
              <div key={entite.name}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="font-medium text-gray-900">{entite.name}</span>
                  <span className="text-gray-500">{entite.depeches}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-[#2273BB]"
                    style={{ width: `${entite.pourcentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

