/**
 * @avi/types
 * Types TypeScript partagés pour le projet MINCOM AVI
 *
 * Ce fichier est volontairement minimaliste.
 * Les types métier seront ajoutés dans les phases suivantes.
 */

// Types utilitaires de base
export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
export type AsyncResult<T> = Promise<T>;

// Placeholder pour les types métier futurs
export interface BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

// Types d'API communs (placeholder)
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Export explicite pour vérifier que le build fonctionne
export const TYPES_VERSION = '0.0.1';

