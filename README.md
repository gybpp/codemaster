# CodeMaster

Un jeu pour apprendre et réviser le Code de la route français : à chaque question, choisissez la bonne réponse parmi 3 portes. Score, combo, vies, plusieurs modes de jeu, progression, statistiques, et un mode **multijoueur en ligne à 2** (coopératif, en 3D) où deux joueurs reliés par une chaîne doivent se mettre d'accord sur la même porte.

## Jouer

- **Dans le navigateur** (aucune installation) : https://gybpp.github.io/codemaster/
- **Application Windows** : `npm install` puis `npm start`, ou générez un `.exe` avec `npm run dist` (voir `dist/` après build).

## Multijoueur

Le mode multijoueur utilise une connexion directe entre les deux joueurs (WebRTC via PeerJS) : un joueur crée une salle et partage le code affiché, l'autre le rejoint. Aucun serveur à gérer.

## Structure du projet

- `index.html`, `src/` — l'application (interface, logique de jeu, données des questions, scène 3D du multijoueur)
- `src/js/data/categories/` — les questions, éditables/ajoutables librement (voir le format dans un fichier existant)
- `main.js`, `preload.js` — le point d'entrée Electron (version bureau uniquement)
- `docs/` — copie de l'application publiée sur GitHub Pages (régénérée avec `npm run build:web`, ne pas éditer directement)

## Développement

```bash
npm install
npm start          # lance l'application de bureau
npm run build:web  # régénère docs/ à partir de index.html et src/
npm run dist        # génère l'installeur et la version portable Windows (.exe)
```
