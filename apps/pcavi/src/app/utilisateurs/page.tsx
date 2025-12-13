/**
 * Page Utilisateurs — Liste des utilisateurs
 */

import Link from 'next/link';
import { Plus, Search, Filter, MoreHorizontal, Mail, Shield } from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { cn } from '@avi/ui';

const utilisateurs = [
  {
    id: 1,
    nom: 'Jean Dupont',
    email: 'jean.dupont@mincom.gov.cm',
    role: 'Rédacteur',
    entite: 'MINCOM',
    statut: 'actif',
    avatar: 'JD',
  },
  {
    id: 2,
    nom: 'Marie Essomba',
    email: 'marie.essomba@mincom.gov.cm',
    role: 'Validateur',
    entite: 'MINCOM',
    statut: 'actif',
    avatar: 'ME',
  },
  {
    id: 3,
    nom: 'Pierre Atanga',
    email: 'pierre.atanga@sgg.gov.cm',
    role: 'Administrateur',
    entite: 'SGG',
    statut: 'actif',
    avatar: 'PA',
  },
  {
    id: 4,
    nom: 'Louis Kamga',
    email: 'louis.kamga@minfi.gov.cm',
    role: 'Rédacteur',
    entite: 'MINFI',
    statut: 'inactif',
    avatar: 'LK',
  },
  {
    id: 5,
    nom: 'Hélène Nkodo',
    email: 'helene.nkodo@minsante.gov.cm',
    role: 'Validateur',
    entite: 'MINSANTE',
    statut: 'actif',
    avatar: 'HN',
  },
];

const roleColors = {
  Rédacteur: 'bg-blue-100 text-blue-700',
  Validateur: 'bg-amber-100 text-amber-700',
  Administrateur: 'bg-purple-100 text-purple-700',
};

export default function UtilisateursPage() {
  return (
    <MainLayout
      title="Utilisateurs"
      breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Utilisateurs' }]}
    >
      {/* Header */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-500">{utilisateurs.length} utilisateurs</p>
        <div className="flex gap-2">
          <Link
            href="/utilisateurs/roles"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <Shield className="h-4 w-4" />
            Gérer les rôles
          </Link>
          <Link
            href="/utilisateurs/creer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#2273BB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1a5a94]"
          >
            <Plus className="h-4 w-4" />
            Nouvel utilisateur
          </Link>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="mb-4 flex gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher un utilisateur..."
            className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm focus:border-[#2273BB] focus:outline-none"
          />
        </div>
        <button className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
          <Filter className="h-4 w-4" />
          Filtrer
        </button>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Utilisateur
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Rôle
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Entité
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Statut
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {utilisateurs.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2273BB] text-sm font-medium text-white">
                        {user.avatar}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{user.nom}</p>
                        <p className="text-sm text-gray-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={cn(
                        'inline-flex rounded-full px-2.5 py-1 text-xs font-medium',
                        roleColors[user.role as keyof typeof roleColors]
                      )}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">{user.entite}</td>
                  <td className="px-4 py-4">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium',
                        user.statut === 'actif'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-600'
                      )}
                    >
                      <span
                        className={cn(
                          'h-1.5 w-1.5 rounded-full',
                          user.statut === 'actif' ? 'bg-green-500' : 'bg-gray-400'
                        )}
                      />
                      {user.statut === 'actif' ? 'Actif' : 'Inactif'}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex justify-end gap-1">
                      <button className="rounded p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
                        <Mail className="h-4 w-4" />
                      </button>
                      <button className="rounded p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </MainLayout>
  );
}

