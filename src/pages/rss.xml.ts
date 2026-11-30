import type { APIRoute } from 'astro';
import { site as content } from '../data';

function escapeXml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

/** Feed RSS con los proyectos publicados. */
export const GET: APIRoute = ({ site }) => {
	const base = (site?.toString() ?? 'https://sistemteach.dev').replace(/\/+$/, '');
	const lastBuild = new Date().toUTCString();

	const items = content.projects.items
		.map(
			(project) => `    <item>
      <title>${escapeXml(`${project.title} — ${project.category}`)}</title>
      <link>${base}/proyectos</link>
      <guid isPermaLink="true">${base}/proyectos#${escapeXml(project.title.toLowerCase().replace(/\s+/g, '-'))}</guid>
      <description>${escapeXml(project.summary)}</description>
      <pubDate>${lastBuild}</pubDate>
      <category>${escapeXml(project.category)}</category>
    </item>`
		)
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(content.brand.name)}</title>
    <link>${base}/</link>
    <atom:link href="${base}/rss.xml" rel="self" type="application/rss+xml" />
    <description>${escapeXml(content.seo.description)}</description>
    <language>${content.seo.locale.split('_')[0]}</language>
    <lastBuildDate>${lastBuild}</lastBuildDate>
${items}
  </channel>
</rss>
`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8'
		}
	});
};
