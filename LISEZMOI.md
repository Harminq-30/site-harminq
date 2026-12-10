# Site vitrine Harminq

Site vitrine de la marque (sans boutique en ligne). Construit avec Astro.

## Modifier le site sans toucher au code

Tout ce qui se voit est dans le dossier `contenus/` et le dossier `public/images/`.

| Je veux changer… | Fichier |
| --- | --- |
| Le nom de la marque, le logo, le menu, les réseaux, l'e-mail | `contenus/reglages.json` |
| Les couleurs, les polices, les tailles de texte | `contenus/theme.json` |
| Les sections de l'accueil et leur ordre | `contenus/pages/accueil.json` |
| Une collection | `contenus/collections/<nom>.md` |
| Un produit | `contenus/produits/<nom>.md` |
| Une image | déposer le fichier dans `public/images/...`, puis écrire son chemin dans la fiche |

### Ajouter un produit
1. Copier une fiche de `contenus/produits/` et la renommer (le nom du fichier devient l'adresse de la page, ex. `veste-noire.md` → `/produits/veste-noire`).
2. Remplir `nom`, `categorie` (Hauts, Bas, Accessoires…), `collection`, `photos`, `details`.
3. Pour cacher un produit sans le supprimer : `masque: true`.

### Polices
Écrire dans `theme.json` le nom exact d'une police de [Google Fonts](https://fonts.google.com). Elle est téléchargée et hébergée avec le site.

### Grille de produits
Dans `theme.json`, la partie `grille` règle le nombre de produits par ligne (ordinateur, tablette, mobile). L'ordre des produits suit le champ `ordre` de chaque fiche.

### Animations
Dans `theme.json`, `"defilementFluide"` et `"apparitions"` peuvent passer à `false`.

## Pour les développeurs

```
npm install
npm run dev      # site local sur http://localhost:4321
npm run build    # version finale dans dist/
```

- `src/composants/` : briques réutilisables (en-tête, pied de page, carrousel, carte produit…)
- `src/sections/` : sections de page
- `src/pages/` : une page = un fichier
- `src/scripts/` : animations (GSAP, Lenis) et carrousels (Embla)
