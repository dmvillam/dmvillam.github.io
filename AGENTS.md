# Portafolio Profesional — dmvillam.github.io

Portafolio personal estático en español de Diego Malavé, desarrollador backend (PHP/Laravel, APIs REST, MySQL, soluciones asistidas por IA). Su objetivo es presentar el perfil profesional a reclutadores y clientes potenciales. Está publicado online en https://dmvillam.github.io mediante GitHub Pages; cada commit con push a `main` actualiza el sitio automáticamente.

## Stack
- Lenguaje: HTML + CSS + JavaScript vanilla (sin TypeScript)
- Framework / runtime: ninguno propio — Tailwind CSS cargado por CDN (`https://cdn.tailwindcss.com`) con configuración de tema inline en `<script id="tailwind-config">`
- Fuentes e iconos: Google Fonts (Space Grotesk, Geist, Geist Mono) y Material Symbols Outlined, también por CDN
- Base de datos: no aplica — todo el contenido es estático en `index.html`
- Tests: no hay suite de tests; la validación es revisión visual en el navegador (escritorio y móvil)

## Comandos
- `start index.html` — abre el sitio directamente en el navegador (Windows); también funciona con doble clic
- `python3 -m http.server 8765` (o `py -m http.server 8765`) — servidor local en http://localhost:8765 si se necesita probar con HTTP
- `git add <archivos> && git commit -m "<mensaje>" && git push` — publica los cambios en producción (https://dmvillam.github.io)
- _(sin lint configurado)_ — revisión manual siguiendo las convenciones de abajo
- _(sin build ni dependencias)_ — el sitio se sirve tal cual como archivos estáticos

## Estructura del proyecto
- `index.html` — todo el sitio (config de Tailwind, estilos base, secciones, formulario y script de contacto). Incluye la fotografía de perfil embebida como data URI base64 (~950 KB del archivo)
- `assets/foto.png` — fotografía de perfil como archivo independiente
- `opencode.json` — configuración local de OpenCode (servidor MCP de Context7)
- `AGENTS_SAMPLE.md` / `MEMORY_SAMPLE.md` — documentos de ejemplo tomados como referencia; no son guía de este proyecto
- `AGENTS.md` — este archivo: guía operativa del proyecto
- `MEMORY.md` — memoria del proyecto entre sesiones

## Arquitectura

El sitio es una única página (`index.html`) con navegación por anclas y cuatro secciones dentro de `<main>`:

1. `#quien-soy` — hero: badge de disponibilidad, título "Desarrollador Backend", bio, botones (Explorar proyectos, GitHub), chips de stack y tarjeta de perfil con imagen + caja oscura estilo spec JSON (`diego_malave.json`, experiencia, ubicación).
2. `#formaciones` — dos tarjetas: título universitario (Ingeniería Eléctrica, UCV) y especialización técnica (cursos de desarrollo web e IA).
3. `#proyectos` — un proyecto destacado en tarjeta oscura (sistema de gestión de datos empresariales con IA) y tres proyectos secundarios en grid de 3 columnas (gestión de fábricas, ERP, optimización de portal de datos electorales).
4. `#contacto` — banda oscura con enlaces a GitHub y LinkedIn, formulario de contacto y footer.

Comportamiento JS: el único script funcional es el listener `submit` de `#contact-form-desktop`, que hace `preventDefault()` y muestra el mensaje `#contact-status-desktop` ("Mensaje listo para enviar (conecta tu endpoint)"). **No hay backend ni envío real de correos todavía.**

Las utilidades de Tailwind usan tokens personalizados del tema (colores `light-*` / `dark-*`, radios, espaciados `gutter-*`, `section-*`, `page-margin`, escalas tipográficas `display-lg`, `headline-*`, etc.) definidos en el `<script id="tailwind-config">`. Los elementos llevan atributos `data-component-id`, `data-component-type`, `data-component-variant` y `data-design-text-token` que documentan el sistema de diseño; consérvalos al editar.

## Convenciones
- Todo el texto visible va en español, con tono profesional y directo, orientado a reclutadores.
- No inventes datos profesionales (experiencia, empresas, tecnologías, métricas, títulos). Si corriges información, confírmala con el usuario o verifica que ya exista en el contenido.
- Mantén la coherencia visual con el sistema de diseño existente: usa las utilidades y tokens del tema Tailwind en lugar de estilos ad-hoc cuando sea posible.
- El diseño es responsive: móvil por defecto, mejoras con `md:` / `lg:`. Verifica ambos tamaños al cambiar layout.
- Enlaces externos con `target="_blank" rel="noopener noreferrer"`.
- Cuidado al editar `index.html`: es un archivo grande por la imagen base64; evita reescribirlo completo y usa ediciones puntuales. No alteres el data URI salvo que se pida cambiar la foto.
- Mensajes de commit breves y descriptivos. Recuerda que hacer push a `main` publica en producción de inmediato.

## Estilo visual
Sistema de diseño Material-like con tema claro dominante y bandas oscuras de contraste:
- Secciones claras: fondos `light-surface` (#F6F5FF) y `light-surface-container-low`, texto `light-on-surface` (#2D2E36), primario carmesí `light-primary` (#AF213B), secundario cian `light-secondary` (#006576), terciario violeta `light-tertiary` (#6B46AE).
- Secciones oscuras (tarjeta destacada, proyecto featured y contacto): fondos `dark-surface` / `dark-surface-container` (#0C0E15 / #171922), texto `dark-on-surface`, acentos `dark-primary` (#FF8C94) y `dark-secondary` (#53DDFC).
- Tipografías: Space Grotesk para display/headline/title, Geist para body/label, Geist Mono para etiquetas técnicas y chips.
- Layout centrado con `max-w-[1200px]`, márgenes `px-page-margin`, secciones con `py-section-mobile lg:py-section-desktop`, tarjetas con bordes `border-light-outline-variant` y radios `rounded-md`.
- Iconografía: Material Symbols Outlined vía ligaduras (`bolt`, `arrow_downward`, `code`, `lock`, `arrow_outward`, `mail`, `send`).
- Header sticky con navegación por anclas; transiciones cortas (`duration-state-change`, `ease-state-change`).

## No hagas
- No añadas frameworks, bundlers, backend ni dependencias sin acordarlo antes: el valor del proyecto es ser un sitio estático simple publicado en GitHub Pages.
- No inventes ni exageres información profesional ni proyectos.
- No conectes el formulario a servicios externos sin decisión explícita del usuario.
- No reemplaces la imagen base64 por una ruta externa sin verificar que `assets/foto.png` sigue disponible y que el resultado se ve igual.
- No subas archivos temporales, `.DS_Store` ni respaldos.
- No hagas push de cambios experimentales sin revisión del usuario: el push a `main` es despliegue directo.

## Flujo de trabajo
- El foco habitual es optimizar la interfaz visual y, cuando amerite, corregir detalles de la información del perfil.
- Antes de una tarea no trivial, propón un plan breve y espera el OK.
- Una tarea a la vez; al terminar, resume qué cambiaste y cómo verificarlo visualmente para que el usuario lo revise.
- Si no estás seguro al 80%, pregunta. No inventes.
- Mantén `MEMORY.md` actualizado (máx. ~50 líneas) cuando cambien estado, decisiones o aprendizajes relevantes.
