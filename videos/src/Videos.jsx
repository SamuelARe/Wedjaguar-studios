import { Composition } from 'remotion';
import { Anuncio } from './Anuncio.jsx';
import { DURACION } from './guion.js';
import { Presentacion } from './Presentacion.jsx';

// Registro de todos los vídeos. El id es el nombre que se usa al exportar.
// Textos y colores tomados de la web del estudio y de docs/marca.md.
const estudio = {
  logo: 'logo.png',
  titular: 'Tu negocio merece verse',
  enfasis: 'profesional',
  texto: 'Páginas web, tiendas y apps que crecen contigo.',
  fondo: '#000000',
  tinta: '#f5f5f2',
  acento: '#ffc928',
};

export const Videos = () => (
  <>
    <Composition id="presentacion-vertical" component={Presentacion} defaultProps={estudio}
      width={1080} height={1920} fps={30} durationInFrames={180} />
    <Composition id="presentacion-horizontal" component={Presentacion} defaultProps={estudio}
      width={1920} height={1080} fps={30} durationInFrames={180} />
    <Composition id="anuncio-tiktok" component={Anuncio}
      width={1080} height={1920} fps={30} durationInFrames={DURACION} />
  </>
);
