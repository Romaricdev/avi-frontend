/**
 * Thème AVI Public — Portail Public
 * Ton accueillant, confiance, vert camerounais
 */

export const aviPublicTheme = {
  name: 'avi-public',
  
  colors: {
    // Couleur principale
    primary: {
      DEFAULT: '#059669',
      foreground: '#ffffff',
      50: '#ecfdf5',
      100: '#d1fae5',
      200: '#a7f3d0',
      300: '#6ee7b7',
      400: '#34d399',
      500: '#10b981',
      600: '#059669',
      700: '#047857',
      800: '#065f46',
      900: '#064e3b',
    },
    
    // Couleur secondaire
    secondary: {
      DEFAULT: '#0ea5e9',
      foreground: '#ffffff',
    },
    
    // Accent
    accent: {
      DEFAULT: '#f59e0b',
      foreground: '#000000',
    },
    
    // Fond
    background: '#ffffff',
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
    '--primary': '160 84% 39%',
    '--primary-foreground': '0 0% 100%',
    '--secondary': '199 89% 48%',
    '--secondary-foreground': '0 0% 100%',
    '--accent': '38 92% 50%',
    '--accent-foreground': '0 0% 0%',
    '--background': '0 0% 100%',
    '--foreground': '240 6% 10%',
    '--card': '0 0% 100%',
    '--card-foreground': '240 6% 10%',
    '--border': '240 6% 90%',
    '--muted': '240 5% 96%',
    '--muted-foreground': '240 4% 46%',
  },
} as const;

export type AviPublicTheme = typeof aviPublicTheme;

