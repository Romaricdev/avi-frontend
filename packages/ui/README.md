# @avi/ui

Design System partagé pour le projet MINCOM AVI.

## État actuel

Ce package contient la **structure de base** du design system :

- Configuration Tailwind partagée
- Variables CSS (light/dark mode)
- Utilitaire `cn()` pour les classes
- Composant `Button` (exemple de base)
- Framer Motion installé (non utilisé)

## Composants à venir

Les composants suivants seront ajoutés dans les phases UI :

- [ ] Input, Textarea, Select
- [ ] Card, Dialog, Sheet
- [ ] Navigation, Tabs
- [ ] Table, DataGrid
- [ ] Forms, Validation
- [ ] Notifications, Toast

## Utilisation

```tsx
import { Button, cn } from '@avi/ui';
import '@avi/ui/globals.css';

export function MyComponent() {
  return (
    <Button variant="primary" size="lg">
      Cliquez ici
    </Button>
  );
}
```

## Configuration Tailwind

Les applications doivent étendre la configuration Tailwind :

```typescript
// tailwind.config.ts dans une app
import baseConfig from '@avi/ui/tailwind.config';

export default {
  ...baseConfig,
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    '../../packages/ui/src/**/*.{js,ts,jsx,tsx}',
  ],
};
```

## Scripts

```bash
pnpm build      # Compile le design system
pnpm dev        # Mode watch
pnpm typecheck  # Vérification TypeScript
```

## Technologies

- **TailwindCSS** — Styling utilitaire
- **shadcn/ui** — Base de composants
- **Framer Motion** — Animations (installé, prêt à l'emploi)
- **Radix UI** — Primitives accessibles

