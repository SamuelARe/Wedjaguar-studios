# WedJaguar Studios

Centro de operaciones del estudio: nuestra web, los proyectos de clientes y lo que reutilizamos entre ellos.

| Ruta | Contenido |
|---|---|
| `index.html`, `web/`, `manifest.json`, `sw.js`, iconos | Web del estudio, **en línea** desde `main` |
| [`proyectos/`](proyectos/README.md) | Webs de clientes y su estado |
| [`plantillas/`](plantillas/README.md) | Puntos de partida |
| [`componentes/`](componentes/README.md) | Secciones reutilizables |
| [`videos/`](videos/README.md) | Vídeos con Remotion |
| `herramientas/` | Crear, listar y revisar proyectos |
| `docs/` | [Metodología](docs/metodologia.md), [publicación](docs/publicacion.md) y [marca](docs/marca.md) |
| [`CLAUDE.md`](CLAUDE.md) | Reglas permanentes de trabajo |

## Uso

Solo hace falta Node.js 22 o posterior. No hay nada que instalar, salvo para hacer [vídeos](videos/README.md).

Crear un proyecto:

```bash
node herramientas/crear.mjs nombre-cliente/nombre-proyecto
```

Ver los proyectos y su estado:

```bash
node herramientas/proyectos.mjs
```

Revisar todo:

```bash
node herramientas/revisar.mjs
```

Comprobar si un proyecto está listo para publicar:

```bash
node herramientas/revisar.mjs nombre-cliente/nombre-proyecto --publicar
```

Para ver una web, abre su `index.html` en el navegador.

> **Repositorio público:** no subas datos privados de clientes, contratos, pagos ni contraseñas.
