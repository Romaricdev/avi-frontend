/**
 * RecentActivity — Activité récente Dashboard
 */

import { FileText, CheckCircle, XCircle, Clock, Edit } from 'lucide-react';
import { cn } from '@avi/ui';

interface Activity {
  id: number;
  type: 'created' | 'validated' | 'rejected' | 'submitted' | 'edited';
  title: string;
  user: string;
  time: string;
}

const activities: Activity[] = [
  {
    id: 1,
    type: 'validated',
    title: 'Communiqué sur la politique agricole',
    user: 'Marie Kone',
    time: 'Il y a 15 min',
  },
  {
    id: 2,
    type: 'submitted',
    title: 'Annonce réunion interministérielle',
    user: 'Jean Dupont',
    time: 'Il y a 45 min',
  },
  {
    id: 3,
    type: 'rejected',
    title: 'Note de service #245',
    user: 'Paul Biya',
    time: 'Il y a 2h',
  },
  {
    id: 4,
    type: 'created',
    title: 'Rapport trimestriel Q1 2025',
    user: 'Aminata Diallo',
    time: 'Il y a 3h',
  },
  {
    id: 5,
    type: 'edited',
    title: 'Directive communication externe',
    user: 'Jean Dupont',
    time: 'Il y a 5h',
  },
];

const typeConfig = {
  created: {
    icon: FileText,
    color: 'text-blue-600 bg-blue-100',
    label: 'Créée',
  },
  validated: {
    icon: CheckCircle,
    color: 'text-green-600 bg-green-100',
    label: 'Validée',
  },
  rejected: {
    icon: XCircle,
    color: 'text-red-600 bg-red-100',
    label: 'Rejetée',
  },
  submitted: {
    icon: Clock,
    color: 'text-amber-600 bg-amber-100',
    label: 'Soumise',
  },
  edited: {
    icon: Edit,
    color: 'text-purple-600 bg-purple-100',
    label: 'Modifiée',
  },
};

export function RecentActivity() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white">
      <div className="border-b border-gray-100 px-5 py-4">
        <h3 className="font-semibold text-gray-900">Activité récente</h3>
      </div>
      <div className="divide-y divide-gray-50">
        {activities.map((activity) => {
          const config = typeConfig[activity.type];
          const Icon = config.icon;

          return (
            <div
              key={activity.id}
              className="flex items-start gap-4 px-5 py-4 transition-colors hover:bg-gray-50"
            >
              <div className={cn('rounded-lg p-2', config.color)}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-gray-900">
                  {activity.title}
                </p>
                <p className="mt-0.5 text-xs text-gray-500">
                  <span className={cn('font-medium', config.color.split(' ')[0])}>
                    {config.label}
                  </span>
                  {' par '}
                  <span className="font-medium">{activity.user}</span>
                </p>
              </div>
              <span className="shrink-0 text-xs text-gray-400">
                {activity.time}
              </span>
            </div>
          );
        })}
      </div>
      <div className="border-t border-gray-100 px-5 py-3">
        <a href="#" className="text-sm text-[#2273BB] hover:underline">
          Voir tout l'historique →
        </a>
      </div>
    </div>
  );
}

