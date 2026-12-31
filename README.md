# Site personnel — Pierrick Legrand

Site statique HTML/CSS conçu pour GitHub Pages.

## Publication

Le dépôt doit s'appeler exactement `PierrickLegrandGit.github.io`.

1. Décompresser l'archive.
2. Téléverser `index.html`, les autres pages HTML, `assets/` et `README.md` à la racine du dépôt.
3. Dans GitHub : **Settings → Pages → Build and deployment**.
4. Choisir **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
5. Le site sera publié à l'adresse https://PierrickLegrandGit.github.io/

## Personnalisation à prévoir

- Ajouter une photographie professionnelle (si souhaité).
- Vérifier les coordonnées professionnelles et liens externes.
- Compléter la page Publications avec les références à mettre en avant.
- Vérifier les intitulés d'équipes et responsabilités avant publication.

Le site n'utilise aucun framework ni outil de compilation : les fichiers HTML/CSS sont directement publiables.

## Pages supplémentaires

- `projects.html` : sélection de projets et collaborations.
- `publications.html` : bibliographie chargée côté navigateur depuis l'API HAL, à partir de l'idHAL `legrand` (jusqu'à 1 000 références par requête). Un lien vers le CV HAL reste disponible si l'API est momentanément inaccessible.

La page Publications dépend d'un accès réseau du navigateur à `api.hal.science`. Elle ne stocke aucune donnée et n'a pas besoin de clé API. La requête utilise `authIdHal_s:legrand` ; vérifier l'idHAL dans le profil HAL avant publication définitive.

- `sound.html` : rubrique Sound & Technology consacrée à la recherche-création, à M.E.T.A.L.S., PRAETORIAN, SCRIME et à l'émulation audio par deep learning.

La rubrique Sound & Technology est une première présentation éditoriale. Les descriptions de projets sont synthétiques : compléter les partenaires, dates, livrables et liens de projets avant une diffusion institutionnelle.
