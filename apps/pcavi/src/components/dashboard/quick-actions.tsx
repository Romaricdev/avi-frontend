'use client';

/**
 * QuickActions — Actions rapides enrichies
 */

import Link from 'next/link';
import { PenSquare, ClipboardCheck, Library, Upload, ArrowRight, LucideIcon } from 'lucide-react';
import { cn } from '@avi/ui';

interface QuickAction {
  label: string;
  description: string;
  href: string;
  icon: LucideIcon;
  variant: 'primary' | 'warning' | 'neutral' | 'success';
  badge?: number;
}

const actions: QuickAction[] = [
  {
    label: 'Rédiger',
    description: 'Nouvelle dépêche',
    href: '/rediger',
    icon: PenSquare,
    variant: 'primary',
  },
  {
    label: 'À valider',
    description: 'Dépêches en attente',
    href: '/depeches/a-valider',
    icon: ClipboardCheck,
    variant: 'warning',
    badge: 12,
  },
  {
    label: 'Librairie',
    description: 'Rechercher',
    href: '/librairie',
    icon: Library,
    variant: 'neutral',
  },
  {
    label: 'Importer',
    description: 'Document externe',
    href: '/rediger/importer',
    icon: Upload,
    variant: 'success',
  },
];

const variantStyles = {
  primary: {
    bg: 'bg-[#2273BB]',
    bgHover: 'hover:bg-[#1a5a94]',
    iconBg: 'bg-white/20',
  },
  warning: {
    bg: 'bg-amber-500',
    bgHover: 'hover:bg-amber-600',
    iconBg: 'bg-white/20',
  },
  neutral: {
    bg: 'bg-gray-700',
    bgHover: 'hover:bg-gray-800',
    iconBg: 'bg-white/20',
  },
  success: {
    bg: 'bg-emerald-600',
    bgHover: 'hover:bg-emerald-700',
    iconBg: 'bg-white/20',
  },
};

export function QuickActions() {
  return (
    <div className="card overflow-hidden">
      <div className="border-b border-gray-100 px-5 py-4">
        <h3 className="font-semibold text-gray-900">Actions rapides</h3>
      </div>

      <div className="p-4 space-y-3">
        {actions.map((action, index) => {
          const Icon = action.icon;
          const styles = variantStyles[action.variant];

          return (
            <Link
              key={action.label}
              href={action.href}
              className={cn(
                'relative flex items-center gap-4 rounded-xl p-4 text-white transition-all group animate-slide-up',
                styles.bg,
                styles.bgHover
              )}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className={cn('rounded-lg p-2.5', styles.iconBg)}>
                <Icon className="h-5 w-5" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{action.label}</span>
                  {action.badge && (
                    <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-white/25 px-1.5 text-xs font-bold">
                      {action.badge}
                    </span>
                  )}
                </div>
                <span className="text-sm text-white/70">{action.description}</span>
              </div>

              <ArrowRight className="h-5 w-5 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
