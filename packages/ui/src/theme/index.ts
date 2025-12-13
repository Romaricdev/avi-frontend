/**
 * Export centralisé des thèmes
 */

export { pcaviTheme, type PcaviTheme } from './pcavi';
export { adminAviTheme, type AdminAviTheme } from './admin-avi';
export { aviPublicTheme, type AviPublicTheme } from './avi-public';

// Type union des thèmes
export type AppTheme = 'pcavi' | 'admin-avi' | 'avi-public';

