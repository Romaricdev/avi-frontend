'use client';

/**
 * Page Parametres - Configuration transverse du systeme avec actions mockées
 * 6 onglets : General, Workflow, Langues, Categories, Notifications, Systeme
 */

import { useState } from 'react';
import Link from 'next/link';
import { 
  Building2,
  GitBranch,
  Globe,
  Tag,
  Bell,
  Server,
  Save,
  Upload,
  Trash2,
  Plus,
  GripVertical,
  Check,
  AlertTriangle,
  RefreshCw,
  Download,
  Database,
  Mail,
  HardDrive,
  Shield,
  Info,
  ChevronRight,
  Eye,
  Palette,
  ExternalLink,
} from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { cn } from '@avi/ui';
import { ConfirmModal, useToast } from '@/components/ui';

type TabId = 'general' | 'workflow' | 'langues' | 'editorial' | 'notifications' | 'systeme';

interface Tab {
  id: TabId;
  label: string;
  icon: React.ElementType;
  description: string;
  href?: string;
}

const tabs: Tab[] = [
  { id: 'general', label: 'General', icon: Building2, description: 'Configuration globale de lorganisation' },
  { id: 'workflow', label: 'Workflow', icon: GitBranch, description: 'Circuits de validation' },
  { id: 'langues', label: 'Langues', icon: Globe, description: 'Gestion multilingue' },
  { id: 'editorial', label: 'Editorial', icon: Palette, description: 'Thematiques et covers', href: '/parametres/editorial' },
  { id: 'notifications', label: 'Notifications', icon: Bell, description: 'Alertes systeme' },
  { id: 'systeme', label: 'Systeme', icon: Server, description: 'Parametres techniques' },
];

// ==================== GENERAL TAB ====================
function GeneralTab() {
  const { showToast } = useToast();
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
    showToast('Paramètres généraux sauvegardés avec succès', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations de lorganisation</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom officiel</label>
            <input type="text" className="input w-full" defaultValue="Ministere de la Communication" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Sigle</label>
            <input type="text" className="input w-full" defaultValue="MINCOM" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Adresse officielle</label>
            <textarea className="input w-full" rows={2} defaultValue="Yaounde, Cameroun" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email institutionnel</label>
            <input type="email" className="input w-full" defaultValue="contact@mincom.cm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Telephone</label>
            <input type="tel" className="input w-full" defaultValue="+237 222 20 00 00" />
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Logo principal</h3>
        <div className="flex items-start gap-6">
          <div className="h-24 w-24 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center bg-gray-50">
            <Building2 className="h-10 w-10 text-gray-400" />
          </div>
          <div>
            <button className="btn btn-secondary">
              <Upload className="h-4 w-4" />
              Changer le logo
            </button>
            <p className="mt-2 text-xs text-gray-500">PNG, JPG ou SVG. Max 2 Mo.</p>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Preferences regionales</h3>
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Fuseau horaire</label>
            <select className="input w-full">
              <option>Africa/Douala (GMT+1)</option>
              <option>Africa/Lagos (GMT+1)</option>
              <option>Europe/Paris (GMT+1)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Format de date</label>
            <select className="input w-full">
              <option>DD/MM/YYYY</option>
              <option>MM/DD/YYYY</option>
              <option>YYYY-MM-DD</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Langue par defaut</label>
            <select className="input w-full">
              <option>Francais</option>
              <option>English</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card p-6 border-amber-200 bg-amber-50">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-amber-900 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Mode maintenance
            </h3>
            <p className="mt-1 text-sm text-amber-700">
              Lorsque active, seuls les administrateurs peuvent acceder a la plateforme.
            </p>
          </div>
          <button 
            onClick={() => setMaintenanceMode(!maintenanceMode)}
            className={cn(
              'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
              maintenanceMode ? 'bg-amber-600' : 'bg-gray-300'
            )}
          >
            <span className={cn(
              'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
              maintenanceMode ? 'translate-x-6' : 'translate-x-1'
            )} />
          </button>
        </div>
      </div>

      <div className="flex justify-end">
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="btn btn-primary"
        >
          {isSaving ? (
            <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          {isSaving ? 'Enregistrement...' : 'Enregistrer les modifications'}
        </button>
      </div>
    </div>
  );
}

// ==================== WORKFLOW TAB ====================
function WorkflowTab() {
  const workflows = [
    { id: 1, name: 'Workflow Standard', steps: 5, isDefault: true, active: true },
    { id: 2, name: 'Workflow Urgent', steps: 3, isDefault: false, active: true },
    { id: 3, name: 'Workflow Simplifie', steps: 2, isDefault: false, active: false },
  ];

  const [selectedWorkflow, setSelectedWorkflow] = useState(1);
  const selectedWf = workflows.find(w => w.id === selectedWorkflow);

  const steps = [
    { id: 1, name: 'Redaction', role: 'Redacteur', delay: '—' },
    { id: 2, name: 'Relecture', role: 'Chef de Service', delay: '24h' },
    { id: 3, name: 'Validation Direction', role: 'Directeur', delay: '48h' },
    { id: 4, name: 'Approbation SG', role: 'Secretaire General', delay: '72h' },
    { id: 5, name: 'Publication', role: 'Systeme', delay: '—' },
  ];

  return (
    <div className="space-y-6">
      {/* Workflows list */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Workflows disponibles</h3>
          <button className="btn btn-primary text-sm">
            <Plus className="h-4 w-4" />
            Nouveau workflow
          </button>
        </div>
        <div className="space-y-2">
          {workflows.map(wf => (
            <div 
              key={wf.id}
              onClick={() => setSelectedWorkflow(wf.id)}
              className={cn(
                'flex items-center gap-4 p-3 rounded-lg cursor-pointer transition-colors',
                selectedWorkflow === wf.id ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50 hover:bg-gray-100'
              )}
            >
              <GitBranch className={cn('h-5 w-5', selectedWorkflow === wf.id ? 'text-blue-600' : 'text-gray-400')} />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-900">{wf.name}</span>
                  {wf.isDefault && (
                    <span className="badge bg-blue-100 text-blue-700 text-xs">Par defaut</span>
                  )}
                  {!wf.active && (
                    <span className="badge bg-gray-100 text-gray-500 text-xs">Inactif</span>
                  )}
                </div>
                <p className="text-sm text-gray-500">{wf.steps} etapes</p>
              </div>
              <ChevronRight className="h-4 w-4 text-gray-400" />
            </div>
          ))}
        </div>
      </div>

      {/* Selected workflow details */}
      {selectedWf && (
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Configuration : {selectedWf.name}
            </h3>
            <div className="flex items-center gap-2">
              {!selectedWf.isDefault && (
                <button className="btn btn-ghost text-sm">Definir par defaut</button>
              )}
              <button className="btn btn-ghost text-sm text-red-600 hover:bg-red-50">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-2">
            {steps.slice(0, selectedWf.steps).map((step, index) => (
              <div 
                key={step.id}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
              >
                <GripVertical className="h-4 w-4 text-gray-400 cursor-grab" />
                <span className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-100 text-blue-700 text-xs font-medium">
                  {index + 1}
                </span>
                <div className="flex-1 grid grid-cols-3 gap-4">
                  <input 
                    type="text" 
                    className="input text-sm" 
                    defaultValue={step.name}
                    placeholder="Nom de letape"
                  />
                  <select className="input text-sm">
                    <option>{step.role}</option>
                    <option>Redacteur</option>
                    <option>Chef de Service</option>
                    <option>Directeur</option>
                    <option>Secretaire General</option>
                  </select>
                  <input 
                    type="text" 
                    className="input text-sm" 
                    defaultValue={step.delay}
                    placeholder="Delai indicatif"
                  />
                </div>
                <button className="p-1 text-gray-400 hover:text-red-500">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <button className="mt-3 btn btn-ghost text-sm w-full border-2 border-dashed">
            <Plus className="h-4 w-4" />
            Ajouter une etape
          </button>
        </div>
      )}

      <div className="flex justify-end">
        <button className="btn btn-primary">
          <Save className="h-4 w-4" />
          Enregistrer
        </button>
      </div>
    </div>
  );
}

// ==================== LANGUES TAB ====================
function LanguesTab() {
  const langues = [
    { code: 'fr', name: 'Francais', status: 'complete', isDefault: true, active: true },
    { code: 'en', name: 'English', status: 'partial', isDefault: false, active: true },
    { code: 'de', name: 'Deutsch', status: 'partial', isDefault: false, active: false },
  ];

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Langues disponibles</h3>
          <button className="btn btn-primary text-sm">
            <Plus className="h-4 w-4" />
            Ajouter une langue
          </button>
        </div>

        <div className="space-y-3">
          {langues.map(lang => (
            <div key={lang.code} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-white border border-gray-200 font-mono text-sm font-bold text-gray-600">
                {lang.code.toUpperCase()}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-900">{lang.name}</span>
                  {lang.isDefault && (
                    <span className="badge bg-blue-100 text-blue-700 text-xs">Par defaut</span>
                  )}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className={cn(
                    'text-xs px-2 py-0.5 rounded-full',
                    lang.status === 'complete' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-amber-100 text-amber-700'
                  )}>
                    {lang.status === 'complete' ? 'Traduction complete' : 'Traduction partielle'}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className={cn(
                  'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
                  lang.active ? 'bg-green-500' : 'bg-gray-300'
                )}>
                  <span className={cn(
                    'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                    lang.active ? 'translate-x-6' : 'translate-x-1'
                  )} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Options de traduction</h3>
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div>
            <p className="font-medium text-gray-900">Traduction automatique</p>
            <p className="text-sm text-gray-500">Proposer une traduction automatique pour les contenus manquants</p>
          </div>
          <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-300">
            <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-1" />
          </button>
        </div>
      </div>

      <div className="flex justify-end">
        <button className="btn btn-primary">
          <Save className="h-4 w-4" />
          Enregistrer
        </button>
      </div>
    </div>
  );
}

// ==================== EDITORIAL TAB (Redirect) ====================
function EditorialTab() {
  return (
    <div className="space-y-6">
      <div className="card p-8 text-center">
        <div className="flex justify-center mb-4">
          <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-[#2273BB] to-[#1a5a94] flex items-center justify-center">
            <Palette className="h-8 w-8 text-white" />
          </div>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Parametres editoriaux</h3>
        <p className="text-gray-500 mb-6 max-w-md mx-auto">
          Gerez les thematiques, categories et styles de covers depuis la section editoriale dediee.
        </p>
        <Link 
          href="/parametres/editorial" 
          className="btn btn-primary inline-flex items-center gap-2"
        >
          <ExternalLink className="h-4 w-4" />
          Acceder aux parametres editoriaux
        </Link>
      </div>

      {/* Quick overview */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="card p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-8 w-8 rounded-lg bg-blue-100 flex items-center justify-center">
              <Tag className="h-4 w-4 text-blue-600" />
            </div>
            <span className="font-semibold text-gray-900">Thematiques</span>
          </div>
          <p className="text-sm text-gray-500">Grands axes editoriaux (Politique, Economie, etc.)</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-8 w-8 rounded-lg bg-green-100 flex items-center justify-center">
              <Tag className="h-4 w-4 text-green-600" />
            </div>
            <span className="font-semibold text-gray-900">Categories</span>
          </div>
          <p className="text-sm text-gray-500">Sous-groupes lies aux thematiques</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-8 w-8 rounded-lg bg-purple-100 flex items-center justify-center">
              <Eye className="h-4 w-4 text-purple-600" />
            </div>
            <span className="font-semibold text-gray-900">Covers</span>
          </div>
          <p className="text-sm text-gray-500">Styles de couverture auto-generees</p>
        </div>
      </div>

      <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl border border-blue-100">
        <Info className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
        <p className="text-sm text-blue-700">
          Les parametres editoriaux de PCAVI sont la source de verite pour tout le systeme AVI.
          Ils sont consommes en lecture seule par Admin AVI et le portail public.
        </p>
      </div>
    </div>
  );
}

// ==================== NOTIFICATIONS TAB ====================
function NotificationsTab() {
  const notifTypes = [
    { id: 'workflow_pending', label: 'Validation en attente', email: true, inApp: true },
    { id: 'workflow_approved', label: 'Depeche validee', email: true, inApp: true },
    { id: 'workflow_rejected', label: 'Depeche rejetee', email: true, inApp: true },
    { id: 'mention', label: 'Mention dans un commentaire', email: false, inApp: true },
    { id: 'deadline', label: 'Rappel de delai', email: true, inApp: true },
    { id: 'system', label: 'Notifications systeme', email: false, inApp: true },
  ];

  const templates = [
    { id: 1, name: 'Notification de validation', type: 'workflow_pending', lastModified: '10 Jan 2025' },
    { id: 2, name: 'Confirmation dapprobation', type: 'workflow_approved', lastModified: '10 Jan 2025' },
    { id: 3, name: 'Notification de rejet', type: 'workflow_rejected', lastModified: '10 Jan 2025' },
  ];

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Preferences de notification</h3>
        <p className="text-sm text-gray-500 mb-4">Configurez les canaux de notification par type devenement.</p>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 text-sm font-medium text-gray-700">Type</th>
                <th className="text-center py-3 text-sm font-medium text-gray-700 w-24">
                  <Mail className="h-4 w-4 mx-auto" />
                  <span className="text-xs">Email</span>
                </th>
                <th className="text-center py-3 text-sm font-medium text-gray-700 w-24">
                  <Bell className="h-4 w-4 mx-auto" />
                  <span className="text-xs">In-App</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {notifTypes.map(notif => (
                <tr key={notif.id} className="border-b border-gray-100">
                  <td className="py-3 text-sm text-gray-900">{notif.label}</td>
                  <td className="py-3 text-center">
                    <button className={cn(
                      'relative inline-flex h-5 w-9 items-center rounded-full transition-colors mx-auto',
                      notif.email ? 'bg-green-500' : 'bg-gray-300'
                    )}>
                      <span className={cn(
                        'inline-block h-3 w-3 transform rounded-full bg-white transition-transform',
                        notif.email ? 'translate-x-5' : 'translate-x-1'
                      )} />
                    </button>
                  </td>
                  <td className="py-3 text-center">
                    <button className={cn(
                      'relative inline-flex h-5 w-9 items-center rounded-full transition-colors mx-auto',
                      notif.inApp ? 'bg-green-500' : 'bg-gray-300'
                    )}>
                      <span className={cn(
                        'inline-block h-3 w-3 transform rounded-full bg-white transition-transform',
                        notif.inApp ? 'translate-x-5' : 'translate-x-1'
                      )} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Templates de notifications</h3>
        <p className="text-sm text-gray-500 mb-4">Consultez les modeles de notifications utilises par le systeme.</p>
        
        <div className="space-y-2">
          {templates.map(tpl => (
            <div key={tpl.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
              <Mail className="h-5 w-5 text-gray-400" />
              <div className="flex-1">
                <p className="font-medium text-gray-900">{tpl.name}</p>
                <p className="text-xs text-gray-500">Modifie le {tpl.lastModified}</p>
              </div>
              <button className="btn btn-ghost text-sm">
                <Eye className="h-4 w-4" />
                Apercu
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button className="btn btn-primary">
          <Save className="h-4 w-4" />
          Enregistrer
        </button>
      </div>
    </div>
  );
}

// ==================== SYSTEME TAB ====================
function SystemeTab() {
  const { showToast } = useToast();
  const [isClearingCache, setIsClearingCache] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isBackingUp, setIsBackingUp] = useState(false);
  const [showCacheModal, setShowCacheModal] = useState(false);
  
  const services = [
    { name: 'Base de donnees', status: 'ok', icon: Database },
    { name: 'Stockage', status: 'ok', icon: HardDrive },
    { name: 'Service mail', status: 'warning', icon: Mail },
  ];

  const handleClearCache = async () => {
    setIsClearingCache(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsClearingCache(false);
    setShowCacheModal(false);
    showToast('Cache vidé avec succès', 'success');
  };

  const handleExport = async () => {
    setIsExporting(true);
    showToast('Export des données en cours...', 'info');
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsExporting(false);
    showToast('Données exportées avec succès', 'success');
  };

  const handleBackup = async () => {
    setIsBackingUp(true);
    showToast('Sauvegarde en cours...', 'info');
    await new Promise(resolve => setTimeout(resolve, 4000));
    setIsBackingUp(false);
    showToast('Sauvegarde effectuée avec succès', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Access warning */}
      <div className="p-4 rounded-lg bg-red-50 border border-red-200">
        <div className="flex items-start gap-3">
          <Shield className="h-5 w-5 text-red-600 mt-0.5" />
          <div>
            <p className="font-semibold text-red-800">Acces restreint</p>
            <p className="text-sm text-red-700">Cette section est reservee aux super administrateurs. Les modifications peuvent affecter le fonctionnement du systeme.</p>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations systeme</h3>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-500">Version</p>
            <p className="text-lg font-semibold text-gray-900">PCAVI v1.0.0</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-500">Environnement</p>
            <p className="text-lg font-semibold text-gray-900">Production</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-500">Derniere mise a jour</p>
            <p className="text-lg font-semibold text-gray-900">12 Jan 2025</p>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Statut des services</h3>
        <div className="space-y-3">
          {services.map(service => {
            const Icon = service.icon;
            return (
              <div key={service.name} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                <Icon className="h-5 w-5 text-gray-600" />
                <span className="flex-1 font-medium text-gray-900">{service.name}</span>
                <span className={cn(
                  'flex items-center gap-1 text-sm font-medium',
                  service.status === 'ok' ? 'text-green-600' : 'text-amber-600'
                )}>
                  {service.status === 'ok' ? (
                    <>
                      <Check className="h-4 w-4" />
                      Operationnel
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="h-4 w-4" />
                      Attention
                    </>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions de maintenance</h3>
        <div className="grid gap-3 md:grid-cols-3">
          <button 
            onClick={() => setShowCacheModal(true)}
            disabled={isClearingCache}
            className="btn btn-secondary justify-start"
          >
            {isClearingCache ? (
              <span className="h-4 w-4 border-2 border-gray-400/30 border-t-gray-600 rounded-full animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4" />
            )}
            {isClearingCache ? 'Vidage...' : 'Vider le cache'}
          </button>
          <button 
            onClick={handleExport}
            disabled={isExporting}
            className="btn btn-secondary justify-start"
          >
            {isExporting ? (
              <span className="h-4 w-4 border-2 border-gray-400/30 border-t-gray-600 rounded-full animate-spin" />
            ) : (
              <Download className="h-4 w-4" />
            )}
            {isExporting ? 'Export...' : 'Export des donnees'}
          </button>
          <button 
            onClick={handleBackup}
            disabled={isBackingUp}
            className="btn btn-secondary justify-start"
          >
            {isBackingUp ? (
              <span className="h-4 w-4 border-2 border-gray-400/30 border-t-gray-600 rounded-full animate-spin" />
            ) : (
              <HardDrive className="h-4 w-4" />
            )}
            {isBackingUp ? 'Sauvegarde...' : 'Sauvegarde manuelle'}
          </button>
        </div>
      </div>

      {/* Modal de confirmation pour vider le cache */}
      <ConfirmModal
        isOpen={showCacheModal}
        onClose={() => setShowCacheModal(false)}
        onConfirm={handleClearCache}
        title="Vider le cache"
        message="Êtes-vous sûr de vouloir vider le cache ? Cette action peut temporairement affecter les performances du système."
        confirmText="Vider le cache"
        cancelText="Annuler"
        variant="warning"
        isLoading={isClearingCache}
      />

      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Logs systeme</h3>
          <button className="btn btn-ghost text-sm">
            <Download className="h-4 w-4" />
            Exporter
          </button>
        </div>
        <div className="bg-gray-900 rounded-lg p-4 font-mono text-xs text-gray-300 h-48 overflow-y-auto">
          <p>[2025-01-12 10:30:15] INFO - Systeme demarre</p>
          <p>[2025-01-12 10:30:16] INFO - Connexion DB etablie</p>
          <p>[2025-01-12 10:30:17] INFO - Services initialises</p>
          <p>[2025-01-12 10:35:00] INFO - Utilisateur admin connecte</p>
          <p>[2025-01-12 10:40:22] WARN - Tentative mail echouee (retry 1/3)</p>
          <p>[2025-01-12 10:40:25] INFO - Mail envoye avec succes</p>
          <p>[2025-01-12 11:00:00] INFO - Tache planifiee executee: nettoyage cache</p>
          <p>[2025-01-12 11:15:33] INFO - Nouvelle depeche creee (ID: 245)</p>
          <p>[2025-01-12 11:20:00] INFO - Workflow declenche pour depeche 245</p>
        </div>
      </div>
    </div>
  );
}

// ==================== MAIN COMPONENT ====================
export default function ParametresPage() {
  const [activeTab, setActiveTab] = useState<TabId>('general');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general': return <GeneralTab />;
      case 'workflow': return <WorkflowTab />;
      case 'langues': return <LanguesTab />;
      case 'editorial': return <EditorialTab />;
      case 'notifications': return <NotificationsTab />;
      case 'systeme': return <SystemeTab />;
      default: return null;
    }
  };

  return (
    <MainLayout
      title="Parametres"
      breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Parametres' }]}
      pageType="A"
    >
      <div className="flex gap-6">
        {/* Sidebar navigation */}
        <div className="w-64 shrink-0 hidden lg:block">
          <nav className="card p-2 sticky top-24">
            {tabs.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors',
                    isActive 
                      ? 'bg-blue-50 text-blue-700' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  )}
                >
                  <Icon className={cn('h-5 w-5', isActive ? 'text-blue-600' : 'text-gray-400')} />
                  <div>
                    <p className={cn('text-sm font-medium', isActive && 'text-blue-700')}>{tab.label}</p>
                    <p className="text-xs text-gray-500 hidden xl:block">{tab.description}</p>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Mobile tabs */}
        <div className="lg:hidden w-full mb-4 overflow-x-auto">
          <div className="flex gap-2 pb-2">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors',
                    activeTab === tab.id 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'bg-gray-100 text-gray-600'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {renderTabContent()}
        </div>
      </div>
    </MainLayout>
  );
}
