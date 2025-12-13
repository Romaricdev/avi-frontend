/**
 * Thème PCAVI — Plateforme de Collecte Interne
 * Ton professionnel, concentré, bleu profond
 */

export const pcaviTheme = {
  name: 'pcavi',
  
  colors: {
    // Couleur principale
    primary: {
      DEFAULT: '#1e3a5f',
      foreground: '#ffffff',
      50: '#eff6ff',
      100: '#dbeafe',
      200: '#bfdbfe',
      300: '#93c5fd',
      400: '#60a5fa',
      500: '#3b82f6',
      600: '#2563eb',
      700: '#1d4ed8',
      800: '#1e40af',
      900: '#1e3a5f',
    },
    
    // Couleur secondaire
    secondary: {
      DEFAULT: '#64748b',
      foreground: '#ffffff',
    },
    
    // Accent
    accent: {
      DEFAULT: '#f59e0b',
      foreground: '#000000',
    },
    
    // Fond
    background: '#fafafa',
    foreground: '#18181b',
    
    // Carte
    card: {
      DEFAULT: '#ffffff',
      foreground: '#18181b',
    },
    
    // Bordure
    border: '#e4e4e7',
    
    // États
    muted: {
      DEFAULT: '#f4f4f5',
      foreground: '#71717a',
    },
  },
  
  // Variables CSS
  cssVars: {
    '--primary': '212 50% 25%',
    '--primary-foreground': '0 0% 100%',
    '--secondary': '215 16% 47%',
    '--secondary-foreground': '0 0% 100%',
    '--accent': '38 92% 50%',
    '--accent-foreground': '0 0% 0%',
    '--background': '0 0% 98%',
    '--foreground': '240 6% 10%',
    '--card': '0 0% 100%',
    '--card-foreground': '240 6% 10%',
    '--border': '240 6% 90%',
    '--muted': '240 5% 96%',
    '--muted-foreground': '240 4% 46%',
  },
} as const;

export type PcaviTheme = typeof pcaviTheme;

