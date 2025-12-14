'use client';

/**
 * SidePanel — Panneau latéral accordéon pour les métadonnées
 * - Auteur affiché (non modifiable)
 * - Catégories liées aux thématiques
 * - Tags avec suggestions
 */

import { useState, useMemo } from 'react';
import { 
  ChevronDown, 
  GitBranch, 
  FileText, 
  Image as ImageIcon, 
  Tag, 
  Paperclip,
  Upload,
  X,
  CheckCircle,
  User,
} from 'lucide-react';
import { cn } from '@avi/ui';
import { CoverSelector } from './cover-preview';

interface SidePanelProps {
  isOpen: boolean;
  onToggle: () => void;
  metadata: {
    signataire: string;
    categorie: string;
    theme: string;
    tags: string;
    coverTitle: string;
  };
  onMetadataChange: (field: string, value: string) => void;
}

interface AccordionSection {
  id: string;
  title: string;
  icon: typeof FileText;
  defaultOpen?: boolean;
}

const sections: AccordionSection[] = [
  { id: 'workflow', title: 'Workflow', icon: GitBranch, defaultOpen: true },
  { id: 'metadata', title: 'Métadonnées', icon: FileText, defaultOpen: true },
  { id: 'cover', title: 'Couverture', icon: ImageIcon },
  { id: 'tags', title: 'Tags', icon: Tag },
  { id: 'attachments', title: 'Pièces jointes', icon: Paperclip },
];

const workflowSteps = [
  { id: 1, label: 'Rédaction', status: 'current' },
  { id: 2, label: 'Chef service', status: 'pending' },
  { id: 3, label: 'Directeur', status: 'pending' },
  { id: 4, label: 'SG', status: 'pending' },
  { id: 5, label: 'Publication', status: 'pending' },
];

// Utilisateur courant (mock - viendrait de l'authentification)
const currentUser = {
  name: 'Jean Dupont',
  role: 'Rédacteur principal',
  avatar: 'JD',
  entity: 'MINCOM / DC / SPE',
};

// Structure thématiques -> catégories
const thematiquesWithCategories: Record<string, { label: string; categories: { value: string; label: string }[] }> = {
  politique: {
    label: 'Politique',
    categories: [
      { value: 'communique_officiel', label: 'Communiqué officiel' },
      { value: 'declaration', label: 'Déclaration' },
      { value: 'discours', label: 'Discours' },
      { value: 'annonce_politique', label: 'Annonce politique' },
    ],
  },
  economie: {
    label: 'Économie',
    categories: [
      { value: 'rapport_economique', label: 'Rapport économique' },
      { value: 'bilan_financier', label: 'Bilan financier' },
      { value: 'annonce_economique', label: 'Annonce économique' },
      { value: 'partenariat', label: 'Partenariat' },
    ],
  },
  social: {
    label: 'Social',
    categories: [
      { value: 'communique_social', label: 'Communiqué social' },
      { value: 'note_service', label: 'Note de service' },
      { value: 'directive_rh', label: 'Directive RH' },
      { value: 'evenement', label: 'Événement' },
    ],
  },
  culture: {
    label: 'Culture',
    categories: [
      { value: 'annonce_culturelle', label: 'Annonce culturelle' },
      { value: 'programme', label: 'Programme' },
      { value: 'invitation', label: 'Invitation' },
      { value: 'retrospective', label: 'Rétrospective' },
    ],
  },
  education: {
    label: 'Éducation',
    categories: [
      { value: 'circulaire', label: 'Circulaire' },
      { value: 'note_pedagogique', label: 'Note pédagogique' },
      { value: 'calendrier', label: 'Calendrier scolaire' },
      { value: 'reforme', label: 'Réforme' },
    ],
  },
  sante: {
    label: 'Santé',
    categories: [
      { value: 'alerte_sanitaire', label: 'Alerte sanitaire' },
      { value: 'campagne', label: 'Campagne de santé' },
      { value: 'rapport_medical', label: 'Rapport médical' },
      { value: 'recommandation', label: 'Recommandation' },
    ],
  },
};

// Tags suggérés (mock)
const suggestedTags = [
  'Urgent', 'Officiel', 'Interne', 'Externe', 'Confidentiel',
  'Agriculture', 'Économie', 'Éducation', 'Santé', 'Infrastructure',
  'Réunion', 'Conférence', 'Visite officielle', 'Coopération',
  'Budget', 'Réforme', 'Développement', 'Innovation',
];

// Couleurs par thématique (pour la génération de covers)
const thematiqueColors: Record<string, string> = {
  politique: '#2273BB',
  economie: '#059669',
  social: '#D97706',
  culture: '#7C3AED',
  education: '#0891B2',
  sante: '#DC2626',
};

const getThematiqueColor = (theme: string): string => {
  return thematiqueColors[theme] || '#2273BB';
};

export function SidePanel({ isOpen, onToggle, metadata, onMetadataChange }: SidePanelProps) {
  const [openSections, setOpenSections] = useState<string[]>(['workflow', 'metadata']);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [coverType, setCoverType] = useState<'auto' | 'manual'>('auto');
  const [customCoverUrl, setCustomCoverUrl] = useState<string | undefined>(undefined);

  const toggleSection = (id: string) => {
    setOpenSections(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  // Catégories filtrées par thématique
  const availableCategories = useMemo(() => {
    if (!metadata.theme) {
      // Si pas de thématique, afficher toutes les catégories
      return Object.values(thematiquesWithCategories).flatMap(t => t.categories);
    }
    return thematiquesWithCategories[metadata.theme]?.categories || [];
  }, [metadata.theme]);

  // Gérer le changement de thématique (reset catégorie si incompatible)
  const handleThemeChange = (newTheme: string) => {
    onMetadataChange('theme', newTheme);
    // Reset la catégorie si elle n'est plus disponible
    if (newTheme) {
      const newCategories = thematiquesWithCategories[newTheme]?.categories || [];
      const categoryStillValid = newCategories.some(c => c.value === metadata.categorie);
      if (!categoryStillValid) {
        onMetadataChange('categorie', '');
      }
    }
  };

  // Gérer les tags
  const toggleTag = (tag: string) => {
    setSelectedTags(prev => {
      const newTags = prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag];
      onMetadataChange('tags', newTags.join(', '));
      return newTags;
    });
  };

  if (!isOpen) {
    return (
      <button
        onClick={onToggle}
        className="fixed bottom-6 right-6 z-20 btn btn-secondary shadow-lg lg:hidden"
      >
        <FileText className="h-4 w-4" />
        Métadonnées
      </button>
    );
  }

  return (
    <>
      {/* Mobile overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-30 lg:hidden"
        onClick={onToggle}
      />

      {/* Panel */}
      <div className={cn(
        'fixed right-0 top-0 h-full w-80 bg-white border-l border-gray-200 z-40 overflow-y-auto',
        'lg:static lg:h-auto lg:z-auto',
        'animate-slide-in-right lg:animate-none'
      )}>
        {/* Mobile header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100 lg:hidden">
          <span className="font-semibold text-gray-900">Configuration</span>
          <button onClick={onToggle} className="p-1 rounded hover:bg-gray-100">
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <div className="p-4 space-y-2">
          {sections.map(section => {
            const Icon = section.icon;
            const isOpenSection = openSections.includes(section.id);

            return (
              <div key={section.id} className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => toggleSection(section.id)}
                  className="flex items-center justify-between w-full px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-gray-500" />
                    <span className="font-medium text-sm text-gray-700">{section.title}</span>
                  </div>
                  <ChevronDown className={cn(
                    'h-4 w-4 text-gray-400 transition-transform',
                    isOpenSection && 'rotate-180'
                  )} />
                </button>

                {isOpenSection && (
                  <div className="p-4 bg-white animate-fade-in">
                    {section.id === 'workflow' && (
                      <div className="space-y-3">
                        {workflowSteps.map((step) => (
                          <div key={step.id} className="flex items-center gap-3">
                            <div className={cn(
                              'flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium',
                              step.status === 'current' 
                                ? 'bg-[#2273BB] text-white' 
                                : step.status === 'completed'
                                ? 'bg-emerald-500 text-white'
                                : 'bg-gray-200 text-gray-500'
                            )}>
                              {step.status === 'completed' ? (
                                <CheckCircle className="h-3 w-3" />
                              ) : (
                                step.id
                              )}
                            </div>
                            <span className={cn(
                              'text-sm',
                              step.status === 'current' ? 'font-medium text-gray-900' : 'text-gray-500'
                            )}>
                              {step.label}
                            </span>
                            {step.status === 'current' && (
                              <span className="ml-auto text-xs text-[#2273BB] font-medium">En cours</span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {section.id === 'metadata' && (
                      <div className="space-y-4">
                        {/* Auteur (non modifiable) */}
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1.5">
                            Auteur
                          </label>
                          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2273BB] text-white font-semibold text-sm">
                              {currentUser.avatar}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm text-gray-900">{currentUser.name}</p>
                              <p className="text-xs text-gray-500 truncate">{currentUser.entity}</p>
                            </div>
                            <User className="h-4 w-4 text-gray-400 shrink-0" />
                          </div>
                          <p className="text-xs text-gray-400 mt-1.5 italic">
                            L'auteur est défini automatiquement
                          </p>
                        </div>

                        {/* Thématique (à choisir en premier) */}
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1.5">
                            Thématique <span className="text-red-500">*</span>
                          </label>
                          <select
                            value={metadata.theme}
                            onChange={(e) => handleThemeChange(e.target.value)}
                            className="input text-sm"
                          >
                            <option value="">Sélectionner une thématique...</option>
                            {Object.entries(thematiquesWithCategories).map(([key, value]) => (
                              <option key={key} value={key}>{value.label}</option>
                            ))}
                          </select>
                          <p className="text-xs text-gray-400 mt-1">
                            Choisissez d'abord la thématique pour filtrer les catégories
                          </p>
                        </div>

                        {/* Catégorie (liée à la thématique) */}
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1.5">
                            Catégorie <span className="text-red-500">*</span>
                          </label>
                          <select
                            value={metadata.categorie}
                            onChange={(e) => onMetadataChange('categorie', e.target.value)}
                            className="input text-sm"
                            disabled={!metadata.theme}
                          >
                            <option value="">
                              {metadata.theme ? 'Sélectionner une catégorie...' : 'Choisissez d\'abord une thématique'}
                            </option>
                            {availableCategories.map((cat) => (
                              <option key={cat.value} value={cat.value}>{cat.label}</option>
                            ))}
                          </select>
                          {!metadata.theme && (
                            <p className="text-xs text-amber-600 mt-1">
                              ⚠️ Sélectionnez d'abord une thématique
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    {section.id === 'cover' && (
                      <CoverSelector
                        coverType={coverType}
                        onCoverTypeChange={setCoverType}
                        customCoverUrl={customCoverUrl}
                        onCustomCoverChange={setCustomCoverUrl}
                        coverTitle={metadata.coverTitle}
                        onCoverTitleChange={(value) => onMetadataChange('coverTitle', value)}
                        thematique={metadata.theme ? {
                          id: 0,
                          name: thematiquesWithCategories[metadata.theme]?.label || '',
                          color: getThematiqueColor(metadata.theme),
                          gradientStyle: 'solid',
                        } : undefined}
                        previewTitle={metadata.coverTitle || 'Titre de la dépêche'}
                      />
                    )}

                    {section.id === 'tags' && (
                      <div className="space-y-4">
                        {/* Tags sélectionnés */}
                        {selectedTags.length > 0 && (
                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-2">
                              Tags sélectionnés
                            </label>
                            <div className="flex flex-wrap gap-1.5">
                              {selectedTags.map(tag => (
                                <button
                                  key={tag}
                                  onClick={() => toggleTag(tag)}
                                  className="inline-flex items-center gap-1 px-2 py-1 bg-[#2273BB] text-white text-xs font-medium rounded-full hover:bg-[#1a5a94] transition-colors"
                                >
                                  {tag}
                                  <X className="h-3 w-3" />
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Suggestions de tags */}
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-2">
                            Suggestions
                          </label>
                          <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto">
                            {suggestedTags
                              .filter(tag => !selectedTags.includes(tag))
                              .map(tag => (
                                <button
                                  key={tag}
                                  onClick={() => toggleTag(tag)}
                                  className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full hover:bg-gray-200 transition-colors"
                                >
                                  + {tag}
                                </button>
                              ))}
                          </div>
                        </div>

                        {/* Champ de saisie libre */}
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1.5">
                            Tag personnalisé
                          </label>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              placeholder="Ajouter un tag..."
                              className="input text-sm flex-1"
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  const value = (e.target as HTMLInputElement).value.trim();
                                  if (value && !selectedTags.includes(value)) {
                                    toggleTag(value);
                                    (e.target as HTMLInputElement).value = '';
                                  }
                                }
                              }}
                            />
                          </div>
                          <p className="text-xs text-gray-400 mt-1">Appuyez sur Entrée pour ajouter</p>
                        </div>
                      </div>
                    )}

                    {section.id === 'attachments' && (
                      <div>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                          <Upload className="h-6 w-6 text-gray-400 mx-auto mb-2" />
                          <button className="text-sm text-[#2273BB] font-medium hover:underline">
                            Ajouter des fichiers
                          </button>
                          <p className="text-xs text-gray-400 mt-1">PDF, DOCX, XLSX</p>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">Aucune pièce jointe</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Desktop toggle */}
        <div className="hidden lg:block p-4 border-t border-gray-100">
          <button
            onClick={onToggle}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            ◀ Masquer le panneau
          </button>
        </div>
      </div>
    </>
  );
}
