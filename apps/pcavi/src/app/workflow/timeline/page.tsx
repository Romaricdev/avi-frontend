/**
 * Page Timeline — Timeline des workflows
 */

import { CheckCircle, Clock, XCircle, MessageSquare, Edit, Eye } from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { cn } from '@avi/ui';

const timelineEvents = [
  {
    id: 1,
    type: 'validated',
    title: 'Validé par le Directeur',
    description: 'Communiqué sur la politique agricole',
    user: 'Dr. Jean-Claude Mbede',
    date: '15 Jan 2025 - 14:30',
    comment: 'Excellent travail, document prêt pour la prochaine étape.',
  },
  {
    id: 2,
    type: 'comment',
    title: 'Commentaire ajouté',
    description: 'Note de service #245',
    user: 'Marie Essomba',
    date: '15 Jan 2025 - 11:20',
    comment: 'Merci de préciser la date d\'entrée en vigueur.',
  },
  {
    id: 3,
    type: 'submitted',
    title: 'Soumis pour validation',
    description: 'Rapport trimestriel Q4 2024',
    user: 'Pierre Atanga',
    date: '15 Jan 2025 - 09:45',
  },
  {
    id: 4,
    type: 'rejected',
    title: 'Rejeté par le Chef de Service',
    description: 'Directive communication externe',
    user: 'Paul Biya Jr',
    date: '14 Jan 2025 - 16:00',
    comment: 'Document incomplet, veuillez ajouter les annexes.',
  },
  {
    id: 5,
    type: 'edited',
    title: 'Modifié',
    description: 'Circulaire budgétaire 2025',
    user: 'Louis Kamga',
    date: '14 Jan 2025 - 10:15',
  },
  {
    id: 6,
    type: 'validated',
    title: 'Validé et publié',
    description: 'Communiqué visite officielle',
    user: 'Le Ministre',
    date: '13 Jan 2025 - 17:45',
  },
];

const typeConfig = {
  validated: {
    icon: CheckCircle,
    color: 'bg-green-100 text-green-600',
    lineColor: 'bg-green-200',
  },
  rejected: {
    icon: XCircle,
    color: 'bg-red-100 text-red-600',
    lineColor: 'bg-red-200',
  },
  submitted: {
    icon: Clock,
    color: 'bg-amber-100 text-amber-600',
    lineColor: 'bg-amber-200',
  },
  comment: {
    icon: MessageSquare,
    color: 'bg-blue-100 text-blue-600',
    lineColor: 'bg-blue-200',
  },
  edited: {
    icon: Edit,
    color: 'bg-purple-100 text-purple-600',
    lineColor: 'bg-purple-200',
  },
};

export default function TimelinePage() {
  return (
    <MainLayout
      title="Timeline"
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Workflow', href: '/workflow' },
        { label: 'Timeline' },
      ]}
    >
      <div className="mx-auto max-w-3xl">
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <h3 className="mb-6 font-semibold text-gray-900">
            Activité récente des workflows
          </h3>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-5 top-0 h-full w-0.5 bg-gray-200" />

            {/* Events */}
            <div className="space-y-6">
              {timelineEvents.map((event) => {
                const config = typeConfig[event.type as keyof typeof typeConfig];
                const Icon = config.icon;

                return (
                  <div key={event.id} className="relative flex gap-4 pl-12">
                    {/* Icon */}
                    <div
                      className={cn(
                        'absolute left-0 flex h-10 w-10 items-center justify-center rounded-full',
                        config.color
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 rounded-lg border border-gray-100 bg-gray-50 p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium text-gray-900">
                            {event.title}
                          </p>
                          <p className="mt-0.5 text-sm text-[#2273BB]">
                            {event.description}
                          </p>
                        </div>
                        <button className="rounded p-1 text-gray-400 hover:bg-gray-200 hover:text-gray-600">
                          <Eye className="h-4 w-4" />
                        </button>
                      </div>

                      {event.comment && (
                        <p className="mt-2 text-sm italic text-gray-600">
                          "{event.comment}"
                        </p>
                      )}

                      <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
                        <span>{event.user}</span>
                        <span>{event.date}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 text-center">
            <button className="text-sm text-[#2273BB] hover:underline">
              Charger plus d'activités
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

