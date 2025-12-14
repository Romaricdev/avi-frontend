'use client';

/**
 * KPICards — Cartes de statistiques enrichies et cliquables
 */

import Link from 'next/link';
import { FileText, Clock, CheckCircle, XCircle, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@avi/ui';

interface KPI {
  id: string;
  label: string;
  value: number;
  trend?: {
    value: number;
    direction: 'up' | 'down' | 'stable';
  };
  variant: 'primary' | 'warning' | 'success' | 'error';
  href: string;
}

const kpis: KPI[] = [
  {
    id: 'total',
    label: 'Total dépêches',
    value: 248,
    trend: { value: 8, direction: 'up' },
    variant: 'primary',
    href: '/depeches',
  },
  {
    id: 'pending',
    label: 'En attente',
    value: 12,
    trend: { value: 3, direction: 'down' },
    variant: 'warning',
    href: '/depeches/a-valider',
  },
  {
    id: 'validated',
    label: 'Validées ce mois',
    value: 42,
    trend: { value: 12, direction: 'up' },
    variant: 'success',
    href: '/depeches/validees',
  },
  {
    id: 'rejected',
    label: 'Rejetées',
    value: 5,
    trend: { value: 0, direction: 'stable' },
    variant: 'error',
    href: '/depeches/rejetees',
  },
];

const variantConfig = {
  primary: {
    iconBg: 'bg-[#2273BB]/10',
    iconColor: 'text-[#2273BB]',
    Icon: FileText,
  },
  warning: {
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
    Icon: Clock,
  },
  success: {
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
    Icon: CheckCircle,
  },
  error: {
    iconBg: 'bg-red-100',
    iconColor: 'text-red-600',
    Icon: XCircle,
  },
};

export function KPICards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
      {kpis.map((kpi, index) => {
        const config = variantConfig[kpi.variant];
        const Icon = config.Icon;

        return (
          <Link
            key={kpi.id}
            href={kpi.href}
            className="card p-5 animate-slide-up cursor-pointer group hover:shadow-lg transition-all"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-start justify-between">
              <div className={cn('rounded-xl p-3 transition-colors group-hover:scale-105', config.iconBg)}>
                <Icon className={cn('h-5 w-5', config.iconColor)} />
              </div>
              
              {kpi.trend && (
                <div
                  className={cn(
                    'flex items-center gap-1 text-xs font-medium rounded-full px-2 py-1',
                    kpi.trend.direction === 'up' && 'bg-emerald-50 text-emerald-600',
                    kpi.trend.direction === 'down' && 'bg-red-50 text-red-600',
                    kpi.trend.direction === 'stable' && 'bg-gray-100 text-gray-500'
                  )}
                >
                  {kpi.trend.direction === 'up' && <TrendingUp className="h-3 w-3" />}
                  {kpi.trend.direction === 'down' && <TrendingDown className="h-3 w-3" />}
                  {kpi.trend.direction === 'stable' && <Minus className="h-3 w-3" />}
                  {kpi.trend.value > 0 ? `+${kpi.trend.value}%` : kpi.trend.value === 0 ? 'Stable' : `${kpi.trend.value}%`}
                </div>
              )}
            </div>

            <div className="mt-4">
              <p className="text-3xl font-bold text-gray-900 group-hover:text-[#2273BB] transition-colors">{kpi.value}</p>
              <p className="mt-1 text-sm text-gray-500">{kpi.label}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

