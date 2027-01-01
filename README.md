# Site personnel — Pierrick Legrand

Site statique HTML/CSS/JS (sans framework ni compilation) publié avec GitHub Pages :
https://PierrickLegrandGit.github.io/

## Pages

| Fichier | Contenu |
|---|---|
| `index.html` | Accueil, affiliations, actualités |
| `research.html` | Axes de recherche |
| `projects.html` | Logiciels, **collaborations industrielles**, projets et thèses |
| `software.html` | Logiciels & Matlab — téléchargement de FracLab 3.0 |
| `publications.html` | Bibliographie chargée en direct depuis l'API HAL (idHAL `legrand`) |
| `sound.html` | Sound & Technology, concerts et forums |
| `mission-ia.html` | Mission de chargé de mission IA de Bordeaux INP (chronologie filtrable) |
| `teaching.html`, `career.html`, `engagement.html`, `contact.html` | Enseignement, parcours, engagement, contact |

## Choix du style

Le bouton **Style** de l'en-tête propose 4 thèmes : *Marine* (défaut), *Nuit*, *Éditorial*, *Épure*.
Le choix du visiteur est mémorisé dans son navigateur. Les thèmes sont définis en tête de
`assets/style.css` (blocs `[data-theme="..."]`) : pour changer le thème par défaut, remplacer
`data-theme="marine"` dans la balise `<html>` de chaque page.

## Téléchargements

`downloads/FracLab_3.0_macOS.zip` — FracLab 3.0 pour macOS Apple Silicon.

## Publication

Dans GitHub : **Settings → Pages → Deploy from a branch**, branche `main`, dossier `/ (root)`.
