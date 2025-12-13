# Architecture MINCOM AVI

## Vue d'ensemble

Le projet MINCOM AVI est un système institutionnel composé de plusieurs applications interconnectées.

## Diagramme d'architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         MINCOM AVI                               │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐              │
│  │   PCAVI     │  │  ADMIN AVI  │  │  AVI PUBLIC │              │
│  │  (Collecte) │  │ (Diffusion) │  │ (Portail)   │              │
│  │  Port 3001  │  │  Port 3002  │  │  Port 3003  │              │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘              │
│         │                │                │                      │
│         └────────────────┼────────────────┘                      │
│                          │                                       │
│                          ▼                                       │
│                  ┌───────────────┐                               │
│                  │    BACKEND    │                               │
│                  │   (NestJS)    │                               │
│                  │   Port 4000   │                               │
│                  └───────┬───────┘                               │
│                          │                                       │
│                          ▼                                       │
│                  ┌───────────────┐                               │
│                  │  PostgreSQL   │                               │
│                  │   (Prisma)    │                               │
│                  └───────────────┘                               │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│                    PACKAGES PARTAGÉS                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐              │
│  │  @avi/ui    │  │ @avi/types  │  │ @avi/config │              │
│  │  Design Sys │  │   Types TS  │  │  ESLint/TS  │              │
│  └─────────────┘  └─────────────┘  └─────────────┘              │
└─────────────────────────────────────────────────────────────────┘
```

## Applications

### PCAVI (Plateforme de Collecte)
- **Port**: 3001
- **Rôle**: Collecte interne des contenus
- **Utilisateurs**: Équipe interne MINCOM
- **Stack**: Next.js 14, TypeScript, TailwindCSS

### Admin AVI (Administration)
- **Port**: 3002
- **Rôle**: Administration et diffusion des contenus
- **Utilisateurs**: Administrateurs
- **Stack**: Next.js 14, TypeScript, TailwindCSS

### AVI Public (Portail)
- **Port**: 3003
- **Rôle**: Consultation publique
- **Utilisateurs**: Grand public
- **Stack**: Next.js 14, TypeScript, TailwindCSS

### Backend
- **Port**: 4000
- **Rôle**: API centrale
- **Stack**: NestJS 10, Prisma, PostgreSQL

## Packages partagés

### @avi/ui
Design system commun basé sur shadcn/ui.
- Composants React réutilisables
- Thème et tokens de design
- Utilitaires CSS

### @avi/types
Types TypeScript partagés.
- Types d'entités
- Types d'API
- Utilitaires de typage

### @avi/config
Configurations partagées.
- ESLint
- TypeScript
- Prettier

## Stack technique

| Catégorie | Technologie | Version |
|-----------|-------------|---------|
| Package Manager | PNPM | 8.x |
| Monorepo | Turborepo | 2.x |
| Frontend | Next.js | 14.x |
| Backend | NestJS | 10.x |
| ORM | Prisma | 5.x |
| Database | PostgreSQL | 15.x |
| Styling | TailwindCSS | 3.x |
| Animation | Framer Motion | 10.x |
| Language | TypeScript | 5.x |

## État actuel

✅ Structure de base en place
⏳ Logique métier à implémenter
⏳ Authentification à configurer
⏳ API à développer

