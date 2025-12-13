/**
 * Page Entités — Liste des entités
 */

import Link from 'next/link';
import { Building2, Users, FileText, ChevronRight, Plus } from 'lucide-react';
import { MainLayout } from '@/components/layout';

const entites = [
  {
    id: 1,
    name: 'MINCOM',
    fullName: 'Ministère de la Communication',
    responsable: 'René Emmanuel Sadi',
    membres: 45,
    depeches: 124,
    children: ['Direction Générale', 'Direction Communication', 'Cellule Juridique'],
  },
  {
    id: 2,
    name: 'SGG',
    fullName: 'Secrétariat Général du Gouvernement',
    responsable: 'Ferdinand Ngoh Ngoh',
    membres: 32,
    depeches: 89,
    children: ['Cabinet', 'Direction Législation'],
  },
  {
    id: 3,
    name: 'MINFI',
    fullName: 'Ministère des Finances',
    responsable: 'Louis Paul Motaze',
    membres: 67,
    depeches: 156,
    children: ['Direction Budget', 'Direction Trésor', 'Direction Impôts'],
  },
  {
    id: 4,
    name: 'MINADER',
    fullName: 'Ministère de l\'Agriculture',
    responsable: 'Gabriel Mbairobe',
    membres: 54,
    depeches: 78,
    children: ['Direction Production', 'Direction Développement Rural'],
  },
];

export default function EntitesPage() {
  return (
    <MainLayout
      title="Entités"
      breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Entités' }]}
    >
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-gray-500">{entites.length} entités enregistrées</p>
        <button className="inline-flex items-center gap-2 rounded-lg bg-[#2273BB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1a5a94]">
          <Plus className="h-4 w-4" />
          Ajouter une entité
        </button>
      </div>

      {/* Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {entites.map((entite) => (
          <Link
            key={entite.id}
            href={`/entites/${entite.id}`}
            className="group rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-[#2273BB] hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2273BB]/10 text-[#2273BB]">
                <Building2 className="h-6 w-6" />
              </div>
              <ChevronRight className="h-5 w-5 text-gray-300 transition-colors group-hover:text-[#2273BB]" />
            </div>

            <h3 className="mt-4 font-semibold text-gray-900">{entite.name}</h3>
            <p className="mt-0.5 text-sm text-gray-500">{entite.fullName}</p>

            <p className="mt-3 text-xs text-gray-500">
              Responsable: <span className="font-medium">{entite.responsable}</span>
            </p>

            <div className="mt-4 flex gap-4 border-t border-gray-100 pt-4 text-sm">
              <div className="flex items-center gap-1.5 text-gray-500">
                <Users className="h-4 w-4" />
                <span>{entite.membres}</span>
              </div>
              <div className="flex items-center gap-1.5 text-gray-500">
                <FileText className="h-4 w-4" />
                <span>{entite.depeches}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </MainLayout>
  );
}

