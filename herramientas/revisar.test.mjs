// node --test herramientas/revisar.test.mjs
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { revisarSitio } from './revisar.mjs';

const pagina = (cuerpo, cabeza = '') => `<!DOCTYPE html><html lang="es"><head>
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Prueba</title>
<meta name="description" content="Prueba">${cabeza}</head><body><h1>Prueba</h1>${cuerpo}</body></html>`;

function revisar(archivos, opciones) {
  const dir = mkdtempSync(join(tmpdir(), 'revisar-'));
  try {
    for (const [nombre, texto] of Object.entries(archivos)) writeFileSync(join(dir, nombre), texto);
    return revisarSitio(dir, opciones);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test('una página correcta no da errores', () => {
  const html = pagina('<a href="#a">A</a><p id="a"></p><a href="https://example.com">B</a><script>var x = "<img>";</script>');
  assert.deepEqual(revisar({ 'index.html': html }, { publicar: true }).errores, []);
});

for (const [caso, archivos, esperado] of [
  ['imagen sin alt', { 'index.html': pagina('<img src="data:,">') }, /sin alt/],
  ['archivo inexistente', { 'index.html': pagina('<img src="no.png" alt="">') }, /no existe: no\.png/],
  ['ancla rota', { 'index.html': pagina('<a href="#nada">A</a>') }, /sección que no existe/],
  ['id repetido', { 'index.html': pagina('<p id="a"></p><p id="a"></p>') }, /id repetido/],
  ['recurso inseguro', { 'index.html': pagina('<img src="http://example.com/a.png" alt="">') }, /sin https/],
  ['script en línea roto', { 'index.html': pagina('<script>var = ;</script>') }, /en línea no válido/],
  ['archivo js roto', { 'index.html': pagina(''), 'a.js': 'function (' }, /JavaScript no válido/],
  ['json roto', { 'index.html': pagina(''), 'a.json': '{' }, /JSON no válido/],
  ['css con imagen inexistente', { 'index.html': pagina(''), 'a.css': 'a{background:url(no.png)}' }, /no existe: no\.png/],
  ['sin index', {}, /falta index/],
]) {
  test(`detecta: ${caso}`, () => {
    const { errores } = revisar(archivos);
    assert.equal(errores.length, 1, errores.join('\n'));
    assert.match(errores[0], esperado);
  });
}

test('marcadores y noindex solo bloquean al publicar', () => {
  const sitio = { 'index.html': pagina('<p>[[TEXTO]]</p>', '<meta name="robots" content="noindex">') };
  assert.equal(revisar(sitio).errores.length, 0);
  assert.equal(revisar(sitio, { publicar: true }).errores.length, 2);
});
