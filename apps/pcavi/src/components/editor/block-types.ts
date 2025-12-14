/**
 * Block Types — Types de blocs pour l'éditeur
 */

export type BlockType = 
  | 'paragraph'
  | 'heading1'
  | 'heading2'
  | 'heading3'
  | 'quote'
  | 'callout'
  | 'list-bullet'
  | 'list-numbered'
  | 'image'
  | 'divider'
  | 'table';

export interface Block {
  id: string;
  type: BlockType;
  content: string;
  metadata?: {
    calloutType?: 'info' | 'warning' | 'success';
    imageUrl?: string;
    imageCaption?: string;
  };
}

export const blockTypeLabels: Record<BlockType, string> = {
  'paragraph': 'Texte',
  'heading1': 'Titre 1',
  'heading2': 'Titre 2',
  'heading3': 'Titre 3',
  'quote': 'Citation',
  'callout': 'Encadré',
  'list-bullet': 'Liste à puces',
  'list-numbered': 'Liste numérotée',
  'image': 'Image',
  'divider': 'Séparateur',
  'table': 'Tableau',
};

export const blockCategories = {
  basic: ['paragraph', 'heading1', 'heading2', 'heading3'] as BlockType[],
  enriched: ['quote', 'callout', 'list-bullet', 'list-numbered', 'divider'] as BlockType[],
  media: ['image', 'table'] as BlockType[],
};

