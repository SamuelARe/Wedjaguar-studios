# Metodología

Desarrolla las cuatro fases que el estudio ya comunica en su web.

| Fase | Trabajo | Se avanza cuando | Estado |
|---|---|---|---|
| 1. Cuéntanos tu idea | Crear el proyecto y completar `brief.md` | Objetivo, plan y secciones confirmados | `propuesta` |
| 2. Diseñamos tu propuesta | Definir `marca.css`, portada y estructura | El cliente aprueba el diseño; se anota en el brief | `propuesta` |
| 3. Construimos contigo | Contenido real, resto de secciones y ajustes | Revisión sin errores y visto bueno del cliente | `desarrollo` → `revision` |
| 4. Lanzamos y seguimos creciendo | [Publicación](publicacion.md) y mantenimiento | La web en línea está comprobada | `publicado` |

## Cambios con GitHub

1. Parte de `main` actualizado y crea una rama: `proyecto/<cliente>-<tema>`, `estudio/<tema>` o `arreglo/<tema>`.
2. Haz commits pequeños que digan qué cambia: `cliente/proyecto: añade la sección de precios`.
3. Abre un pull request. La revisión automática «Calidad» debe pasar.
4. Fusiona a `main` cuando esté revisado. **Fusionar publica de inmediato la web del estudio**, porque GitHub Pages sirve la raíz de `main`.

Para deshacer algo publicado, usa «Revert» en el pull request; no reescribas el historial.

## Errores

1. Regístralo como issue «Error» con los pasos para reproducirlo.
2. Reprodúcelo y busca la causa antes de tocar nada.
3. Corrige lo mínimo y comprueba que ya no ocurre.
4. Si el origen es un componente, corrígelo en `componentes/` y revisa qué proyectos copiaron esa versión. Si se podía detectar automáticamente, añade la comprobación a `revisar.mjs` con su prueba.
