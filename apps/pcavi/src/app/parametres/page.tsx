'use client';

/**
 * Page Paramètres — Paramètres généraux
 */

import { useState } from 'react';
import Link from 'next/link';
import {
  Settings,
  GitBranch,
  Globe,
  Tag,
  Bell,
  Server,
  ChevronRight,
  Save,
} from 'lucide-react';
import { MainLayout } from '@/components/layout';

const settingsLinks = [
  {
    label: 'Workflow',
    description: 'Configuration des étapes de validation',
    href: '/parametres/workflow',
    icon: GitBranch,
  },
  {
    label: 'Langues',
    description: 'Gestion des langues de publication',
    href: '/parametres/langues',
    icon: Globe,
  },
  {
    label: 'Catégories',
    description: 'Types de documents et thématiques',
    href: '/parametres/categories',
    icon: Tag,
  },
  {
    label: 'Notifications',
    description: 'Alertes et préférences email',
    href: '/parametres/notifications',
    icon: Bell,
  },
  {
    label: 'Système',
    description: 'Configuration technique avancée',
    href: '/parametres/systeme',
    icon: Server,
  },
];

export default function ParametresPage() {
  const [settings, setSettings] = useState({
    nomOrganisation: 'MINCOM',
    emailContact: 'contact@mincom.gov.cm',
    fuseauHoraire: 'Africa/Douala',
    formatDate: 'DD/MM/YYYY',
    maintenance: false,
  });

  return (
    <MainLayout
      title="Paramètres"
      breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Paramètres' }]}
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Settings navigation */}
        <div className="space-y-2">
          <div className="rounded-xl border border-[#2273BB] bg-[#2273BB]/5 p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-[#2273BB] p-2 text-white">
                <Settings className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Général</p>
                <p className="text-xs text-gray-500">Paramètres de base</p>
              </div>
            </div>
          </div>

          {settingsLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-[#2273BB]/50 hover:bg-gray-50"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-gray-100 p-2 text-gray-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{link.label}</p>
                    <p className="text-xs text-gray-500">{link.description}</p>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </Link>
            );
          })}
        </div>

        {/* General settings form */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <h3 className="mb-6 text-lg font-semibold text-gray-900">
              Paramètres généraux
            </h3>

            <div className="space-y-5">
              {/* Organisation name */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Nom de l'organisation
                </label>
                <input
                  type="text"
                  value={settings.nomOrganisation}
                  onChange={(e) =>
                    setSettings({ ...settings, nomOrganisation: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#2273BB] focus:outline-none focus:ring-2 focus:ring-[#2273BB]/20"
                />
              </div>

              {/* Email contact */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Email de contact
                </label>
                <input
                  type="email"
                  value={settings.emailContact}
                  onChange={(e) =>
                    setSettings({ ...settings, emailContact: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#2273BB] focus:outline-none focus:ring-2 focus:ring-[#2273BB]/20"
                />
              </div>

              {/* Timezone & Date format */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Fuseau horaire
                  </label>
                  <select
                    value={settings.fuseauHoraire}
                    onChange={(e) =>
                      setSettings({ ...settings, fuseauHoraire: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#2273BB] focus:outline-none"
                  >
                    <option value="Africa/Douala">Africa/Douala (WAT)</option>
                    <option value="Africa/Lagos">Africa/Lagos (WAT)</option>
                    <option value="Europe/Paris">Europe/Paris (CET)</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Format de date
                  </label>
                  <select
                    value={settings.formatDate}
                    onChange={(e) =>
                      setSettings({ ...settings, formatDate: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#2273BB] focus:outline-none"
                  >
                    <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                    <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                    <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                  </select>
                </div>
              </div>

              {/* Maintenance mode */}
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">Mode maintenance</p>
                    <p className="text-sm text-gray-500">
                      Désactive temporairement l'accès à la plateforme
                    </p>
                  </div>
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input
                      type="checkbox"
                      checked={settings.maintenance}
                      onChange={(e) =>
                        setSettings({ ...settings, maintenance: e.target.checked })
                      }
                      className="peer sr-only"
                    />
                    <div className="peer h-6 w-11 rounded-full bg-gray-300 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:bg-[#2273BB] peer-checked:after:translate-x-full" />
                  </label>
                </div>
              </div>
            </div>

            {/* Save button */}
            <div className="mt-6 flex justify-end">
              <button className="inline-flex items-center gap-2 rounded-lg bg-[#2273BB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1a5a94]">
                <Save className="h-4 w-4" />
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

