# Proyectos

Una carpeta por cliente y, dentro, una por proyecto:

```text
proyectos/<cliente>/<proyecto>/
├── proyecto.json   estado, fecha y URL
├── brief.md        necesidades, alcance y aprobaciones
└── sitio/          la web; es lo único que se publica
```

- Crear: `node herramientas/crear.mjs <cliente>/<proyecto>`
- Ver todos: `node herramientas/proyectos.mjs`

| Estado | Significado |
|---|---|
| `propuesta` | Reuniendo información; el diseño no está aprobado |
| `desarrollo` | Alcance aprobado, en construcción |
| `revision` | Terminado, pendiente del visto bueno del cliente |
| `publicado` | En línea; requiere `url` y se revisa con exigencia de publicación |
| `pausado` | A la espera |
| `archivado` | Cerrado; no se borra |

**Este repositorio es público.** El nombre de la carpeta, el brief y la web se ven antes de publicarse. Si un cliente exige confidencialidad, usa un repositorio privado para su proyecto.
