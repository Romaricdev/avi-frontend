/**
 * Utilitaire de fusion de classes CSS
 * Combine clsx et tailwind-merge pour une gestion optimale
 */

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

