# Vídeos

Vídeos del estudio y de clientes hechos con [Remotion](https://www.remotion.dev). Es la única parte del repositorio con dependencias y está aislada: las webs solo reciben el MP4 final.

Instalar, una vez, desde esta carpeta:

```bash
npm ci
```

Ver y editar en el navegador:

```bash
npm run estudio
```

Exportar un vídeo:

```bash
npm run exportar -- presentacion-vertical out/presentacion-vertical.mp4
```

| Vídeo | Formato |
|---|---|
| `presentacion-vertical` | 1080 × 1920, 6 s, sin sonido (historias, Reels) |
| `presentacion-horizontal` | 1920 × 1080, 6 s, sin sonido (web, YouTube) |
| `anuncio-tiktok` | 1080 × 1920, 25 s, con voz, música y subtítulos. El texto y los tiempos están en `src/guion.js` |

- Para otra pieza, reutiliza `Presentacion` con otros textos, logo y colores en `src/Videos.jsx`. No inventes contenido de clientes.
- Logos, imágenes y fuentes van en `public/`; `out/` no se sube a GitHub.
- **Licencia:** gratuita para personas y empresas de hasta 3 empleados; por encima hace falta la de pago. Consulta [los términos](https://www.remotion.dev/docs/license).
- Mantén `remotion` y `@remotion/*` en la misma versión exacta.

La primera exportación descarga un navegador desde `remotion.media`. En sesiones de Claude en la nube ese dominio puede estar bloqueado; ahí se añade `--browser-executable=<ruta de chrome-headless-shell>`, que ya viene instalado en `/opt/pw-browsers/`.
