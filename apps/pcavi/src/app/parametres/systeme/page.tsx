/**
 * Page Paramètres Système
 */

import {
  ArrowLeft,
  Server,
  Database,
  HardDrive,
  Cpu,
  RefreshCw,
  Download,
  Trash2,
  AlertTriangle,
} from 'lucide-react';
import Link from 'next/link';
import { MainLayout } from '@/components/layout';

const systemInfo = {
  version: '1.0.0',
  lastUpdate: '15 Jan 2025',
  database: 'PostgreSQL 15.2',
  storage: '24.5 GB / 100 GB',
  uptime: '15 jours, 8 heures',
  cpu: '23%',
  memory: '4.2 GB / 16 GB',
};

export default function SystemeSettingsPage() {
  return (
    <MainLayout
      title="Paramètres système"
      breadcrumb={[
        { label: 'Accueil', href: '/' },
        { label: 'Paramètres', href: '/parametres' },
        { label: 'Système' },
      ]}
    >
      <Link
        href="/parametres"
        className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-[#2273BB]"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour aux paramètres
      </Link>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* System info */}
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <h3 className="mb-4 text-lg font-semibold text-gray-900">
            Informations système
          </h3>

          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-lg bg-gray-50 p-4">
              <div className="flex items-center gap-3">
                <Server className="h-5 w-5 text-gray-500" />
                <span className="text-gray-700">Version</span>
              </div>
              <span className="font-mono font-medium text-gray-900">
                v{systemInfo.version}
              </span>
            </div>

            <div className="flex items-center justify-between rounded-lg bg-gray-50 p-4">
              <div className="flex items-center gap-3">
                <Database className="h-5 w-5 text-gray-500" />
                <span className="text-gray-700">Base de données</span>
              </div>
              <span className="font-medium text-gray-900">
                {systemInfo.database}
              </span>
            </div>

            <div className="flex items-center justify-between rounded-lg bg-gray-50 p-4">
              <div className="flex items-center gap-3">
                <HardDrive className="h-5 w-5 text-gray-500" />
                <span className="text-gray-700">Stockage</span>
              </div>
              <span className="font-medium text-gray-900">
                {systemInfo.storage}
              </span>
            </div>

            <div className="flex items-center justify-between rounded-lg bg-gray-50 p-4">
              <div className="flex items-center gap-3">
                <Cpu className="h-5 w-5 text-gray-500" />
                <span className="text-gray-700">Utilisation CPU</span>
              </div>
              <span className="font-medium text-gray-900">{systemInfo.cpu}</span>
            </div>

            <div className="flex items-center justify-between rounded-lg bg-gray-50 p-4">
              <div className="flex items-center gap-3">
                <RefreshCw className="h-5 w-5 text-gray-500" />
                <span className="text-gray-700">Uptime</span>
              </div>
              <span className="font-medium text-gray-900">
                {systemInfo.uptime}
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-6">
          {/* Backup */}
          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">
              Sauvegarde
            </h3>
            <p className="mb-4 text-sm text-gray-500">
              Dernière sauvegarde : {systemInfo.lastUpdate}
            </p>
            <button className="inline-flex items-center gap-2 rounded-lg bg-[#2273BB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1a5a94]">
              <Download className="h-4 w-4" />
              Créer une sauvegarde
            </button>
          </div>

          {/* Cache */}
          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">
              Cache système
            </h3>
            <p className="mb-4 text-sm text-gray-500">
              Vider le cache peut résoudre certains problèmes d'affichage
            </p>
            <button className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
              <RefreshCw className="h-4 w-4" />
              Vider le cache
            </button>
          </div>

          {/* Danger zone */}
          <div className="rounded-xl border border-red-200 bg-red-50 p-6">
            <div className="mb-4 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <h3 className="text-lg font-semibold text-red-900">Zone danger</h3>
            </div>
            <p className="mb-4 text-sm text-red-700">
              Ces actions sont irréversibles. Procédez avec précaution.
            </p>
            <button className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700">
              <Trash2 className="h-4 w-4" />
              Purger les données anciennes
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

