'use client';

/**
 * Page Rédiger — Éditeur immersif avec blocs et feedbacks
 * Type C: Page immersive
 */

import { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Save, 
  Send, 
  Maximize2, 
  Minimize2,
  CheckCircle,
  Circle,
  FileText,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { cn } from '@avi/ui';
import { BlockEditor, SidePanel, type Block } from '@/components/editor';
import { useToast } from '@/components/ui';
import { ConfirmModal } from '@/components/ui';

type SaveStatus = 'unsaved' | 'saving' | 'saved';

export default function RedigerPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [titre, setTitre] = useState('');
  const [resume, setResume] = useState('');
  const [blocks, setBlocks] = useState<Block[]>([
    { id: '1', type: 'paragraph', content: '' }
  ]);
  const [metadata, setMetadata] = useState({
    signataire: '',
    categorie: '',
    theme: '',
    tags: '',
    coverTitle: '',
  });
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [isPanelOpen, setIsPanelOpen] = useState(true);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('unsaved');
  const [isSaving, setIsSaving] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  const handleSaveDraft = async () => {
    if (!titre.trim()) {
      showToast('Veuillez entrer un titre pour la dépêche', 'warning');
      return;
    }
    
    setIsSaving(true);
    setSaveStatus('saving');
    
    // Simulation de sauvegarde (mock)
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setSaveStatus('saved');
    setIsSaving(false);
    showToast('Brouillon sauvegardé avec succès', 'success');
  };

  const handleSubmit = async () => {
    if (!titre.trim()) {
      showToast('Veuillez entrer un titre pour la dépêche', 'warning');
      return;
    }
    
    if (!metadata.signataire || !metadata.categorie) {
      showToast('Veuillez remplir les métadonnées obligatoires (signataire, catégorie)', 'warning');
      setIsPanelOpen(true);
      return;
    }
    
    setShowSubmitModal(true);
  };

  const confirmSubmit = async () => {
    setIsSubmitting(true);
    
    // Simulation de soumission (mock)
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setShowSubmitModal(false);
    setIsSubmitting(false);
    showToast('Dépêche soumise avec succès ! Elle sera examinée par les validateurs.', 'success');
    
    // Rediriger vers la liste des dépêches après 1.5s
    setTimeout(() => {
      router.push('/depeches');
    }, 1500);
  };

  // Simulate auto-save
  useEffect(() => {
    if (titre || resume || blocks.some(b => b.content)) {
      setSaveStatus('unsaved');
      const timer = setTimeout(() => {
        setSaveStatus('saving');
        setTimeout(() => setSaveStatus('saved'), 500);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [titre, resume, blocks]);

  const handleMetadataChange = (field: string, value: string) => {
    setMetadata(prev => ({ ...prev, [field]: value }));
  };

  // Focus mode - full screen
  if (isFocusMode) {
    return (
      <div className="fixed inset-0 z-50 bg-white overflow-y-auto">
        {/* Minimal header */}
        <header className="sticky top-0 z-10 flex items-center justify-between h-14 px-6 bg-white/95 backdrop-blur-sm border-b border-gray-100">
          <button
            onClick={() => setIsFocusMode(false)}
            className="btn btn-ghost text-gray-500"
          >
            <Minimize2 className="h-4 w-4" />
            Quitter le mode focus
          </button>

          <div className="flex items-center gap-2 text-sm">
            {saveStatus === 'saved' && (
              <span className="flex items-center gap-1.5 text-emerald-600">
                <CheckCircle className="h-4 w-4" />
                Sauvegardé
              </span>
            )}
            {saveStatus === 'saving' && (
              <span className="flex items-center gap-1.5 text-gray-400">
                <Circle className="h-4 w-4 animate-pulse" />
                Sauvegarde...
              </span>
            )}
            {saveStatus === 'unsaved' && (
              <span className="flex items-center gap-1.5 text-gray-400">
                <Circle className="h-4 w-4" />
                Non sauvegardé
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={handleSaveDraft}
              disabled={isSaving}
              className="btn btn-secondary"
            >
              {isSaving ? (
                <span className="h-4 w-4 border-2 border-gray-400/30 border-t-gray-600 rounded-full animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              Brouillon
            </button>
            <button 
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="btn btn-primary"
            >
              {isSubmitting ? (
                <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              Soumettre
            </button>
          </div>
        </header>

        {/* Centered content */}
        <main className="max-w-3xl mx-auto px-6 py-12">
          {/* Title */}
          <input
            type="text"
            value={titre}
            onChange={(e) => setTitre(e.target.value)}
            placeholder="Titre de la dépêche"
            className="w-full text-4xl font-bold text-gray-900 bg-transparent border-0 outline-none placeholder:text-gray-300 mb-6"
          />

          {/* Summary */}
          <textarea
            value={resume}
            onChange={(e) => setResume(e.target.value)}
            placeholder="Résumé (optionnel)..."
            className="w-full text-lg text-gray-600 bg-transparent border-0 outline-none resize-none placeholder:text-gray-400 mb-8 leading-relaxed"
            rows={2}
          />

          <hr className="border-gray-200 mb-8" />

          {/* Block editor */}
          <BlockEditor blocks={blocks} onChange={setBlocks} />
        </main>

        {/* Floating panel button */}
        <button
          onClick={() => setIsPanelOpen(true)}
          className="fixed bottom-6 right-6 btn btn-secondary shadow-lg"
        >
          <FileText className="h-4 w-4" />
          Métadonnées
        </button>

        {/* Side panel overlay */}
        {isPanelOpen && (
          <SidePanel
            isOpen={isPanelOpen}
            onToggle={() => setIsPanelOpen(false)}
            metadata={metadata}
            onMetadataChange={handleMetadataChange}
          />
        )}
      </div>
    );
  }

  // Normal mode
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 lg:px-6 bg-white border-b border-gray-200">
        <div className="flex items-center gap-4">
          <Link
            href="/depeches"
            className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Dépêches</span>
          </Link>
          <div className="h-6 w-px bg-gray-200" />
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-[#2273BB]" />
            <span className="font-medium text-gray-900">
              {titre || 'Nouvelle dépêche'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Save status */}
          <div className="hidden sm:flex items-center gap-2 text-sm">
            {saveStatus === 'saved' && (
              <span className="flex items-center gap-1.5 text-emerald-600">
                <CheckCircle className="h-4 w-4" />
                Sauvegardé
              </span>
            )}
            {saveStatus === 'saving' && (
              <span className="flex items-center gap-1.5 text-gray-400">
                <Circle className="h-4 w-4 animate-pulse" />
                Sauvegarde...
              </span>
            )}
            {saveStatus === 'unsaved' && (
              <span className="flex items-center gap-1.5 text-gray-400">
                <Circle className="h-4 w-4" />
                Non sauvegardé
              </span>
            )}
          </div>

          <div className="h-6 w-px bg-gray-200 hidden sm:block" />

          {/* Focus mode */}
          <button
            onClick={() => setIsFocusMode(true)}
            className="btn btn-ghost hidden lg:flex"
            title="Mode focus"
          >
            <Maximize2 className="h-4 w-4" />
            <span>Focus</span>
          </button>

          {/* Actions */}
          <button 
            onClick={handleSaveDraft}
            disabled={isSaving}
            className="btn btn-secondary"
          >
            {isSaving ? (
              <span className="h-4 w-4 border-2 border-gray-400/30 border-t-gray-600 rounded-full animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            <span className="hidden sm:inline">Brouillon</span>
          </button>
          <button 
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="btn btn-primary"
          >
            {isSubmitting ? (
              <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
            <span className="hidden sm:inline">Soumettre</span>
          </button>
        </div>
      </header>

      {/* Main content */}
      <div className="flex">
        {/* Editor area */}
        <main className={cn(
          'flex-1 min-w-0 p-6 lg:p-8 transition-all',
          isPanelOpen ? 'lg:mr-80' : ''
        )}>
          <div className="max-w-3xl mx-auto">
            {/* Title */}
            <div className="mb-6">
              <input
                type="text"
                value={titre}
                onChange={(e) => setTitre(e.target.value)}
                placeholder="Titre de la dépêche"
                className="w-full text-3xl lg:text-4xl font-bold text-gray-900 bg-transparent border-0 outline-none placeholder:text-gray-300"
              />
            </div>

            {/* Summary */}
            <div className="mb-8">
              <textarea
                value={resume}
                onChange={(e) => setResume(e.target.value)}
                placeholder="Résumé (optionnel) — Une brève description de la dépêche..."
                className="w-full text-lg text-gray-600 bg-transparent border-0 outline-none resize-none placeholder:text-gray-400 leading-relaxed"
                rows={2}
              />
            </div>

            <hr className="border-gray-200 mb-8" />

            {/* Block editor */}
            <BlockEditor blocks={blocks} onChange={setBlocks} />
          </div>
        </main>

        {/* Side panel */}
        <aside className={cn(
          'hidden lg:block fixed right-0 top-16 bottom-0 w-80 border-l border-gray-200 bg-gray-50 overflow-y-auto transition-transform',
          isPanelOpen ? 'translate-x-0' : 'translate-x-full'
        )}>
          <SidePanel
            isOpen={isPanelOpen}
            onToggle={() => setIsPanelOpen(!isPanelOpen)}
            metadata={metadata}
            onMetadataChange={handleMetadataChange}
          />
        </aside>

        {/* Mobile panel toggle */}
        <div className="lg:hidden">
          <SidePanel
            isOpen={isPanelOpen}
            onToggle={() => setIsPanelOpen(!isPanelOpen)}
            metadata={metadata}
            onMetadataChange={handleMetadataChange}
          />
        </div>

        {/* Panel toggle when closed (desktop) */}
        {!isPanelOpen && (
          <button
            onClick={() => setIsPanelOpen(true)}
            className="hidden lg:flex fixed right-6 bottom-6 btn btn-secondary shadow-lg"
          >
            <FileText className="h-4 w-4" />
            Métadonnées
          </button>
        )}
      </div>

      {/* Modal de confirmation de soumission */}
      <ConfirmModal
        isOpen={showSubmitModal}
        onClose={() => setShowSubmitModal(false)}
        onConfirm={confirmSubmit}
        title="Soumettre la dépêche"
        message={`Êtes-vous sûr de vouloir soumettre la dépêche "${titre || 'Sans titre'}" ? Elle sera envoyée au circuit de validation.`}
        confirmText="Soumettre"
        cancelText="Annuler"
        variant="primary"
        isLoading={isSubmitting}
      />
    </div>
  );
}
