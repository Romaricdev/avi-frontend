# AVI Public - Portail de Consultation

Portail public de consultation pour MINCOM AVI.

## État actuel

✅ **Setup initial terminé**

- Next.js 14 (App Router)
- TypeScript strict
- TailwindCSS configuré
- Framer Motion installé
- Design system connecté (@avi/ui)

## À venir

Les fonctionnalités suivantes seront implémentées :

- [ ] Page d'accueil publique
- [ ] Consultation des contenus
- [ ] Recherche et filtres
- [ ] Pages de détail
- [ ] Optimisation SEO

## Développement

```bash
# Depuis la racine du monorepo
pnpm dev:public

# Ou depuis ce dossier
pnpm dev
```

L'application démarre sur **http://localhost:3003**

## Structure

```
src/
├── app/           # App Router Next.js
│   ├── layout.tsx # Layout principal
│   ├── page.tsx   # Page d'accueil
│   └── globals.css
└── (à venir)
    ├── components/  # Composants spécifiques
    ├── lib/         # Utilitaires
    └── hooks/       # Hooks React
```

## Notes

Ce projet est **volontairement minimaliste**.
Seule la structure de base est en place.

