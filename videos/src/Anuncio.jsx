import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import './fuentes.js';
import { FPS, FRASES, suena } from './guion.js';
import { AMARILLO, Corte, limitar, NEGRO, Piel, Telefono } from './pixeles.jsx';

const suave = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1) };
const rebote = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.3, 1.5, 0.5, 1) };
const placa = (c) => `polygon(${c}px 0, 100% 0, 100% calc(100% - ${c}px), calc(100% - ${c}px) 100%, 0 100%, 0 ${c}px)`;
const saira = (peso, ancho) => ({ fontFamily: 'Saira', fontWeight: peso, fontStretch: `${ancho}%`, letterSpacing: '-0.02em' });

const SUBTITULOS = FRASES.flatMap((f) => f.partes);
function Subtitulos({ s }) {
  const n = SUBTITULOS.findLastIndex((p) => s >= p[0].desde - 0.03);
  if (n < 0 || s > FRASES.at(-1).hasta + 0.15) return null;
  const palabras = SUBTITULOS[n];
  const actual = palabras.findLastIndex((p) => s >= p.desde - 0.03);
  const golpe = interpolate(s - palabras[0].desde, [-0.03, 0.14], [0.86, 1], rebote);
  return (
    // Por encima de la descripción de TikTok y sin llegar a sus botones de la derecha.
    <div style={{ position: 'absolute', left: 60, right: 130, top: 1270, height: 220, display: 'grid', placeItems: 'center' }}>
      <div style={{ ...saira(800, 100), scale: String(golpe), padding: '18px 44px 24px', background: NEGRO, color: '#fff', clipPath: placa(18), fontSize: 76, lineHeight: 1.08, textAlign: 'center', textWrap: 'balance' }}>
        {palabras.map((p, i) => <span key={p.texto} style={{ color: i === actual ? AMARILLO : '#fff' }}>{i > 0 && ' '}{p.texto}</span>)}
      </div>
    </div>
  );
}

function Portada({ s }) {
  const profesional = suena(1, 'verse');
  const estudio = suena(2, 'WedJaguar');
  const web = suena(2, 'páginas');
  const tienda = suena(2, 'tiendas');
  const app = suena(2, 'apps');
  const paso = (desde, dura = 0.75) => limitar((s - desde) / dura);
  const pregunta = 1 - paso(FRASES[1].desde, 0.2);
  return (
    <AbsoluteFill style={{ background: AMARILLO }}>
      <Piel t={0.35 + s * 0.9} onda={[profesional, estudio, web, tienda, app].reduce((v, d) => (s >= d ? paso(d, 1) : v), 0)} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 190, display: 'grid', justifyItems: 'center' }}>
        <Telefono
          ancho={545}
          style={{
            translate: `0 ${interpolate(s, [0, 0.45], [260, 0], suave)}px`,
            rotate: `${interpolate(s, [0, 2.5, 3.2, 10], [-7, -4, 0, 3], suave)}deg`,
            scale: String(interpolate(s, [profesional, profesional + 0.35], [0.94, 1], rebote)),
          }}
          pasos={[
            { imagen: 'entutienda', t: paso(suena(1, 'merece') - 0.1, 0.9) },
            { imagen: 'marca', t: paso(estudio - 0.35, 0.6) },
            { imagen: 'dulce-capa', t: paso(web - 0.35, 0.6) },
            { imagen: 'cancha-urbana', t: paso(tienda - 0.35, 0.6) },
            { imagen: 'sportfit', t: paso(app - 0.35, 0.6) },
          ]}
          vacio={(
            <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', opacity: pregunta }}>
              <svg viewBox="0 0 7 10" width="250" shapeRendering="crispEdges" style={{ scale: String(1 + 0.05 * Math.sin(s * 9)) }}>
                {['.#####.', '##...##', '.....##', '....##.', '...##..', '...##..', '.......', '...##..', '...##..'].flatMap((l, y) =>
                  [...l].map((c, x) => c === '#' && s * 40 > (x + y * 7) * 0.35 && <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={AMARILLO} />))}
              </svg>
            </div>
          )}
        />
      </div>
    </AbsoluteFill>
  );
}

function Pantallas({ s }) {
  const celular = suena(3, 'celular');
  const pc = suena(3, 'PC');
  return (
    <AbsoluteFill style={{ background: NEGRO }}>
      <div style={{ position: 'absolute', left: 60, top: 420, width: 960, translate: `${interpolate(s, [pc - 0.15, pc + 0.25], [-1100, 0], suave)}px 0` }}>
        <div style={{ border: '20px solid #fff', borderRadius: 26, overflow: 'hidden' }}>
          <Img src={staticFile('anuncio/web-pc.png')} style={{ display: 'block', width: '100%' }} />
        </div>
        <div style={{ width: 200, height: 90, margin: '0 auto', background: '#fff' }} />
        <div style={{ width: 420, height: 22, margin: '0 auto', background: '#fff' }} />
      </div>
      <Telefono ancho={330} pasos={[{ imagen: 'dulce-capa', t: 1 }]} style={{ position: 'absolute', left: 640, top: 560, boxShadow: '0 0 0 9px #fff', translate: `${interpolate(s, [pc - 0.15, pc + 0.25], [-265, 0], suave)}px ${interpolate(s, [celular - 0.2, celular + 0.2], [1500, 0], suave)}px`, scale: String(interpolate(s, [pc - 0.15, pc + 0.25], [1.12, 1], suave)) }} />
    </AbsoluteFill>
  );
}

const PLANES = [
  ['Básica', '$400.000', '#fff', NEGRO, 470],
  ['Moderna', '$600.000', '#ffe69a', NEGRO, 660],
  ['Profesional', '$800.000', NEGRO, '#fff', 850],
];
function Planes({ s }) {
  const planes = suena(4, 'planes');
  const precio = suena(4, '$400.000');
  const foco = interpolate(s, [precio - 0.1, precio + 0.2], [0, 1], suave);
  return (
    <AbsoluteFill style={{ background: AMARILLO }}>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 190, ...saira(800, 112), fontSize: 100, lineHeight: 1 }}>Nuestros planes</div>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 340, height: 850, display: 'flex', alignItems: 'flex-end' }}>
        {PLANES.map(([nombre, valor, fondo, tinta, alto], i) => (
          <div key={nombre} style={{ flex: 1, height: alto * interpolate(s, [planes - 0.1 + i * 0.1, planes + 0.2 + i * 0.1], [0, 1], rebote), overflow: 'hidden', position: 'relative', zIndex: i === 0 ? 1 : 0, transformOrigin: 'bottom left', scale: String(i === 0 ? 1 + 0.7 * foco : 1), opacity: i === 0 ? 1 : 1 - foco, background: fondo, color: tinta, padding: '34px 24px 0' }}>
            <div style={{ ...saira(700, 88), fontSize: 46, lineHeight: 1.1 }}>{nombre}</div>
            <div style={{ ...saira(800, 75), fontSize: 82, lineHeight: 1.15 }}>{valor}</div>
            <div style={{ ...saira(600, 100), fontSize: 30 }}>COP</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
}

function Crecer({ s }) {
  const t = s - FRASES[5].desde;
  const salto = suena(5, 'punto') - FRASES[5].desde - 0.15;
  const rotulo = { ...saira(800, 112), fontSize: 50, marginTop: 18 };
  return (
    <AbsoluteFill style={{ background: '#fff' }}>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 170, ...saira(800, 112), fontSize: 64 }}>EntuTienda</div>
      <div style={{ position: 'absolute', left: 60, right: 60, bottom: 1920 - 1235, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div style={{ translate: `${interpolate(t, [salto - 0.1, salto + 0.35], [260, 0], suave)}px 0`, scale: String(interpolate(t, [-0.1, 0.3], [0.8, 1], rebote)) }}>
          <Telefono ancho={320} pasos={[{ imagen: 'entutienda-inicio', t: 1 }]} />
          <div style={rotulo}>Al inicio</div>
        </div>
        <div style={{ transformOrigin: 'bottom right', scale: String(interpolate(t, [salto, salto + 0.4], [0, 1], rebote)) }}>
          <Telefono ancho={450} pasos={[{ imagen: 'entutienda', t: 1 }]} />
          <div style={rotulo}>Hoy</div>
        </div>
      </div>
    </AbsoluteFill>
  );
}

function Cierre({ s }) {
  const t = s - FRASES[6].desde;
  const whatsapp = suena(6, 'WhatsApp');
  const idea = suena(6, 'cuéntanos');
  return (
    <AbsoluteFill style={{ background: AMARILLO }}>
      <Piel t={0.3 + t * 0.9} />
      <div style={{ position: 'absolute', left: 90, right: 90, top: 190, padding: '50px 40px 56px', background: AMARILLO, display: 'grid', justifyItems: 'center', gap: 42, clipPath: placa(40), scale: String(interpolate(t, [-0.05, 0.35], [0.7, 1], rebote)) }}>
        <Img src={staticFile('logo-oscuro.svg')} style={{ width: 580 }} />
        <div style={{ ...saira(800, 88), fontSize: 66, lineHeight: 1, whiteSpace: 'nowrap', padding: '34px 44px 38px', background: NEGRO, color: '#fff', clipPath: placa(20), scale: String(interpolate(s, [whatsapp - 0.1, whatsapp + 0.2], [0, 1], rebote) * (1 + 0.03 * Math.sin(Math.max(0, s - whatsapp) * 7))) }}>WhatsApp 314 554 7716</div>
        <div style={{ ...saira(700, 100), fontSize: 50, lineHeight: 1, scale: String(interpolate(s, [idea - 0.1, idea + 0.2], [0, 1], rebote)) }}>@wedjaguarstudios</div>
      </div>
    </AbsoluteFill>
  );
}

const ESCENAS = [
  [0, Portada],
  [FRASES[3].desde - 0.06, Pantallas],
  [FRASES[4].desde - 0.06, Planes],
  [FRASES[5].desde - 0.06, Crecer],
  [FRASES[6].desde - 0.06, Cierre],
];

export function Anuncio() {
  const s = useCurrentFrame() / FPS;
  const n = ESCENAS.findLastIndex(([desde]) => s >= desde);
  const Escena = ESCENAS[n][1];
  const corte = ESCENAS.slice(1).map(([desde]) => (s - desde) / 0.5 + 0.5).find((t) => t > 0 && t < 1) ?? 0;
  return (
    <AbsoluteFill>
      <Escena s={s} />
      <Corte t={corte} />
      <Subtitulos s={s} />
      <Audio src={staticFile('anuncio/musica.mp3')} />
      {FRASES.map((f, i) => (
        <Sequence key={f.desde} from={Math.round(f.desde * FPS)} layout="none">
          <Audio src={staticFile(`anuncio/voz-${i + 1}.mp3`)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}
