# SistemTeach — Landing de producto digital

Sitio de un estudio de diseño web, aplicaciones y automatizaciones. Fondo negro,
acentos en verde esmeralda.

- **`/`** — home: hero, qué hacemos, contadores, proceso y contacto.
- **`/proyectos`** — portfolio con los trabajos publicados.
- **`/herramientas`** — catálogo de las herramientas gratuitas que HAN hecho.
- **`/equipo`** — las personas detrás del estudio.

## Editar el contenido

**Todo el texto y los datos de la página viven en [`src/data/site.json`](src/data/site.json).**
Edítalo, guarda y la página se actualiza al instante. No hace falta tocar
componentes ni CSS para cambiar textos, servicios, proyectos, precios o datos
de contacto.

Detailed guide: [`src/data/README.md`](src/data/README.md).

## Estructura

```text
src/
├── components/     Nav · Hero · Marquee · Services · Stats · Process · CTA · Footer · Cursor · Icon · Seo
│                   Projects · Tools · Team
├── data/
│   ├── site.json   ← TODO EL CONTENIDO EDITABLE
│   ├── index.ts    Acceso tipado al JSON
│   └── README.md   Guía de edición
├── layouts/        Layout.astro (head, fuentes, metadatos)
├── pages/          index.astro · proyectos.astro · herramientas.astro · equipo.astro · 404.astro
│                   sitemap.xml.ts · rss.xml.ts
├── scripts/        main.ts (GSAP: intro, parallax, cursor, typewriter, reveals)
├── styles/         global.css (tokens de Tailwind + efectos)
├── types.ts        Tipos del JSON
└── utils/          highlight.ts (resaltado de código) · links.ts (navegación entre páginas)
public/
├── proyectos/      Capturas de los sitios del portfolio (JPG)
├── herramientas/   Capturas de las herramientas gratuitas (WebP)
├── og-image.jpg    Imagen para Open Graph / Twitter (1200×630)
└── robots.txt
```

## Animaciones

Todo el movimiento usa [GSAP](https://gsap.com) + [Lenis](https://lenis.darkroom.engineering)
(scroll suave):

- **Intro del hero** — la línea del título entra letra a letra.
- **Typewriter** — el subtítulo escribe y borra las frases de `hero.typedWords`.
- **Glitch** — ráfaga de desajuste cromático en los títulos (CSS puro).
- **Parallax** — el hero se desplaza a distintas velocidades al hacer scroll.
- **Cursor propio** — punto + anillo con inercia, con etiqueta en los enlaces.
- **Halo en tarjetas** — un resplandor esmeralda sigue al cursor sobre cada servicio.
- **Botones magnéticos** — el CTA principal se lightly atrae al puntero.

Todo se desactiva automáticamente con `prefers-reduced-motion: reduce`.

## Loader de arranque

Si la página tarda más de **700 ms** en cargar, aparece una pantalla de
procesamiento con la marca, una barra de progreso y el porcentaje. Si carga
rápido, **el loader no se muestra nunca** y no hay parpadeo.

Está implementado con JavaScript inline en `src/layouts/Layout.astro`, sin
depender del bundle, y en tres piezas:

| Pieza | Qué hace |
| :----- | :------- |
| `<head>` | Pone el temporizador y añade `is-loading` a `<html>` si la carga se alarga |
| Cuerpo | Barra de progreso y mensajes (`iniciando` → `montando interfaz` → `listo`) |
| `global.css` | Estilos del loader, con la clase `.loader` en el elemento raíz |

Para cambiar el umbral, edita `loadDelay` en el `<script>` del `<head>`.

### Por qué las fuentes son asíncronas

Google Fonts se carga con `media="print"` y se aplica al terminar
(`onload="this.media='all'"`). Si no, una conexión lenta deja la pantalla en
negro y el loader **no podría mostrarse nunca**: una hoja de estilos externa
bloquea el primer pintado y la ejecución de los scripts.

Por lo mismo, `astro.config.mjs` usa `inlineStylesheets: 'always'` para que el
CSS del proyecto no se pida por red.

## SEO

Todo el metadato está centralizado en `src/components/Seo.astro`, que se
inyecta desde `Layout.astro`. Así todas las páginas lo heredan y solo se
personaliza lo que cambia.

### ⚠️ Antes de publicar: cambia el dominio

El dominio canónico está en **dos** sitios y debe ser el tuyo:

| Archivo | Dónde |
| :------ | :---- |
| `astro.config.mjs` | `site: 'https://sistemteach.dev'` |
| `public/robots.txt` | `Sitemap: https://sistemteach.dev/sitemap.xml` |

De ahí salen las URL absolutas del sitemap, los `canonical`, Open Graph y los
datos estructurados. Si los cambias solo en uno, el sitemap y el `robots.txt`
apuntarán a un dominio distinto al de los canonical.

### Qué incluye

| Pieza | Dónde | Qué hace |
| :----- | :---- | :------- |
| `robots.txt` | `public/robots.txt` | Permite todo y declara el sitemap |
| `sitemap.xml` | `src/pages/sitemap.xml.ts` | Se genera en build con las rutas y prioridades |
| `rss.xml` | `src/pages/rss.xml.ts` | Feed con los proyectos publicados |
| Metadatos | `src/components/Seo.astro` | Canonical, robots, Open Graph, Twitter Card |
| Datos estructurados | `src/components/Seo.astro` | JSON-LD en un `@graph` |
| Imagen OG | `public/og-image.jpg` | 1200×630, se ve al compartir en redes |
| 404 | `src/pages/404.astro` | Página propia con `noindex` (evita los soft-404) |

### Datos estructurados

| Página | Tipos de schema.org |
| :----- | :------------------ |
| Todas | `Organization`, `WebSite`, `WebPage` |
| `/proyectos` | + `BreadcrumbList`, `ItemList` (cada proyecto como `CreativeWork`) |

El `Organization` incluye el catálogo de servicios (`hasOfferCatalog`), así que
Google puede mostrar los servicios con sus precios… si algún día los añades.

Si añades una página nueva, no olvides meterla en `PAGES` dentro de
`src/pages/sitemap.xml.ts`.

### Comprobado

Títulos de 49 y 61 caracteres, descripciones de 152 y 151, un solo `<h1>` por
página, jerarquía de encabezados correcta, todas las imágenes con `alt`,
ningún enlace sin texto y JSON-LD que parsea sin errores.

---

## Comandos

| Comando           | Acción                                          |
| :---------------- | :---------------------------------------------- |
| `npm install`     | Instala dependencias                             |
| `npm run dev`     | Servidor de desarrollo en `localhost:4321`       |
| `npm run build`   | Compila el sitio estático en `./dist/`          |
| `npm run preview` | Previsualiza la compilación                      |

El servidor de desarrollo se gestiona con `astro dev --background`,
`astro dev stop`, `astro dev status` y `astro dev logs`.
