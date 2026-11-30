// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	// Dominio canónico. Se usa para las URL absolutas del sitemap, los
	// canonical, Open Graph y los datos estructurados.
	// ⚠️ Cámbialo por el tuyo antes de publicar.
	site: 'https://sistemteach.dev',
	build: {
		// Embeemos el CSS en el <head>. Así no hay ninguna hoja de estilos
		// externa que bloquee el primer pintado y el loader de arranque
		// puede mostrarse de inmediato si la carga se alarga.
		inlineStylesheets: 'always'
	},
	vite: {
		plugins: [tailwindcss()]
	}
});
