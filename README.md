# Johan.Dev — Portfolio Web

> 🇪🇸 [Español](#-español) · 🇬🇧 [English](#-english)

---

## 🇪🇸 Español

### Descripción

**Johan.Dev** es un sitio web de portafolio personal desarrollado con Vue 3.
Presenta proyectos destacados, trayectoria profesional, cursos y certificaciones,
y una sección de contacto. La interfaz es completamente **bilingüe (Español / Inglés)**
y cuenta con **modo claro y oscuro**, ambos conmutables desde la barra de navegación.

### Características

- 🌗 **Modo claro / oscuro** — activa el esquema oscuro de PrimeVue con la clase `dark` en `<html>` y recuerda tu preferencia (`localStorage`).
- 🌐 **Internacionalización (i18n)** — interfaz y contenido en Español e Inglés, con cambio instantáneo y persistente.
- 🗂️ **Datos centralizados** — proyectos, trayectoria, certificaciones y redes viven en un único JSON con campos bilingües.
- ✉️ **Formulario de contacto** — envía los mensajes a [Formspree](https://formspree.io) o, si no está configurado, abre el cliente de correo.
- 🔎 **SEO** — `<html lang>`, título y metas Open Graph / Twitter siguen al idioma activo; canonical, `og:url` y `sitemap.xml` se generan cuando se define el dominio.
- 🧩 **Componentes de PrimeVue** — barra de herramientas, botones, tarjetas e iconos consistentes.
- 🎨 **Estilos con Tailwind CSS** — diseño rápido mediante clases utilitarias.
- ⚡ **Vite** — arranque y recarga en caliente muy veloces.
- 🐳 **Docker** — imagen de producción servida con nginx.

### Stack tecnológico

| Herramienta                                                                                      | Uso                                                   |
| ------------------------------------------------------------------------------------------------ | ----------------------------------------------------- |
| [Vue 3](https://vuejs.org/)                                                                      | Framework de UI (Composition API, `<script setup>`)   |
| [Vite 8](https://vite.dev/)                                                                      | Bundler y servidor de desarrollo                      |
| [PrimeVue 4](https://primevue.org/) + [`@primeuix/themes`](https://primevue.org/theming/styled/) | Librería de componentes (preset Lara)                 |
| [PrimeIcons](https://primevue.org/icons/)                                                        | Iconografía                                           |
| [Tailwind CSS 4](https://tailwindcss.com/)                                                       | Estilos utilitarios                                   |
| [vue-i18n 11](https://vue-i18n.intlify.dev/)                                                     | Internacionalización ES / EN                          |
| [Vitest](https://vitest.dev/) + [@vue/test-utils](https://test-utils.vuejs.org/)                 | Pruebas unitarias y de componentes (entorno jsdom)    |
| [ESLint](https://eslint.org/) + [Prettier](https://prettier.io/)                                 | Análisis estático y formato de código                 |
| [Docker](https://www.docker.com/) + [nginx](https://nginx.org/)                                  | Build multi-etapa (Node → nginx) para servir el sitio |
| [pnpm](https://pnpm.io/)                                                                         | Gestor de paquetes (el único usado; lockfile de pnpm) |

### Estructura del proyecto

```
mi-web/
├── public/
│   └── johan-dev-logo.png           # Logo de marca (favicon, toolbar y og:image)
├── src/
│   ├── assets/
│   │   └── images/                  # Imágenes (banner)
│   ├── components/
│   │   ├── __tests__/               # Pruebas de MyContactForm
│   │   ├── MyToolbar.vue                # Barra de navegación: secciones, idioma y tema
│   │   ├── MyPresentation.vue           # Presentación / hero
│   │   ├── MyProjects.vue               # Proyectos destacados
│   │   ├── MyJourney.vue                # Trayectoria (timeline)
│   │   ├── MyCoursesCertifications.vue  # Cursos y certificaciones (con filtro por institución)
│   │   ├── MyContactForm.vue            # Contacto: redes + formulario
│   │   └── MyFooter.vue                 # Pie de página
│   ├── composables/
│   │   ├── __tests__/               # Pruebas de usePortfolio y useSeo
│   │   ├── usePortfolio.js          # Lee portfolio.json y resuelve los campos según el idioma
│   │   └── useSeo.js                # Sincroniza <html lang>, <title> y metas con el idioma
│   ├── data/
│   │   └── portfolio.json           # Única fuente de datos (campos bilingües {es, en})
│   ├── locales/
│   │   ├── __tests__/               # Prueba de integridad de los locales
│   │   ├── es.json                  # Textos de interfaz en español
│   │   └── en.json                  # Textos de interfaz en inglés
│   ├── App.vue
│   ├── main.js                      # Registro de Vue, PrimeVue (Lara + modo oscuro) e i18n
│   ├── i18n.js                      # Configuración de vue-i18n (carga src/locales/*.json)
│   └── style.css                    # Capas CSS + Tailwind
├── index.html                       # Metas base de SEO / Open Graph
├── seo.plugin.js                    # Plugin de Vite: canonical, og:url, robots.txt y sitemap.xml
├── vite.config.js
├── vitest.config.js                 # Configuración de pruebas (jsdom)
├── eslint.config.js
├── .env.example                     # Plantilla de variables de entorno
├── Dockerfile                       # Build multi-etapa: Node (pnpm build) → nginx
├── Makefile                         # Atajos de Docker
└── package.json
```

`robots.txt` y `sitemap.xml` no están en el repositorio: los genera `seo.plugin.js` durante el build (en `pnpm dev`, `robots.txt` se sirve desde el propio plugin).

### Requisitos

- Node.js `^22.18.0` o `>=24.12.0`
- pnpm (versión fijada en `packageManager` de `package.json`; se puede activar con `corepack enable`)
- Docker y `make` (opcional, solo para la imagen de producción)

### Instalación y uso

```sh
# 1. Instalar dependencias
pnpm install

# 2. (Opcional) Configurar variables de entorno
cp .env.example .env

# 3. Servidor de desarrollo (recarga en caliente)
pnpm dev

# 4. Compilar para producción (genera dist/)
pnpm build

# 5. Previsualizar el build de producción
pnpm preview
```

### Comandos

| Comando             | Qué hace                                                 |
| ------------------- | -------------------------------------------------------- |
| `pnpm install`      | Instala las dependencias                                 |
| `pnpm dev`          | Servidor de desarrollo de Vite                           |
| `pnpm build`        | Build de producción en `dist/`                           |
| `pnpm preview`      | Sirve localmente el contenido de `dist/`                 |
| `pnpm lint`         | Ejecuta ESLint sobre el proyecto                         |
| `pnpm lint:fix`     | ESLint corrigiendo automáticamente lo que pueda          |
| `pnpm format`       | Formatea el proyecto con Prettier                        |
| `pnpm format:check` | Comprueba el formato con Prettier sin modificar archivos |
| `pnpm test`         | Ejecuta las pruebas una vez (`vitest run`)               |
| `pnpm test:watch`   | Ejecuta las pruebas en modo observador (`vitest`)        |

**Docker (Makefile)** — la imagen se etiqueta como `mi-web:1.0.0` y el contenedor se llama `mi-web`:

| Objetivo     | Qué hace                                                                                     |
| ------------ | -------------------------------------------------------------------------------------------- |
| `make image` | `docker build` pasando `VITE_FORMSPREE_ENDPOINT` y `VITE_SITE_URL` como `--build-arg`        |
| `make run`   | Crea y arranca el contenedor `mi-web` en segundo plano, publicando el puerto `80:80`         |
| `make rmc`   | Detiene y elimina el contenedor `mi-web` (ignora errores si no existe)                       |
| `make rmi`   | Elimina la imagen `mi-web:1.0.0` (ignora errores si no existe)                               |
| `make start` | Arranca de nuevo un contenedor `mi-web` ya existente                                         |
| `make ship`  | Ejecuta en orden `rmc`, `rmi`, `image` y `run` (reconstruye y vuelve a desplegar desde cero) |

Ejemplo: `make ship VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/<id> VITE_SITE_URL=https://example.com`.

### Variables de entorno

| Variable                  | Por defecto | Qué hace                                                                  | Si está vacía                                                                             |
| ------------------------- | ----------- | ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `VITE_FORMSPREE_ENDPOINT` | _(vacía)_   | Endpoint de Formspree al que el formulario de contacto envía los mensajes | El formulario abre el cliente de correo (`mailto:`) con el correo de `portfolio.json`     |
| `VITE_SITE_URL`           | _(vacía)_   | URL pública del sitio, sin barra final (ej. `https://example.com`)        | No se generan canonical, `og:url` ni `sitemap.xml`; `robots.txt` se genera sin `Sitemap:` |

Cómo definirlas:

- **En local**: copia `.env.example` a `.env` y rellena los valores. `.env` está ignorado por Git.
- **En Docker**: pásalas como build-arg, por ejemplo
  `make image VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/<id> VITE_SITE_URL=https://example.com`.
  Las variables de entorno del proceso tienen prioridad sobre `.env`, así que en la imagen cuenta el valor del build-arg.

> ⚠️ Las variables `VITE_*` se **incrustan en el bundle durante el build**: cambiarlas requiere volver a construir (`pnpm build` o `make image`), y su valor queda visible para cualquiera que descargue el sitio. **No pongas secretos** en ellas. El endpoint de Formspree es público por diseño, así que no es un problema.

### Formulario de contacto con Formspree

1. Crea una cuenta en [https://formspree.io](https://formspree.io) y un formulario nuevo.
2. Copia su endpoint, que tiene la forma `https://formspree.io/f/<id>`.
3. Ponlo en `VITE_FORMSPREE_ENDPOINT` (en `.env` o como build-arg de Docker) y **vuelve a construir** el sitio.
4. Revisa en el panel de Formspree:
   - el correo de destino al que llegan los envíos;
   - restringir el formulario al dominio del sitio cuando lo tengas;
   - los límites de envíos de tu plan.
5. Pruébalo: `pnpm build && pnpm preview`, envía un mensaje desde la sección de contacto y comprueba que llega a tu correo o aparece en el panel de Formspree.

Qué envía `MyContactForm.vue`:

- Una petición `POST` al endpoint con cuerpo JSON `{ "name", "email", "message" }` (cabeceras `Content-Type` y `Accept: application/json`). Muestra "enviando", éxito (y limpia los campos) o error según la respuesta.
- El campo oculto `empresa` es un **honeypot** anti-spam: se comprueba en el navegador y, si viene relleno, no se envía nada. Nunca forma parte del cuerpo enviado.
- **Sin endpoint**, el formulario no hace la petición: abre el cliente de correo (`mailto:`) dirigido al correo definido en `src/data/portfolio.json`, con el asunto traducido y el mensaje, nombre y correo en el cuerpo.

### SEO y dominio

`useSeo.js` mantiene `<html lang>`, `<title>` y las metas `description`, Open Graph y Twitter sincronizadas con el idioma activo (textos en la clave `meta` de los locales). Lo que depende del dominio lo resuelve `seo.plugin.js` a partir de `VITE_SITE_URL`:

- **Vacía**: `index.html` queda igual (sin canonical ni `og:url`), no se genera `sitemap.xml` y `robots.txt` no incluye la línea `Sitemap:`.
- **Definida**: se añaden `<link rel="canonical">`, `og:url` y `twitter:image` (URL absoluta), `og:image` pasa a ser una URL absoluta, se genera `sitemap.xml` y `robots.txt` incluye `Sitemap: <url>/sitemap.xml`.
- **Inválida** (no es `http(s)`, o lleva query, hash o credenciales): el build falla con un mensaje explicando el problema. La barra final se elimina automáticamente.

### Cómo funcionan las funciones clave

**Modo oscuro** — PrimeVue se registra en `src/main.js` con el preset Lara y `darkModeSelector: '.dark'`. El botón de tema de `MyToolbar.vue` añade o quita la clase `dark` en `<html>` y guarda la preferencia en `localStorage` (clave `darkMode`, valor `1` / `0`); al cargar la página se vuelve a aplicar. Las capas CSS (`cssLayer`) están ordenadas para que Tailwind pueda sobrescribir los estilos de PrimeVue.

**Idioma** — `vue-i18n` mantiene un `locale` reactivo (por defecto `es`). Hay dos fuentes de texto:

- **Textos de interfaz** (menú, botones, títulos, formulario, metas): `src/locales/es.json` y `src/locales/en.json`, leídos con `$t("clave")`.
- **Contenido** (perfil, proyectos, trayectoria, certificaciones, redes): `src/data/portfolio.json`. Los campos traducibles son objetos `{ "es": "…", "en": "…" }`; `usePortfolio()` devuelve el valor del idioma activo (si falta el inglés usa el español) y deja igual los campos que no son bilingües.

El botón de idioma alterna entre `es` y `en` y guarda la elección en `localStorage` (clave `locale`).

> 💡 En los mensajes de vue-i18n los caracteres `@` y `|` son sintaxis (mensajes enlazados y plurales). Para mostrarlos literalmente escríbelos como `{'@'}` y `{'|'}` (por ejemplo `usuario{'@'}gmail.com`). La prueba de integridad de `pnpm test` detecta si alguno queda sin escapar.

### Despliegue en GitHub Pages

El sitio se publica en **https://johancg04.github.io/** con el workflow `.github/workflows/deploy.yml`:

- En cada push a `main` ejecuta `pnpm lint`, `pnpm format:check` y `pnpm test`, construye con `VITE_SITE_URL=https://johancg04.github.io` y publica `dist/`. Si una verificación falla, no se publica.
- En los pull requests solo verifica y construye (no publica).
- `VITE_FORMSPREE_ENDPOINT` se toma de la variable del repositorio del mismo nombre (_Settings → Secrets and variables → Actions → Variables_); si no existe, el formulario usa `mailto:`.
- También se puede lanzar a mano desde la pestaña _Actions_ (_Run workflow_).

### Pruebas

`pnpm test` ejecuta Vitest (jsdom) sobre `src/**/__tests__/**/*.test.js`: comprueba que `es.json` y `en.json` tienen las mismas claves y que todas compilan y se traducen sin errores, la resolución bilingüe de `usePortfolio`, la sincronización de metas de `useSeo` y los estados del formulario de contacto (envío a Formspree, error, honeypot y `mailto:`).

---

## 🇬🇧 English

### Overview

**Johan.Dev** is a personal portfolio website built with Vue 3.
It showcases featured projects, professional experience, courses and certifications,
and a contact section. The interface is fully **bilingual (Spanish / English)** and
supports **light and dark mode**, both toggled from the navigation bar.

### Features

- 🌗 **Light / dark mode** — enables PrimeVue's dark scheme with the `dark` class on `<html>` and remembers your choice (`localStorage`).
- 🌐 **Internationalization (i18n)** — UI and content in Spanish and English, switched instantly and persisted.
- 🗂️ **Centralized data** — projects, experience, certifications and social links live in a single JSON file with bilingual fields.
- ✉️ **Contact form** — sends messages to [Formspree](https://formspree.io) or, when not configured, opens the mail client.
- 🔎 **SEO** — `<html lang>`, title and Open Graph / Twitter meta tags follow the active language; canonical, `og:url` and `sitemap.xml` are generated once the domain is set.
- 🧩 **PrimeVue components** — consistent toolbar, buttons, cards and icons.
- 🎨 **Tailwind CSS styling** — fast design via utility classes.
- ⚡ **Vite** — very fast startup and hot reload.
- 🐳 **Docker** — production image served by nginx.

### Tech stack

| Tool                                                                                             | Purpose                                            |
| ------------------------------------------------------------------------------------------------ | -------------------------------------------------- |
| [Vue 3](https://vuejs.org/)                                                                      | UI framework (Composition API, `<script setup>`)   |
| [Vite 8](https://vite.dev/)                                                                      | Bundler and dev server                             |
| [PrimeVue 4](https://primevue.org/) + [`@primeuix/themes`](https://primevue.org/theming/styled/) | Component library (Lara preset)                    |
| [PrimeIcons](https://primevue.org/icons/)                                                        | Iconography                                        |
| [Tailwind CSS 4](https://tailwindcss.com/)                                                       | Utility-first styling                              |
| [vue-i18n 11](https://vue-i18n.intlify.dev/)                                                     | ES / EN internationalization                       |
| [Vitest](https://vitest.dev/) + [@vue/test-utils](https://test-utils.vuejs.org/)                 | Unit and component tests (jsdom environment)       |
| [ESLint](https://eslint.org/) + [Prettier](https://prettier.io/)                                 | Linting and code formatting                        |
| [Docker](https://www.docker.com/) + [nginx](https://nginx.org/)                                  | Multi-stage build (Node → nginx) to serve the site |
| [pnpm](https://pnpm.io/)                                                                         | Package manager (the only one used; pnpm lockfile) |

### Project structure

```
mi-web/
├── public/
│   └── johan-dev-logo.png           # Brand logo (favicon, toolbar and og:image)
├── src/
│   ├── assets/
│   │   └── images/                  # Images (banner)
│   ├── components/
│   │   ├── __tests__/               # MyContactForm tests
│   │   ├── MyToolbar.vue                # Navigation bar: sections, language and theme
│   │   ├── MyPresentation.vue           # Hero / intro
│   │   ├── MyProjects.vue               # Featured projects
│   │   ├── MyJourney.vue                # Experience (timeline)
│   │   ├── MyCoursesCertifications.vue  # Courses and certifications (filter by institution)
│   │   ├── MyContactForm.vue            # Contact: social links + form
│   │   └── MyFooter.vue                 # Footer
│   ├── composables/
│   │   ├── __tests__/               # usePortfolio and useSeo tests
│   │   ├── usePortfolio.js          # Reads portfolio.json and resolves fields for the active language
│   │   └── useSeo.js                # Syncs <html lang>, <title> and meta tags with the language
│   ├── data/
│   │   └── portfolio.json           # Single source of data (bilingual {es, en} fields)
│   ├── locales/
│   │   ├── __tests__/               # Locale integrity test
│   │   ├── es.json                  # Spanish UI copy
│   │   └── en.json                  # English UI copy
│   ├── App.vue
│   ├── main.js                      # Vue, PrimeVue (Lara + dark mode) and i18n registration
│   ├── i18n.js                      # vue-i18n setup (loads src/locales/*.json)
│   └── style.css                    # CSS layers + Tailwind
├── index.html                       # Base SEO / Open Graph meta tags
├── seo.plugin.js                    # Vite plugin: canonical, og:url, robots.txt and sitemap.xml
├── vite.config.js
├── vitest.config.js                 # Test configuration (jsdom)
├── eslint.config.js
├── .env.example                     # Environment variables template
├── Dockerfile                       # Multi-stage build: Node (pnpm build) → nginx
├── Makefile                         # Docker shortcuts
└── package.json
```

`robots.txt` and `sitemap.xml` are not in the repository: `seo.plugin.js` generates them during the build (in `pnpm dev`, `robots.txt` is served by the plugin itself).

### Requirements

- Node.js `^22.18.0` or `>=24.12.0`
- pnpm (version pinned in the `packageManager` field of `package.json`; can be enabled with `corepack enable`)
- Docker and `make` (optional, only for the production image)

### Setup and usage

```sh
# 1. Install dependencies
pnpm install

# 2. (Optional) Configure environment variables
cp .env.example .env

# 3. Development server (hot reload)
pnpm dev

# 4. Build for production (outputs dist/)
pnpm build

# 5. Preview the production build
pnpm preview
```

### Commands

| Command             | What it does                                           |
| ------------------- | ------------------------------------------------------ |
| `pnpm install`      | Installs dependencies                                  |
| `pnpm dev`          | Vite development server                                |
| `pnpm build`        | Production build into `dist/`                          |
| `pnpm preview`      | Serves the contents of `dist/` locally                 |
| `pnpm lint`         | Runs ESLint on the project                             |
| `pnpm lint:fix`     | Runs ESLint and auto-fixes what it can                 |
| `pnpm format`       | Formats the project with Prettier                      |
| `pnpm format:check` | Checks formatting with Prettier without changing files |
| `pnpm test`         | Runs the tests once (`vitest run`)                     |
| `pnpm test:watch`   | Runs the tests in watch mode (`vitest`)                |

**Docker (Makefile)** — the image is tagged `mi-web:1.0.0` and the container is named `mi-web`:

| Target       | What it does                                                                          |
| ------------ | ------------------------------------------------------------------------------------- |
| `make image` | `docker build` passing `VITE_FORMSPREE_ENDPOINT` and `VITE_SITE_URL` as `--build-arg` |
| `make run`   | Creates and starts the `mi-web` container in the background, publishing port `80:80`  |
| `make rmc`   | Stops and removes the `mi-web` container (errors ignored if it does not exist)        |
| `make rmi`   | Removes the `mi-web:1.0.0` image (errors ignored if it does not exist)                |
| `make start` | Starts an existing `mi-web` container again                                           |
| `make ship`  | Runs `rmc`, `rmi`, `image` and `run` in order (rebuilds and redeploys from scratch)   |

Example: `make ship VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/<id> VITE_SITE_URL=https://example.com`.

### Environment variables

| Variable                  | Default   | What it does                                                         | When empty                                                                            |
| ------------------------- | --------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `VITE_FORMSPREE_ENDPOINT` | _(empty)_ | Formspree endpoint the contact form sends messages to                | The form opens the mail client (`mailto:`) addressed to the email in `portfolio.json` |
| `VITE_SITE_URL`           | _(empty)_ | Public site URL, without trailing slash (e.g. `https://example.com`) | No canonical, `og:url` or `sitemap.xml`; `robots.txt` is generated without `Sitemap:` |

How to set them:

- **Locally**: copy `.env.example` to `.env` and fill in the values. `.env` is ignored by Git.
- **In Docker**: pass them as build args, for example
  `make image VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/<id> VITE_SITE_URL=https://example.com`.
  Process environment variables take precedence over `.env`, so inside the image the build-arg value is what counts.

> ⚠️ `VITE_*` variables are **embedded in the bundle at build time**: changing them requires rebuilding (`pnpm build` or `make image`), and their value is visible to anyone who downloads the site. **Do not put secrets** in them. The Formspree endpoint is public by design, so that is fine.

### Contact form with Formspree

1. Create an account at [https://formspree.io](https://formspree.io) and a new form.
2. Copy its endpoint, which looks like `https://formspree.io/f/<id>`.
3. Put it in `VITE_FORMSPREE_ENDPOINT` (in `.env` or as a Docker build arg) and **rebuild** the site.
4. In the Formspree dashboard, review:
   - the destination email that receives submissions;
   - restricting the form to the site's domain once you have one;
   - your plan's submission limits.
5. Test it: `pnpm build && pnpm preview`, send a message from the contact section and check that it reaches your inbox or shows up in the Formspree dashboard.

What `MyContactForm.vue` sends:

- A `POST` request to the endpoint with a JSON body `{ "name", "email", "message" }` (`Content-Type` and `Accept: application/json` headers). It shows "sending", success (and clears the fields) or error depending on the response.
- The hidden `empresa` field is an anti-spam **honeypot**: it is checked in the browser and, if filled in, nothing is sent. It is never part of the request body.
- **Without an endpoint**, no request is made: the form opens the mail client (`mailto:`) addressed to the email defined in `src/data/portfolio.json`, with the translated subject and the message, name and email in the body.

### SEO and domain

`useSeo.js` keeps `<html lang>`, `<title>` and the `description`, Open Graph and Twitter meta tags in sync with the active language (copy under the `meta` key of the locales). Domain-dependent SEO is handled by `seo.plugin.js` from `VITE_SITE_URL`:

- **Empty**: `index.html` is left as is (no canonical or `og:url`), no `sitemap.xml` is generated and `robots.txt` has no `Sitemap:` line.
- **Set**: `<link rel="canonical">`, `og:url` and `twitter:image` (absolute URL) are added, `og:image` becomes an absolute URL, `sitemap.xml` is generated and `robots.txt` includes `Sitemap: <url>/sitemap.xml`.
- **Invalid** (not `http(s)`, or includes a query, hash or credentials): the build fails with a message explaining the problem. A trailing slash is removed automatically.

### How the key features work

**Dark mode** — PrimeVue is registered in `src/main.js` with the Lara preset and `darkModeSelector: '.dark'`. The theme button in `MyToolbar.vue` adds or removes the `dark` class on `<html>` and saves the preference to `localStorage` (key `darkMode`, value `1` / `0`); it is reapplied on page load. CSS layers (`cssLayer`) are ordered so Tailwind can override PrimeVue styles.

**Language** — `vue-i18n` keeps a reactive `locale` (default `es`). There are two sources of text:

- **UI copy** (menu, buttons, headings, form, meta tags): `src/locales/es.json` and `src/locales/en.json`, read with `$t("key")`.
- **Content** (profile, projects, experience, certifications, social links): `src/data/portfolio.json`. Translatable fields are `{ "es": "…", "en": "…" }` objects; `usePortfolio()` returns the value for the active language (falling back to Spanish if English is missing) and leaves non-bilingual fields unchanged.

The language button toggles between `es` and `en` and saves the choice to `localStorage` (key `locale`).

> 💡 In vue-i18n messages the `@` and `|` characters are syntax (linked messages and plurals). To display them literally, write them as `{'@'}` and `{'|'}` (e.g. `user{'@'}gmail.com`). The integrity test in `pnpm test` catches any left unescaped.

### Deployment to GitHub Pages

The site is published at **https://johancg04.github.io/** by the `.github/workflows/deploy.yml` workflow:

- On every push to `main` it runs `pnpm lint`, `pnpm format:check` and `pnpm test`, builds with `VITE_SITE_URL=https://johancg04.github.io` and publishes `dist/`. If a check fails, nothing is published.
- On pull requests it only checks and builds (no publishing).
- `VITE_FORMSPREE_ENDPOINT` comes from the repository variable of the same name (_Settings → Secrets and variables → Actions → Variables_); if it is not set, the form uses `mailto:`.
- It can also be run manually from the _Actions_ tab (_Run workflow_).

### Tests

`pnpm test` runs Vitest (jsdom) on `src/**/__tests__/**/*.test.js`: it checks that `es.json` and `en.json` have the same keys and that every message compiles and translates without errors, `usePortfolio`'s bilingual resolution, `useSeo`'s meta sync and the contact form states (Formspree submission, error, honeypot and `mailto:`).

---

_Hecho por / Made by **Johan** · Johan.Dev_
