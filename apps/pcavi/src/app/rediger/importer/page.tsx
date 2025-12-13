/**
 * Page Importer — Importer un document
 */

import { Upload, FileText, File, AlertCircle } from 'lucide-react';
import { MainLayout } from '@/components/layout';

export default function ImporterPage() {
  return (
    <MainLayout
      title="Importer un document"
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Rédiger', href: '/rediger' },
        { label: 'Importer' },
      ]}
    >
      <div className="mx-auto max-w-3xl">
        {/* Info */}
        <div className="mb-6 rounded-lg border border-blue-200 bg-blue-50 p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 text-blue-600" />
            <div>
              <p className="text-sm font-medium text-blue-800">
                Importation de documents
              </p>
              <p className="mt-1 text-sm text-blue-700">
                Vous pouvez importer des documents Word (.docx), PDF ou texte brut.
                Le contenu sera automatiquement extrait et converti en dépêche éditable.
              </p>
            </div>
          </div>
        </div>

        {/* Upload zone */}
        <div className="rounded-xl border border-gray-200 bg-white p-8">
          <div className="rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-12 text-center">
            <Upload className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-4 text-lg font-medium text-gray-900">
              Déposez votre fichier ici
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              ou cliquez pour sélectionner un fichier
            </p>
            <button className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#2273BB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1a5a94]">
              <Upload className="h-4 w-4" />
              Parcourir les fichiers
            </button>
          </div>

          {/* Formats acceptés */}
          <div className="mt-6">
            <h4 className="mb-3 text-sm font-medium text-gray-700">
              Formats acceptés
            </h4>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2">
                <FileText className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-sm font-medium text-gray-700">.docx</p>
                  <p className="text-xs text-gray-500">Word</p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2">
                <File className="h-5 w-5 text-red-600" />
                <div>
                  <p className="text-sm font-medium text-gray-700">.pdf</p>
                  <p className="text-xs text-gray-500">PDF</p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2">
                <FileText className="h-5 w-5 text-gray-600" />
                <div>
                  <p className="text-sm font-medium text-gray-700">.txt</p>
                  <p className="text-xs text-gray-500">Texte</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

