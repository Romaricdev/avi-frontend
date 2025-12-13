============================================
SECTION 0 — INTRODUCTION & VISION
============================================
0.1 Contexte général

Le Ministère de la Communication (MINCOM) souhaite moderniser l’écosystème numérique dédié à la collecte, la validation, le traitement et la diffusion des dépêches et informations de l’AVI.
Le projet comporte trois portails majeurs, reposant sur une architecture unifiée, mais sécurisée et segmentée selon les usages :

Portail de Collecte (pcavi.gov.cm)

Usage interne

Accessible uniquement via VPN

Utilisé par correspondants, rédacteurs, responsables d’entités, validateurs, administrateurs internes.

Portail de Diffusion – Administration (admin.avi.gov.cm)

Usage interne

Accessible uniquement via VPN

Utilisé par éditeurs publics, administrateurs du portail public, modérateurs, administrateurs SEO, etc.

Portail de Diffusion Public (avi.gov.cm)

Accessible au public

Propose contenus, catégories, abonnements payants, espace utilisateur abonné.

Le système repose sur une seule base de données, une seule API backend, et une série de services techniques intégrés (authentification, stockage médias, traduction automatique, communications en temps réel).

0.2 Vision Produit

La vision est de créer une plateforme :

Moderne, professionnelle, adaptée aux standards institutionnels.

Stable, scalable, avec un design sobre et clair.

Modulaire, avec des workflows stricts et une gestion hiérarchique des entités pour la collecte.

Performante, avec un portail public pensé comme un véritable média national.

Sécurisée, adaptée aux contraintes gouvernementales (VPN, segmentation des droits, logs d’audit).

0.3 Philosophie de conception : UI-first, architecture unifiée

Le développement suivra une approche UI-first, où toutes les interfaces utilisateur sont définies, maquettées et structurées avant l’intégration backend.
Cela permet :

d’assurer la cohérence UX,

d’éviter les incohérences backend-frontend,

de fluidifier l’intégration technique,

et de faciliter l’usage des IA (Cursor, Claude, Gemini) dans la génération de code.

0.4 Objectifs fonctionnels globaux

Collecte organisée par entités hiérarchisées

Workflow de validation en cascade

Publication automatique et paramétrable

Portail public moderne & SEO-friendly

Gestion d’abonnements dynamiques

Support multilingue (FR/EN), automatique et manuel

Chat + audio/vidéo interne sur pcavi

Gestion procédurale des médias (MinIO)

0.5 Objectifs techniques globaux

Stack moderne : Next.js 14, NestJS 10, PostgreSQL 15, Tailwind, shadcn/ui, Framer Motion

Architecture unifiée et maintenable

Authentification centralisée mais contextuelle (3 types d’usagers)

Services on-prem sécurisés (Rocket.Chat, Jitsi, Postal, Redis, Marian-NMT)

Monitoring complet (Prometheus/Grafana/Loki)

CI/CD simplifié et cohérent

============================================
SECTION 1 — ARCHITECTURE
============================================

Cette section décrit l’architecture utile pour Cursor et l’implémentation.
Elle ne contient que ce qui est nécessaire pour coder de manière cohérente et stable.

1.1 Architecture Générale (Vue Logique)

Une seule API backend – plusieurs frontends

        ┌──────────────────────────────────────────────────────┐
        │                    Utilisateurs                      │
        ├──────────────────────────────────────────────────────┤
        │    pcavi (VPN)    |   admin.avi (VPN)  |   avi public│
        └──────────────────────────────────────────────────────┘

                   ↓               ↓                 ↓

            ┌────────────────────────────────────────────┐
            │           Backend API (NestJS)             │
            │   Auth – Workflow – Permissions – CRUD     │
            └────────────────────────────────────────────┘
                            ↓           ↓
          ┌──────────────────────────────────────────────────────────┐
          │                  PostgreSQL 15 (Supabase)                │
          │ tables, rôles, entités, contenus, traductions, médias    │
          └──────────────────────────────────────────────────────────┘

          ┌──────────────────┬──────────────────┬───────────────────┐
          │ Redis 7          │ MinIO            │ Postal            │
          │ Cache/queues     │ Storage médias   │ Email service     │
          ├──────────────────┼──────────────────┼───────────────────┤
          │ Rocket.Chat      │ Jitsi + Coturn   │ Marian-NMT        │
          │ RTC interne      │ Audio/vidéo      │ Traduction auto   │
          └──────────────────┴──────────────────┴───────────────────┘


1.2 Architecture des 3 portails
1️⃣ Portail Collecte (pcavi.gov.cm)

Interface interne de type dashboard administratif

Modules :

Rédaction & Dépêches

Workflow de validation

Gestion entités & utilisateurs

Paramètres

Chat / audio / vidéo intégré

Notifications internes

Accessible seulement via VPN.

2️⃣ Portail Diffusion Admin (admin.avi.gov.cm)

Interface interne type CMS / Dashboard

Modules :

Gestion des contenus publics

Gestion des catégories

Gestion abonnements

Paramètres du portail public

Gestion utilisateurs diffusion

SEO Manager

Média Library

Accessible seulement via VPN.

3️⃣ Portail Public (avi.gov.cm)

Interface ouverte type journal en ligne moderne

Pages :

Accueil

Catégories

Article

Recherche

Abonnements

Espace utilisateur (abonné)

Accessible publiquement.

1.3 Architecture Applicative (Frontend & Backend)
Frontend

Next.js 14 — App Router

TailwindCSS 3.4

shadcn/ui

Framer Motion

TanStack Query

Zustand (ou alternative légère)

Backend

NestJS 10

Prisma ORM

BullMQ pour les tâches (jobs : traduction, publication, etc.)

Supabase Auth (on-prem)

Validation via Zod

Class Transformer + Class Validator

WebSockets (Gateway NestJS)

1.4 Architecture Réseau (résumé pour dev)

Utile uniquement pour comprendre les contextes d’accès :

pcavi.gov.cm → accessible uniquement via WireGuard VPN

admin.avi.gov.cm → accessible uniquement via VPN

avi.gov.cm → public

Reverse proxy Nginx sépare les flux

Base de données accessible uniquement au backend

1.5 Architecture Services (microservices internes)
MinIO — Stockage fichiers

Bucket private : brouillons, validations internes

Bucket public : contenus publiés

Redis — Cache & Files

Cache des permissions

File pour exécution jobs (BullMQ)

Rocket.Chat — Chat

Intégré via iframe/SDK dans pcavi.

Jitsi — Audio/vidéo

Géré via token JWT sécurisé.

Marian-NMT — Traduction

Service interne pour FR/EN.

Postal — Emailing
============================================
SECTION 2 — DESIGN SYSTEM & IDENTITÉ VISUELLE
============================================

Cette section définit le design system complet utilisé pour les 3 portails.

2.1 Palette de couleurs
Palette pcavi (collecte) — admin institutionnel moderne

Bleu principal : #2273BB

Bleu clair : #5DA9E9

Gris foncé : #2E323A

Gris clair : #E9ECEF

Vert validation : #3BA55D

Rouge erreur : #D64545

Style général : dashboard professionnel, clean, sobre, institutionnel.

Palette admin AVI

Reprend la palette pcavi mais avec nuances propres :

Bleu principal plus sombre

Accents or/légèrement chauds pour se différencier

Palette portail public AVI

Moderne type média :

Titres : noir profond #111

Texte : #444

Couleurs mise en avant :

Rouge Cameroon : #C8102E

Vert Cameroon : #007A4D

Jaune Cameroon : #FFB612

Fonds : blanc pur

Décor : gris très clair #F8F9FA

2.2 Typographies
Inter (UI moderne)

utilisée sur pcavi et admin avi

Source Serif Pro (Portail public)

pour reproduction style média / journal

utilisé pour titres d’articles

2.3 Layouts & Grilles
Collecte (pcavi)

Sidebar gauche fixe

Header minimal

Zone principale scrollable

Sections en cartes, tables, panneaux split

Diffusion admin

Topbar fixe

Sous-menu horizontal selon page

Layout “CMS moderne”

Portail public

Mise en avant en grille (hero + 3 colonnes)

Articles par blocs

Sidebar catégories à droite ou megamenu

2.4 Composants UI (standardisés)

Je définirai dans la version finale :

Buttons (primary, secondary, ghost)

Inputs / textarea / selects

Modals

Drawer panels

Cards

Tables + filters

Notifications (toast + inline)

Editors (rich text)

Pagination

Tabs

Avatars

Upload component

Search bar

2.5 Icônes

→ Lucide Icons (modernes, légers, très nets)

2.6 Animations & micro-interactions

Basées sur Framer Motion :

fades, slides, transitions douces

skeletons

hover states

transitions entre écrans

2.7 Style institutionnel global

Professionnel

Minimaliste

Cohérent sur les portails internes

Portail public plus éditorial, mais même ADN design

============================================
SECTION 3 — PLATEFORME DE COLLECTE (pcavi.gov.cm)
Version révisée, enrichie, complète et finale
============================================

La plateforme pcavi.gov.cm est l’outil interne principal du MINCOM pour la collecte, la rédaction, la validation et la gestion interne des dépêches de l’AVI.
Elle fonctionne uniquement via VPN et adopte un style UX administratif moderne, clair, efficace.

🔷 3.1 Overview Fonctionnel Complet
🎯 Objectif majeur

Permettre :

la création et structuration des dépêches,

leur circulation hiérarchique,

la collaboration interne,

la gestion organisationnelle (entités + utilisateurs),

la recherche avancée dans une librairie de dépêches,

la consultation de statistiques métiers.

Afin que l’ensemble du processus production → validation → diffusion soit fluide et contrôlé.

👥 Rôles internes
Rôle	Fonctions principales
Correspondant	Rédige et soumet
Rédacteur	Améliore, enrichit
Validateur N+1 / N+2	Valide, commente, rejette
Responsable d’entité	Gère utilisateurs & entité
Admin système	Gère tout le système interne
Super Admin	Accès total
🧠 Modèle d’accès complet (RBAC + ABAC + hiérarchie)

Le système applique :

RBAC → ce que l’utilisateur peut faire

ABAC → sur quelles données il peut le faire

Hiérarchie entités (ltree) → propagation verticale

Les portées d’accès :

OWN → contenus créés par l’utilisateur

ENTITY → contenus de l’entité

CHILD → contenus des entités enfants

PARENT → accès de validation ascendante

ALL → admins centraux

Ce modèle garantit :

la sécurité,

la conformité au workflow,

la clarté lors des recherches & accès.

pcavi.gov.cm
│
├── Tableau de bord
│
├── Dépêches
│   ├── Toutes les dépêches
│   ├── Brouillons
│   ├── Soumises
│   ├── À valider
│   ├── Validées
│   ├── Rejetées
│   └── Archivées (via Librairie)
│
├── Rédiger
│   ├── Nouvelle dépêche
│   │     ├── Titre
│   │     ├── Résumé
│   │     ├── Corps du texte (éditeur avancé)
│   │     ├── Métadonnées : signataire, thématique, catégorie, tags
│   │     ├── Proposition de cover (optionnelle)
│   │     │       ├── cover_title (texte à afficher sur cover auto-générée)
│   │     │       └── cover_image (image fournie par le rédacteur, optionnelle)
│   │     └── Rappel : si aucune cover n'est fournie,
│   │                une cover automatique sera générée
│   │                au moment de la publication (basée sur thématique/catégorie).
│   │
│   └── Importer un document (Word / Note)
│         ├── Extraction du texte et mise en forme
│         ├── Pré-remplissage automatique des champs
│         ├── Possibilité d’ajouter/modifier cover_title ou cover_image
│         └── Rappel de la règle de cover automatique si non fournie
│
├── Workflow
│   ├── En attente
│   ├── Timeline validations
│   └── Historique complet
│
├── Messagerie
│   ├── Discussions
│   ├── Groupes d’entité
│   └── Appels audio/vidéo
│
├── Entités
│   ├── Structure hiérarchique
│   └── Détails entité
│
├── Utilisateurs
│   ├── Liste
│   ├── Création
│   └── Rôles & permissions
│
├── Librairie des dépêches
│   ├── Recherche avancée
│   ├── Filtres multiples
│   ├── Vue détaillée
│   └── Export / duplication interne
│
├── Statistiques
│   ├── Vue générale
│   ├── Statistiques entité
│   └── Comparaisons
│
└── Paramètres
    ├── Général
    ├── Workflow
    ├── Langues
    ├── Catégories
    ├── Notifications
    └── Système

🔷 3.3 Description détaillée des modules
Module 1 : Tableau de bord

Vue rapide des priorités internes :

KPIs :

Dépêches à valider

Dépêches en rédaction

Activité de l’entité

Activité globale (selon permissions)

Timeline : 24h d’activité

Raccourcis : Rédiger, Workflow, Messagerie

UX :

composants shadcn/ui

graphiques simples

transitions Framer Motion

Module 2 : Dépêches (gestion + filtres)
Page de liste

table intelligente

pagination

filtres combinés :

titre

catégorie

entité

signataire

auteur

date

statut

texte plein (recherche par mot)

Permissions (ABAC)

Correspondant → OWN

Rédacteur → OWN + ENTITY

Validateur → CHILD

Admin → ALL

Page de lecture / validation

aperçu structuré

galerie images intégrée

commentaires de validation

timeline transitions workflow

boutons : Valider / Rejeter / Renvoyer

Module 3 : Rédiger (éditeur avancé)
Fonctionnalités essentielles

Mise en forme complète :

titres (H1-H4)

gras / italique / souligné

citations

listes (numérotées, puces)

paragraphes structurés

Insertion :

images (upload direct)

vidéos (upload ou lien)

liens hypertexte

tableaux

Import Word ou Notes (.docx, .rtf, .txt)

conversion automatique en format interne

nettoyage HTML intelligent

Métadonnées :

catégorie

signataire (personne qui émet la dépêche)

mots-clés internes

source

Prévisualisation fidèle au futur rendu du portail public

UX :

barre d’outils riche

mode pleine page

autosave

raccourcis clavier (bold, italics, etc.)

Module 4 : Workflow

Vue des dépêches dans la file de validation

Actions rapides : valider / rejeter

Historique complet avec timeline

Indicateurs :

date soumission

date validation

entité validatrice

Module 5 : Messagerie interne

Fonctionnalités :

discussions privées

groupes d’entité créés automatiquement

historique

appels audio/vidéo intégrés

partage écran

UX :

sidebar contacts

zone message

zone vidéo (Jitsi embed)

Module 6 : Entités

Permet de gérer la structure du MINCOM :

création entité

modification

désactivation

choix parent

association utilisateurs

UX :

treeview hiérarchique

badges niveaux

Module 7 : Utilisateurs

liste

recherche

création utilisateur

attribution rôle

attribution entité

ABAC spécifiques

Module 8 : Librairie des dépêches

(nouveau module remplaçant « Médias »)

🔍 Objectif :

Une archive interne de toutes les dépêches (avec leurs versions), munie d’un moteur de recherche avancé.

Fonctionnalités :

recherche plein texte

recherche par :

titre

signataire

auteur

entité

mots-clés

période

statut

filtres combinés

vue détaillée :

contenu

métadonnées

timeline interne

fichiers attachés

export interne (pdf, word)

duplication interne (créer une nouvelle dépêche à partir d’une ancienne)

Permissions :

Correspondant → OWN

Entité → ENTITY

Validateur → CHILD

Admin → ALL

Module 9 : Statistiques

Voir les performances de l’entité ou du système.

Graphiques :

nombre de dépêches créées

nombre soumises

taux de validation

délai moyen de validation

comparaison entités

volume par auteur

Filtres :

période

entité

catégorie

statut

Export :

PDF

CSV

Module 10 : Paramètres

Organisation claire :

Paramètres
│
├── Général
├── Workflow
├── Catégories
├── Langues
├── Notifications
└── Système

🔷 3.5 User Journeys clés
A. Rédacteur
Tableau de bord → Nouvelle dépêche → Éditeur avancé → Enregistrer brouillon → Soumettre

B. Validateur
Workflow → Dépêches à valider → Aperçu → Commentaire → Valider/Rejeter

C. Recherche interne
Librairie → moteur de recherche → filtres → vue dépêche → export

D. Communication interne
Messagerie → Entité → discussion → appel vidéo si besoin

🔷 3.6 Workflows UI
Soumission
[Brouillon] → bouton Soumettre → statut SUBMITTED → notification entité parent

Validation
[Soumise] → ouverture → lecture → commentaire → [Valider] → remonte hiérarchie

Archivage
[Validée] → transférée → consultable dans Librairie interne

🔷 3.7 Écrans annexes & micro-interactions

Écrans :

404

maintenance

erreur 500

session expirée

confirmation action critique

vue preview

Micro-interactions (Framer Motion) :

transitions fluides

collapse menus

skeleton tables

feedback visuel clair

🔷 3.8 Recommandations UX spécifiques au dashboard administratif

Priorité à la lisibilité

Sidebar fixe, simple, structurée

Icônes claires (Lucide Icons)

Tableaux interactifs + filtres intelligents

Feedback immédiat (toasts, badges)

Zéro surcharge visuelle

Équilibre texte / icônes

Préférence pour actions rapides


============================================
SECTION 4 — PLATEFORME DE DIFFUSION ADMIN (admin.avi.gov.cm)
Portail interne d’administration du site public avi.gov.cm
============================================

Le portail admin.avi.gov.cm est l’interface interne permettant de gérer l’ensemble de la diffusion publique des dépêches validées dans pcavi.
Il est accessible uniquement via VPN et constitue le CMS institutionnel du MINCOM.

Ce portail ne modifie pas le contenu textuel des dépêches (déjà verrouillé après validation interne).
Il sert uniquement à publier, planifier, organiser, classer, diffuser, analyser et monétiser les contenus publics.

🔷 4.1 Overview Fonctionnel Complet
🎯 Objectifs du portail diffusion

Gérer toutes les dépêches validées (publiées, archivées, planifiées).

Publier ou dépublier manuellement ou automatiquement.

Organiser la mise en avant (hero, carrousels, sections dynamiques).

Gérer catégories, taxonomies, pages spéciales, SEO.

Gérer abonnements et audiences.

Gérer les paiements des abonnements via Stripe.

Visualiser statistiques abonnements & audiences.

Administrer les utilisateurs internes du portail diffusion.

Ce portail fonctionne comme un CMS moderne, spécialisé pour un média institutionnel.

🔷 4.2 Rôles internes du portail diffusion
Rôle	Description
Éditeur diffusion	Publie, dépublie, organise contenus
Modérateur diffusion	Refuse ou valide la cohérence éditoriale
Admin diffusion	Gère catégories, SEO, abonnements, paramètres
Super Admin MINCOM	Accès total
🔷 4.3 Architecture UX du portail

Le portail diffusion admin utilise une navigation par Topbar (contrairement à pcavi qui utilise une sidebar).

Topbar
│
├── Librairie des dépêches
│   ├── Validées
│   ├── Publiées
│   ├── Archivées
│   └── Recherche avancée
│
├── Publication
│   ├── Publier
│   ├── Planifier
│   ├── Dépublier
│   ├── Désarchiver
│   └── Règles de publication automatique
│
├── Mise en avant
│   ├── Hero principal
│   ├── Carrousels
│   └── Sections dynamiques
│
├── Catégories & Taxonomies
│
├── Abonnements & Audiences
│   ├── Types d'abonnements
│   ├── Audiences
│   ├── Abonnés
│   └── Paiements et Reçus Stripe
│
├── SEO & Pages
│   ├── Pages spéciales
│   ├── SEO global
│   └── Sitemap
│
└── Paramètres diffusion
    ├── Apparence
    ├── Notifications abonnés
    └── Utilisateurs diffusion

============================================
🔷 4.4 Description complète des modules
============================================
Module 1 — Librairie des dépêches (page principale)

La première vue du portail diffusion est une bibliothèque intelligente, listant toutes les dépêches provenant de pcavi.

Statuts affichés :

Validées (prêtes à être publiées)

Publiées

Archivées

Planifiées

Fonctionnalités :

recherche avancée :

titre

catégorie interne ou publique

signataire

auteur interne

date

mots-clés

texte intégral

filtres combinés

affichage cartes + liste

vue détaillée dépêche (preview lecture publique)

sélection simple ou groupée

Actions rapides :

publier

planifier

dépublier

archiver

désarchiver

UX :

topbar fixe

table responsive

badges d’état

aperçu rapide en slide-over

Module 2 — Publication finale

Ce module exécute les opérations finales de diffusion.

Actions :
- publier immédiatement
- planifier une date et heure
- dépublier
- archiver
- désarchiver (retour statut “validée”)

Informations modifiables (métadonnées uniquement) :
- catégorie publique
- audience (référencée via Audience table — dynamique)
- tags publics
- paramètres SEO (optionnels, non éditoriaux)

⚠️ Le contenu textuel (body) n’est pas modifiable ici — la Publication est créée à partir de la Dépêche validée (snapshot possible).

Gestion des covers et règles :
- Si la dépêche possède **cover_image** fournie par le rédacteur → la Publication utilise cette image (cover_type = MANUAL).
- Sinon, si la dépêche possède **cover_title** → une cover automatique est générée au moment de la création de la Publication (cover_type = AUTO) en utilisant le template de la thématique/catégorie.
- Sinon → cover auto basée sur la thématique/catégorie.
- La cover générée est stockée dans MinIO et le champ `cover_generated_url` de la Publication est renseigné.
- L’administrateur diffusion peut override la cover manuellement avant publication.

Publication groupée :
- La page Publication permet la sélection multiple (bulk) et la création d’un `PublicationGroup`.
- Le worker exécute le groupe (génération covers, publication, notifications) de façon transactionnelle ou loguée en cas d’échecs partiels.


Module 3 — Règles de publication automatique
👉 Nouveau module crucial.
Objectifs

Créer des règles qui publient automatiquement une dépêche selon sa catégorie, sa thématique ou son origine.

Exemple de règle :
SI (catégorie interne = Économie)  
ET (thématique = Bourse)  
ALORS publier automatiquement dans la section Économie → audience = Public

Critères utilisables :

catégorie interne

thématique

mots-clés internes

entité d’origine

signataire

présence d’un mot-clé dans le titre

date / horaire

Actions possibles :

publier

planifier

archiver

définir audience

définir catégorie publique

définir section d’affichage

UX :

Éditeur visuel règle → “Si condition + action”

Activation/désactivation

Logs d’exécution

Module 4 — Mise en avant
4.1 Hero principal

Grande image

Titre principal

Sous-titre

Sélection d’une dépêche

Bouton d'action (en savoir plus)

4.2 Carrousels

Liste d’articles

Sélection manuelle ou automatique

Gestion images miniatures

4.3 Sections dynamiques

Sections éditoriales :

Actualités

Focus

Interviews

Magazine

Dossiers

Définition source (catégorie interne, publique, audience)

Ordre configurable via drag & drop

Module 5 — Catégories & Taxonomies
Fonctionnalités

création catégories publiques

gestion sous-catégories

gestion tags

mapping catégories internes → publiques

réorganisation et fusion

Module 6 — Abonnements & Audiences
6.1 Types d’abonnements

Standard

Premium

Thématiques (catégorie/sujet)

Durée : mensuel, trimestriel, annuel

Paramétrage :

prix

description

accès aux catégories

avantages

6.2 Audiences

Définitions possibles :

Public

Abonnés

Abonnés Premium

Audience personnalisée (ex : partenaires institutionnels)

6.3 Gestion abonnés (MAJOR UPDATE avec Stripe)
Fonctionnalités :

liste des abonnés

rechercher par :

nom

email

type d’abonnement

statut

période

actions :

suspension

réactivation

renouvellement manuel

export CSV

Stripe intégration :

creation checkout session Stripe

réception webhook checkout.session.completed

mise à jour abonnement côté plateforme

historique des paiements

reçus Stripe consultables par admin diffusion

stats de revenus

stats d’abonnements (par type, par période)

Statistiques intégrées :

nombre total abonnés

abonnés actifs

abonnés expirés

revenus mensuels

taux de conversion

évolution abonnements par période

distribution par type d’abonnement

Module 7 — SEO & Pages
Pages spéciales éditables :

À propos

Contact

Abonnements

Mentions légales

Politique de confidentialité

SEO global :

meta principales

OpenGraph

Twitter Cards

sitemap.xml

robots.txt

SEO par contenu :

slug

titre SEO

description SEO

image vignette SEO

Module 8 — Paramètres Diffusion
Apparence :

couleurs

header/footer

layout sections

Notifications abonnés :

email templates

règles d’envoi (nouveau contenu premium, nouveau numéro, promo)

Utilisateurs diffusion :

création

gestion rôles

désactivation

audit log

🔷 4.5 User Journeys
A. Publier rapidement une dépêche
Librairie → Validées → Sélectionner → Publier → Audience → Confirmer

B. Configurer une règle auto
Publication → Règles auto → Nouvelle règle → Conditions → Action → Activer

C. Gérer un abonnement Stripe
Abonnements → Abonnés → Voir paiement → Voir historique Stripe → Modifier statut

D. Organiser la homepage
Mise en avant → Hero/Carrousels/Sections → Drag & drop → Enregistrer

🔷 4.6 Workflows UI
Workflow publication
Validée → Publier → Publiée
Validée → Planifier → Planifiée → Publiée (à la date prévue)
Publiée → Dépublier → Archivée
Archivée → Désarchiver → Validée

Workflow abonnement Stripe
User → Checkout Stripe → Webhook Stripe → Abonnement = actif  
Expiration → Stripe event → Abonnement = expiré

🔷 4.7 UX & design du portail diffusion

UX proche pcavi, mais plus “éditorial”

navigation Topbar

thèmes légèrement différents (variantes bleu institutionnel, accents drapeau mais subtils)

graphismes via shadcn/ui + Framer Motion

drag & drop fluide

prévisualisation intégrée du rendu public


============================================
SECTION 5 — PORTAIL PUBLIC (avi.gov.cm)
Portail grand public et espace abonnés
============================================

Le portail avi.gov.cm constitue la vitrine publique officielle du MINCOM pour la diffusion d’informations de l’AVI.
Il est conçu comme un média en ligne moderne, avec une navigation fluide, une structure claire, une forte lisibilité et des espaces premium pour les abonnés.

🔷 5.1 Overview Fonctionnel Complet
🎯 Objectifs du portail public

Offrir une plateforme d’information moderne, lisible, bien structurée.

Permettre la consultation fluide des articles et dépêches publiées.

Fournir des catégories thématiques et des mécanismes de recherche avancée.

Proposer un espace abonnés sécurisé pour accéder à des contenus premium.

Intégrer un moteur d’abonnement via Stripe.

Optimiser la visibilité via un SEO fort (métadonnées + performances + accessibilité).

Présenter un style éditorial professionnel, adapté à un média institutionnel.

🔷 5.2 Identité visuelle (portail public)

Le design du portail public adopte :

une mise en page editorial-first (comme BBC / France24),

une palette neutre et sobre (noirs, gris, blanc),

des touches institutionnelles du Cameroun (vert/rouge/jaune) mais subtiles,

des images mises en avant et un design responsive.

Palette recommandée :

Noir profond #111111

Gris texte #444444

Gris clair #F5F5F5

Blanc pur #FFFFFF

Vert Cameroon #007A4D (accents)

Rouge Cameroon #C8102E (accents)

Jaune Cameroon #FFB612 (accents)

Typographies :

Source Serif Pro pour titres (style éditorial)

Inter pour blocs de texte (lisibilité optimale)

🔷 5.3 Structure complète du portail public
avi.gov.cm
│
├── Accueil
│
├── Catégories
│   ├── Politique
│   ├── Économie
│   ├── Diplomatie
│   ├── Société
│   ├── Sport
│   ├── Culture
│   └── Autres...
│
├── Article (vue détaillée)
│
├── Recherche
│
├── Abonnements
│   ├── Plans disponibles
│   ├── Page Checkout Stripe
│   └── Confirmation
│
├── Espace Abonné
│   ├── Mon profil
│   ├── Mes abonnements
│   ├── Historique paiements Stripe
│   ├── Articles Premium
│   └── Déconnexion
│
├── Pages statiques
│   ├── À propos
│   ├── Contact
│   ├── Mentions légales
│   ├── Politique de confidentialité
│   └── Conditions d’utilisation
│
└── Footer institutionnel

============================================
🔷 5.4 Description détaillée des modules du portail public
============================================
Module 1 — Page d’accueil (Home)

La page d’accueil met en avant les contenus principaux via plusieurs blocs éditoriaux.

Contenu :

Hero principal (1 article majeur)

3 articles secondaires

Carrousel éditorial

Blocs par catégorie :

Actualités

Diplomatie

Économie

Société

Sport

Culture

Section abonnements premium

UX :

Design très visuel

Hiérarchie typographique nette

Images haute qualité

Surlignage léger des accents gouvernementaux

Animations Framer Motion subtiles (fade, slide)

Accueil / hero / blocs éditoriaux
- Les éléments visuels (hero, carrousels, blocs) utilisent la cover_finale de la Publication.
- Lors de l’affichage conditionnel selon l’audience, les publications non accessibles (requièrent abonnement) affichent un visuel verrouillé ou un visuel de prévisualisation généré.


Module 2 — Catégories

Chaque catégorie dispose :

d’une page de liste avec pagination

d’un carrousel / mise en avant propre

de filtres (date, popularité, premium vs public)

UX :

grille d’articles

pagination infinie optionnelle

tags affichés sous les titres

sidebar contextuelle (articles populaires, abonnements)

Module 3 — Page Article

La page article doit être extrêmement lisible, avec :

un titre éditorial

une date

un auteur (entité signataire)

un résumé

le contenu structuré (issu de pcavi)

les images intégrées

les tags

les boutons partage social

bloc “articles liés”

UX :

contenu centralisé (650–780px width)

images responsives efficaces

typographie lisible

dark overlay pour images hero

transitions douces

Page article
- La page article affiche la cover finale définie dans la Publication :
  • image fournie par pcavi (si présente et validée)
  • ou cover générée automatiquement (template + titre ou couleur thématique)
- Les métadonnées SEO (OpenGraph, Twitter card) utilisent la cover_finale (cover_image ou cover_generated_url).

Module 4 — Recherche avancée

Moteur de recherche dynamique avec :

recherche par mot-clé

autocomplétion titres

filtres :

catégorie

date

popularité

premium / public

UX :

champ de recherche fixe dans le header

suggestion dynamique

résultats en liste + miniatures

Module 5 — Abonnements (Stripe)

Page très importante.

Fonctionnalités :

présentation des plans :

Standard

Premium

Thématiques

description avantages

prix / durée

Actions :

bouton “S’abonner maintenant”

redirection vers Stripe Checkout

retour vers page confirmation → abonnement activé

Stripe :

Flexible pricing

Webhooks :

checkout.session.completed → activation

invoice.paid → renouvellement

invoice.payment_failed → suspension

customer.subscription.deleted → expiration

Module 6 — Espace Abonné

Accessible après connexion (supabase auth).

Contenu :

profil

abonnement actif

historique paiements Stripe

factures PDF

renouvellement automatique (activé/désactivé)

contenus premium exclusifs

paramètres de compte

UX :

dashboard simple

cartes + tableaux

sections claires

Module 7 — Pages statiques institutionnelles

À propos

Contact

Mentions légales

Confidentialité

Conditions d’utilisation

Ces pages sont gérées via admin.avi.gov.cm → SEO & Pages.

============================================
🔷 5.5 SEO, performance & accessibilité
============================================
SEO :

Next.js SSR pour pages articles

titres dynamiques

métadonnées OG/Twitter Cards

sitemap automatique

structure breadcrumb

Performance :

préchargement Next.js

images optimisées (Next Image)

lazy loading

edge caching

Accessibilité :

contraste AA

textes lisibles

aria-labels

navigation clavier accessible

============================================
🔷 5.6 Multilingue (FR/EN)
============================================
Fonctionnement :

l’utilisateur choisit sa langue (FR/EN) via un sélecteur simple

les contenus sont affichés dans leur version traduite

fallback : FR si EN indisponible

les slugs sont multilingues :

/fr/politique/...

/en/politics/...

Technique :

JSONB multilingue dans PostgreSQL

mapping dynamique via Next.js middleware

============================================
🔷 5.7 UX & Micro-interactions
============================================

animations Framer Motion légères (fade/slide)

hover sur cartes

skeletons au chargement

pagination fluide

transitions entre catégories

============================================
🔷 5.8 Écrans annexes
============================================

404

maintenance

abonnement expiré

accès interdit (premium)

confirmation abonnement

recherche vide

erreurs Stripe


============================================
SECTION 6 — BACKEND & MODÈLE DE DONNÉES
============================================

Le backend constitue le coeur logique et transactionnel du système AVI.
Il gère la sécurité, la cohérence des données, le workflow hiérarchique, la publication, les abonnements Stripe, le SEO, et expose une API unifiée pour pcavi, admin.avi et avi.gov.cm.

Le backend est construit sur :

NestJS 10

Node.js 20 LTS

PostgreSQL 15 (Supabase On-Prem)

Prisma ORM

Redis 7 (cache + queues)

BullMQ (jobs : traduction, règles auto, planification)

MinIO (via Supabase Storage)

Stripe (paiements abonnements)

Websocket Gateway (notifications internes)

============================================
🔷 6.1 Architecture Backend
============================================
📌 Organisation générale
Backend API (NestJS)
│
├── Authentication (Supabase)
├── Workflow (pcavi)
├── Publication (admin.avi)
├── Public API (avi.gov.cm)
├── Stripe Payments
├── Traduction (Marian NMT)
├── Notifications (Postal)
├── Règles automatiques publication
└── Services transversaux : SEO, Stats, Media, Search Engine

Le backend expose :

API REST

API WebSocket

Webhooks Stripe

Routines planifiées

============================================
🔷 6.2 Structure complète du modèle de données
============================================

Le modèle est organisé en 4 domaines :

Utilisateur & Authentification

Structure interne (Entités)

Structure éditoriale (Thématiques/Catégories/Tags)

Cycle de vie d’une dépêche (interne → publication → portail public)

Abonnements & Paiements Stripe

Services auxiliaires (SEO, Stats, Pages)

6.2.1 Utilisateurs & Profils (Version Dynamique – RBAC Flexible)

Le système de gestion des utilisateurs repose sur une séparation claire entre :

les comptes internes du MINCOM, qui utilisent pcavi.gov.cm et admin.avi.gov.cm,

les abonnés publics, qui accèdent à avi.gov.cm,

et un modèle RBAC dynamique, permettant de créer, modifier et assigner des rôles et permissions sans aucune migration de schéma et avec une extensibilité totale.

Ce modèle garantit une sécurité renforcée et une grande flexibilité pour l’évolution future du système.

Table User (compte global unifié)

Cette table contient tous les utilisateurs, qu’ils soient internes ou abonnés externes.
L’authentification est gérée exclusivement par Supabase Auth.

Champs :

id (UUID, clé primaire)

email (unique)

user_type ENUM("internal", "subscriber")

language (préférence utilisateur, FR/EN)

created_at

Remarque : aucune notion de rôle n’est stockée ici pour éviter les modèles statiques.
Les rôles sont gérés dynamiquement via les tables Role et UserRole.

Table InternalUserProfile (profil interne MINCOM)

Ce profil n’existe que pour les utilisateurs internes.
Il fournit le lien avec la structure organisationnelle du MINCOM (entités).

⚠️ Ancienne colonne role_internal (ENUM) supprimée.
Elle rendait le système statique, non administrable et incompatible avec l’approche dynamique.

Champs :

id

user_id FK → User

entity_id FK → Entity

metadata JSONB (informations complémentaires internes)

Les rôles sont désormais assignés via la table UserRole, qui permet plusieurs rôles et une granularité plus fine.

Nouveau modèle RBAC dynamique (Rôles & Permissions)

Le modèle RBAC est entièrement dynamique et administrable via l’interface interne.
Il est composé de trois tables : Role, Permission, RolePermission, et d’une table d’association UserRole.

Table Role (définition des rôles internes)

Définit un rôle interne.
Les rôles peuvent être natifs (système) ou personnalisés (créés par l’administrateur).

Champs :

id

name (ex. : "correspondant", "redacteur", "validateur", "admin_pcavi", "admin_diffusion", "superadmin")

description

system BOOLEAN (indique si le rôle est protégé contre la suppression)

scope ("global" ou "entity") permettant de restreindre un rôle à une entité spécifique

created_at

Table Permission (actions atomiques autorisables)

Chaque permission représente une action précise et élémentaire qu’un rôle peut effectuer.

Champs :

id

key (ex. : "depeche.create", "depeche.edit_own", "depeche.validate_child", "publication.publish", "category.manage")

description

created_at

Table RolePermission (association Rôle ↔ Permission)

Lie un rôle avec des permissions atomiques.

Champs :

role_id FK → Role

permission_id FK → Permission

created_at

Cette structure permet d’ajouter/modifier des permissions ou des rôles sans modifier la base de données.

Table UserRole (association User ↔ Role)

Permet d’associer un ou plusieurs rôles à un utilisateur.
Un rôle peut être global ou limité à une entité spécifique.

Champs :

id

user_id FK → User

role_id FK → Role

entity_id FK → Entity (nullable : rôle global)

created_at

Exemples :

Un correspondant dans la Région Nord :
→ role = correspondant, entity_id = Région_Nord

Un super administrateur global :
→ role = superadmin, entity_id = NULL

Table SubscriberProfile (profil abonné du portail public)

Attachée uniquement aux utilisateurs de type "subscriber".

Champs :

id

user_id FK → User

stripe_customer_id

active_plan FK → SubscriptionPlan

active_until

auto_renew

status ENUM("active","expired","suspended")

created_at

Résumé du modèle utilisateur
User (compte global)
│
├── InternalUserProfile (si user interne)
│      └── UserRole (1..n rôles internes dynamiques)
│              └── Role
│                    └── RolePermission
│                           └── Permission
│
└── SubscriberProfile (si abonné public)

6.2.2 Structure interne — Entités MINCOM

Représente la hiérarchie administrative.

👉 Table : Entity
id
name
parent_id        FK → Entity
path             LTREE
level            INT
metadata         JSONB
created_at

Exemple hiérarchie :
central
central.region_nord
central.region_nord.departement_1
central.region_nord.departement_1.correspondant_3

6.2.3 Structure éditoriale — Thématiques, Catégories, Tags
👉 Table 4 : Thematique
id
name
slug
description
order_index

👉 Table 5 : Categorie
id
thematique_id    FK → Thematique
name
slug
description
order_index

👉 Table 6 : Tag
id
name
slug

💡 Pourquoi c’est optimal ?

structure stable → hiérarchie éditoriale pertinente

mapping simple pcavi → admin → public

SEO friendly

UX lisible dans menus du portail public

6.2.4 Cycle interne de la dépêche – Modèle complet
👉 Table 7 : Depeche (interne pcavi)
Représente l’objet métier interne (workflow et édition). Ne contient pas les métadonnées finales de diffusion (qui appartiennent à Publication).

Champs :
- id (UUID)
- title (TEXT)
- summary (TEXT)
- body (JSONB) — structure éditeur avancé (bloc / delta / rich doc)
- signataire (TEXT)
- entity_id (FK → Entity)
- author_id (FK → User)
- thematique_id (FK → Thematique)
- categorie_id (FK → Categorie)
- tags_internal[] (ARRAY FK → Tag)
- cover_title (TEXT, optionnel)        // proposé par l’auteur pour la cover automatique
- cover_image (TEXT, optionnel)        // MinIO path si le rédacteur fournit une image
- status (ENUM: 'draft','submitted','validated','rejected','transmitted')
- created_at (TIMESTAMPTZ)
- updated_at (TIMESTAMPTZ)

Notes :
- `cover_image` et `cover_title` sont des propositions venant de pcavi : la Publication décidera d’utiliser l’un ou l’autre (ou de générer automatiquement la cover).
- La dépêche reste l’objet source ; la Publication est l’objet de diffusion (snapshot possible).

👉 Table 8 : ValidationStep

Pour traçabilité complète du workflow.

id
depeche_id
validated_by
entity_id
comment
status            ENUM("approved","rejected")
created_at

6.2.5 Indexation interne : recherche & librairie
👉 Table 9 : LibraryIndex

Optimisée PostgreSQL Full Text Search.

depeche_id
title
signataire
keywords
content_search_vector   TSVECTOR
entity_path             LTREE
created_at

6.2.6 Publication publique (admin.avi)
👉 Table 10 : Publication

Contenu final diffusé sur avi.gov.cm ; lié à une Dépêche validée (un à plusieurs cas possibles).

Champs :
- id (UUID)
- depeche_id (FK → Depeche) — référence à la dépêche source (recommandé)
- publication_group_id (FK → PublicationGroup) — nullable, pour publications groupées
- slug (TEXT)
- title_public (TEXT)
- summary_public (TEXT)
- body_public (JSONB) — snapshot ou HTML généré pour stabilité historique
- thematique_id (FK → Thematique)
- categorie_id (FK → Categorie)
- tags_public[] (ARRAY FK → Tag) ou table de jointure PublicationTag
- audience_id (FK → Audience) — audience dynamique (pas d’ENUM)
- status (ENUM: 'planned','published','unpublished','archived')
- publish_date (TIMESTAMPTZ) — date effective ou programmée
- seo_title (TEXT)
- seo_description (TEXT)
- cover_type (ENUM: 'AUTO','MANUAL') DEFAULT 'AUTO'
- cover_image (TEXT) — MinIO path si override manuel par admin
- cover_title (TEXT) — utilisé pour génération automatique si nécessaire
- cover_color (TEXT hex) — override couleur si nécessaire
- cover_generated_url (TEXT) — MinIO URL remplie par le worker de génération
- created_by (FK → User)
- created_at (TIMESTAMPTZ)
- updated_at (TIMESTAMPTZ)

Comportement et règles :
- `body_public` est un snapshot du contenu final au moment de la publication pour conserver l’historique immuable.
- L’audience est dynamique (table Audience). Les règles d’accès publiques/abonnés sont évaluées lors de la lecture.
- La cover est choisie selon la logique :
  1. si `cover_image` présent → use MANUAL
  2. else si `cover_title` présent → générer cover AUTO avec template thématique/catégorie
  3. else → générer cover AUTO basé sur thematique/categorie par défaut
- Les publications peuvent être créées en masse (bulk) via `PublicationGroup`.

Table 17 : PublicationGroup

Utilisée pour organiser et exécuter des publications groupées (bulk / règles automatiques).

Champs :
- id (UUID)
- name (TEXT)
- created_by (FK → User)
- status (ENUM: 'pending','executed','failed')
- scheduled_date (TIMESTAMPTZ) — date d’exécution planifiée
- created_at (TIMESTAMPTZ)

Table 18 : Audience

Permet la définition dynamique d’audiences (remplace les enums statiques).

Champs :
- id (UUID)
- name (TEXT) — ex : "public", "abonnés", "premium", "partenaires", "audience_personnalisee_X"
- description (TEXT)
- rules (JSONB) — conditions pour l’accès (ex : { "subscription_required": true, "min_plan": "premium" })
- created_at (TIMESTAMPTZ)

6.2.7 Règles de publication automatique
👉 Table 11 : AutomationRule
id
conditions           JSONB  (ex: "categorie_id=X AND tag='urgence'")
actions              JSONB  (ex: "publish into thematique Y")
enabled              BOOL
created_by
last_triggered_at
created_at

Intégration AutomationRule → PublicationGroup :
- Lorsqu’une règle automatique déclenche des publications multiples, le système crée un PublicationGroup puis des Publications liées.
- Le worker d’exécution gère :
  • la génération des covers (si nécessaires),
  • la création des snapshots `body_public`,
  • l’envoi de notifications / purge cache,
  • la journalisation par item et par groupe.


6.2.8 Abonnements & Paiements (Stripe)
👉 Table 12 : SubscriptionPlan
id
name
price
duration_days
stripe_price_id
access_thematiques[]   ARRAY
access_categories[]    ARRAY
created_at

👉 Table 13 : SubscriberProfile

(déjà défini plus haut)

👉 Table 14 : Payment
id
subscriber_id
stripe_session_id
amount
currency
status          ENUM("paid","failed","refunded")
created_at

6.2.9 Pages statiques (SEO & contenu)
👉 Table 15 : Page
id
slug
title
content
seo_title
seo_description
created_at

6.2.10 Statistiques
👉 Table 16 : StatsRecord
id
type        ENUM("depeches","publication","abonnements")
entity_id
count
period      ENUM("day","week","month")
created_at

============================================
🔷 6.3 RBAC + ABAC + RLS (Sécurité complète)
============================================

Le système combine :

🔐 RBAC

Définit ce qu’un rôle peut faire (actions).

🔐 ABAC

Définit sur quelles données l’action est permise.

🔐 RLS

Sécurise l’accès au niveau base de données.

6.3.1 Scopes ABAC utilisés dans le système
OWN (créateur)
depeche.author_id = user.id

ENTITY (entité)
depeche.entity_id = user.entity_id

CHILD (enfant hiérarchique)
depeche.entity_path <@ user.entity_path

PARENT (supérieur hiérarchique)
user.entity_path @> depeche.entity_path

ALL (superadmin)
true

6.3.2 Exemple de RLS PostgreSQL
Lire toutes les dépêches de ses entités enfants
USING (entity_path <@ current_setting('app.entity_path')::ltree)

Modifier uniquement ses brouillons
USING (author_id = current_setting('app.user_id')::uuid AND status='draft')

Lecture publication (publique)

→ aucune RLS, mais filtre audience dans API.

============================================
🔷 6.4 API Design (REST + WebSockets)
============================================

Le backend expose des endpoints organisés par domaines.

(Je peux générer plus tard les schémas OpenAPI si besoin.)

============================================
🔷 6.5 Services backend
============================================
6.5.1 Traduction (Marian NMT)

Service interne

Convertit FR ↔ EN

Stockage JSONB traduit

6.5.2 Search Engine interne

PostgreSQL full-text search

indexation automatique via trigger

6.5.3 Règles automatiques

exécutées par BullMQ

actions appliquées automatiquement

6.5.4 Stripe (paiements)

checkout

webhooks

synchronisation d’états

6.5.5 Notifications

Postal (email)

WebSockets (in-app)


============================================
SECTION 7 — APPROCHE D’IMPLÉMENTATION
============================================

L’approche d’implémentation est UI-first, ensuite backend integration, puis QA + stabilisation, ce qui permet :

une cohérence totale entre les équipes,

un travail fluide en parallèle,

un développement guidé par le design et les workflows,

un onboarding optimal de l’IA,

une réduction massive des erreurs d’intégration.

L'objectif final : un système cohérent, robuste, sécurisé, bien architecturé, facile à maintenir.

🔷 7.1 Principes généraux de la méthode UI-first

La stratégie UI-first repose sur 3 fondements :

👉 1. Créer toutes les interfaces, pages, composants et workflows UI avant d’implémenter le backend

Pourquoi ?

Cursor comprend mieux l’application si la structure UI existe.

Le backend devient plus facile à connecter car les besoins sont visibles.

On évite les incohérences API ↔ pages.

On visualise très tôt l’expérience utilisateur.

👉 2. Simuler toutes les données via mocks / fixtures / fake APIs

Pour permettre :

des tests UI réalistes

la navigation complète

la validation du design system

👉 3. Brancher le backend seulement quand :

les pages sont prêtes

les composants sont finalisés

les workflows sont validés par toi et Meli

============================================
7.2 Phases complètes d’implémentation
============================================

Le projet se déroule en 6 grandes phases.

🔹 Phase 1 — Mise en place du Design System + Layout global
Objectifs :

Implémenter :

palette couleur (pcavi, admin avi, portail public)

typographies (Inter, Source Serif Pro)

icônes (Lucide Icons)

composants shadcn/ui

animations Framer Motion

Mettre en place les layouts :

layout dashboard pcavi (sidebar)

layout dashboard admin avi (topbar)

layout portail public (editorial-first)

Output :

dossier /components/ui structuré

Custom Tailwind config

shadcn/ui installé et configuré

design system figé et reproductible

🔹 Phase 2 — Construction UI page par page (statique)
Objectifs :

Implémentation de toutes les pages des trois plateformes :

pcavi (collecte interne)

admin.avi (diffusion interne)

avi.gov.cm (portail public + espace abonnés)

Ajout de toutes les interactions visuelles (modales, transitions, menus, etc.)

Output :

Navigation complète

Pages statiques prêtes

Flow utilisateur visible

🔹 Phase 3 — Intégration des données simulées (Mocks)
Objectifs :

Créer un dossier /mocks avec :

données fausses

workflows simulés

listes (dépêches, utilisateurs, abonnés)

Brancher les pages UI sur ces fausses données.

Output :

Application “fonctionnelle” côté UI sans backend réel

Démonstrations possibles

Tests internes rapides

🔹 Phase 4 — Implémentation backend (NestJS + Prisma + Supabase)
Objectifs :

Implémentation du modèle Prisma

Création des migrations

Activation des RLS côté Supabase

Ajout du cache Redis

Ajout des règles ABAC + guards NestJS

Implémentation endpoints REST

Mise en place des workers BullMQ (traduction / publication auto)

Output :

API stable

Auth Supabase fonctionnelle

Première version backend utilisable

🔹 Phase 5 — Intégration frontend ↔ backend
Objectifs :

Remplacer les mocks par les vraies API

Utiliser TanStack Query pour la gestion des données

Implémenter :

filtre avancés

pagination

recherche full-text

publication

abonnements Stripe

mise en avant

règles automatiques

Output :

Plateformes reliées au backend

Flux complet opérationnel

🔹 Phase 6 — QA, optimisation, sécurité, stabilisation
Objectifs :

Tests fonctionnels et réels

Tests d’accès RBAC + ABAC (très important)

Validation RLS Postgres

Optimisation performances

Logs + monitoring

Tests de charge (dépêches, abonnements)

Output :

Version stable livrable au MINCOM

Documentation finale

Préparation du déploiement on-premise

============================================
7.3 Découpage des responsabilités (Habibou / Meli)
============================================

Ce découpage permet de travailler en parallèle sans conflit dans Cursor.

🔹 @habibou — Responsable pcavi (collecte interne)
Tu gères :

tout le design system de base

layout dashboard pcavi

pages :

tableau de bord

création de dépêche (éditeur avancé)

workflow

messagerie

entités

utilisateurs internes

librairie interne

statistiques

paramètres

intégration backend pcavi

Tu es le garant de la cohérence globale UI entre les trois plateformes.

🔹 @meli — Responsable admin.avi (diffusion interne) & portail public
Meli gère :
Pour admin.avi :

layout topbar

librairie des dépêches

publication

règles auto

mise en avant (hero, carrousels, sections)

catégories & taxonomies

abonnements & audiences

SEO & pages statiques

paramètres diffusion

Pour avi.gov.cm (public) :

accueil

pages catégorie

page article

moteur de recherche

espace abonné

checkout Stripe

pages statiques

Conclusion :

Vous travaillez en parallèle sans chevauchement.

============================================
7.4 Convention de répertoires (pour le repository)
============================================
/apps
  /pcavi           → plateforme collecte (Habibou)
  /admin-avi       → plateforme admin diffusion (Meli)
  /avi-public      → portail public (Meli)

 /backend          → backend NestJS (global)
 /packages
    /ui            → design system partagé
    /utils         → helpers globaux
    /types         → types TypeScript communs


→ C’est un monorepo moderne, idéal pour TurboRepo ou Nx.

============================================
7.5 Interaction avec l’IA (Cursor, Claude, Gemini)
============================================

Les principes :

toujours écrire : “N’édite que les fichiers dans /apps/pcavi” ou “dans /apps/admin-avi”

jamais mêler backend et frontend dans la même requête

fournir à l’IA les pages complètes + maquettes UI

demander à l’IA de :

créer les composants

structurer les layouts

implémenter les flux UI

connecter ensuite au backend

============================================
7.6 Workflow Git & Collaboration
============================================
Branches :

main

dev

pcavi/*

admin-avi/*

avi-public/*

backend/*

Règles :

jamais de commit direct sur main

PR obligatoire

review croisée :

Habibou valide les PR backend et pcavi

Meli valide les PR diffusion/public

============================================
7.7 Déploiement et environnement dev
============================================
Local :

Docker Compose :

Postgres

Redis

MinIO

Supabase On-Prem

Postal

Jitsi + Rocket.Chat

Production :

même structure (on-prem)

scripts Docker Compose prod

Nginx reverse proxy

Certificats TLS


============================================
SECTION 8 — ANNEXES
============================================
============================================
🔷 8.1 JSON d’exemples
============================================
8.1.1 Dépêche interne (pcavi)
{
  "id": "depeche_123",
  "title": "Accroissement de la coopération Cameroun – Tchad",
  "summary": "Une réunion bilatérale s'est tenue à Yaoundé...",
  "body": {
    "type": "doc",
    "content": [
      { "type": "heading", "attrs": { "level": 2 }, "text": "Contexte" },
      { "type": "paragraph", "text": "Une rencontre stratégique..." },
      {
        "type": "image",
        "attrs": {
          "src": "minio://internal/image_1.jpg",
          "alt": "Réunion"
        }
      }
    ]
  },
  "signataire": "Correspondant Nord",
  "entity_id": "entity_045",
  "author_id": "user_internal_987",
  "thematique_id": "politique",
  "categorie_id": "diplomatie",
  "tags_internal": ["coopération", "tchad"],
  "status": "submitted",
  "created_at": "2025-01-14T08:20:00Z",
  "updated_at": "2025-01-14T08:21:00Z"
}

8.1.2 Publication (admin.avi)
{
  "id": "publication_567",
  "depeche_id": "depeche_123",
  "slug": "cooperation-cameroun-tchad",
  "title_public": "Coopération Cameroun–Tchad : Une réunion stratégique à Yaoundé",
  "summary_public": "Le Cameroun renforce sa diplomatie régionale...",
  "body_public": "<p>Le Cameroun a accueilli une délégation tchadienne...</p>",
  "thematique_id": "politique",
  "categorie_id": "diplomatie",
  "tags_public": ["coopération", "tchad"],
  "cover_image": "minio://public/coop.jpg",
  "audience": "public",
  "status": "published",
  "publish_date": "2025-01-14T10:00:00Z",
  "seo_title": "Coopération Cameroun–Tchad",
  "seo_description": "Une réunion diplomatique importante...",
  "created_at": "2025-01-14T09:30:00Z"
}

8.1.3 Abonné (Stripe)
{
  "subscriber_id": "sub_987",
  "user_id": "user_public_001",
  "stripe_customer_id": "cus_ABC123",
  "active_plan": "premium",
  "active_until": "2025-05-14T00:00:00Z",
  "auto_renew": true,
  "status": "active",
  "payments": [
    {
      "amount": 2990,
      "currency": "XAF",
      "stripe_session_id": "cs_test_a1b2c3",
      "status": "paid",
      "created_at": "2025-02-14T00:00:00Z"
    }
  ]
}

============================================
🔷 8.2 Schémas textuels (Cursor-friendly)
============================================
8.2.1 Hiérarchie des entités MINCOM
DeskCentral
│
├── Region_Nord
│     ├── Departement_1
│     │       ├── Correspondant_A
│     │       └── Correspondant_B
│     └── Departement_2
│             └── Correspondant_C
│
├── Region_Adamaoua
│      └── Departement_7
│             └── Correspondant_D
│
└── Region_Centre
        └── Service_Comm

8.2.2 Workflow interne (pcavi)
DRAFT → SUBMITTED → VALIDATED_N1 → VALIDATED_N2 → VALIDATED_CENTRAL → TRANSMITTED

8.2.3 Workflow publication (admin.avi)
VALIDATED → PUBLISHED
VALIDATED → PLANNED → PUBLISHED (à la date fixée)
PUBLISHED → UNPUBLISHED → ARCHIVED
ARCHIVED → UNARCHIVED → VALIDATED

8.2.4 Workflow abonnement Stripe
User → Choose plan → Stripe Checkout → Payment Success →
Webhook: checkout.session.completed → Activate subscription →
Webhook: invoice.payment_failed → Suspend →
Webhook: customer.subscription.deleted → Expire

============================================
🔷 8.3 Tableau récapitulatif des modules
============================================
Plateforme	Modules	Description
pcavi	Dépêches	rédaction, workflow, validation
	Entités	gestion hiérarchie MINCOM
	Utilisateurs	gestion comptes internes
	Librairie	recherche interne
	Statistiques	activité entité
	Messagerie	chat + audio/vidéo
	Paramètres	workflow, catégories, langues
admin.avi	Librairie	validées, publiées, archivées
	Publication	publier, planifier, dépublier
	Règles auto	automatisation diffusion
	Mise en avant	hero, carrousels, sections
	Catégories & Taxonomies	gestion éditoriale
	Abonnements	types, audiences, abonnés
	Stripe	paiement, webhooks
	SEO & Pages	gestion éditoriale
	Paramètres	apparence, notifications
avi.gov.cm	Home	accueil éditorial
	Catégories	pages thématiques
	Article	détail dépêche publiée
	Recherche	moteur full-text
	Abonnements	plans + checkout
	Espace abonné	compte utilisateur
	Pages statiques	institutionnelles
============================================
🔷 8.4 Récapitulatif final du modèle éditorial
============================================
Thematique (ex: Politique)
│
└── Categorie (ex: Diplomatie)
        └── Articles (publications)


Tags = contextuels, transversaux.

Entités = structure administrative interne, sans lien éditorial.

============================================
🔷 8.5 États UI récurrents
============================================
pcavi :

Draft / Submitted / Validated / Rejected / Transmitted

Loading / Empty / Error / Success

Disabled (pas autorisé)

admin.avi :

Validated / Published / Archived / Planned

Highlight (mise en avant)

Selection (bulk actions)

avi.gov.cm :

Free / Premium content

Subscription expired / Active

SEO preview

Mobile-first states

============================================
🔷 8.6 Conventions d’API (extraits)
============================================
Récupérer dépêches pcavi
GET /pcavi/depeches?status=submitted&entity=central

Publier une dépêche
POST /admin/publication/publish
{
  "depeche_id": "123",
  "audience": "public",
  "categorie_id": "diplomatie"
}

Créer règle auto
POST /admin/rules
{
  "conditions": {
    "categorie_id": "politique",
    "tag_contains": "urgence"
  },
  "actions": {
    "publish": true,
    "audience": "public"
  },
  "enabled": true
}

Stripe checkout
POST /public/subscriptions/checkout
{
  "plan_id": "premium"
}

============================================
🔷 8.7 États du système (mapping)
============================================
Dépêche interne
draft → submitted → validated → transmitted

Dépêche publique
validated → published → archived

Abonnement
pending → active → expired → suspended
