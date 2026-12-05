// Genera la narración de un episodio a partir de su guion, una escena por archivo.
// CONSUME CRÉDITOS. No regenera escenas que ya existen salvo que se pida con --forzar.
//
//   node narrar.mjs <NNN-slug> <vN>                 # p. ej.: node narrar.mjs 001-si-la-tierra-dejara-de-girar v1
//   node narrar.mjs <NNN-slug> <vN> --forzar 5,7    # regenera solo las escenas 5 y 7
//   node narrar.mjs <NNN-slug> <vN> --solo 1        # narra solo la escena 1 (prueba barata de pronunciación);
//                                                   # no arma índice ni archivo completo. Después, sin --solo,
//                                                   # se narra el resto sin repetir la escena ya hecha.
//
// Lee:     episodios/<slug>/guion/<slug>-guion-<vN>.md  (las líneas "> " de "## Guion por escenas")
// Escribe: public/<slug>/voz-<vN>/escena-NN.mp3        audio de cada escena
//          public/<slug>/voz-<vN>/escena-NN.json       texto + tiempo de cada palabra (subtítulos, sincronía)
//          public/<slug>/voz-<vN>/narracion.json       índice: escenas, archivos y duraciones
//          episodios/<slug>/narracion/<slug>-narracion-<vN>.mp3   todo junto, para escuchar
import {readFileSync, writeFileSync, existsSync, mkdirSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {client, MODELO, IDIOMA, AJUSTES_NARRACION} from './elevenlabs.mjs';

const VOZ_SANTIAGO = 'w7IU2bIH6xHcyfkUUWi3'; // ver canal/voz.md

const [slug, version, ...resto] = process.argv.slice(2);
if (!slug || !/^v\d+$/.test(version ?? '')) {
  console.error('Uso: node narrar.mjs <NNN-slug> <vN> [--forzar 5,7] [--solo 1]');
  process.exit(1);
}
const iForzar = resto.indexOf('--forzar');
const forzar = new Set(iForzar >= 0 ? resto[iForzar + 1].split(',').map(Number) : []);
const iSolo = resto.indexOf('--solo');
const solo = new Set(iSolo >= 0 ? resto[iSolo + 1].split(',').map(Number) : []);

const raiz = fileURLToPath(new URL('../', import.meta.url));
const guionPath = `${raiz}episodios/${slug}/guion/${slug}-guion-${version}.md`;
const vozDir = `${raiz}public/${slug}/voz-${version}/`;
const narracionDir = `${raiz}episodios/${slug}/narracion/`;
if (!existsSync(guionPath)) {
  console.error(`No existe el guion: ${guionPath}`);
  process.exit(1);
}
mkdirSync(vozDir, {recursive: true});
mkdirSync(narracionDir, {recursive: true});

// --- Leer escenas del guion ---
const md = readFileSync(guionPath, 'utf8');
const seccion = md.slice(md.indexOf('## Guion por escenas'), md.indexOf('## Fuentes de los datos'));
const escenas = [];
for (const bloque of seccion.split(/\n### Escena /).slice(1)) {
  const [cabecera, ...lineas] = bloque.split('\n');
  const m = cabecera.match(/^(\d+) · (.+?) · /);
  const texto = lineas.filter((l) => l.startsWith('> ')).map((l) => l.slice(2)).join(' ').trim();
  if (m && texto) escenas.push({numero: Number(m[1]), nombre: m[2], texto});
}
if (!escenas.length) {
  console.error('No encontré escenas con narración en el guion.');
  process.exit(1);
}

const nn = (n) => String(n).padStart(2, '0');
const duracion = (archivo) =>
  Number(
    execSync(
      `npx remotion ffprobe -v error -show_entries format=duration -of csv=p=0 "${archivo}"`,
      {cwd: raiz, encoding: 'utf8'},
    )
      .trim()
      .split('\n')
      .pop(),
  );

// Agrupa la alineación por caracteres en palabras con inicio y fin (segundos).
const palabras = ({characters, characterStartTimesSeconds: ini, characterEndTimesSeconds: fin}) => {
  const out = [];
  let actual = null;
  characters.forEach((c, i) => {
    if (/\s/.test(c)) {
      if (actual) out.push(actual);
      actual = null;
    } else if (!actual) {
      actual = {palabra: c, inicio: ini[i], fin: fin[i]};
    } else {
      actual.palabra += c;
      actual.fin = fin[i];
    }
  });
  if (actual) out.push(actual);
  return out;
};

// --- Generar ---
let caracteres = 0;
for (const [i, e] of escenas.entries()) {
  if (solo.size && !solo.has(e.numero)) continue;
  const base = `${vozDir}escena-${nn(e.numero)}`;
  if (existsSync(`${base}.mp3`) && !forzar.has(e.numero)) {
    console.log(`escena ${nn(e.numero)}: ya existe, no se regenera`);
    continue;
  }
  const r = await client.textToSpeech.convertWithTimestamps(VOZ_SANTIAGO, {
    text: e.texto,
    modelId: MODELO,
    languageCode: IDIOMA,
    voiceSettings: AJUSTES_NARRACION,
    outputFormat: 'mp3_44100_128',
    // Contexto para que no haya saltos de tono entre escenas (request stitching).
    previousText: escenas[i - 1]?.texto,
    nextText: escenas[i + 1]?.texto,
  });
  writeFileSync(`${base}.mp3`, Buffer.from(r.audioBase64, 'base64'));
  writeFileSync(
    `${base}.json`,
    JSON.stringify({escena: e.numero, nombre: e.nombre, texto: e.texto, palabras: palabras(r.alignment)}, null, 1),
  );
  caracteres += e.texto.length;
  console.log(`escena ${nn(e.numero)}: lista (${e.nombre})`);
}

// --- Modo --solo: informar y salir sin índice ni archivo completo ---
if (solo.size) {
  for (const n of solo) {
    const archivo = `${vozDir}escena-${nn(n)}.mp3`;
    if (existsSync(archivo)) console.log(`escena ${nn(n)}: ${duracion(archivo).toFixed(1)} s → public/${slug}/voz-${version}/escena-${nn(n)}.mp3`);
    else console.log(`escena ${nn(n)}: no existe en el guion`);
  }
  console.log(`
Caracteres enviados: ${caracteres}`);
  console.log('Modo --solo: sin índice ni archivo completo. Para el resto, correr sin --solo.');
  process.exit(0);
}

// --- Índice con duraciones reales ---
const indice = escenas.map((e) => {
  const archivo = `escena-${nn(e.numero)}.mp3`;
  return {escena: e.numero, nombre: e.nombre, archivo, duracion: duracion(`${vozDir}${archivo}`)};
});
writeFileSync(
  `${vozDir}narracion.json`,
  JSON.stringify({episodio: slug, version, voz: VOZ_SANTIAGO, modelo: MODELO, escenas: indice}, null, 1),
);

// --- Todo junto para escuchar (mismo formato en todas las escenas: se une sin recodificar) ---
// La lista va a la carpeta temporal: tiene rutas absolutas y no debe quedar en public/.
const lista = join(tmpdir(), `narrar-${slug}-${version}.txt`);
writeFileSync(lista, indice.map((e) => `file '${vozDir}${e.archivo}'`.replaceAll('\\', '/')).join('\n'));
const completo = `${narracionDir}${slug}-narracion-${version}.mp3`;
execSync(`npx remotion ffmpeg -v error -y -f concat -safe 0 -i "${lista}" -c copy "${completo}"`, {cwd: raiz});
rmSync(lista, {force: true});

const total = indice.reduce((s, e) => s + e.duracion, 0);
const mmss = (x) => `${Math.floor(x / 60)}:${String(Math.round(x % 60)).padStart(2, '0')}`;
console.log(`\nCaracteres enviados: ${caracteres}`);
console.log(`Duración total de la narración: ${mmss(total)} (${escenas.length} escenas)`);
console.log(`Para escuchar todo: episodios/${slug}/narracion/${slug}-narracion-${version}.mp3`);
