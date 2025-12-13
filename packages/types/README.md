# @avi/types

Types TypeScript partagés pour le projet MINCOM AVI.

## État actuel

Ce package contient uniquement des **types utilitaires de base**.
Les types métier seront ajoutés dans les phases suivantes :

- Types Utilisateur / Authentification
- Types Article / Contenu
- Types Workflow / Validation
- Types API / DTO

## Utilisation

```typescript
import { ApiResponse, PaginatedResponse, BaseEntity } from '@avi/types';

interface Article extends BaseEntity {
  title: string;
  content: string;
}

const response: ApiResponse<Article> = {
  data: article,
  success: true,
};
```

## Scripts

```bash
pnpm build      # Compile les types
pnpm dev        # Mode watch
pnpm typecheck  # Vérification TypeScript
```

## Notes

Ce package est **volontairement vide** de logique métier.
Seule la structure de base est en place.

