'use client';

/**
 * Page Rédiger — Créer une nouvelle dépêche
 * Interface de travail sérieuse et professionnelle
 */

import { useState } from 'react';
import { Save, Send, Upload, Image } from 'lucide-react';
import { MainLayout } from '@/components/layout';

export default function RedigerPage() {
  const [titre, setTitre] = useState('');
  const [resume, setResume] = useState('');
  const [contenu, setContenu] = useState('');
  const [coverTitle, setCoverTitle] = useState('');
  const [signataire, setSignataire] = useState('');
  const [thematique, setThematique] = useState('');
  const [categorie, setCategorie] = useState('');
  const [tags, setTags] = useState('');

  return (
    <MainLayout
      title="Rédiger une dépêche"
      breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Rédiger' }]}
    >
      <div className="mx-auto max-w-5xl">
        {/* Header actions */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-500">
            Créez une nouvelle dépêche en remplissant le formulaire ci-dessous
          </p>
          <div className="flex gap-2">
            <button className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
              <Save className="h-4 w-4" />
              Brouillon
            </button>
            <button className="inline-flex items-center gap-2 rounded-lg bg-[#2273BB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1a5a94]">
              <Send className="h-4 w-4" />
              Soumettre
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main content - 2 columns */}
          <div className="space-y-6 lg:col-span-2">
            {/* Titre */}
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Titre de la dépêche <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={titre}
                onChange={(e) => setTitre(e.target.value)}
                placeholder="Saisissez le titre de la dépêche..."
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg font-medium text-gray-900 placeholder:text-gray-400 focus:border-[#2273BB] focus:outline-none focus:ring-2 focus:ring-[#2273BB]/20"
              />
            </div>

            {/* Résumé */}
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Résumé
              </label>
              <textarea
                value={resume}
                onChange={(e) => setResume(e.target.value)}
                placeholder="Résumé concis de la dépêche (optionnel)..."
                rows={3}
                className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-[#2273BB] focus:outline-none focus:ring-2 focus:ring-[#2273BB]/20"
              />
            </div>

            {/* Contenu - Éditeur mock */}
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Contenu <span className="text-red-500">*</span>
              </label>
              
              {/* Mock toolbar */}
              <div className="mb-3 flex flex-wrap gap-1 rounded-lg border border-gray-200 bg-gray-50 p-2">
                <button className="rounded px-2 py-1 text-sm font-bold text-gray-600 hover:bg-gray-200">
                  B
                </button>
                <button className="rounded px-2 py-1 text-sm italic text-gray-600 hover:bg-gray-200">
                  I
                </button>
                <button className="rounded px-2 py-1 text-sm underline text-gray-600 hover:bg-gray-200">
                  U
                </button>
                <span className="mx-1 w-px bg-gray-300" />
                <button className="rounded px-2 py-1 text-sm text-gray-600 hover:bg-gray-200">
                  H1
                </button>
                <button className="rounded px-2 py-1 text-sm text-gray-600 hover:bg-gray-200">
                  H2
                </button>
                <button className="rounded px-2 py-1 text-sm text-gray-600 hover:bg-gray-200">
                  H3
                </button>
                <span className="mx-1 w-px bg-gray-300" />
                <button className="rounded px-2 py-1 text-sm text-gray-600 hover:bg-gray-200">
                  • Liste
                </button>
                <button className="rounded px-2 py-1 text-sm text-gray-600 hover:bg-gray-200">
                  1. Numérotée
                </button>
                <span className="mx-1 w-px bg-gray-300" />
                <button className="rounded px-2 py-1 text-sm text-gray-600 hover:bg-gray-200">
                  🔗 Lien
                </button>
                <button className="rounded px-2 py-1 text-sm text-gray-600 hover:bg-gray-200">
                  📷 Image
                </button>
              </div>

              <textarea
                value={contenu}
                onChange={(e) => setContenu(e.target.value)}
                placeholder="Rédigez le contenu de votre dépêche ici...

L'éditeur riche sera intégré ultérieurement. Pour l'instant, utilisez ce champ de texte simple."
                rows={12}
                className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-[#2273BB] focus:outline-none focus:ring-2 focus:ring-[#2273BB]/20"
              />
            </div>
          </div>

          {/* Sidebar - 1 column */}
          <div className="space-y-6">
            {/* Métadonnées */}
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <h3 className="mb-4 font-semibold text-gray-900">Métadonnées</h3>

              <div className="space-y-4">
                {/* Signataire */}
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-gray-700">
                    Signataire <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={signataire}
                    onChange={(e) => setSignataire(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#2273BB] focus:outline-none focus:ring-2 focus:ring-[#2273BB]/20"
                  >
                    <option value="">Sélectionner...</option>
                    <option value="ministre">Le Ministre</option>
                    <option value="sg">Le Secrétaire Général</option>
                    <option value="directeur">Le Directeur</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>

                {/* Thématique */}
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-gray-700">
                    Thématique
                  </label>
                  <select
                    value={thematique}
                    onChange={(e) => setThematique(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#2273BB] focus:outline-none focus:ring-2 focus:ring-[#2273BB]/20"
                  >
                    <option value="">Sélectionner...</option>
                    <option value="politique">Politique</option>
                    <option value="economie">Économie</option>
                    <option value="social">Social</option>
                    <option value="culture">Culture</option>
                    <option value="sport">Sport</option>
                  </select>
                </div>

                {/* Catégorie */}
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-gray-700">
                    Catégorie <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={categorie}
                    onChange={(e) => setCategorie(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#2273BB] focus:outline-none focus:ring-2 focus:ring-[#2273BB]/20"
                  >
                    <option value="">Sélectionner...</option>
                    <option value="communique">Communiqué</option>
                    <option value="annonce">Annonce</option>
                    <option value="note">Note de service</option>
                    <option value="rapport">Rapport</option>
                    <option value="directive">Directive</option>
                    <option value="circulaire">Circulaire</option>
                    <option value="decret">Décret</option>
                    <option value="arrete">Arrêté</option>
                  </select>
                </div>

                {/* Tags */}
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-gray-700">
                    Tags
                  </label>
                  <input
                    type="text"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    placeholder="Séparer par des virgules..."
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#2273BB] focus:outline-none focus:ring-2 focus:ring-[#2273BB]/20"
                  />
                </div>
              </div>
            </div>

            {/* Cover */}
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <h3 className="mb-4 font-semibold text-gray-900">Image de couverture</h3>

              {/* Cover title */}
              <div className="mb-4">
                <label className="mb-1.5 block text-xs font-medium text-gray-700">
                  Titre de la cover
                </label>
                <input
                  type="text"
                  value={coverTitle}
                  onChange={(e) => setCoverTitle(e.target.value)}
                  placeholder="Titre affiché sur la cover..."
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#2273BB] focus:outline-none focus:ring-2 focus:ring-[#2273BB]/20"
                />
              </div>

              {/* Upload zone */}
              <div className="rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-6 text-center">
                <Image className="mx-auto h-10 w-10 text-gray-400" />
                <p className="mt-2 text-sm text-gray-600">
                  Glissez une image ici ou
                </p>
                <button className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-[#2273BB] hover:underline">
                  <Upload className="h-4 w-4" />
                  Parcourir
                </button>
                <p className="mt-2 text-xs text-gray-400">
                  PNG, JPG jusqu'à 5 Mo
                </p>
              </div>

              <p className="mt-3 text-xs text-gray-500">
                💡 Si aucune image n'est fournie, une cover sera générée automatiquement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

