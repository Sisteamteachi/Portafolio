import type { APIRoute } from 'astro';

/**
 * Sitemap generado en build.
 *
 * Las rutas salen de aquí a mano: si añades una página nueva, añádela
 * también a esta lista (y a `src/pages/`).
 */
interface SitemapEntry {
	path: string;
	changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
	priority: string;
}

const PAGES: SitemapEntry[] = [
	{ path: '/', changefreq: 'weekly', priority: '1.0' },
	{ path: '/proyectos', changefreq: 'monthly', priority: '0.8' },
	{ path: '/herramientas', changefreq: 'monthly', priority: '0.7' },
	{ path: '/equipo', changefreq: 'monthly', priority: '0.7' }
];

export const GET: APIRoute = ({ site }) => {
	const base = (site?.toString() ?? 'https://sistemteach.dev').replace(/\/+$/, '');
	const lastmod = new Date().toISOString().split('T')[0];

	const urls = PAGES.map(
		({ path, changefreq, priority }) => `  <url>
    <loc>${base}${path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
	).join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8'
		}
	});
};
