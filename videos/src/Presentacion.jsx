import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import './fuentes.js';

const limites = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1) };

function Entrada({ desde, children, style }) {
  const fotograma = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tramo = [desde * fps, (desde + 0.8) * fps];
  return (
    <div
      style={{
        opacity: interpolate(fotograma, tramo, [0, 1], limites),
        translate: interpolate(fotograma, tramo, ['0px 50px', '0px 0px'], limites),
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function Presentacion({ logo, titular, enfasis, texto, fondo, tinta, acento }) {
  const { width, height } = useVideoConfig();
  const vertical = height > width;
  return (
    <AbsoluteFill
      style={{
        background: fondo,
        color: tinta,
        flexDirection: vertical ? 'column' : 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 90,
        padding: 100,
        textAlign: vertical ? 'center' : 'left',
      }}
    >
      <Entrada desde={0} style={{ flexShrink: 0 }}>
        <Img src={staticFile(logo)} style={{ display: 'block', width: vertical ? 700 : 620 }} />
      </Entrada>
      <div>
        <Entrada desde={0.8} style={{ font: '700 104px/1.1 "Chakra Petch"' }}>
          {titular} <em style={{ color: acento }}>{enfasis}</em>
        </Entrada>
        <Entrada desde={1.6} style={{ font: '600 44px/1.45 Manrope', marginTop: 40 }}>
          {texto}
        </Entrada>
      </div>
    </AbsoluteFill>
  );
}
