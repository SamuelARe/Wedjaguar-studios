# Componentes

Piezas reutilizables, sin JavaScript ni dependencias. Al crear un proyecto se **copian** a su carpeta: cada web es independiente, y mejorar un componente aquí no altera webs ya entregadas.

| Componente | Uso |
|---|---|
| `base` | `marca.css` (variables de identidad) y `base.css` (reinicio, tipografía, botones, rejilla) |
| `encabezado` | Nombre o logo y menú |
| `hero` | Titular, propuesta de valor y acción principal (contiene el único `h1`) |
| `tarjetas` | Servicios o ventajas |
| `galeria` | Imágenes en rejilla |
| `pasos` | Proceso numerado |
| `preguntas` | Preguntas frecuentes desplegables |
| `contacto` | Cierre con llamada a la acción |
| `whatsapp` | Botón flotante |
| `pie` | Pie de página |

Para verlos juntos: `node herramientas/crear.mjs --vista-previa` y abre `.vista-previa/index.html`.

## Añadir uno

1. Comprueba que resuelve algo que ya se ha necesitado en un proyecto real.
2. Crea `componentes/<nombre>/<nombre>.html` y `<nombre>.css`.
3. Usa solo las variables de `base/marca.css` y clases que empiecen por el nombre (`.nombre__parte`).
4. Escribe los textos variables como marcadores: `[[EN_MAYUSCULAS]]`.
5. Para incluirlo en una plantilla, añade `<!-- componente:<nombre> -->` donde deba aparecer. Regístralo en esta tabla.
