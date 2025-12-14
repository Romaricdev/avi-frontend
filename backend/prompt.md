CONTEXTE PROJET
Le projet MINCOM – AVI est déjà initialisé.
Le design system partagé (/packages/ui) est implémenté et fonctionnel.
Les règles Cursor (.mdc) sont chargées et doivent être respectées strictement.

Ce prompt concerne UNIQUEMENT la plateforme de collecte interne :
pcavi.gov.cm

OBJECTIF
Construire l’INTERFACE UTILISATEUR COMPLÈTE de PCAVI
selon le PRD validé, avec un rendu visuel FIDÈLE,
institutionnel, moderne et professionnel.

Ce travail est 100 % UI-first.
AUCUNE logique backend réelle ne doit être implémentée.

---

## 1️⃣ PÉRIMÈTRE STRICT

Travailler UNIQUEMENT dans :
- /apps/pcavi/**

Interdiction absolue de modifier :
- /apps/admin-avi/**
- /apps/avi-public/**
- /backend/**
- /packages/ui/** (utilisation uniquement)

---

## 2️⃣ PRINCIPES DE DESIGN GLOBAUX (OBLIGATOIRES)

Le design de PCAVI doit respecter STRICTEMENT les principes suivants :

- Institutionnel, professionnel, sobre
- Pas de design “startup”, pas de couleurs criardes
- Dominante BLEU institutionnel (#2273BB)
- Gris neutres pour les fonds
- Blanc pour la lisibilité
- Densité d’information maîtrisée
- Lisibilité prioritaire sur l’esthétique
- Desktop-first (outil de travail interne)

RESPONSIVE (OBLIGATOIRE)

L’interface PCAVI doit être responsive sur :
- Desktop (≥1280px)
- Tablette (768px – 1279px)
- Mobile (<768px)

Comportement attendu :

Desktop :
- Sidebar fixe visible
- Tables complètes
- Actions visibles sans menus cachés

Tablette :
- Sidebar repliable (toggle)
- Tables scrollables horizontalement
- Actions regroupées

Mobile :
- Navigation via menu hamburger
- Sidebar masquée par défaut
- Tables transformées en cartes empilées
- Formulaires en colonne unique
- Actions accessibles via menus contextuels

Le responsive doit être pensé structurellement,
pas uniquement par redimensionnement visuel.


Aucun effet décoratif inutile.
Aucune animation agressive.

---

## 3️⃣ LAYOUT GLOBAL PCAVI

### Sidebar (navigation principale)
- Fond : gris clair ou bleu très foncé
- Logo PCAVI en haut
- Menu vertical structuré par sections
- Icônes sobres (lucide-react)
- État actif clairement visible
- Navigation toujours visible (fixed)

### Header (barre supérieure)
- Fond clair
- Titre de la page (H1)
- Breadcrumb discret
- Zone droite :
  - notifications (icône)
  - avatar utilisateur (mock)
  - menu utilisateur (profil, logout – mock)

RESPONSIVE LAYOUT

- Desktop : sidebar visible en permanence
- Tablette : sidebar repliable avec bouton toggle
- Mobile :
  - sidebar masquée
  - header avec bouton menu
  - navigation en drawer ou sheet

---

## 4️⃣ DASHBOARD (page `/`)

### Design attendu :
- Vue synthétique, claire, professionnelle
- Pas de surcharge graphique

### Contenu :
- Cartes statistiques (cards) :
  - Nombre de dépêches
  - Dépêches en attente
  - Dépêches validées
- Section “Activité récente”
- Boutons d’actions rapides :
  - Rédiger une dépêche
  - Voir les dépêches à valider

---

## 5️⃣ PAGES DÉPÊCHES (LISTES)

### Design attendu :
- Table claire, lisible
- Colonnes bien alignées
- Statuts visibles par badge

### Colonnes typiques :
- Titre
- Statut
- Entité
- Signataire
- Date
- Actions (icônes)

### UX :
- Filtres en haut
- Recherche visible
- Pagination claire

RESPONSIVE TABLES & FORMS

- Tables desktop : affichage tabulaire classique
- Tablette : tables scrollables horizontalement
- Mobile : tables rendues sous forme de cartes empilées

- Formulaires desktop : multi-colonnes
- Tablette : 2 colonnes maximum
- Mobile : une seule colonne

---

## 6️⃣ PAGE “RÉDIGER UNE DÉPÊCHE”

### Design attendu :
- Interface de travail sérieuse
- Grande zone centrale
- Formulaire structuré

### Sections visuelles :
1. **En-tête**
   - Champ Titre (large)
   - Boutons (Brouillon / Soumettre)

2. **Contenu**
   - Résumé
   - Zone éditeur (mock visuel riche)

3. **Métadonnées**
   - Signataire
   - Thématique
   - Catégorie
   - Tags

4. **Cover**
   - Champ cover_title
   - Zone upload image (mock)
   - Indication : “Cover générée automatiquement si non fournie”

Aucune logique réelle, uniquement rendu UI.

RESPONSIVE TABLES & FORMS

- Tables desktop : affichage tabulaire classique
- Tablette : tables scrollables horizontalement
- Mobile : tables rendues sous forme de cartes empilées

- Formulaires desktop : multi-colonnes
- Tablette : 2 colonnes maximum
- Mobile : une seule colonne

---

## 7️⃣ LIBRAIRIE DES DÉPÊCHES

### Design attendu :
- Vue analytique
- Orientée recherche et consultation

### Composants :
- Barre de recherche avancée
- Filtres multiples (statut, date, entité)
- Résultats sous forme de table
- Actions contextuelles

---

## 8️⃣ WORKFLOW & VALIDATION

### Pages Workflow :
- Timeline verticale
- Étapes claires
- Statuts visuels
- Historique lisible

---

## 9️⃣ MESSAGERIE (UI SEULEMENT)

### Design attendu :
- Interface type outil interne
- Colonne discussions à gauche
- Zone messages à droite
- Boutons appels audio / vidéo (mock)

---

## 🔟 ENTITÉS & UTILISATEURS

### Entités :
- Vue hiérarchique (liste ou arbre)
- Détails entité (informations, responsables)

### Utilisateurs :
- Table utilisateurs
- Création utilisateur (formulaire)
- Gestion rôles & permissions (UI uniquement)

---

## 1️⃣1️⃣ PARAMÈTRES

### Organisation :
- Onglets ou sous-navigation
- Paramètres généraux
- Workflow
- Langues
- Catégories
- Notifications
- Système

Design clair, structuré, non surchargé.

---

## 1️⃣2️⃣ QUALITÉ & COHÉRENCE

- Utiliser UNIQUEMENT les composants du design system
- Pas de styles inline
- Typographie cohérente partout
- Espacements constants
- Pas de duplication inutile

---

## 1️⃣3️⃣ SORTIE ATTENDUE

- Créer une branche : `feat/pcavi-ui`
- Implémenter TOUTES les pages listées
- UI navigable de bout en bout
- Ouvrir une Draft Pull Request
- Décrire clairement dans la PR :
  - les pages créées
  - les éléments mockés
  - les futurs points de connexion backend


## 1️⃣4️⃣ STRUCTURE APP ROUTER (OBLIGATOIRE)

/apps/pcavi/app
│
├── layout.tsx              → layout principal (sidebar + header)
├── page.tsx                → dashboard
│
├── depeches/
│   ├── page.tsx
│   ├── brouillons/
│   ├── soumises/
│   ├── a-valider/
│   ├── validees/
│   ├── rejetees/
│   └── archivees/
│
├── rediger/
│   ├── page.tsx
│   └── importer/
│       └── page.tsx
│
├── workflow/
│   ├── page.tsx
│   ├── timeline/
│   └── historique/
│
├── messagerie/
│   ├── page.tsx
│   ├── groupes/
│   └── appels/
│
├── entites/
│   ├── page.tsx
│   └── [id]/
│       └── page.tsx
│
├── utilisateurs/
│   ├── page.tsx
│   ├── creer/
│   └── roles/
│
├── librairie/
│   ├── page.tsx
│   └── details/
│
├── statistiques/
│   └── page.tsx
│
└── parametres/
    ├── page.tsx
    ├── workflow/
    ├── langues/
    ├── categories/
    ├── notifications/
    └── systeme/