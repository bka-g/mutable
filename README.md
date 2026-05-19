# Mutable — Éditeur de Tablature

Éditeur de tablature de guitare en temps réel, construit avec React, TypeScript et VexFlow.

## Stack

- **React 19** + **TypeScript**
- **Vite 7** — bundler
- **VexFlow 5** — rendu de partitions et tablatures
- **Zustand 5** — gestion d'état
- **Tone.js** — audio (à venir)
- **Tailwind CSS 4** — styles

## Structure du projet

```
├── index.html
├── vite.config.ts
├── tsconfig.json
├── package.json
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── types/
    │   └── music.ts          # Interfaces Note, Measure, Score, ScoreState
    ├── stores/
    │   └── scoreStore.ts     # Store Zustand (ajout/suppression de notes)
    └── components/
        └── editor/
            ├── Toolbar.tsx       # Sélecteur de durée de note
            ├── NotePicker.tsx    # Grille cordes × frettes
            ├── NotesList.tsx     # Liste des notes par mesure
            └── ScoreRenderer.tsx # Rendu VexFlow (portée + tablature)
```

## Démarrage

```bash
npm install
npm run dev
```

## Fonctionnalités (Phase 1)

- Sélection de la durée de note (ronde, blanche, noire, croche, double-croche)
- Ajout de notes via une grille de frettes (6 cordes × 13 frettes)
- Affichage temps réel sur portée musicale + tablature (VexFlow)
- Gestion automatique des mesures (nouvelle mesure si pleine)
- Suppression de notes individuelle
