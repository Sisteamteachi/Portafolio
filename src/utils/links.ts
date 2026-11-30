/**
 * Resuelve los enlaces de navegación entre páginas.
 *
 * Los anclas de sección (`#servicios`) pertenecen a la home, así que desde
 * cualquier otra página se convierten en `/#servicios`.
 */
export function resolveHref(href: string, pathname: string): string {
	if (href.startsWith('#')) {
		return pathname === '/' ? href : `/${href}`;
	}
	return href;
}

/** Un enlace de página (no un ancla) se marca activo si coincide con la ruta actual. */
export function isActiveLink(href: string, pathname: string): boolean {
	if (!href.startsWith('/') || href.startsWith('/#')) return false;

	const current = pathname.replace(/\/+$/, '') || '/';
	const target = href.replace(/\/+$/, '') || '/';

	return current === target;
}
