# MEMORY.md - Portafolio dmvillam.github.io

Memoria del proyecto entre sesiones. Máximo ~50 líneas: resume o elimina lo que ya no aporte.

## Estado actual
- Portafolio online en https://dmvillam.github.io (GitHub Pages con Jekyll, rama `main`; cada push publica).
- Sitio de una sola página: `index.html` (front matter + includes) ensambla `hero`, `formaciones`, `proyectos` y `contacto`.
- Contenido en `_data/*.yml` (sitio, navegacion, perfil, formaciones, proyectos, contacto); estructura en `_layouts/default.html` e `_includes/*.html`.
- Estilos y JS separados en `assets/css/main.css` y `assets/js/main.js`; foto en `assets/foto.png` (antes base64 embebido).
- Animaciones reveal con `IntersectionObserver` + CSS (`data-reveal`, `data-reveal-delay`), una sola vez y respetando `prefers-reduced-motion`. Contacto: izquierda desde abajo, derecha desde la derecha.
- Formulario de contacto funcional con Web3Forms (plan gratuito, 250 envíos/mes): POST JSON a `https://api.web3forms.com/submit` con access key y textos en `_data/contacto.yml`, honeypot `botcheck`, estados enviando/éxito/error y `reset()`. La clave es pública por diseño y va en el repo para que el build de GitHub Pages la incluya.
- Los enlaces ancla internos (`#seccion`) hacen scroll suave por JS con `preventDefault()` y no modifican la URL.
- `opencode.json` (con API key) y docs internos están en `exclude` de `_config.yml`.

## Decisiones (y por qué)
- Jekyll estándar sin plugins propios: compatible con el build automático de GitHub Pages y sin tooling JS.
- Datos en `_data` + plantillas Liquid en `_includes`: separa contenido editable de estructura sin duplicar markup.
- Conservar atributos `data-component-id` / `data-design-text-token`: documentan el sistema de diseño.
- La información profesional no se modifica sin confirmación: es un portafolio visto por reclutadores.
- Foto migrada del base64 al asset porque el base64 incrustado difería del `assets/foto.png` anterior; se reemplazó por la imagen vigente.

## Aprendizajes y errores a evitar
- No hay Ruby/Jekyll instalado en este entorno Windows; si no se puede previsualizar, validar YAML y Liquid con cuidado (se probó el render con LiquidJS temporal fuera del repo).
- En YAML, entrecomillar valores con `:`; en Liquid de Jekyll los `include` van sin comillas, pero LiquidJS de Node los requiere entrecomillados (solo afecta a pruebas temporales).
- Push a `main` = despliegue inmediato en producción; no subir cambios sin revisar.
- Los retardos escalonados se calculan con `forloop.index0` en las plantillas; si cambian los órdenes, revisar los valores.

## Próximos pasos
- (vacío por ahora — definir mejoras visuales o de contenido con el usuario)
