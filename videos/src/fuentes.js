import { continueRender, delayRender, staticFile } from 'remotion';

const fuentes = [
  ['Chakra Petch', 'chakra-petch-latin-700-normal.woff2', { weight: '700' }],
  ['Chakra Petch', 'chakra-petch-latin-700-italic.woff2', { weight: '700', style: 'italic' }],
  ['Manrope', 'manrope-latin-600-normal.woff2', { weight: '600' }],
  ['Saira', 'saira-latin-wdth-normal.woff2', { weight: '100 900', stretch: '50% 125%' }],
];

// Sin esta espera, los primeros fotogramas saldrían con otra tipografía.
// Si una fuente falla, la espera vence y la exportación se detiene con error.
const espera = delayRender('Cargando tipografías');
Promise.all(
  fuentes.map(async ([familia, archivo, opciones]) => {
    const fuente = new FontFace(familia, `url(${staticFile(`fuentes/${archivo}`)})`, opciones);
    document.fonts.add(await fuente.load());
  }),
).then(() => continueRender(espera));
