/**
 * Page Détail Entité
 */

import { Building2, Users, FileText, Mail, Phone, MapPin, Edit, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { MainLayout } from '@/components/layout';

// Mock data pour une entité
const entite = {
  id: 1,
  name: 'MINCOM',
  fullName: 'Ministère de la Communication',
  responsable: 'René Emmanuel Sadi',
  email: 'contact@mincom.gov.cm',
  telephone: '+237 222 23 40 97',
  adresse: 'Yaoundé, Quartier Administratif',
  membres: 45,
  depeches: 124,
  description: 'Le Ministère de la Communication est chargé de l\'élaboration et de la mise en œuvre de la politique du Gouvernement en matière de communication.',
  sousEntites: [
    { id: 1, name: 'Direction Générale', membres: 12 },
    { id: 2, name: 'Direction Communication', membres: 18 },
    { id: 3, name: 'Cellule Juridique', membres: 8 },
    { id: 4, name: 'Service Informatique', membres: 7 },
  ],
  responsables: [
    { id: 1, name: 'René Emmanuel Sadi', role: 'Ministre', avatar: 'RS' },
    { id: 2, name: 'Jean-Claude Mbede', role: 'Secrétaire Général', avatar: 'JM' },
    { id: 3, name: 'Marie Essomba', role: 'Directeur Communication', avatar: 'ME' },
  ],
};

export default function EntiteDetailPage() {
  return (
    <MainLayout
      title={entite.name}
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Entités', href: '/entites' },
        { label: entite.name },
      ]}
    >
      {/* Back link */}
      <Link
        href="/entites"
        className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-[#2273BB]"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour aux entités
      </Link>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header card */}
          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#2273BB]/10 text-[#2273BB]">
                  <Building2 className="h-8 w-8" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{entite.fullName}</h2>
                  <p className="mt-1 text-gray-500">{entite.name}</p>
                </div>
              </div>
              <button className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50">
                <Edit className="h-4 w-4" />
                Modifier
              </button>
            </div>

            <p className="mt-4 text-gray-600">{entite.description}</p>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Mail className="h-4 w-4 text-gray-400" />
                {entite.email}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Phone className="h-4 w-4 text-gray-400" />
                {entite.telephone}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="h-4 w-4 text-gray-400" />
                {entite.adresse}
              </div>
            </div>
          </div>

          {/* Sub-entities */}
          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <h3 className="mb-4 font-semibold text-gray-900">Sous-entités</h3>
            <div className="space-y-3">
              {entite.sousEntites.map((sub) => (
                <div
                  key={sub.id}
                  className="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50 p-4"
                >
                  <div className="flex items-center gap-3">
                    <Building2 className="h-5 w-5 text-gray-400" />
                    <span className="font-medium text-gray-900">{sub.name}</span>
                  </div>
                  <span className="text-sm text-gray-500">{sub.membres} membres</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Stats */}
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h3 className="mb-4 font-semibold text-gray-900">Statistiques</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-gray-600">
                  <Users className="h-5 w-5" />
                  <span>Membres</span>
                </div>
                <span className="text-lg font-semibold text-gray-900">{entite.membres}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-gray-600">
                  <FileText className="h-5 w-5" />
                  <span>Dépêches</span>
                </div>
                <span className="text-lg font-semibold text-gray-900">{entite.depeches}</span>
              </div>
            </div>
          </div>

          {/* Responsables */}
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h3 className="mb-4 font-semibold text-gray-900">Responsables</h3>
            <div className="space-y-3">
              {entite.responsables.map((resp) => (
                <div key={resp.id} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2273BB] text-sm font-medium text-white">
                    {resp.avatar}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{resp.name}</p>
                    <p className="text-xs text-gray-500">{resp.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

