# Identidad de WedJaguar Studios

Se aplica a las piezas del estudio, no a las webs de clientes: cada cliente tiene la suya en `sitio/css/marca.css`. La referencia es la web (`index.html` y `web/estilos.css`).

## Idea

Jaguar y píxel: el amarillo es la piel, las manchas negras están hechas de los mismos píxeles que la corona del logo. Los píxeles construyen páginas, igual que el estudio. Esa es la única decoración; todo lo demás es sobrio.

## Colores

| Uso | Valor |
|---|---|
| Amarillo, protagonista en grandes superficies | `#ffc928` |
| Negro | `#000000` |
| Blanco | `#ffffff` |
| Ámbar, solo en el centro de las manchas | `#e29500` |
| Verde, solo en el botón flotante de WhatsApp | `#0b6b3a` |

Sobre amarillo, el texto va en negro. El amarillo solo se usa como texto sobre negro; sobre blanco no se lee.

## Tipografía

Una sola familia, **Saira** (licencia OFL, en `web/fuentes/`), con contraste de ancho y peso: títulos anchos y gruesos (112 %, 800), textos muy grandes condensados (75 %, 800) y cuerpo normal (400).

## Logo

Panda con corona y el nombre «WedJaguar Studios». En la web va siempre **oscuro sobre fondo claro o amarillo** (clase `logo`), por decisión del estudio; no uses la versión blanca sobre placa negra. Archivos: `web/img/logo.webp`, `web/img/logo-horizontal.webp` y los iconos de la raíz. No lo deformes, recolorees ni redibujes.

## Formas y movimiento

- Esquinas cortadas en diagonal, como la placa del logo. Solo los teléfonos y el botón flotante son redondeados.
- Un único momento animado: los píxeles forman la piel y construyen la página del teléfono. Sin apariciones al desplazarse. Con `prefers-reduced-motion` todo queda quieto.

## Voz

Español cercano, tratando de «tú». Frases cortas, centradas en el negocio del cliente, sin tecnicismos.
