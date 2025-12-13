# 🚀 feat(pcavi): Interface Utilisateur Complète PCAVI

## 📋 Description

Cette PR implémente l'**interface utilisateur complète** de la plateforme de collecte interne PCAVI selon le PRD validé.

**Approche** : UI-first (100% mockée, aucune logique backend réelle)

---

## ✅ Pages Créées (31 pages)

### 🏠 Layout & Navigation
| Composant | Description |
|-----------|-------------|
| `Sidebar` | Navigation principale hiérarchique avec sous-menus |
| `Header` | Barre supérieure avec notifications, breadcrumb, menu utilisateur |
| `MainLayout` | Layout responsive (desktop/tablet/mobile) |

### 📊 Dashboard (`/`)
- 4 cartes statistiques (Total, En attente, Validées, Rejetées)
- Section "Activité récente"
- Actions rapides

### 📄 Dépêches (7 pages)
| Route | Description |
|-------|-------------|
| `/depeches` | Liste générale avec filtres et pagination |
| `/depeches/brouillons` | Brouillons en cours |
| `/depeches/soumises` | Dépêches soumises |
| `/depeches/a-valider` | En attente de validation |
| `/depeches/validees` | Publiées |
| `/depeches/rejetees` | Rejetées avec motifs |
| `/depeches/archivees` | Archives |

### ✍️ Rédiger (2 pages)
| Route | Description |
|-------|-------------|
| `/rediger` | Formulaire complet avec éditeur mock |
| `/rediger/importer` | Import de documents (Word, PDF) |

### 🔄 Workflow (3 pages)
| Route | Description |
|-------|-------------|
| `/workflow` | Vue générale des workflows |
| `/workflow/timeline` | Timeline verticale des événements |
| `/workflow/historique` | Historique des workflows |

### 💬 Messagerie (3 pages)
| Route | Description |
|-------|-------------|
| `/messagerie` | Conversations avec interface chat |
| `/messagerie/groupes` | Gestion des groupes |
| `/messagerie/appels` | Historique des appels |

### 🏢 Entités (2 pages)
| Route | Description |
|-------|-------------|
| `/entites` | Liste des entités (MINCOM, SGG, etc.) |
| `/entites/[id]` | Détail d'une entité |

### 👥 Utilisateurs (3 pages)
| Route | Description |
|-------|-------------|
| `/utilisateurs` | Liste des utilisateurs |
| `/utilisateurs/creer` | Création d'utilisateur |
| `/utilisateurs/roles` | Gestion des rôles et permissions |

### 📚 Librairie (`/librairie`)
- Recherche avancée multi-critères
- Filtres par date, entité, catégorie, statut

### 📈 Statistiques (`/statistiques`)
- Tableaux de bord analytiques
- Graphique des dépêches par mois
- Top entités

### ⚙️ Paramètres (6 pages)
| Route | Description |
|-------|-------------|
| `/parametres` | Paramètres généraux |
| `/parametres/workflow` | Configuration workflow |
| `/parametres/langues` | Gestion des langues |
| `/parametres/categories` | Catégories et thématiques |
| `/parametres/notifications` | Préférences notifications |
| `/parametres/systeme` | Configuration système |

---

## 🎨 Design

- **Couleur primaire** : `#2273BB` (bleu institutionnel)
- **Style** : Professionnel, sobre, institutionnel
- **Responsive** : Desktop-first avec support tablet/mobile
- **Icônes** : lucide-react

---

## 🧩 Composants Réutilisables

```
src/components/
├── layout/
│   ├── sidebar.tsx
│   ├── header.tsx
│   └── main-layout.tsx
├── dashboard/
│   ├── stat-card.tsx
│   ├── recent-activity.tsx
│   └── quick-actions.tsx
└── depeches/
    ├── depeches-table.tsx
    ├── depeches-filters.tsx
    └── pagination.tsx
```

---

## 🔗 Points de Connexion Backend (Futurs)

| Module | API à connecter |
|--------|-----------------|
| Dépêches | CRUD dépêches, statuts, filtres |
| Authentification | Login, session, rôles |
| Utilisateurs | CRUD utilisateurs, permissions |
| Entités | Hiérarchie, membres |
| Workflow | Étapes, validation, historique |
| Messagerie | Conversations, WebSocket |
| Notifications | Push, email |

---

## 📁 Structure des Fichiers

```
apps/pcavi/src/app/
├── page.tsx                    # Dashboard
├── depeches/
│   ├── page.tsx
│   ├── brouillons/
│   ├── soumises/
│   ├── a-valider/
│   ├── validees/
│   ├── rejetees/
│   └── archivees/
├── rediger/
│   ├── page.tsx
│   └── importer/
├── workflow/
│   ├── page.tsx
│   ├── timeline/
│   └── historique/
├── messagerie/
│   ├── page.tsx
│   ├── groupes/
│   └── appels/
├── entites/
│   ├── page.tsx
│   └── [id]/
├── utilisateurs/
│   ├── page.tsx
│   ├── creer/
│   └── roles/
├── librairie/
├── statistiques/
└── parametres/
    ├── page.tsx
    ├── workflow/
    ├── langues/
    ├── categories/
    ├── notifications/
    └── systeme/
```

---

## ✅ Checklist

- [x] Layout responsive (Desktop/Tablet/Mobile)
- [x] Sidebar avec navigation hiérarchique
- [x] Header avec notifications
- [x] Dashboard avec statistiques
- [x] Pages dépêches (7 sous-pages)
- [x] Page rédaction avec éditeur mock
- [x] Pages workflow (3 sous-pages)
- [x] Messagerie avec interface chat
- [x] Pages entités (liste + détail)
- [x] Pages utilisateurs (liste + création + rôles)
- [x] Librairie avec recherche avancée
- [x] Statistiques avec graphiques
- [x] Paramètres (6 sous-pages)
- [x] Build sans erreur
- [x] Navigation fonctionnelle

---

## 🧪 Test

```bash
cd apps/pcavi
pnpm dev
# Ouvrir http://localhost:3001
```

---

## 📝 Notes

- Toutes les données sont mockées dans `src/lib/mock-data.ts`
- L'éditeur riche est un placeholder (à intégrer ultérieurement)
- L'upload d'images est un mock visuel
- Les appels audio/vidéo sont des boutons mock

---

**Branche** : `feat/pcavi-ui`  
**Status** : Draft PR

