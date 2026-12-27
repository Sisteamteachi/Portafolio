// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	// Dominio canónico. Se usa para las URL absolutas del sitemap, los
	// canonical, Open Graph y los datos estructurados.
	// ⚠️ Cámbialo por el tuyo antes de publicar.
	site: 'https://sistemteach.dev',
	// Astro 7 usa por defecto `compressHTML: 'jsx'`, que borra los espacios
	// que separan elementos inline (p. ej. entre un <span> y un texto) y
	// puede pegar textos visualmente. Lo fijamos a `true` para conservar el
	// HTML que generaba Astro 5.
	compressHTML: true,
	build: {
		// Embeemos el CSS en el <head>. Así no hay ninguna hoja de estilos
		// externa que bloquee el primer pintado y el loader de arranque
		// puede mostrarse de inmediato si la carga se alarga.
		inlineStylesheets: 'always'
	},
	vite: {
		plugins: [tailwindcss()],
		build: {
			// Astro 7 usa Lightning CSS para minificar el CSS. Sin este
			// objetivo, Lightning CSS deja de emitir prefijos como
			// -webkit-backdrop-filter y el efecto "glass" se pierde en
			// Safari < 18.
			cssTarget: 'safari16'
		}
	}
});
