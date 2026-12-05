// Genera subtítulos y tiempos a partir del montaje y de las palabras ya aprobadas.
// Uso: node herramientas/preparar-publicacion-001.mjs (solo derivados en borrador).
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname} from 'node:path';
import assert from 'node:assert/strict';

const raiz = new URL('../', import.meta.url);
const slug = '001-si-la-tierra-dejara-de-girar';
const leer = p => readFileSync(new URL(p, raiz), 'utf8');
const guardar = (p, texto) => {
  const ruta = fileURLToPath(new URL(p, raiz));
  mkdirSync(dirname(ruta), {recursive: true});
  writeFileSync(ruta, texto);
};
const video = leer(`src/episodios/${slug}/v1/Video.tsx`);
// shortcut: lee la tabla literal actual, migrar a datos compartidos si cambia su estructura.
const duraciones = [...video.matchAll(/Componente: \w+, duracion: (\d+)/g)].map(m => Number(m[1]));
const sueltas = [...leer('src/Root.tsx').matchAll(/id="Ep001-v1-(?:E\d+|Final)"[^\n]*durationInFrames=\{(\d+)\}/g)].map(m => Number(m[1]));
assert.equal(duraciones.length, 19);
assert.deepEqual(duraciones, sueltas, 'Las duraciones del montaje y las escenas deben coincidir');
const inicios = [];
let cursor = 0;
for (const duracion of duraciones) { inicios.push(cursor); cursor += duracion - 12; }
const total = cursor + 12;
const escenas = Array.from({length: 18}, (_, i) => JSON.parse(leer(`public/${slug}/voz-v1/escena-${String(i + 1).padStart(2, '0')}.json`)));
const normalizar = t => t.replace(/\s+/g, ' ').trim();
for (const e of escenas) {
  assert.equal(normalizar(e.palabras.map(p => p.palabra).join(' ')), normalizar(e.texto), `Texto distinto en escena ${e.escena}`);
  e.palabras.forEach((p, i) => {
    assert(p.inicio >= 0 && p.fin > p.inicio);
    assert(i === 0 || p.inicio >= e.palabras[i - 1].fin - 0.001);
  });
}

const agrupar = palabras => {
  const grupos = [];
  let grupo = [];
  const cerrar = () => {
    if (!grupo.length) return;
    grupos.push({text: grupo.map(p => p.palabra).join(' '), startMs: Math.round(grupo[0].inicio * 1000), endMs: Math.round(grupo.at(-1).fin * 1000), timestampMs: null, confidence: null});
    grupo = [];
  };
  for (const p of palabras) {
    if (grupo.length && (grupo.map(w => w.palabra).join(' ').length + p.palabra.length + 1 > 40 || p.fin - grupo[0].inicio > 3.5 || p.inicio - grupo.at(-1).fin > 0.6)) cerrar();
    grupo.push(p);
    if (/[.!?]$/.test(p.palabra)) cerrar();
  }
  cerrar();
  return grupos;
};
const reloj = ms => {
  const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60;
  return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')},${String(ms % 1000).padStart(3,'0')}`;
};
const srt = grupos => grupos.map((g, i) => `${i + 1}\n${reloj(g.startMs)} --> ${reloj(g.endMs)}\n${g.text}\n`).join('\n');
const validar = (grupos, limite) => grupos.forEach((g, i) => {
  assert(g.startMs >= 0 && g.endMs > g.startMs && g.endMs <= limite);
  assert(i === 0 || g.startMs >= grupos[i - 1].endMs);
  assert(g.text.length <= 40);
});
const subtitulos = escenas.flatMap((e, i) => agrupar(e.palabras.map(p => ({...p, inicio: p.inicio + (inicios[i] + 12) / 30, fin: p.fin + (inicios[i] + 12) / 30}))));
validar(subtitulos, total / 30 * 1000);
guardar(`public/${slug}/subtitulos-v1/captions.json`, JSON.stringify(subtitulos, null, 2));
guardar(`episodios/${slug}/subtitulos/${slug}-subtitulos-v1.srt`, srt(subtitulos));

const cortes = [
  {id: 1, titulo: 'La Tierra gira. ¿Por qué no lo sientes?', segmentos: [{escena: 3, desde: 69, hasta: 861}]},
  {id: 2, titulo: 'Sin giro, el mar cambiaría de lugar', segmentos: [{escena: 11, desde: 100, hasta: 875}, {escena: 12, desde: 0, hasta: 599}]},
  {id: 3, titulo: 'La Luna está frenando la Tierra', segmentos: [{escena: 15, desde: 249, hasta: 1015}, {escena: 16, desde: 0, hasta: 606}]},
];
for (const corte of cortes) {
  let offset = 0;
  corte.captions = [];
  for (const s of corte.segmentos) {
    assert(s.desde >= 0 && s.hasta <= duraciones[s.escena - 1] && s.hasta > s.desde);
    s.inicio = offset;
    const palabras = escenas[s.escena - 1].palabras.filter(p => (p.inicio * 30 + 12) >= s.desde - 0.6 && (p.fin * 30 + 12) <= s.hasta);
    corte.captions.push(...agrupar(palabras.map(p => ({...p, inicio: Math.max(0, p.inicio + (12 - s.desde + offset) / 30), fin: p.fin + (12 - s.desde + offset) / 30}))));
    offset += s.hasta - s.desde;
  }
  corte.duracion = offset;
  assert(offset >= 600 && offset <= 1650);
  const id = corte.id === 1 ? 'Ep001-Short-v1' : `Ep001-Short0${corte.id}-v1`;
  assert(leer('src/Root.tsx').includes(`id="${id}" component={Short001v1} durationInFrames={${offset}}`), 'Actualizar también la duración del Short registrado');
  validar(corte.captions, offset / 30 * 1000);
  guardar(`episodios/${slug}/subtitulos/${slug}-short-0${corte.id}-v1.srt`, srt(corte.captions));
}
guardar(`public/${slug}/shorts-v1/cortes.json`, JSON.stringify(cortes, null, 2));
const capitulos = [
  [0, 'Si la Tierra se detuviera'], [2, 'Por qué no sentimos girar'], [3, 'A qué velocidad viajamos'],
  [4, 'El frenazo y sus consecuencias'], [6, 'El viento y los océanos'], [8, 'Si se detuviera despacio'],
  [9, 'Un día de un año'], [10, 'El mar cambiaría de lugar'], [12, 'Cambiarían el clima y tu peso'],
  [13, 'La incógnita del campo magnético'], [14, 'La Luna ya nos frena'], [15, 'Los días de los dinosaurios'],
  [16, '¿Se detendrá algún día?'], [17, 'El café sigue en orden'],
].map(([i, nombre]) => ({segundos: Math.floor(inicios[i] / 30), nombre}));
assert.equal(capitulos[0].segundos, 0);
assert(capitulos.length >= 3);
capitulos.forEach((c, i) => assert((capitulos[i + 1]?.segundos ?? total / 30) - c.segundos >= 10));
guardar(`episodios/${slug}/publicacion/capitulos-v1.txt`, capitulos.map(c => `${String(Math.floor(c.segundos / 60)).padStart(2,'0')}:${String(c.segundos % 60).padStart(2,'0')} ${c.nombre}`).join('\n') + '\n');
assert(leer(`episodios/${slug}/publicacion/descripcion-v1.txt`).includes(leer(`episodios/${slug}/publicacion/capitulos-v1.txt`).trim()), 'Actualizar los capítulos de la descripción');
guardar(`episodios/${slug}/publicacion/tiempos-v1.json`, JSON.stringify({fps: 30, totalFotogramas: total, inicios, duraciones, capitulos, shorts: cortes.map(({captions, ...c}) => c)}, null, 2));
console.log(JSON.stringify({totalFotogramas: total, segundos: total / 30, subtitulos: subtitulos.length, shorts: cortes.map(c => ({id: c.id, fotogramas: c.duracion}))}));
