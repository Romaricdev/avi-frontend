/**
 * Thème Admin AVI — Plateforme d'Administration
 * Ton neutre, contrôle, gris ardoise
 */

export const adminAviTheme = {
  name: 'admin-avi',
  
  colors: {
    // Couleur principale
    primary: {
      DEFAULT: '#334155',
      foreground: '#ffffff',
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b',
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#0f172a',
    },
    
    // Couleur secondaire
    secondary: {
      DEFAULT: '#6366f1',
      foreground: '#ffffff',
    },
    
    // Accent
    accent: {
      DEFAULT: '#8b5cf6',
      foreground: '#ffffff',
    },
    
    // Fond
    background: '#f8fafc',
    foreground: '#0f172a',
    
    // Carte
    card: {
      DEFAULT: '#ffffff',
      foreground: '#0f172a',
    },
    
    // Bordure
    border: '#e2e8f0',
    
    // États
    muted: {
      DEFAULT: '#f1f5f9',
      foreground: '#64748b',
    },
  },
  
  // Variables CSS
  cssVars: {
    '--primary': '215 25% 27%',
    '--primary-foreground': '0 0% 100%',
    '--secondary': '239 84% 67%',
    '--secondary-foreground': '0 0% 100%',
    '--accent': '258 90% 66%',
    '--accent-foreground': '0 0% 100%',
    '--background': '210 40% 98%',
    '--foreground': '222 47% 11%',
    '--card': '0 0% 100%',
    '--card-foreground': '222 47% 11%',
    '--border': '214 32% 91%',
    '--muted': '210 40% 96%',
    '--muted-foreground': '215 16% 47%',
  },
} as const;

export type AdminAviTheme = typeof adminAviTheme;

