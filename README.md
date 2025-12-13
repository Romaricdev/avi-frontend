# MINCOM AVI

Système institutionnel de collecte et diffusion pour le Ministère de la Communication.

## 📋 Vue d'ensemble

Le projet MINCOM AVI est composé de :

| Application | Description | Port |
|-------------|-------------|------|
| **PCAVI** | Plateforme de collecte interne | 3001 |
| **Admin AVI** | Plateforme d'administration de la diffusion | 3002 |
| **AVI Public** | Portail public de consultation | 3003 |
| **Backend** | API centrale (NestJS) | 4000 |

## 📁 Structure du projet

```
avi/
├── apps/
│   ├── pcavi/          # Plateforme de collecte (Next.js 14)
│   ├── admin-avi/      # Administration (Next.js 14)
│   └── avi-public/     # Portail public (Next.js 14)
├── backend/            # API NestJS + Prisma
├── packages/
│   ├── ui/             # Design system partagé
│   ├── types/          # Types TypeScript partagés
│   └── config/         # Configurations ESLint/TS/Prettier
└── docs/
    ├── architecture/   # Documentation technique
    └── prd/            # Product Requirements Documents
```

## 🚀 Démarrage rapide

### Prérequis

- Node.js 18+
- PNPM 8+
- PostgreSQL 15+

### Installation

```bash
# Cloner le repository
git clone <repo-url>
cd avi

# Installer les dépendances
pnpm install

# Configurer les variables d'environnement
cp backend/.env.example backend/.env
# Éditer backend/.env avec vos valeurs
```

### Développement

```bash
# Lancer toutes les applications
pnpm dev

# Lancer une application spécifique
pnpm dev:pcavi      # PCAVI sur http://localhost:3001
pnpm dev:admin      # Admin AVI sur http://localhost:3002
pnpm dev:public     # AVI Public sur http://localhost:3003
pnpm dev:backend    # Backend sur http://localhost:4000
```

### Build

```bash
# Builder toutes les applications
pnpm build

# Builder les apps frontend uniquement
pnpm build:apps

# Builder le backend uniquement
pnpm build:backend
```

### Autres commandes

```bash
pnpm lint           # Linter tous les projets
pnpm format         # Formatter le code
pnpm typecheck      # Vérification TypeScript
pnpm clean          # Nettoyer les builds
```

## 🛠️ Stack technique

### Frontend
- **Next.js 14** — Framework React (App Router)
- **TypeScript** — Typage statique
- **TailwindCSS** — Styling utilitaire
- **shadcn/ui** — Composants UI
- **Framer Motion** — Animations

### Backend
- **NestJS 10** — Framework Node.js
- **Prisma** — ORM TypeScript
- **PostgreSQL** — Base de données

### Outillage
- **PNPM** — Package manager
- **Turborepo** — Monorepo tool
- **ESLint** — Linter
- **Prettier** — Formatter

## 📦 Packages partagés

### @avi/ui
Design system partagé entre les applications frontend.

### @avi/types
Types TypeScript partagés entre frontend et backend.

### @avi/config
Configurations ESLint, TypeScript et Prettier mutualisées.

## 📊 État du projet

### ✅ Phase actuelle : Setup initial

- [x] Structure monorepo
- [x] Configuration Turborepo + PNPM
- [x] Applications Next.js (3)
- [x] Backend NestJS
- [x] Packages partagés
- [x] Configurations ESLint/TS/Prettier
- [x] Documentation de base

### ⏳ Prochaines phases

1. **Phase UI** — Interfaces utilisateur
2. **Phase Backend** — API et logique métier
3. **Phase Intégration** — Connexion frontend/backend
4. **Phase Tests** — Tests unitaires et e2e
5. **Phase Déploiement** — CI/CD et production

## 👥 Équipe

- **Habib** — PCAVI + Design System
- **Meli** — Admin AVI + AVI Public

## 📝 Conventions

### Branches Git

- `main` — Production (protégée)
- `dev` — Développement (protégée)
- `feat/<scope>/*` — Nouvelles fonctionnalités
- `fix/<scope>/*` — Corrections de bugs
- `chore/<scope>/*` — Maintenance

### Commits

Format : `type(scope): description`

Exemples :
- `feat(pcavi): add article editor`
- `fix(admin): correct publication workflow`
- `chore(config): update eslint rules`

## 📄 Licence

Propriétaire — MINCOM

