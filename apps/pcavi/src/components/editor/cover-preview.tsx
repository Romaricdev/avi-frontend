'use client';

/**
 * CoverPreview — Composant de preview pour les covers auto-générées
 * Affiche un aperçu de la cover basée sur la thématique et le titre
 */

import { cn } from '@avi/ui';

interface ThematiqueStyle {
  id: number;
  name: string;
  color: string;
  gradientStyle: 'solid' | 'gradient-light' | 'gradient-dark';
}

interface CoverPreviewProps {
  title: string;
  thematique?: ThematiqueStyle;
  categorie?: string;
  customCoverUrl?: string;
  useAutoCover?: boolean;
  fontFamily?: 'serif' | 'sans-serif' | 'mono';
  fontWeight?: 'normal' | 'medium' | 'bold';
  textColor?: string;
  date?: string;
  className?: string;
  aspectRatio?: '16/9' | '4/3' | '1/1';
  size?: 'sm' | 'md' | 'lg';
}

// Thématiques par défaut (fallback)
const defaultThematiques: ThematiqueStyle[] = [
  { id: 1, name: 'Politique', color: '#2273BB', gradientStyle: 'solid' },
  { id: 2, name: 'Économie', color: '#059669', gradientStyle: 'gradient-light' },
  { id: 3, name: 'Social', color: '#D97706', gradientStyle: 'solid' },
  { id: 4, name: 'Culture', color: '#7C3AED', gradientStyle: 'gradient-dark' },
  { id: 5, name: 'Sport', color: '#DC2626', gradientStyle: 'solid' },
  { id: 6, name: 'Diplomatie', color: '#0891B2', gradientStyle: 'gradient-light' },
];

const fontFamilyClass = {
  'serif': 'font-serif',
  'sans-serif': 'font-sans',
  'mono': 'font-mono',
};

const fontWeightClass = {
  'normal': 'font-normal',
  'medium': 'font-medium',
  'bold': 'font-bold',
};

const sizeConfig = {
  sm: {
    title: 'text-sm',
    category: 'text-[10px]',
    date: 'text-[10px]',
    padding: 'p-3',
  },
  md: {
    title: 'text-lg',
    category: 'text-xs',
    date: 'text-xs',
    padding: 'p-4',
  },
  lg: {
    title: 'text-2xl',
    category: 'text-sm',
    date: 'text-sm',
    padding: 'p-6',
  },
};

export function CoverPreview({
  title,
  thematique,
  categorie,
  customCoverUrl,
  useAutoCover = true,
  fontFamily = 'sans-serif',
  fontWeight = 'bold',
  textColor = '#FFFFFF',
  date,
  className,
  aspectRatio = '16/9',
  size = 'md',
}: CoverPreviewProps) {
  const config = sizeConfig[size];

  // Si une image personnalisée est fournie, l'afficher
  if (customCoverUrl && !useAutoCover) {
    return (
      <div 
        className={cn(
          'relative rounded-xl overflow-hidden bg-gray-100',
          className
        )}
        style={{ aspectRatio }}
      >
        <img
          src={customCoverUrl}
          alt={title}
          className="w-full h-full object-cover"
        />
        {/* Overlay avec texte */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className={cn('absolute bottom-0 left-0 right-0', config.padding)}>
          {categorie && (
            <span 
              className={cn(
                'inline-block px-2 py-0.5 rounded-full bg-white/20 uppercase tracking-wider mb-1',
                config.category
              )}
              style={{ color: textColor }}
            >
              {categorie}
            </span>
          )}
          <h3 
            className={cn(
              'leading-tight line-clamp-3',
              config.title,
              fontFamilyClass[fontFamily],
              fontWeightClass[fontWeight]
            )}
            style={{ color: textColor }}
          >
            {title || 'Titre de la dépêche'}
          </h3>
          {date && (
            <p 
              className={cn('opacity-80 mt-1', config.date)}
              style={{ color: textColor }}
            >
              {date}
            </p>
          )}
        </div>
      </div>
    );
  }

  // Sinon, générer une cover automatique
  const activeThematique = thematique || defaultThematiques[0];

  const getBackgroundStyle = () => {
    switch (activeThematique.gradientStyle) {
      case 'solid':
        return activeThematique.color;
      case 'gradient-light':
        return `linear-gradient(135deg, ${activeThematique.color} 0%, ${activeThematique.color}99 100%)`;
      case 'gradient-dark':
        return `linear-gradient(135deg, ${activeThematique.color} 0%, #1a1a1a 100%)`;
      default:
        return activeThematique.color;
    }
  };

  return (
    <div 
      className={cn(
        'relative rounded-xl overflow-hidden flex flex-col justify-end',
        className
      )}
      style={{ 
        aspectRatio,
        background: getBackgroundStyle(),
      }}
    >
      {/* Motif décoratif optionnel */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white transform translate-x-16 -translate-y-16" />
        <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-white transform -translate-x-12 translate-y-12" />
      </div>

      {/* Contenu */}
      <div className={cn('relative z-10', config.padding)}>
        {(categorie || activeThematique.name) && (
          <span 
            className={cn(
              'inline-block px-2 py-0.5 rounded-full bg-white/20 uppercase tracking-wider mb-1',
              config.category
            )}
            style={{ color: textColor }}
          >
            {categorie || activeThematique.name}
          </span>
        )}
        <h3 
          className={cn(
            'leading-tight line-clamp-3',
            config.title,
            fontFamilyClass[fontFamily],
            fontWeightClass[fontWeight]
          )}
          style={{ color: textColor }}
        >
          {title || 'Titre de la dépêche'}
        </h3>
        {date && (
          <p 
            className={cn('opacity-80 mt-1', config.date)}
            style={{ color: textColor }}
          >
            {date}
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * CoverSelector — Composant pour choisir entre cover manuelle et automatique
 */
interface CoverSelectorProps {
  coverType: 'auto' | 'manual';
  onCoverTypeChange: (type: 'auto' | 'manual') => void;
  customCoverUrl?: string;
  onCustomCoverChange?: (url: string | undefined) => void;
  coverTitle: string;
  onCoverTitleChange: (title: string) => void;
  thematique?: ThematiqueStyle;
  previewTitle: string;
}

export function CoverSelector({
  coverType,
  onCoverTypeChange,
  customCoverUrl,
  onCustomCoverChange,
  coverTitle,
  onCoverTitleChange,
  thematique,
  previewTitle,
}: CoverSelectorProps) {
  return (
    <div className="space-y-4">
      {/* Type de cover */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Type de couverture
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onCoverTypeChange('auto')}
            className={cn(
              'flex flex-col items-center gap-1 p-3 rounded-lg border-2 transition-all text-center',
              coverType === 'auto'
                ? 'border-[#2273BB] bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            )}
          >
            <span className={cn(
              'text-sm font-medium',
              coverType === 'auto' ? 'text-[#2273BB]' : 'text-gray-700'
            )}>
              Automatique
            </span>
            <span className="text-xs text-gray-500">Par défaut</span>
          </button>
          <button
            type="button"
            onClick={() => onCoverTypeChange('manual')}
            className={cn(
              'flex flex-col items-center gap-1 p-3 rounded-lg border-2 transition-all text-center',
              coverType === 'manual'
                ? 'border-[#2273BB] bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            )}
          >
            <span className={cn(
              'text-sm font-medium',
              coverType === 'manual' ? 'text-[#2273BB]' : 'text-gray-700'
            )}>
              Image uploadée
            </span>
            <span className="text-xs text-gray-500">Personnalisée</span>
          </button>
        </div>
      </div>

      {/* Titre personnalisé pour la cover */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-1">
          Titre affiché sur la cover
        </label>
        <input
          type="text"
          value={coverTitle}
          onChange={(e) => onCoverTitleChange(e.target.value)}
          placeholder="Laisser vide pour utiliser le titre de la dépêche"
          className="input text-sm w-full"
        />
        <p className="text-xs text-gray-400 mt-1">
          Optionnel - par défaut, le titre de la dépêche sera utilisé
        </p>
      </div>

      {/* Zone d'upload si cover manuelle */}
      {coverType === 'manual' && (
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Image de couverture
          </label>
          {customCoverUrl ? (
            <div className="relative">
              <img 
                src={customCoverUrl} 
                alt="Cover" 
                className="w-full h-32 object-cover rounded-lg"
              />
              <button
                type="button"
                onClick={() => onCustomCoverChange?.(undefined)}
                className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ) : (
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
              <svg className="h-8 w-8 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <button 
                type="button"
                className="text-sm text-[#2273BB] font-medium hover:underline"
              >
                Ajouter une image
              </button>
              <p className="text-xs text-gray-400 mt-1">PNG, JPG (max 5 Mo)</p>
            </div>
          )}
        </div>
      )}

      {/* Preview */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Aperçu
        </label>
        <CoverPreview
          title={coverTitle || previewTitle || 'Titre de la dépêche'}
          thematique={thematique}
          customCoverUrl={customCoverUrl}
          useAutoCover={coverType === 'auto'}
          size="sm"
        />
        <p className="text-xs text-gray-500 mt-2 text-center">
          {coverType === 'auto' 
            ? '💡 Cover générée automatiquement selon la thématique'
            : '📷 Image personnalisée uploadée'
          }
        </p>
      </div>
    </div>
  );
}
