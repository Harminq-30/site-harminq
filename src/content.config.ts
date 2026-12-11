// Décrit la forme des fiches du dossier "contenus".
// Si une fiche est mal remplie, le site affiche une erreur claire au moment de la construction.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const collectionsMode = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './contenus/collections' }),
  schema: z.object({
    nom: z.string(),
    saison: z.string().optional(),
    ordre: z.number().default(99),
    couverture: z.string(),
    photos: z.array(z.string()).default([]),
    lookbook: z.string().optional(),
    video: z.string().optional(),
  }),
});

const produits = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './contenus/produits' }),
  schema: z.object({
    nom: z.string(),
    categorie: z.string(),
    prix: z.string().optional(),
    collection: z.string().optional(),
    ordre: z.number().default(99),
    photos: z.array(z.string()).min(1),
    photosPortees: z.array(z.string()).default([]),
    accueilDos: z.boolean().default(false), // true : la grille montre le dos d'abord, la face au survol
    details: z.array(z.string()).default([]),
    infos: z.array(z.object({
      titre: z.string(),
      lignes: z.array(z.object({ libelle: z.string(), valeur: z.string() })),
    })).default([]),
    guideTailles: z.object({
      unite: z.string().default('cm'),
      tailles: z.array(z.string()),
      mesures: z.array(z.object({ nom: z.string(), valeurs: z.array(z.string()) })),
    }).optional(),
    masque: z.boolean().default(false),
  }),
});

export const collections = { collections: collectionsMode, produits };
