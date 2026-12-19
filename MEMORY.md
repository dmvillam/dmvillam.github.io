# MEMORY.md - Portafolio dmvillam.github.io

Memoria del proyecto entre sesiones. Máximo ~50 líneas: resume o elimina lo que ya no aporte.

## Estado actual
- Portafolio online en https://dmvillam.github.io (GitHub Pages, rama `main`; cada push publica).
- Sitio de una sola página en `index.html`: Quién soy, Mis formaciones, Mis proyectos y Contáctame.
- Tema Tailwind configurado inline (tokens `light-*` / `dark-*`, tipografías Space Grotesk, Geist y Geist Mono); Tailwind, fuentes e iconos por CDN.
- Fotografía de perfil embebida como base64 en `index.html` (~950 KB); también existe `assets/foto.png`.
- Formulario de contacto es solo visual: hace `preventDefault()` y muestra aviso "conecta tu endpoint". No envía correos.
- Animaciones de aparición al entrar en viewport con `IntersectionObserver` + CSS (`data-reveal`, `data-reveal-delay`), una sola vez y respetando `prefers-reduced-motion`.
- `AGENTS_SAMPLE.md` y `MEMORY_SAMPLE.md` se conservan como referencia; no forman parte del sitio.

## Decisiones (y por qué)
- Sin build ni dependencias propias: sitio estático simple, editable a mano y publicable con git push.
- Mantener atributos `data-component-id` / `data-design-text-token`: documentan el sistema de diseño y ayudan a editar sin romper consistencia.
- La información profesional no se modifica sin confirmación: es un portafolio visto por reclutadores.

## Aprendizajes y errores a evitar
- `index.html` pesa ~1 MB por la imagen base64: editar de forma puntual, nunca reescribir el data URI por accidente.
- En este entorno Windows el alias `python` no está disponible; usar `node` o abrir el HTML directo en el navegador para pruebas locales.
- Push a `main` = despliegue inmediato en producción; no subir cambios sin revisar.

## Próximos pasos
- (vacío por ahora — definir mejoras visuales o de contenido con el usuario)
