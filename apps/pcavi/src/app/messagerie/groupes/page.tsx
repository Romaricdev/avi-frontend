/**
 * Page Groupes — Groupes de discussion
 */

import { Plus, Users, Settings, MoreVertical } from 'lucide-react';
import { MainLayout } from '@/components/layout';

const groups = [
  {
    id: 1,
    name: 'Équipe Communication',
    members: 12,
    lastActivity: 'Il y a 30 min',
    avatar: 'EC',
    description: 'Coordination des activités de communication',
  },
  {
    id: 2,
    name: 'Direction Générale',
    members: 5,
    lastActivity: 'Il y a 2h',
    avatar: 'DG',
    description: 'Échanges entre directeurs',
  },
  {
    id: 3,
    name: 'Rédaction',
    members: 8,
    lastActivity: 'Hier',
    avatar: 'RD',
    description: 'Équipe de rédaction des dépêches',
  },
  {
    id: 4,
    name: 'Validateurs',
    members: 6,
    lastActivity: 'Hier',
    avatar: 'VL',
    description: 'Groupe des validateurs officiels',
  },
];

export default function GroupesPage() {
  return (
    <MainLayout
      title="Groupes"
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Messagerie', href: '/messagerie' },
        { label: 'Groupes' },
      ]}
    >
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-gray-500">{groups.length} groupes</p>
        <button className="inline-flex items-center gap-2 rounded-lg bg-[#2273BB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1a5a94]">
          <Plus className="h-4 w-4" />
          Créer un groupe
        </button>
      </div>

      {/* Groups grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <div
            key={group.id}
            className="rounded-xl border border-gray-200 bg-white p-5"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-sm font-bold text-purple-600">
                  {group.avatar}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{group.name}</h3>
                  <p className="text-xs text-gray-500">
                    {group.members} membres
                  </p>
                </div>
              </div>
              <button className="rounded p-1 text-gray-400 hover:bg-gray-100">
                <MoreVertical className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-sm text-gray-600">{group.description}</p>

            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs text-gray-400">{group.lastActivity}</span>
              <div className="flex gap-1">
                <button className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
                  <Users className="h-4 w-4" />
                </button>
                <button className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
                  <Settings className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </MainLayout>
  );
}

