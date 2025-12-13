'use client';

/**
 * Page Créer utilisateur
 */

import { useState } from 'react';
import { ArrowLeft, Send } from 'lucide-react';
import Link from 'next/link';
import { MainLayout } from '@/components/layout';

export default function CreerUtilisateurPage() {
  const [formData, setFormData] = useState({
    prenom: '',
    nom: '',
    email: '',
    telephone: '',
    entite: '',
    role: '',
    sendInvitation: true,
  });

  return (
    <MainLayout
      title="Créer un utilisateur"
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Utilisateurs', href: '/utilisateurs' },
        { label: 'Créer' },
      ]}
    >
      <Link
        href="/utilisateurs"
        className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-[#2273BB]"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour à la liste
      </Link>

      <div className="mx-auto max-w-2xl">
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="mb-6 text-lg font-semibold text-gray-900">
            Informations de l'utilisateur
          </h2>

          <div className="space-y-5">
            {/* Nom & Prénom */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Prénom <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.prenom}
                  onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                  placeholder="Prénom"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#2273BB] focus:outline-none focus:ring-2 focus:ring-[#2273BB]/20"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Nom <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.nom}
                  onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                  placeholder="Nom"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#2273BB] focus:outline-none focus:ring-2 focus:ring-[#2273BB]/20"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="email@gouvernement.cm"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#2273BB] focus:outline-none focus:ring-2 focus:ring-[#2273BB]/20"
              />
            </div>

            {/* Téléphone */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Téléphone
              </label>
              <input
                type="tel"
                value={formData.telephone}
                onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                placeholder="+237 6XX XXX XXX"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#2273BB] focus:outline-none focus:ring-2 focus:ring-[#2273BB]/20"
              />
            </div>

            {/* Entité & Rôle */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Entité <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.entite}
                  onChange={(e) => setFormData({ ...formData, entite: e.target.value })}
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#2273BB] focus:outline-none focus:ring-2 focus:ring-[#2273BB]/20"
                >
                  <option value="">Sélectionner...</option>
                  <option value="mincom">MINCOM</option>
                  <option value="sgg">SGG</option>
                  <option value="minfi">MINFI</option>
                  <option value="minader">MINADER</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Rôle <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#2273BB] focus:outline-none focus:ring-2 focus:ring-[#2273BB]/20"
                >
                  <option value="">Sélectionner...</option>
                  <option value="redacteur">Rédacteur</option>
                  <option value="validateur">Validateur</option>
                  <option value="admin">Administrateur</option>
                </select>
              </div>
            </div>

            {/* Invitation */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="sendInvitation"
                checked={formData.sendInvitation}
                onChange={(e) =>
                  setFormData({ ...formData, sendInvitation: e.target.checked })
                }
                className="h-4 w-4 rounded border-gray-300 text-[#2273BB] focus:ring-[#2273BB]"
              />
              <label htmlFor="sendInvitation" className="text-sm text-gray-700">
                Envoyer une invitation par email
              </label>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex justify-end gap-3">
            <Link
              href="/utilisateurs"
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Annuler
            </Link>
            <button className="inline-flex items-center gap-2 rounded-lg bg-[#2273BB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1a5a94]">
              <Send className="h-4 w-4" />
              Créer et inviter
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

