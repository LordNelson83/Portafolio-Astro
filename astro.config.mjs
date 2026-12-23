// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

// Rutas antiguas → nuevas (el portfolio ahora se centra en UX/producto).
// Así no se rompen enlaces del CV, LinkedIn o Google.
const LANGS = ["sv", "en", "es"];
const MOVED = {
  "grafiskproduktion":   "",
  "projekter":           "",
  "grafiskproduktion/1": "bakgrund",
  "uxuidesign":          "projekter/oak-demo",
  "uxuidesign/1":        "projekter/oak-demo",
  "crossmedia":          "bakgrund/cross-media",
  "crossmedia/1":        "bakgrund/cross-media",
  "threedprint":         "bakgrund/3d-print",
  "threedprint/1":       "bakgrund/3d-print",
};
const redirects = Object.fromEntries(
  LANGS.flatMap((l) =>
    Object.entries(MOVED).map(([from, to]) => [`/${l}/${from}`, `/${l}/${to}`])
  )
);

// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  redirects,
});