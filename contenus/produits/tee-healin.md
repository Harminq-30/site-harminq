---
# Nom affiché sur le site (provisoire, à confirmer)
nom: "T-shirt Healin'"
categorie: Hauts
# Prix affiché à titre indicatif (laisser vide pour le masquer). Aucun achat en ligne.
prix: "30 €"
ordre: 1
# Photos détourées sur fond blanc : la 1re s'affiche dans la grille, la 2e au survol
photos:
  - /images/produits/tee-healin-face.jpg
  - /images/produits/tee-healin-dos.jpg
# Sur l'accueil : montrer d'abord le dos (graphisme « Healin' »), la face au survol
accueilDos: true
# Photos portées : affichées sous les photos détourées sur la fiche produit
photosPortees:
  - /images/produits/tee-healin-porte-face.jpg
  - /images/produits/tee-healin-porte-dos.jpg
# Blocs d'informations affichés en menus déroulants sur la fiche (dans cet ordre)
infos:
  - titre: "Détails du produit"
    lignes:
      - { libelle: "Genre", valeur: "Unisexe" }
      - { libelle: "Coupe", valeur: "Oversize" }
      - { libelle: "Encolure", valeur: "Col rond" }
      - { libelle: "Manches", valeur: "Épaules tombantes" }
      - { libelle: "Longueur de manche", valeur: "Manches courtes" }
  - titre: "Matière et composition"
    lignes:
      - { libelle: "Coton", valeur: "74 %" }
      - { libelle: "Sorona", valeur: "26 %" }
  - titre: "Infos mannequin"
    lignes:
      - { libelle: "Genre", valeur: "Homme" }
      - { libelle: "Taille", valeur: "192 cm" }
      - { libelle: "Poids", valeur: "70 kg" }
      - { libelle: "Taille portée", valeur: "M" }
  - titre: "Entretien"
    lignes:
      - { libelle: "Lavage", valeur: "En machine à 30 °C, cycle délicat" }
      - { libelle: "Javel", valeur: "Ne pas utiliser" }
      - { libelle: "Séchage", valeur: "Sèche-linge, température basse" }
      - { libelle: "Repassage", valeur: "Température basse, éviter l'impression" }
      - { libelle: "Nettoyage à sec", valeur: "Interdit" }
# Guide des tailles (en cm, converti depuis les pouces). Une ligne par mesure, une valeur par taille.
guideTailles:
  unite: cm
  tailles: [S, M, L, XL, 2XL]
  mesures:
    - { nom: "Longueur", valeurs: ["65", "67", "69", "71", "73"] }
    - { nom: "Largeur d'épaules", valeurs: ["57", "59", "61", "63", "65"] }
    - { nom: "Largeur de poitrine", valeurs: ["61", "63", "65", "67", "69"] }
    - { nom: "Longueur de manche", valeurs: ["22,5", "23", "23,5", "24", "24,5"] }
---
