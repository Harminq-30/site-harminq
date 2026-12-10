import { defineConfig, fontProviders } from 'astro/config';
import theme from './contenus/theme.json' with { type: 'json' };

// Réglages techniques d'Astro. Pour changer les polices, modifie contenus/theme.json.
export default defineConfig({
  site: 'https://harminq.vercel.app',
  fonts: [
    {
      provider: fontProviders.google(),
      name: theme.typographies.titres,
      cssVariable: '--police-titres',
      weights: [400, 600, 800],
      fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: theme.typographies.texte,
      cssVariable: '--police-texte',
      weights: [400, 500],
      fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
    },
  ],
});
