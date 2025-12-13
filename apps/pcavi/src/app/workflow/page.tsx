/**
 * Page Workflow — Vue générale des workflows
 */

import { CheckCircle, Clock, XCircle, ArrowRight, AlertTriangle } from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { cn } from '@avi/ui';

const workflowSteps = [
  { id: 1, label: 'Rédaction', status: 'completed' },
  { id: 2, label: 'Soumission', status: 'completed' },
  { id: 3, label: 'Validation Chef Service', status: 'completed' },
  { id: 4, label: 'Validation Directeur', status: 'current' },
  { id: 5, label: 'Validation SG', status: 'pending' },
  { id: 6, label: 'Signature Ministre', status: 'pending' },
  { id: 7, label: 'Publication', status: 'pending' },
];

const pendingApprovals = [
  {
    id: 1,
    titre: 'Communiqué politique agricole',
    step: 'Validation Directeur',
    submittedBy: 'Jean Dupont',
    date: 'Il y a 2h',
  },
  {
    id: 2,
    titre: 'Note de service interne',
    step: 'Validation Chef Service',
    submittedBy: 'Marie Kone',
    date: 'Il y a 5h',
  },
  {
    id: 3,
    titre: 'Rapport trimestriel Q1',
    step: 'Validation SG',
    submittedBy: 'Pierre Atanga',
    date: 'Hier',
  },
];

export default function WorkflowPage() {
  return (
    <MainLayout
      title="Workflow"
      breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Workflow' }]}
    >
      {/* Stats */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-amber-100 p-2">
              <Clock className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">8</p>
              <p className="text-sm text-gray-500">En attente</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-green-100 p-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">42</p>
              <p className="text-sm text-gray-500">Validées ce mois</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-red-100 p-2">
              <XCircle className="h-5 w-5 text-red-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">3</p>
              <p className="text-sm text-gray-500">Rejetées ce mois</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-100 p-2">
              <AlertTriangle className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">2.3j</p>
              <p className="text-sm text-gray-500">Délai moyen</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Workflow example */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h3 className="mb-4 font-semibold text-gray-900">
            Exemple de workflow standard
          </h3>
          <div className="space-y-4">
            {workflowSteps.map((step, index) => (
              <div key={step.id} className="flex items-center gap-3">
                <div
                  className={cn(
                    'flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium',
                    step.status === 'completed'
                      ? 'bg-green-100 text-green-600'
                      : step.status === 'current'
                      ? 'bg-[#2273BB] text-white'
                      : 'bg-gray-100 text-gray-400'
                  )}
                >
                  {step.status === 'completed' ? (
                    <CheckCircle className="h-4 w-4" />
                  ) : (
                    step.id
                  )}
                </div>
                <span
                  className={cn(
                    'text-sm',
                    step.status === 'current'
                      ? 'font-medium text-gray-900'
                      : step.status === 'completed'
                      ? 'text-gray-600'
                      : 'text-gray-400'
                  )}
                >
                  {step.label}
                </span>
                {index < workflowSteps.length - 1 && (
                  <ArrowRight className="ml-auto h-4 w-4 text-gray-300" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Pending approvals */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h3 className="mb-4 font-semibold text-gray-900">
            Validations en attente
          </h3>
          <div className="space-y-3">
            {pendingApprovals.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-gray-100 bg-gray-50 p-4"
              >
                <p className="font-medium text-gray-900">{item.titre}</p>
                <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-amber-700">
                    {item.step}
                  </span>
                  <span>{item.date}</span>
                </div>
                <p className="mt-2 text-xs text-gray-500">
                  Soumis par {item.submittedBy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

