import { useLayoutEffect, useRef, useState } from 'react';
import { continueRender, delayRender, staticFile } from 'remotion';

export const AMARILLO = '#ffc928';
export const AMBAR = '#e29500';
export const NEGRO = '#000';

// Ruido estable: cada fotograma se dibuja por separado y debe coincidir.
export const azar = (x, y) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
};
export const limitar = (v) => Math.min(1, Math.max(0, v));

function Lienzo({ ancho, alto, dibujar, style }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const ctx = ref.current.getContext('2d');
    ctx.clearRect(0, 0, ancho, alto);
    dibujar(ctx);
  });
  return <canvas ref={ref} width={ancho} height={alto} style={{ display: 'block', ...style }} />;
}

// # negro, o ámbar. Las mismas manchas que la web del estudio.
const MANCHAS = [
  ['.###..', '##o###', '#ooo.#', '.oooo#', '##oo..', '.##.##'],
  ['..###.', '##oo##', '#oooo.', '#ooo.#', '..o.##', '.###..'],
  ['##.##.', '#ooo##', '.oooo#', '#oooo#', '##.o..', '..###.'],
  ['.##..', '##o##', '.oo.#', '#o.##', '###..'],
  ['.##', '###', '##.'],
];
const LADO = 24;
const CELDAS = [];
for (let fila = -1; fila < 11; fila++) {
  for (let col = -1; col < 7; col++) {
    const mancha = MANCHAS[Math.floor(azar(col + 3, fila + 7) * MANCHAS.length)];
    const ox = col * 8 + (fila % 2 ? 4 : 0) + Math.round(azar(fila, col) * 2);
    const oy = fila * 8 + Math.round(azar(col, fila + 20) * 2);
    mancha.forEach((linea, j) => [...linea].forEach((c, i) => {
      if (c === '.') return;
      const x = (ox + i) * LADO;
      const y = (oy + j) * LADO;
      const lejos = Math.hypot(x - 540, y - 800) / 1240;
      CELDAS.push({ x, y, color: c === '#' ? NEGRO : AMBAR, espera: lejos * 0.7 + azar(y, x) * 0.2 });
    }));
  }
}

/** Piel de jaguar. `t` va de 0 (nada) a 1 (formada); `onda` hace pasar un pulso. */
export function Piel({ t, onda = 0 }) {
  return (
    <Lienzo ancho={1080} alto={1920} style={{ position: 'absolute', inset: 0 }} dibujar={(ctx) => {
      for (const c of CELDAS) {
        const nace = 1 - (1 - limitar((t - c.espera) / 0.15)) ** 3;
        const pulso = 1 - 0.65 * Math.sin(Math.PI * limitar((onda - c.espera * 0.75) / 0.3));
        const s = LADO * nace * pulso;
        if (s < 1) continue;
        ctx.fillStyle = c.color;
        ctx.fillRect(c.x + (LADO - s) / 2, c.y + (LADO - s) / 2, s, s);
      }
    }} />
  );
}

/** Corte entre escenas: bloques que tapan (0 a 0.5) y destapan (0.5 a 1). */
export function Corte({ t }) {
  if (t <= 0 || t >= 1) return null;
  return (
    <Lienzo ancho={1080} alto={1920} style={{ position: 'absolute', inset: 0 }} dibujar={(ctx) => {
      for (let f = 0; f < 16; f++) {
        for (let c = 0; c < 9; c++) {
          const espera = (1 - f / 16) * 0.28 + azar(c + 2, f + 5) * 0.2;
          if (t < espera || t > espera + 0.51) continue;
          ctx.fillStyle = azar(f + 1, c + 9) > 0.35 ? NEGRO : AMARILLO;
          ctx.fillRect(c * 120, f * 120, 120, 120);
        }
      }
    }} />
  );
}

function useImagenes(nombres) {
  const [imagenes, poner] = useState(null);
  const [espera] = useState(() => delayRender('Cargando pantallas'));
  useLayoutEffect(() => {
    Promise.all(nombres.map(async (n) => {
      const i = new Image();
      i.src = staticFile(`anuncio/${n}.webp`);
      await i.decode();
      return [n, i];
    })).then((pares) => {
      poner(Object.fromEntries(pares));
      requestAnimationFrame(() => continueRender(espera));
    });
  }, []);
  return imagenes;
}

/** Teléfono cuya pantalla se construye por bloques. `pasos`: [{ imagen, t }], en orden. */
export function Telefono({ ancho, pasos, vacio, style }) {
  const imagenes = useImagenes(pasos.map((p) => p.imagen));
  return (
    <div style={{ width: ancho, border: `${ancho * 0.032}px solid #000`, borderRadius: ancho * 0.12, overflow: 'hidden', background: '#000', position: 'relative', ...style }}>
      <Lienzo ancho={540} alto={1000} style={{ width: '100%' }} dibujar={(ctx) => {
        ctx.fillStyle = NEGRO;
        ctx.fillRect(0, 0, 540, 1000);
        if (!imagenes) return;
        for (const { imagen, t } of pasos) {
          if (t <= 0) continue;
          for (let f = 0; f < 28; f++) {
            for (let c = 0; c < 15; c++) {
              const p = (t - ((1 - f / 28) * 0.5 + azar(c + 1, f + 1) * 0.3)) / 0.2;
              if (p <= 0) continue;
              const [x, y] = [c * 36, f * 36];
              if (p >= 1) ctx.drawImage(imagenes[imagen], x, y, 36, 36, x, y, 36, 36);
              else {
                ctx.fillStyle = azar(f, c) > 0.25 ? AMARILLO : NEGRO;
                ctx.fillRect(x, y, 36, 36);
              }
            }
          }
        }
      }} />
      {vacio}
    </div>
  );
}
