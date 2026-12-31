# WedJaguar Studios

Centro de operaciones de un estudio que crea webs y apps para negocios. Responde y escribe en español: textos, documentación, commits y nombres de clases y archivos propios.

## Reglas que no se rompen

1. **No elimines archivos existentes** ni reescribas el historial sin autorización expresa.
2. **No cambies un diseño existente sin autorización**: ni el de la web del estudio ni uno aprobado por un cliente. Si ves una mejora, propónla.
3. **No inventes** clientes, proyectos, textos comerciales, precios, testimonios, cifras ni datos de contacto. Lo que falte queda como marcador `[[ASI]]` en el HTML o «Pendiente» en el brief, y se pregunta.
4. **El repositorio es público.** Nunca guardes datos privados de clientes, contratos, pagos, contraseñas ni claves.
5. **La raíz es la web en línea.** GitHub Pages publica `main`. No muevas `index.html`, `web/`, `manifest.json`, `sw.js` ni los iconos, y añade a `exclude` en `_config.yml` toda carpeta o archivo interno nuevo de la raíz.
6. **Sin dependencias por defecto.** HTML, CSS y, si hace falta, JavaScript nativo. Un framework, librería o servicio externo requiere una necesidad concreta y aprobación. Excepción aprobada: Remotion, solo dentro de `videos/`.
7. **No publiques** una web de cliente sin su autorización.

## Dónde va cada cosa

- `proyectos/<cliente>/<proyecto>/`: `proyecto.json`, `brief.md` y `sitio/`. Lee el brief antes de trabajar en un proyecto.
- `componentes/` y `plantillas/`: piezas reutilizables. Se copian al crear; cambiarlas no afecta a proyectos existentes.
- `videos/`: vídeos con Remotion, con sus propias dependencias. Lee su `README.md`; las webs nunca dependen de esta carpeta.
- `docs/metodologia.md`: fases, ramas y corrección de errores.
- `docs/publicacion.md`: lista de comprobación. Síguela antes de publicar.
- `docs/marca.md`: identidad del estudio. Léela antes de crear cualquier pieza del estudio.

## Comandos

```bash
node herramientas/crear.mjs <cliente>/<proyecto>                # crear
node herramientas/crear.mjs --vista-previa                      # ver los componentes
node herramientas/proyectos.mjs                                 # listar
node herramientas/revisar.mjs [<cliente>/<proyecto>]            # revisar
node herramientas/revisar.mjs <cliente>/<proyecto> --publicar   # listo para publicar
node --test herramientas/revisar.test.mjs                       # si cambias revisar.mjs
```

Crea los proyectos siempre con `crear.mjs`, y solo cuando se pidan.

## Estándares de una web

- **Móvil primero**: sin desplazamiento horizontal desde 360 px; zonas táctiles de unos 44 px.
- **Identidad**: colores, fuentes y radios solo en `css/marca.css`; el resto usa `var(--…)`. Cada cliente tiene personalidad propia: la plantilla da la estructura, no el aspecto final.
- **HTML semántico**: un `h1`, encabezados en orden, `alt` en toda imagen (vacío si es decorativa), etiquetas en los formularios.
- **Accesibilidad**: contraste de 4,5:1 en texto, foco visible, uso con teclado, respeto a `prefers-reduced-motion`.
- **Rendimiento**: imágenes WebP o AVIF por debajo de 300 KB, con `width` y `height`, y `loading="lazy"` fuera de la primera pantalla. Imágenes y vídeo en archivos, no en base64. Máximo dos familias tipográficas, mejor alojadas en el propio sitio.
- **SEO**: título y descripción propios por página, `canonical`, Open Graph y favicon.
- **Código**: rutas relativas, clases `bloque__parte`, sin código muerto. Comenta el porqué, no el qué.

## Forma de trabajar

1. Entiende el encargo y mira lo que ya existe. Pregunta solo lo que bloquee el avance.
2. Busca un componente antes de crear uno. Extrae uno nuevo a `componentes/` cuando se repita en un segundo proyecto.
3. Haz el cambio mínimo que lo resuelva, en una rama, sin mezclar proyectos.
4. Verifica: `revisar.mjs` sin errores y la página vista en el navegador a 360, 768 y 1280 px. La herramienta no juzga el diseño, el contraste ni si los datos son ciertos.
5. Explica qué cambió, qué comprobaste y qué queda pendiente. No des por hecho lo que no hayas verificado.

Si cambias la estructura, los comandos o el proceso, actualiza la documentación en el mismo cambio.
