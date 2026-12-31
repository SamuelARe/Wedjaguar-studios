# Publicación

## Web de un cliente

`sitio/` es una web estática completa: su contenido se sube tal cual a cualquier alojamiento con HTTPS, sin compilar. El alojamiento y el dominio se acuerdan con cada cliente, a su nombre siempre que sea posible.

La web de un cliente **no** se publica al fusionar en este repositorio: `proyectos/` está excluido de GitHub Pages a propósito.

### Antes

- [ ] Quita `noindex` de cada página
- [ ] `node herramientas/revisar.mjs <cliente>/<proyecto> --publicar` sin errores
- [ ] Avisos leídos y resueltos o aceptados
- [ ] Textos, precios y datos de contacto aprobados por el cliente
- [ ] Permiso de uso de imágenes y tipografías
- [ ] Revisado a 360, 768 y 1280 px, y en un teléfono real
- [ ] Se puede usar solo con teclado y el foco se ve
- [ ] Contraste de texto de 4,5:1 o superior
- [ ] WhatsApp, teléfono, redes y mapas abren el destino correcto
- [ ] Si recoge datos personales o usa analítica: política de privacidad y consentimiento aprobados por el cliente
- [ ] Lighthouse (Chrome) en móvil: 90 o más en rendimiento, accesibilidad, prácticas y SEO
- [ ] El cliente autoriza la publicación, con fecha en el brief

### Después

- [ ] Abre la URL final en móvil y escritorio, con HTTPS
- [ ] Comprueba la vista previa al compartir el enlace por WhatsApp
- [ ] Pon `estado: "publicado"` y la `url` en `proyecto.json`

## Web del estudio

Se publica sola al fusionar en `main`.

- La raíz contiene la web en línea: no muevas ni renombres `index.html`, `web/`, `manifest.json`, `sw.js` ni los iconos.
- Si cambias una imagen, una fuente o un icono sin cambiarle el nombre, sube la versión de caché en `sw.js` (`wedjaguar-v2` → `wedjaguar-v3`); si no, quien ya visitó la web seguirá viendo el antiguo. HTML, CSS y JavaScript se actualizan solos.
- Si añades o quitas archivos de `web/`, actualiza la lista `ASSETS` de `sw.js`: con uno inexistente, la app deja de actualizarse.
- Todo archivo o carpeta interna nueva en la raíz debe añadirse a `exclude` en `_config.yml`.
