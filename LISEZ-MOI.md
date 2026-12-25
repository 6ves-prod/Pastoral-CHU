# Pastorale · Next.js v06

Le site React v04, passé sous Next.js 16 (App Router). Même design, mêmes contenus.
La version React d'origine est conservée dans `../Pastorale-React-v04/`.

## Lancer

```sh
npm install
npm run dev        # développement : http://localhost:3000
npm run build      # compilation
npm start          # site compilé
```

Tests (site compilé lancé avec `npm start -- -p 4417`) : `npm test`.
La première fois : `npx playwright install chromium`.

## Où modifier

| Emplacement | Contenu |
|---|---|
| `src/app/` | Une page par dossier. `[id]` = une fiche (article, événement…) |
| `src/app/layout.tsx` | Le cadre commun à toutes les pages |
| `src/Shell.tsx` | En-tête, pied de page et transitions |
| `src/data.ts` | Textes, auteurs, événements, formations |
| `src/*.tsx` | Les composants (marqués `"use client"` : ils tournent dans le navigateur) |
| `src/*.css` | Les styles |

## Ce qui change par rapport à la version React

- Les adresses sont les fichiers de `src/app/` (plus de `react-router`).
- La plupart des pages sont préparées à la compilation : leur texte et leur titre sont lisibles par les moteurs de recherche.
- `/articles` et `/recherche` sont générées à la demande, car elles dépendent des filtres de l'adresse.
- Une adresse inconnue renvoie une vraie erreur 404.
- Il faut un serveur Node.js (ou Vercel) : le lanceur `Ouvrir-Pastorale.cmd` n'existe plus ici.

## Avant publication

- `robots` est en « noindex » (contenu de démonstration) : à retirer dans `src/app/layout.tsx` et `public/robots.txt`.
- Contenus, coordonnées, photos et service de contact restent à fournir.

## Nouveautés v06

- Hero recomposé (titre plus grand, église centrée sous les arches) et entrées animées : `src/motion-design.css`.
- Listes qui montent au défilement et profondeur à la souris : `src/page-motion.ts`.
- Fonds, textes et contenus inchangés. La v05 est conservée à côté.
