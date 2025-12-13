# Backend MINCOM AVI

API centrale NestJS pour le projet MINCOM AVI.

## État actuel

✅ **Setup initial terminé**

- NestJS 10 configuré
- Prisma installé (schéma placeholder)
- Structure de dossiers prête
- Route de santé fonctionnelle

## À venir

Les fonctionnalités suivantes seront implémentées :

- [ ] Authentification / Autorisation
- [ ] Module Utilisateurs
- [ ] Module Articles / Contenus
- [ ] Module Workflows
- [ ] Module Notifications
- [ ] API RESTful complète

## Développement

```bash
# Depuis la racine du monorepo
pnpm dev:backend

# Ou depuis ce dossier
pnpm dev
```

Le serveur démarre sur **http://localhost:4000**

### Routes disponibles

| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/` | Message de bienvenue |
| GET | `/health` | Vérification de santé |

## Structure

```
src/
├── main.ts           # Point d'entrée
├── app.module.ts     # Module principal
├── app.controller.ts # Contrôleur principal
├── app.service.ts    # Service principal
├── modules/          # Modules métier (vide)
├── config/           # Configurations (vide)
└── common/           # Utilitaires communs (vide)
```

## Base de données

```bash
# Copier le fichier d'environnement
cp .env.example .env

# Configurer DATABASE_URL dans .env

# Générer le client Prisma
pnpm prisma:generate

# Appliquer les migrations
pnpm prisma:migrate

# Ouvrir Prisma Studio
pnpm prisma:studio
```

## Notes

Ce backend est **volontairement minimaliste**.
Seule la structure de base est en place.
Aucune logique métier n'a été implémentée.

