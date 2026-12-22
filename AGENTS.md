# Portafolio Profesional — dmvillam.github.io

Portafolio personal estático en español de Diego Malavé, desarrollador backend (PHP/Laravel, APIs REST, MySQL, soluciones asistidas por IA). Su objetivo es presentar el perfil profesional a reclutadores y clientes potenciales. Está publicado online en https://dmvillam.github.io mediante GitHub Pages, que construye el sitio con Jekyll; cada push a `main` actualiza producción automáticamente.

## Stack
- Generador: Jekyll (Liquid, `_data`, `_includes`, `_layouts`) con las funciones estándar soportadas por GitHub Pages, sin plugins personalizados
- Lenguaje: HTML + CSS + JavaScript vanilla (sin TypeScript)
- Estilos: Tailwind CSS por CDN (`https://cdn.tailwindcss.com`) con configuración de tema en `_includes/tailwind-config.html`; hojas propias en `assets/css/main.css`
- Fuentes e iconos: Google Fonts (Space Grotesk, Geist, Geist Mono) y Material Symbols Outlined, también por CDN
- Base de datos: no aplica — todo el contenido vive en archivos YAML de `_data/`
- Tests: no hay suite de tests; la validación es revisión visual en el navegador (escritorio y móvil)

## Comandos
- `bundle install` — instala Jekyll/github-pages en local (requiere Ruby; no viene instalado en el entorno Windows actual)
- `bundle exec jekyll serve` — servidor local en http://localhost:4000
- `git add <archivos> && git commit -m "<mensaje>" && git push` — publica los cambios en producción (https://dmvillam.github.io)
- _(sin lint configurado)_ — revisión manual siguiendo las convenciones de abajo
- _(sin build propio)_ — GitHub Pages ejecuta Jekyll al hacer push; no hay bundler de JS ni paso de compilación local

## Estructura del proyecto
- `_config.yml` — configuración del sitio, metadatos y lista `exclude` de archivos internos que no deben publicarse
- `Gemfile` — dependencia `github-pages` para previsualizar en local
- `index.html` — front matter + `{% include %}` de las cuatro secciones
- `_data/` — contenido editable en YAML:
  - `sitio.yml` — nombre, rol, dominio, copyright
  - `navegacion.yml` — enlaces del menú y CTA "Contactar"
  - `perfil.yml` — hero: badge, título, intro, CTAs, stack y tarjeta técnica
  - `formaciones.yml` — encabezado y tarjetas de formación
  - `proyectos.yml` — encabezado, proyecto destacado y proyectos secundarios
  - `contacto.yml` — encabezado, redes, textos del formulario y footer
- `_layouts/default.html` — esqueleto HTML (`<head>`, header, `<main>`, scripts)
- `_includes/` — estructura y renderizado Liquid:
  - `head.html` — meta, Tailwind CDN, fuentes, CSS
  - `tailwind-config.html` — tokens del tema Tailwind
  - `header.html` — navegación sticky
  - `hero.html`, `formaciones.html`, `proyectos.html`, `contacto.html` — secciones
  - `scripts.html` — carga de `assets/js/main.js`
- `assets/foto.png` — fotografía de perfil (antes embebida en base64 en el HTML)
- `assets/css/main.css` — estilos propios de iconos y animaciones reveal
- `assets/js/main.js` — animaciones con `IntersectionObserver` y comportamiento del formulario
- `opencode.json` — configuración local de OpenCode (contiene una API key; **excluido del build**)
- `AGENTS_SAMPLE.md` / `MEMORY_SAMPLE.md` — documentos de ejemplo; no son guía de este proyecto
- `AGENTS.md` — este archivo: guía operativa del proyecto
- `MEMORY.md` — memoria del proyecto entre sesiones

## Arquitectura

El sitio es una única página ensamblada por Jekyll:

1. `index.html` declara `layout: default` e incluye `hero`, `formaciones`, `proyectos` y `contacto`.
2. `_layouts/default.html` envuelve el contenido con `head.html`, `header.html` y `scripts.html`.
3. Cada sección en `_includes/` recorre su archivo correspondiente de `site.data.*` con Liquid; los textos, tarjetas, chips y enlaces salen de `_data/*.yml`.

Secciones y anclas: `#quien-soy`, `#formaciones`, `#proyectos`, `#contacto`.

Comportamiento JS (`assets/js/main.js`):
- Reveal al entrar en viewport: observa `[data-reveal]` (`right` o `up`), aplica `data-reveal-delay` en ms como `--reveal-delay`, añade `.is-visible` una sola vez y respeta `prefers-reduced-motion`. Los retardos escalonados se calculan en Liquid con `forloop.index0` (chips del stack, formaciones y proyectos).
- Anclas internas (`a[href^="#"]`): un listener global hace `preventDefault()` y desplaza con `scrollIntoView` (suave salvo `prefers-reduced-motion`), sin añadir el `#seccion` a la URL. Ignora clics con modificadores, `target` externo, `download` o destinos inexistentes.
- Formulario `#contact-form-desktop`: envía a Web3Forms (API JSON `https://api.web3forms.com/submit`). La access key y los textos de estado viven en `_data/contacto.yml`; la clave es pública por diseño (Web3Forms la expone en el HTML). Incluye honeypot `botcheck`; el JS desactiva el botón durante el envío, muestra éxito/error y hace `reset()`. Sin JS, el `action`/`method` del form hace POST nativo a Web3Forms.

Las utilidades de Tailwind usan tokens personalizados (`light-*` / `dark-*`, radios, espaciados `gutter-*`, `section-*`, `page-margin`, escalas tipográficas) definidos en `_includes/tailwind-config.html`. Los elementos llevan atributos `data-component-id`, `data-component-type`, `data-component-variant` y `data-design-text-token` que documentan el sistema de diseño; consérvalos al editar.

## Convenciones
- Todo el texto visible va en español, con tono profesional y directo, orientado a reclutadores.
- Para cambiar contenido, edita `_data/*.yml`; para cambiar estructura/markup, edita `_includes/` o `_layouts/`. No vuelvas a incrustar textos en las plantillas.
- En YAML, entrecomilla valores que contengan `:`, `#` o empiecen por caracteres especiales; cuida la indentación.
- No inventes datos profesionales (experiencia, empresas, tecnologías, métricas, títulos). Confirma con el usuario cualquier corrección de información.
- Mantén la coherencia visual con el sistema de diseño existente: usa las utilidades y tokens del tema Tailwind en lugar de estilos ad-hoc cuando sea posible.
- El diseño es responsive: móvil por defecto, mejoras con `md:` / `lg:`. Verifica ambos tamaños al cambiar layout.
- Enlaces externos con `target="_blank" rel="noopener noreferrer"`.
- No alteres `assets/foto.png` salvo que se pida cambiar la foto.
- Mensajes de commit breves y descriptivos. Recuerda que hacer push a `main` publica en producción de inmediato.

## Estilo visual
Sistema de diseño Material-like con tema claro dominante y bandas oscuras de contraste:
- Secciones claras: fondos `light-surface` (#F6F5FF) y `light-surface-container-low`, texto `light-on-surface` (#2D2E36), primario carmesí `light-primary` (#AF213B), secundario cian `light-secondary` (#006576), terciario violeta `light-tertiary` (#6B46AE).
- Secciones oscuras (tarjeta destacada, proyecto featured y contacto): fondos `dark-surface` / `dark-surface-container` (#0C0E15 / #171922), texto `dark-on-surface`, acentos `dark-primary` (#FF8C94) y `dark-secondary` (#53DDFC).
- Tipografías: Space Grotesk para display/headline/title, Geist para body/label, Geist Mono para etiquetas técnicas y chips.
- Layout centrado con `max-w-[1200px]`, márgenes `px-page-margin`, secciones con `py-section-mobile lg:py-section-desktop`, tarjetas con bordes `border-light-outline-variant` y radios `rounded-md`.
- Iconografía: Material Symbols Outlined vía ligaduras (`bolt`, `arrow_downward`, `code`, `lock`, `arrow_outward`, `mail`, `send`).
- Header sticky con navegación por anclas; transiciones cortas (`duration-state-change`, `ease-state-change`).
- Animaciones de entrada suaves definidas en `assets/css/main.css` + `assets/js/main.js`.

## No hagas
- No añadas plugins de Jekyll fuera de los soportados por GitHub Pages, ni frameworks, bundlers, backend o dependencias JS sin acordarlo antes.
- No inventes ni exageres información profesional ni proyectos.
- No conectes el formulario a servicios externos sin decisión explícita del usuario.
- No publiques archivos internos ni secretos: mantén `opencode.json`, `AGENTS*.md`, `MEMORY*.md`, `Gemfile*` en `exclude` de `_config.yml` (y no subas claves nuevas).
- No subas archivos temporales, `.DS_Store` ni respaldos.
- No hagas push de cambios experimentales sin revisión del usuario: el push a `main` es despliegue directo.

## Flujo de trabajo
- El foco habitual es optimizar la interfaz visual y, cuando amerite, corregir detalles de la información del perfil.
- Antes de una tarea no trivial, propón un plan breve y espera el OK.
- Una tarea a la vez; al terminar, resume qué cambiaste y cómo verificarlo visualmente para que el usuario lo revise.
- Si no estás seguro al 80%, pregunta. No inventes.
- Mantén `MEMORY.md` actualizado (máx. ~50 líneas) cuando cambien estado, decisiones o aprendizajes relevantes.
