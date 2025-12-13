/**
 * Page Rôles — Gestion des rôles et permissions
 */

import { Shield, Users, Edit, Plus, Check, X } from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { cn } from '@avi/ui';

const roles = [
  {
    id: 1,
    name: 'Administrateur',
    description: 'Accès complet à toutes les fonctionnalités',
    users: 3,
    color: 'bg-purple-100 text-purple-700',
    permissions: ['create', 'read', 'update', 'delete', 'validate', 'admin'],
  },
  {
    id: 2,
    name: 'Validateur',
    description: 'Peut valider et rejeter les dépêches',
    users: 12,
    color: 'bg-amber-100 text-amber-700',
    permissions: ['read', 'validate'],
  },
  {
    id: 3,
    name: 'Rédacteur',
    description: 'Peut créer et modifier des dépêches',
    users: 45,
    color: 'bg-blue-100 text-blue-700',
    permissions: ['create', 'read', 'update'],
  },
  {
    id: 4,
    name: 'Lecteur',
    description: 'Accès en lecture seule',
    users: 28,
    color: 'bg-gray-100 text-gray-700',
    permissions: ['read'],
  },
];

const allPermissions = [
  { id: 'create', label: 'Créer' },
  { id: 'read', label: 'Lire' },
  { id: 'update', label: 'Modifier' },
  { id: 'delete', label: 'Supprimer' },
  { id: 'validate', label: 'Valider' },
  { id: 'admin', label: 'Administrer' },
];

export default function RolesPage() {
  return (
    <MainLayout
      title="Rôles et permissions"
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Utilisateurs', href: '/utilisateurs' },
        { label: 'Rôles' },
      ]}
    >
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-gray-500">{roles.length} rôles définis</p>
        <button className="inline-flex items-center gap-2 rounded-lg bg-[#2273BB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1a5a94]">
          <Plus className="h-4 w-4" />
          Nouveau rôle
        </button>
      </div>

      {/* Roles list */}
      <div className="space-y-4">
        {roles.map((role) => (
          <div
            key={role.id}
            className="rounded-xl border border-gray-200 bg-white p-5"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className={cn('rounded-lg p-2', role.color)}>
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{role.name}</h3>
                  <p className="text-sm text-gray-500">{role.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1 text-sm text-gray-500">
                  <Users className="h-4 w-4" />
                  {role.users} utilisateurs
                </span>
                <button className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
                  <Edit className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Permissions */}
            <div className="mt-4 flex flex-wrap gap-2">
              {allPermissions.map((perm) => {
                const hasPermission = role.permissions.includes(perm.id);
                return (
                  <span
                    key={perm.id}
                    className={cn(
                      'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium',
                      hasPermission
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-400'
                    )}
                  >
                    {hasPermission ? (
                      <Check className="h-3 w-3" />
                    ) : (
                      <X className="h-3 w-3" />
                    )}
                    {perm.label}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </MainLayout>
  );
}

