// Muestra todos los proyectos y su estado: node herramientas/proyectos.mjs
// También exporta las funciones que usa revisar.mjs.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
export const ESTADOS = ['propuesta', 'desarrollo', 'revision', 'publicado', 'pausado', 'archivado'];

const carpetas = (ruta) =>
  existsSync(ruta) ? readdirSync(ruta, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name) : [];

export function listarProyectos(raiz = RAIZ) {
  const base = join(raiz, 'proyectos');
  return carpetas(base).flatMap((cliente) =>
    carpetas(join(base, cliente)).map((nombre) => ({ id: `${cliente}/${nombre}`, ruta: join(base, cliente, nombre) })),
  );
}

export function leerFicha(ruta) {
  try {
    const ficha = JSON.parse(readFileSync(join(ruta, 'proyecto.json'), 'utf8'));
    if (!ESTADOS.includes(ficha?.estado)) {
      return { ficha, error: `estado no válido en proyecto.json (usa: ${ESTADOS.join(', ')})` };
    }
    if (ficha.estado === 'publicado' && !/^https:\/\//.test(ficha.url ?? '')) {
      return { ficha, error: 'un proyecto publicado necesita una url https en proyecto.json' };
    }
    return { ficha };
  } catch (e) {
    return { error: `proyecto.json falta o no es válido (${e.message})` };
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const filas = listarProyectos().map(({ id, ruta }) => {
    const { ficha, error } = leerFicha(ruta);
    return { proyecto: id, estado: error ? 'FICHA CON ERROR' : ficha.estado, creado: ficha?.creado, url: ficha?.url ?? '' };
  });
  if (filas.length) console.table(filas);
  else console.log('Aún no hay proyectos. Crea el primero con: node herramientas/crear.mjs <cliente>/<proyecto>');
}
