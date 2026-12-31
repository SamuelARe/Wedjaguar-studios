// Crea un proyecto a partir de una plantilla y los componentes.
//   node herramientas/crear.mjs <cliente>/<proyecto> [--plantilla=web-basica]
//   node herramientas/crear.mjs --vista-previa
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const NOMBRE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function salir(mensaje) {
  console.error(mensaje);
  process.exit(1);
}

function montarSitio(plantilla, destino) {
  const leer = (...ruta) => readFileSync(join(RAIZ, ...ruta), 'utf8');
  const estilos = [leer('componentes', 'base', 'base.css')];
  const html = leer('plantillas', plantilla, 'index.html').replace(
    /^([ \t]*)<!-- componente:([a-z0-9-]+) -->/gm,
    (_, sangria, nombre) => {
      estilos.push(leer('componentes', nombre, `${nombre}.css`));
      return leer('componentes', nombre, `${nombre}.html`).trimEnd().replace(/^(?=.)/gm, sangria);
    },
  );
  mkdirSync(join(destino, 'css'), { recursive: true });
  writeFileSync(join(destino, 'index.html'), html);
  writeFileSync(join(destino, 'css', 'estilos.css'), estilos.join('\n'));
  cpSync(join(RAIZ, 'componentes', 'base', 'marca.css'), join(destino, 'css', 'marca.css'));
}

const args = process.argv.slice(2);
const plantilla = args.find((a) => a.startsWith('--plantilla='))?.split('=')[1] ?? 'web-basica';
if (!NOMBRE.test(plantilla) || !existsSync(join(RAIZ, 'plantillas', plantilla, 'index.html'))) {
  salir(`No existe la plantilla "${plantilla}".`);
}

if (args.includes('--vista-previa')) {
  const destino = join(RAIZ, '.vista-previa');
  rmSync(destino, { recursive: true, force: true });
  montarSitio(plantilla, destino);
  console.log('Lista. Abre .vista-previa/index.html en el navegador.');
} else {
  const id = args.find((a) => !a.startsWith('--')) ?? '';
  const partes = id.split('/');
  if (partes.length !== 2 || !partes.every((p) => NOMBRE.test(p))) {
    salir('Uso: node herramientas/crear.mjs <cliente>/<proyecto>\nSolo minúsculas sin tildes, números y guiones.');
  }
  const destino = join(RAIZ, 'proyectos', ...partes);
  if (existsSync(destino)) salir(`proyectos/${id} ya existe. No se ha modificado nada.`);

  montarSitio(plantilla, join(destino, 'sitio'));
  cpSync(join(RAIZ, 'plantillas', 'brief.md'), join(destino, 'brief.md'));
  const ficha = {
    cliente: partes[0],
    nombre: partes[1],
    estado: 'propuesta',
    creado: new Date().toISOString().slice(0, 10),
    url: null,
  };
  writeFileSync(join(destino, 'proyecto.json'), `${JSON.stringify(ficha, null, 2)}\n`);
  console.log(`Creado proyectos/${id}\nSiguiente paso: completa brief.md y sitio/css/marca.css.`);
}
