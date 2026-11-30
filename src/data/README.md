# Editar el contenido de la web

Todo el texto y los datos visibles de la página viven en **`site.json`**.
No hace falta tocar componentes ni clases CSS para cambiar el contenido:
edita el JSON, guarda y la página se actualiza al instante en `npm run dev`.

---

## Estructura

| Clave | Qué controla |
| --- | --- |
| `brand` | Nombre, sigla del logo (`logoMark`) y eslogan |
| `seo` | `<title>` y la meta descripción de la página |
| `nav` | Enlaces del menú, texto del botón y etiquetas del menú móvil |
| `hero` | Todo el bloque de inicio: badge, título, subtítulos, CTAs, panel de código y etiquetas flotantes |
| `marquee` | La cinta de logos/tecnologías que se desplaza |
| `services` | La sección **"Qué hacemos"**: título, descripción y la lista de tarjetas |
| `projects` | La página **/proyectos**: cabecera y la lista de proyectos |
| `tools` | La página **/herramientas**: cabecera y el catálogo de herramientas gratuitas |
| `team` | La página **/equipo**: cabecera y las fichas de cada desarrollador |
| `stats` | Los cuatro contadores con su número, sufijo (`+`, `%`…) y etiqueta |
| `process` | La sección **"Proceso"**: los cuatro pasos numerados |
| `contact` | Bloque de contacto: email, WhatsApp, ubicación y redes sociales |
| `footer` | Texto del pie, enlaces, copyright y la nota "Construido con…" |

---

## Añadir un servicio nuevo

Añade un objeto más a `services.items`:

```json
{
  "icon": "palette",
  "title": "Identidad visual",
  "description": "Marca, tipografías y sistema visual para que todo tu producto se vea igual.",
  "tags": ["Branding", "Figma"]
}
```

### Iconos disponibles

Usa cualquiera de estos valores en el campo `icon`:

`layout` · `code` · `phone` · `workflow` · `plug` · `shield` · `chart` ·
`palette` · `rocket` · `sparkles` · `terminal` · `mail` · `pin` · `arrow` · `check`

Para añadir uno nuevo, edita el objeto `icons` en `src/components/Icon.astro`.

---

## Añadir un proyecto nuevo

La página `/proyectos` se construye con `projects.items`. El **primer** proyecto
de la lista aparece como destacado (grande, con imagen y detalle completo);
los siguientes salen en la rejilla de abajo.

```json
{
  "title": "Nombre del proyecto",
  "category": "Tienda online",
  "year": "2026",
  "url": "https://tu-sitio.com/",
  "domain": "tu-sitio.com",
  "image": "/proyectos/mi-proyecto.jpg",
  "summary": "Una frase corta para la tarjeta.",
  "description": "El párrafo largo del proyecto destacado.",
  "tags": ["Astro", "E-commerce"],
  "deliverables": ["Diseño UI/UX", "Catálogo", "SEO"]
}
```

### La imagen

Las capturas se guardan en `public/proyectos/`. En el JSON solo va la ruta
(`/proyectos/archivo.jpg`), no la URL completa.

Para sacar una captura nueva de un sitio ya publicado:

```sh
npm run dev            # en otra terminal
# abre la web en el navegador, captura y guarda en public/proyectos/
```

Conviene usar un **JPG** en lugar de PNG (un PNG de pantalla completa puede
pesar varios MB). Un JPG de calidad 80-85 suele quedarse por debajo de los
150 KB.

---

## Ajustar el título del hero

- `titleTop` → la primera línea (se muestra letra a letra al entrar).
- `typedWords` → la lista de frases que se escriben y borran en bucle.
- `titleBottom` → la última línea, con efecto glitch.

> Las líneas del hero se renderizan en una sola línea: evita poner textos muy
> largos en `titleTop` y `titleBottom`.

---

## El panel de código del hero

`hero.codePanel.lines` es una lista de cadenas: cada elemento es una línea.
El resaltado de sintaxis es automático (comentarios, cadenas, palabras clave
y números), así que solo escribe el código:

```json
"lines": [
  "// este texto sale en gris",
  "const hola = 'esto sale en verde';"
]
```

---

## Añadir una herramienta gratuita

La página `/herramientas` se construye con `tools.items`.

```json
{
  "name": "Cutlinks",
  "tag": "TypeScript",
  "image": "/herramientas/cutlinks.webp",
  "description": "Acortador de enlaces gratuito...",
  "url": "https://cutlinks.vercel.app/",
  "codeUrl": "",
  "cta": "Abrir",
  "badges": ["Gratis", "Sin registro"],
  "available": true
}
```

| Campo | Para qué sirve |
| :---- | :------------- |
| `url` | Enlace principal. Si va vacío, la tarjeta muestra "Disponible muy pronto" |
| `codeUrl` | Enlace al repositorio. Si va vacío, no sale el botón "Código" |
| `cta` | Texto del botón: "Abrir", "Descargar", "Jugar"… |
| `available` | `false` cambia el botón por la etiqueta "Disponible muy pronto" |
| `image` | Captura en `public/herramientas/` |

Las capturas van en `public/herramientas/`. WebP pesa la mitad que un PNG y
esta web ya los usa: `cutlinks.webp` (32 KB), `Hestia.webp` (21 KB) y
`pizzaSurvave.webp` (17 KB).

---

## Editar el equipo

La página `/equipo` se construye con `team.members`. Cada persona tiene su
ficha:

```json
{
  "name": "Juan Esteban Torres",
  "initials": "JT",
  "role": "Fullstack · Backend",
  "location": "Antioquia, Colombia",
  "bio": "Técnico en desarrollo de software fullstack...",
  "stack": ["Python", "TypeScript", "Astro"],
  "web": "https://www.ibarguen-dev.com/",
  "github": "https://github.com/ibarguen-dev",
  "linkedin": "https://www.linkedin.com/in/ibarguen-dev/",
  "email": "jt158161@gmail.com",
  "available": true
}
```

| Campo | Para qué sirve |
| :---- | :------------- |
| `initials` | Monograma verde de la ficha (dos letras) |
| `available` | `true` muestra el distintivo "Disponible para trabajar" |
| `stack` | Etiquetas de tecnologías. Si va vacío, no se muestran |
| `web` / `github` / `linkedin` / `email` | Enlaces de la ficha. Si uno va vacío, no aparece |

Los enlaces vacíos **se ocultan solos**, así que no hace falta borrar nada
mientras completas la ficha de Pablo.

---

## Contacto

`contact.email` se usa para el enlace `mailto:` y `contact.whatsappUrl` para
el enlace de WhatsApp (debe ser un enlace completo, por ejemplo
`https://wa.me/34600000000`).

---

## Aviso

`site.json` es un JSON estricto: no admits comentarios (`//`) ni comas
finales. Si el JSON queda mal formado, el sitio no compila y Astro te
muestra el error exacto en la consola.
