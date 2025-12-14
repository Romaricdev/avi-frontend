'use client';

/**
 * UpcomingDeadlines — Échéances à venir
 */

import { Calendar, AlertTriangle, Clock } from 'lucide-react';
import { cn } from '@avi/ui';

interface Deadline {
  id: number;
  title: string;
  date: string;
  daysLeft: number;
  type: 'validation' | 'publication' | 'meeting';
}

const deadlines: Deadline[] = [
  {
    id: 1,
    title: 'Validation rapport Q4',
    date: '15 Jan 2025',
    daysLeft: 2,
    type: 'validation',
  },
  {
    id: 2,
    title: 'Publication communiqué officiel',
    date: '18 Jan 2025',
    daysLeft: 5,
    type: 'publication',
  },
  {
    id: 3,
    title: 'Réunion comité éditorial',
    date: '20 Jan 2025',
    daysLeft: 7,
    type: 'meeting',
  },
];

const typeConfig = {
  validation: {
    icon: Clock,
    color: 'text-amber-500',
    bg: 'bg-amber-50',
  },
  publication: {
    icon: Calendar,
    color: 'text-[#2273BB]',
    bg: 'bg-blue-50',
  },
  meeting: {
    icon: Calendar,
    color: 'text-purple-500',
    bg: 'bg-purple-50',
  },
};

export function UpcomingDeadlines() {
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <h3 className="font-semibold text-gray-900">À venir</h3>
        <Calendar className="h-4 w-4 text-gray-400" />
      </div>

      <div className="divide-y divide-gray-50">
        {deadlines.map((deadline, index) => {
          const config = typeConfig[deadline.type];
          const Icon = config.icon;
          const isUrgent = deadline.daysLeft <= 2;

          return (
            <div
              key={deadline.id}
              className="px-5 py-4 hover:bg-gray-50/50 transition-colors cursor-pointer animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start gap-3">
                <div className={cn('rounded-lg p-2', config.bg)}>
                  <Icon className={cn('h-4 w-4', config.color)} />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {deadline.title}
                  </p>
                  <p className="mt-0.5 text-xs text-gray-500">{deadline.date}</p>
                </div>

                <div
                  className={cn(
                    'shrink-0 flex items-center gap-1 text-xs font-medium rounded-full px-2 py-1',
                    isUrgent
                      ? 'bg-red-50 text-red-600'
                      : 'bg-gray-100 text-gray-600'
                  )}
                >
                  {isUrgent && <AlertTriangle className="h-3 w-3" />}
                  {deadline.daysLeft === 0
                    ? "Aujourd'hui"
                    : deadline.daysLeft === 1
                    ? 'Demain'
                    : `${deadline.daysLeft}j`}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {deadlines.length === 0 && (
        <div className="px-5 py-8 text-center">
          <Calendar className="h-8 w-8 text-gray-300 mx-auto mb-2" />
          <p className="text-sm text-gray-500">Aucune échéance à venir</p>
        </div>
      )}
    </div>
  );
}

