// Guion del anuncio. `inicio` y `dura`: tramo de cada frase en la locución original.
// Cada palabra lleva el segundo en que se oye allí (transcripción con tiempos).
// Cada lista interior de `partes` es un subtítulo.
const LOCUCION = [
  { inicio: 0, dura: 2.586, partes: [
    [['¿Tu', 0], ['negocio', 0.2], ['todavía', 0.64]],
    [['no', 1.08], ['tiene', 1.4], ['página', 1.64], ['web?', 1.92]]] },
  { inicio: 2.586, dura: 2.508, partes: [
    [['Tu', 2.586], ['negocio', 2.72], ['merece', 3.24]],
    [['verse', 3.76], ['profesional', 4.02]]] },
  { inicio: 5.094, dura: 4.519, partes: [
    [['En', 5.12], ['WedJaguar', 5.3], ['Studios', 5.78]],
    [['creamos', 6.2], ['páginas', 6.76], ['web,', 7.34]],
    [['tiendas', 7.94], ['online', 8.28]],
    [['y', 8.68], ['apps', 8.98]]] },
  { inicio: 9.613, dura: 1.646, pausa: 0.55, partes: [
    [['Para', 9.62], ['celular', 9.88], ['y', 10.3], ['PC', 10.64]]] },
  { inicio: 11.259, dura: 3.004, partes: [
    [['Tenemos', 11.259], ['planes', 11.58]],
    [['desde', 12.02], ['$400.000', 12.34]]] },
  { inicio: 14.263, dura: 4.206, partes: [
    [['Empezar', 14.28], ['pequeño', 14.74]],
    [['no', 15.2], ['es', 15.62], ['un', 15.86], ['límite.', 16.02]],
    [['Es', 16.86], ['un', 17.04], ['punto', 17.18], ['de', 17.56], ['partida.', 17.74]]] },
  { inicio: 18.469, dura: 2.691, partes: [
    [['Escríbenos', 18.54], ['por', 19.06], ['WhatsApp', 19.26]],
    [['y', 19.54], ['cuéntanos', 19.94], ['tu', 20.46], ['idea', 20.62]]] },
];

export const FPS = 30;
const PAUSA = 0.12;
const COLA = 2.1;
let reloj = 0.2;

/** Las mismas frases con sus tiempos ya en el reloj del vídeo. */
export const FRASES = LOCUCION.map(({ inicio, dura, pausa = PAUSA, partes }) => {
  const desde = reloj;
  reloj += dura + pausa;
  return {
    desde,
    hasta: desde + dura,
    partes: partes.map((p) => p.map(([texto, s]) => ({ texto, desde: desde + s - inicio }))),
  };
});
export const DURACION = Math.round((reloj + COLA) * FPS);

/** Segundo del vídeo en que se oye una palabra: es lo que dispara cada imagen. */
export function suena(frase, texto) {
  const palabra = FRASES[frase].partes.flat().find((p) => p.texto === texto);
  if (!palabra) throw new Error(`«${texto}» no está en la frase ${frase}`);
  return palabra.desde;
}
