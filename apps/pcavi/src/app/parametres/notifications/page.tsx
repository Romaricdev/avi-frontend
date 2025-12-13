'use client';

/**
 * Page Paramètres Notifications
 */

import { useState } from 'react';
import { ArrowLeft, Save, Bell, Mail, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import { MainLayout } from '@/components/layout';

export default function NotificationsSettingsPage() {
  const [settings, setSettings] = useState({
    emailNouvelleDepeche: true,
    emailValidation: true,
    emailRejet: true,
    emailCommentaire: false,
    pushNouvelleDepeche: true,
    pushValidation: true,
    pushRejet: true,
    pushCommentaire: true,
    digestQuotidien: false,
    digestHebdo: true,
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <MainLayout
      title="Notifications"
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Paramètres', href: '/parametres' },
        { label: 'Notifications' },
      ]}
    >
      <Link
        href="/parametres"
        className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-[#2273BB]"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour aux paramètres
      </Link>

      <div className="space-y-6">
        {/* Email notifications */}
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-lg bg-blue-100 p-2">
              <Mail className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Notifications par email
              </h3>
              <p className="text-sm text-gray-500">
                Recevez des emails pour les événements importants
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { key: 'emailNouvelleDepeche', label: 'Nouvelle dépêche assignée' },
              { key: 'emailValidation', label: 'Dépêche validée' },
              { key: 'emailRejet', label: 'Dépêche rejetée' },
              { key: 'emailCommentaire', label: 'Nouveau commentaire' },
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50 p-4"
              >
                <span className="text-gray-900">{item.label}</span>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input
                    type="checkbox"
                    checked={settings[item.key as keyof typeof settings]}
                    onChange={() => toggleSetting(item.key as keyof typeof settings)}
                    className="peer sr-only"
                  />
                  <div className="peer h-6 w-11 rounded-full bg-gray-300 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:bg-[#2273BB] peer-checked:after:translate-x-full" />
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Push notifications */}
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-lg bg-purple-100 p-2">
              <Bell className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Notifications push
              </h3>
              <p className="text-sm text-gray-500">
                Notifications en temps réel dans l'application
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { key: 'pushNouvelleDepeche', label: 'Nouvelle dépêche assignée' },
              { key: 'pushValidation', label: 'Dépêche validée' },
              { key: 'pushRejet', label: 'Dépêche rejetée' },
              { key: 'pushCommentaire', label: 'Nouveau commentaire' },
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50 p-4"
              >
                <span className="text-gray-900">{item.label}</span>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input
                    type="checkbox"
                    checked={settings[item.key as keyof typeof settings]}
                    onChange={() => toggleSetting(item.key as keyof typeof settings)}
                    className="peer sr-only"
                  />
                  <div className="peer h-6 w-11 rounded-full bg-gray-300 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:bg-[#2273BB] peer-checked:after:translate-x-full" />
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Digest */}
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-lg bg-green-100 p-2">
              <MessageSquare className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Résumé périodique
              </h3>
              <p className="text-sm text-gray-500">
                Recevez un résumé de l'activité
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { key: 'digestQuotidien', label: 'Résumé quotidien' },
              { key: 'digestHebdo', label: 'Résumé hebdomadaire' },
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50 p-4"
              >
                <span className="text-gray-900">{item.label}</span>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input
                    type="checkbox"
                    checked={settings[item.key as keyof typeof settings]}
                    onChange={() => toggleSetting(item.key as keyof typeof settings)}
                    className="peer sr-only"
                  />
                  <div className="peer h-6 w-11 rounded-full bg-gray-300 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:bg-[#2273BB] peer-checked:after:translate-x-full" />
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Save */}
        <div className="flex justify-end">
          <button className="inline-flex items-center gap-2 rounded-lg bg-[#2273BB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1a5a94]">
            <Save className="h-4 w-4" />
            Enregistrer les préférences
          </button>
        </div>
      </div>
    </MainLayout>
  );
}

