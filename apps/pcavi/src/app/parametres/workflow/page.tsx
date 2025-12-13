/**
 * Page Paramètres Workflow
 */

import { Plus, GripVertical, Edit, Trash2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { MainLayout } from '@/components/layout';

const workflowSteps = [
  { id: 1, name: 'Rédaction', role: 'Rédacteur', required: true },
  { id: 2, name: 'Soumission', role: 'Rédacteur', required: true },
  { id: 3, name: 'Validation Chef Service', role: 'Chef de Service', required: true },
  { id: 4, name: 'Validation Directeur', role: 'Directeur', required: false },
  { id: 5, name: 'Validation SG', role: 'Secrétaire Général', required: false },
  { id: 6, name: 'Signature Ministre', role: 'Ministre', required: true },
  { id: 7, name: 'Publication', role: 'Système', required: true },
];

export default function WorkflowSettingsPage() {
  return (
    <MainLayout
      title="Configuration Workflow"
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Paramètres', href: '/parametres' },
        { label: 'Workflow' },
      ]}
    >
      <Link
        href="/parametres"
        className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-[#2273BB]"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour aux paramètres
      </Link>

      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Étapes du workflow
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Configurez les étapes de validation des dépêches
            </p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-lg bg-[#2273BB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1a5a94]">
            <Plus className="h-4 w-4" />
            Ajouter une étape
          </button>
        </div>

        <div className="space-y-2">
          {workflowSteps.map((step, index) => (
            <div
              key={step.id}
              className="flex items-center gap-4 rounded-lg border border-gray-200 bg-gray-50 p-4"
            >
              <button className="cursor-grab text-gray-400 hover:text-gray-600">
                <GripVertical className="h-5 w-5" />
              </button>

              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2273BB] text-sm font-medium text-white">
                {index + 1}
              </div>

              <div className="flex-1">
                <p className="font-medium text-gray-900">{step.name}</p>
                <p className="text-sm text-gray-500">Rôle: {step.role}</p>
              </div>

              <div className="flex items-center gap-4">
                {step.required && (
                  <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
                    Obligatoire
                  </span>
                )}
                <button className="rounded p-1.5 text-gray-400 hover:bg-gray-200 hover:text-gray-600">
                  <Edit className="h-4 w-4" />
                </button>
                <button className="rounded p-1.5 text-gray-400 hover:bg-red-100 hover:text-red-600">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-4 text-xs text-gray-500">
          💡 Glissez les étapes pour réorganiser l'ordre du workflow
        </p>
      </div>
    </MainLayout>
  );
}

