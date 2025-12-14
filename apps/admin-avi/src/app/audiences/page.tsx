'use client';

/**
 * Page Audiences (Diffusion) - Admin AVI
 * Gestion des groupes logiques de diffusion de contenu
 * ⚠️ DISTINCT de Abonnements → Plans & audiences
 * Les audiences sont des CIBLES DE DIFFUSION, pas des produits
 */

import { useState } from 'react';
import { MainLayout } from '@/components/layout';
import { useToast } from '@/components/ui';
import { Users, Plus, Edit3, Trash2, Globe, Lock, Info, Search, CheckCircle } from 'lucide-react';
import { cn } from '@avi/ui';

interface Audience {
  id: string;
  name: string;
  description: string;
  visibility: 'public' | 'restricted';
  depechesCount: number;
  color: string;
  isDefault: boolean;
}

const mockAudiences: Audience[] = [
  { id: 'public', name: 'Public', description: 'Accessible à tous les visiteurs du portail', visibility: 'public', depechesCount: 1250, color: 'bg-emerald-500', isDefault: true },
  { id: 'abonnes', name: 'Abonnés', description: 'Utilisateurs avec un compte actif', visibility: 'restricted', depechesCount: 456, color: 'bg-cyan-500', isDefault: false },
  { id: 'premium', name: 'Premium', description: 'Abonnés premium', visibility: 'restricted', depechesCount: 123, color: 'bg-amber-500', isDefault: false },
  { id: 'vip', name: 'VIP', description: 'Partenaires officiels', visibility: 'restricted', depechesCount: 45, color: 'bg-purple-500', isDefault: false },
];

export default function AudiencesPage() {
  const { showToast } = useToast();
  const [audiences, setAudiences] = useState(mockAudiences);
  const [showModal, setShowModal] = useState(false);
  const [editingAudience, setEditingAudience] = useState<Audience | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [formName, setFormName] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formVisibility, setFormVisibility] = useState<'public' | 'restricted'>('restricted');

  const openModal = (audience?: Audience) => {
    if (audience) {
      setEditingAudience(audience);
      setFormName(audience.name);
      setFormDescription(audience.description);
      setFormVisibility(audience.visibility);
    } else {
      setEditingAudience(null);
      setFormName('');
      setFormDescription('');
      setFormVisibility('restricted');
    }
    setShowModal(true);
  };

  const saveAudience = () => {
    if (!formName.trim()) { showToast('Erreur', 'error', 'Nom obligatoire'); return; }
    if (editingAudience) {
      setAudiences(prev => prev.map(a => a.id === editingAudience.id ? { ...a, name: formName, description: formDescription, visibility: formVisibility } : a));
    } else {
      setAudiences(prev => [...prev, { id: `aud-${Date.now()}`, name: formName, description: formDescription, visibility: formVisibility, depechesCount: 0, color: 'bg-gray-500', isDefault: false }]);
    }
    showToast(editingAudience ? 'Modifiée' : 'Créée', 'success');
    setShowModal(false);
  };

  const deleteAudience = (id: string) => {
    if (audiences.find(a => a.id === id)?.isDefault) { showToast('Impossible', 'error'); return; }
    setAudiences(prev => prev.filter(a => a.id !== id));
    showToast('Supprimée', 'info');
  };

  const filtered = audiences.filter(a => a.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <MainLayout breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Diffusion' }, { label: 'Audiences' }]}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Audiences</h1>
          <p className="text-sm text-gray-500 mt-1">Groupes de diffusion de contenu</p>
        </div>
        <button onClick={() => openModal()} className="btn btn-primary"><Plus className="h-4 w-4" /> Nouvelle</button>
      </div>

      <div className="mb-6 p-4 rounded-xl bg-blue-50 border border-blue-200">
        <div className="flex items-start gap-3">
          <Info className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-blue-900">Les audiences sont des cibles de diffusion</p>
            <p className="text-xs text-blue-700 mt-0.5">Pour les prix et abonnements, voir <strong>Abonnements → Plans</strong>.</p>
          </div>
        </div>
      </div>

      <div className="card p-4 mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Rechercher..." className="input pl-10" />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map(a => (
          <div key={a.id} className="card p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className={cn('h-10 w-10 rounded-xl flex items-center justify-center text-white', a.color)}><Users className="h-5 w-5" /></div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-gray-900">{a.name}</h3>
                    {a.isDefault && <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 text-[10px] font-medium">Défaut</span>}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    {a.visibility === 'public' ? <><Globe className="h-3 w-3" /> Publique</> : <><Lock className="h-3 w-3" /> Restreinte</>}
                  </div>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-4">{a.description}</p>
            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <div><p className="text-2xl font-bold text-gray-900">{a.depechesCount}</p><p className="text-xs text-gray-500">dépêches</p></div>
              <div className="flex gap-1">
                <button onClick={() => openModal(a)} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"><Edit3 className="h-4 w-4" /></button>
                {!a.isDefault && <button onClick={() => deleteAudience(a.id)} className="p-2 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50"><Trash2 className="h-4 w-4" /></button>}
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowModal(false)} />
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md bg-white rounded-2xl shadow-2xl p-6">
            <h2 className="text-lg font-semibold mb-4">{editingAudience ? 'Modifier' : 'Nouvelle audience'}</h2>
            <div className="space-y-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Nom *</label><input type="text" value={formName} onChange={(e) => setFormName(e.target.value)} className="input" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Description</label><textarea value={formDescription} onChange={(e) => setFormDescription(e.target.value)} rows={2} className="input resize-none" /></div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Visibilité</label>
                <div className="flex gap-2">
                  <button onClick={() => setFormVisibility('public')} className={cn('flex-1 btn', formVisibility === 'public' ? 'btn-primary' : 'btn-secondary')}><Globe className="h-4 w-4" /> Publique</button>
                  <button onClick={() => setFormVisibility('restricted')} className={cn('flex-1 btn', formVisibility === 'restricted' ? 'btn-primary' : 'btn-secondary')}><Lock className="h-4 w-4" /> Restreinte</button>
                </div>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 btn btn-ghost">Annuler</button>
              <button onClick={saveAudience} className="flex-1 btn btn-primary"><CheckCircle className="h-4 w-4" /> Enregistrer</button>
            </div>
          </div>
        </>
      )}
    </MainLayout>
  );
}
