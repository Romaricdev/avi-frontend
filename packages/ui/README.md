# @avi/ui — Design System MINCOM AVI

Design System centralisé, professionnel et institutionnel pour le projet MINCOM AVI.

## 🎯 Applications couvertes

- **PCAVI** — Plateforme de collecte interne
- **Admin AVI** — Plateforme d'administration de la diffusion
- **AVI Public** — Portail public de consultation

## 📦 Installation

```bash
# Depuis une application du monorepo
pnpm add @avi/ui
```

## 🏗️ Structure

```
src/
├── tokens/            # Design tokens
│   ├── colors.ts      # Palette institutionnelle
│   ├── typography.ts  # Typographie
│   ├── spacing.ts     # Espacement
│   └── radius.ts      # Rayons de bordure
│
├── primitives/        # Composants de base
│   ├── button/        # Boutons
│   ├── input/         # Champs de texte
│   ├── textarea/      # Zones de texte
│   ├── select/        # Sélecteurs
│   ├── checkbox/      # Cases à cocher
│   ├── badge/         # Badges
│   ├── card/          # Cartes
│   └── table/         # Tableaux
│
├── components/        # Composants composés
│   ├── layout/        # Mise en page
│   ├── navigation/    # Navigation
│   ├── form/          # Formulaires
│   ├── feedback/      # Retours utilisateur
│   ├── data-display/  # Affichage de données
│   ├── overlay/       # Overlays
│   └── editor/        # Éditeurs
│
├── theme/             # Thèmes par application
│   ├── pcavi.ts       # Thème PCAVI
│   ├── admin-avi.ts   # Thème Admin AVI
│   └── avi-public.ts  # Thème AVI Public
│
├── utils/             # Utilitaires
│   ├── cn.ts          # Fusion de classes CSS
│   └── motion.ts      # Animations Framer Motion
│
├── globals.css        # Styles globaux
└── index.ts           # Export centralisé
```

## 🎨 Utilisation

### Import des composants

```tsx
import { Button, Input, Card, Badge, cn } from '@avi/ui';
import '@avi/ui/globals.css';

export function MyComponent() {
  return (
    <Card variant="elevated" padding="lg">
      <Input placeholder="Votre email" />
      <Button variant="default" size="lg">
        Envoyer
      </Button>
      <Badge variant="success">Validé</Badge>
    </Card>
  );
}
```

### Import des tokens

```tsx
import { colors, typography, spacing } from '@avi/ui';

console.log(colors.primary[500]); // #3b82f6
```

### Import des thèmes

```tsx
import { pcaviTheme, adminAviTheme, aviPublicTheme } from '@avi/ui';

// Utiliser les variables CSS du thème
const theme = pcaviTheme.cssVars;
```

### Animations Framer Motion

```tsx
import { motion } from 'framer-motion';
import { fadeVariants, motionProps } from '@avi/ui';

export function AnimatedCard() {
  return (
    <motion.div {...motionProps.slideUp}>
      <Card>Contenu animé</Card>
    </motion.div>
  );
}
```

## 🔧 Configuration Tailwind

Dans chaque application, étendre la configuration :

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    '../../packages/ui/src/**/*.{js,ts,jsx,tsx}',
  ],
  // ... autres options
};

export default config;
```

## 📋 Primitives disponibles

| Primitive | Variants | Description |
|-----------|----------|-------------|
| **Button** | default, destructive, outline, secondary, ghost, link, success, warning | Boutons d'action |
| **Input** | default, error | Champs de saisie |
| **Textarea** | default, error | Zones de texte multiligne |
| **Select** | default, error | Sélecteurs |
| **Checkbox** | default | Cases à cocher avec label |
| **Badge** | default, secondary, success, warning, error, info, outline | Badges de statut |
| **Card** | default, outline, elevated, interactive | Conteneurs |
| **Table** | default (+ striped, hoverable) | Tableaux de données |

## 🎭 Thèmes

| Thème | Couleur principale | Usage |
|-------|-------------------|-------|
| **PCAVI** | Bleu profond (#1e3a5f) | Collecte interne |
| **Admin AVI** | Gris ardoise (#334155) | Administration |
| **AVI Public** | Vert (#059669) | Portail public |

## 📦 Technologies

- **React 18** — Bibliothèque UI
- **TypeScript** — Typage strict
- **TailwindCSS** — Styling utilitaire
- **shadcn/ui** — Base de composants
- **Radix UI** — Primitives accessibles
- **Framer Motion** — Animations
- **CVA** — Class Variance Authority

## 🚀 Scripts

```bash
pnpm build      # Compiler le design system
pnpm dev        # Mode watch
pnpm typecheck  # Vérification TypeScript
pnpm lint       # Linting
```

## 📝 Notes

- Les composants dans `/components` sont des placeholders pour les phases suivantes
- Les primitives sont fonctionnels et prêts à l'usage
- Aucune logique métier n'est implémentée
