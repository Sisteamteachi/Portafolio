import content from './site.json';
import type { SiteData } from '../types';

/**
 * Punto de acceso único al contenido editable.
 *
 * Edita `src/data/site.json` y todo el sitio se actualiza al hacer build.
 * Lanza `npm run dev` para verlo en caliente.
 */
export const site: SiteData = content;

export default site;
