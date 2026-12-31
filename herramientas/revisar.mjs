// Revisa la web del estudio y las de los proyectos, sin dependencias.
//   node herramientas/revisar.mjs                                  todo
//   node herramientas/revisar.mjs <cliente>/<proyecto>             uno
//   node herramientas/revisar.mjs <cliente>/<proyecto> --publicar  exigencia de publicación
// Los errores hacen fallar el comando; los avisos no.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, dirname, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { RAIZ, leerFicha, listarProyectos } from './proyectos.mjs';

const KB = 1024;
const MARCADOR = /\[\[[A-Z0-9_]+\]\]/g;
const IMAGEN = /\.(png|jpe?g|webp|avif|gif|svg)$/i;

function archivos(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.name.startsWith('.') || e.name === 'node_modules') return [];
    const ruta = join(dir, e.name);
    return e.isDirectory() ? archivos(ruta) : [ruta];
  });
}

function leerEtiquetas(html) {
  const etiquetas = [];
  for (const [, nombre, resto] of html.matchAll(/<([a-z][\w-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/gi)) {
    const attrs = {};
    for (const m of resto.matchAll(/([^\s=\/"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"']+)))?/g)) {
      attrs[m[1].toLowerCase()] = (m[2] ?? m[3] ?? m[4] ?? '').trim();
    }
    etiquetas.push({ nombre: nombre.toLowerCase(), attrs });
  }
  return etiquetas;
}

// Ruta en disco de una referencia local, o null si es externa o un marcador.
function rutaLocal(ref, desde, sitio) {
  if (!ref || ref.includes('[[') || /^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(ref)) return null;
  let limpia = ref.split(/[?#]/)[0];
  try { limpia = decodeURIComponent(limpia); } catch { /* se busca tal cual */ }
  if (!limpia) return null;
  const ruta = limpia.startsWith('/') ? join(sitio, limpia) : join(dirname(desde), limpia);
  return existsSync(ruta) && statSync(ruta).isDirectory() ? join(ruta, 'index.html') : ruta;
}

function revisarHtml(archivo, sitio, publicar, error, aviso) {
  const fuente = readFileSync(archivo, 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  for (const [, attrs, codigo] of fuente.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\bsrc\s*=|\btype\s*=\s*["']?(?!text\/javascript)/i.test(attrs)) continue;
    try { new vm.Script(codigo); } catch (e) { error(`JavaScript en línea no válido: ${e.message}`); }
  }
  const html = fuente.replace(/(<(script|style)\b[^>]*>)[\s\S]*?(<\/\2>)/gi, '$1$3');
  const etiquetas = leerEtiquetas(html);
  const todas = (nombre) => etiquetas.filter((e) => e.nombre === nombre);
  const meta = (clave) =>
    todas('meta').find((e) => (e.attrs.name ?? e.attrs.property)?.toLowerCase() === clave)?.attrs.content;

  if (!/^\s*<!doctype html>/i.test(fuente)) error('falta <!DOCTYPE html>');
  if (!todas('html')[0]?.attrs.lang) error('falta el idioma en <html lang>');
  if (!/<title>[^<]*\S[^<]*<\/title>/i.test(html)) error('falta <title>');
  if (!meta('viewport')) error('falta la etiqueta viewport');
  if (/user-scalable\s*=\s*no|maximum-scale\s*=\s*1(\D|$)/i.test(meta('viewport') ?? '')) error('el viewport impide hacer zoom');
  if (todas('h1').length !== 1) aviso(`debería haber un solo h1 y hay ${todas('h1').length}`);
  if (!meta('description')) (publicar ? error : aviso)('falta la meta descripción');
  if (!meta('og:image')) aviso('falta og:image: sin imagen al compartir el enlace');
  if (!todas('link').some((e) => /\bicon\b/i.test(e.attrs.rel ?? ''))) aviso('falta el favicon');
  if (publicar && /noindex/i.test(meta('robots') ?? '')) error('conserva noindex: Google no la mostraría');

  const ids = new Set();
  for (const { attrs } of etiquetas) {
    if (!attrs.id) continue;
    if (ids.has(attrs.id)) error(`id repetido: ${attrs.id}`);
    ids.add(attrs.id);
  }
  for (const { nombre, attrs } of etiquetas) {
    if (nombre === 'img' && !('alt' in attrs)) error(`imagen sin alt: ${(attrs.src ?? '').slice(0, 60)}`);
    const esRecurso = nombre !== 'a' && !(nombre === 'link' && /canonical|alternate/i.test(attrs.rel ?? ''));
    const refs = [attrs.src, attrs.href, attrs.poster];
    if (attrs.srcset && !attrs.srcset.startsWith('data:')) {
      refs.push(...attrs.srcset.split(',').map((s) => s.trim().split(/\s+/)[0]));
    }
    for (const ref of refs.filter(Boolean)) {
      if (esRecurso && /^http:\/\//i.test(ref)) error(`recurso sin https: ${ref}`);
      const ruta = rutaLocal(ref, archivo, sitio);
      if (ruta && !existsSync(ruta)) error(`no existe: ${ref}`);
    }
    if (nombre === 'a' && attrs.href?.length > 1 && attrs.href.startsWith('#') && attrs.href !== '#top') {
      let ancla = attrs.href.slice(1);
      try { ancla = decodeURIComponent(ancla); } catch { /* se busca tal cual */ }
      if (!ids.has(ancla)) error(`enlace a una sección que no existe: ${attrs.href}`);
    }
  }
  const marcadores = new Set(html.match(MARCADOR));
  if (marcadores.size) (publicar ? error : aviso)(`${marcadores.size} marcadores sin completar: ${[...marcadores].slice(0, 4).join(' ')}…`);
  if (statSync(archivo).size > 500 * KB) {
    aviso(`pesa ${Math.round(statSync(archivo).size / KB)} KB: conviene sacar imágenes y vídeo a archivos`);
  }
}

export function revisarSitio(sitio, { publicar = false, lista } = {}) {
  const errores = [];
  const avisos = [];
  const todos = lista ?? archivos(sitio);
  if (!existsSync(join(sitio, 'index.html'))) errores.push('falta index.html');
  for (const archivo of todos) {
    const nombre = relative(sitio, archivo);
    const error = (m) => errores.push(`${nombre}: ${m}`);
    const aviso = (m) => avisos.push(`${nombre}: ${m}`);
    const ext = extname(archivo).toLowerCase();
    if (ext === '.html') {
      revisarHtml(archivo, sitio, publicar, error, aviso);
    } else if (ext === '.css') {
      const css = readFileSync(archivo, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
      for (const m of css.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)"'\s]+))\s*\)/gi)) {
        const ref = m[1] ?? m[2] ?? m[3];
        const ruta = rutaLocal(ref, archivo, sitio);
        if (ruta && !existsSync(ruta)) error(`no existe: ${ref}`);
      }
    } else if (ext === '.js' || ext === '.mjs') {
      try {
        execFileSync(process.execPath, ['--check', archivo], { stdio: 'pipe' });
      } catch (e) {
        error(`JavaScript no válido: ${String(e.stderr).match(/^\w*Error:.*$/m)?.[0] ?? e.message}`);
      }
    } else if (ext === '.json' || ext === '.webmanifest') {
      try {
        const datos = JSON.parse(readFileSync(archivo, 'utf8'));
        const iconos = /manifest/.test(basename(archivo)) && Array.isArray(datos?.icons) ? datos.icons : [];
        for (const { src } of iconos) {
          const ruta = rutaLocal(src, archivo, sitio);
          if (ruta && !existsSync(ruta)) error(`no existe: ${src}`);
        }
      } catch (e) {
        error(`JSON no válido: ${e.message}`);
      }
    } else if (IMAGEN.test(archivo) && statSync(archivo).size > 300 * KB) {
      aviso(`pesa ${Math.round(statSync(archivo).size / KB)} KB: optimízala`);
    }
  }
  return { errores, avisos };
}

function principal() {
  const args = process.argv.slice(2);
  const publicar = args.includes('--publicar');
  const id = args.find((a) => !a.startsWith('--'));
  const proyectos = listarProyectos().filter((p) => !id || p.id === id);
  if (id && !proyectos.length) {
    console.error(`No existe proyectos/${id}`);
    process.exit(1);
  }
  if (publicar && !id) {
    console.error('Indica qué proyecto quieres publicar: <cliente>/<proyecto> --publicar');
    process.exit(1);
  }

  let fallos = 0;
  const mostrar = (titulo, { errores, avisos }) => {
    console.log(`\n${errores.length ? '✗' : '✓'} ${titulo}`);
    for (const e of errores) console.log(`  ERROR  ${e}`);
    for (const a of avisos) console.log(`  aviso  ${a}`);
    fallos += errores.length;
  };

  if (!id) {
    const lista = readdirSync(RAIZ, { withFileTypes: true })
      .filter((e) => e.isFile() && !e.name.startsWith('.')).map((e) => join(RAIZ, e.name)).concat(archivos(join(RAIZ, 'web')));
    mostrar('Web del estudio', revisarSitio(RAIZ, { lista }));
  }
  for (const proyecto of proyectos) {
    const { ficha, error } = leerFicha(proyecto.ruta);
    const sitio = join(proyecto.ruta, 'sitio');
    const r = existsSync(sitio)
      ? revisarSitio(sitio, { publicar: publicar || ficha?.estado === 'publicado' })
      : { errores: ['falta la carpeta sitio/'], avisos: [] };
    if (error) r.errores.unshift(error);
    mostrar(proyecto.id, r);
  }
  console.log(fallos ? `\n${fallos} errores por corregir.` : '\nSin errores.');
  process.exitCode = fallos ? 1 : 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) principal();
