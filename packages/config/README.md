# @avi/config

Configurations partagées pour le monorepo MINCOM AVI.

## Contenu

### ESLint

- `eslint/base.js` — Configuration de base pour tous les packages
- `eslint/nextjs.js` — Configuration pour les applications Next.js
- `eslint/nestjs.js` — Configuration pour le backend NestJS

### TypeScript

- `typescript/base.json` — Configuration TypeScript de base (strict mode)
- `typescript/nextjs.json` — Configuration pour Next.js (App Router)
- `typescript/nestjs.json` — Configuration pour NestJS

## Utilisation

### ESLint

```javascript
// .eslintrc.js dans une app Next.js
module.exports = {
  extends: ['@avi/config/eslint/nextjs'],
};
```

### TypeScript

```json
// tsconfig.json dans une app Next.js
{
  "extends": "@avi/config/typescript/nextjs.json"
}
```

## Notes

Ce package est **volontairement minimaliste** dans cette phase de setup.
Les règles seront affinées au fur et à mesure du développement.

