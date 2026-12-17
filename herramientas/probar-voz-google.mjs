// Pruebas de voces gratuitas de Google Cloud Text-to-Speech (capa gratuita: 1.000.000 caracteres/mes
// en Neural2 y 1.000.000 caracteres/mes en Chirp 3 HD; uso comercial permitido).
// NO reemplaza a Santiago ni modifica episodios: solo genera muestras en canal/pruebas-de-voz/ para comparar.
//
//   node probar-voz-google.mjs --configurar      # guarda GOOGLE_TTS_API_KEY en herramientas/.env sin mostrarla
//   node probar-voz-google.mjs --listar          # lista las voces es-US disponibles (Chirp 3 HD y Neural2)
//   node probar-voz-google.mjs                   # genera 6 muestras leyendo el mismo texto que santiago.mp3
//   node probar-voz-google.mjs --forzar          # regenera las muestras aunque ya existan
//
// Guía paso a paso: herramientas/probar-voz-google.md
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {createInterface} from 'node:readline/promises';
import {stdin, stdout} from 'node:process';
import {fileURLToPath} from 'node:url';

const envPath = fileURLToPath(new URL('./.env', import.meta.url));
const salidaDir = fileURLToPath(new URL('../canal/pruebas-de-voz/', import.meta.url));
const API = 'https://texttospeech.googleapis.com/v1';

// Mismo texto exacto de muestras-voz.mjs (santiago.mp3) para comparar mano a mano.
const TEXTO =
  'Ahora mismo te mueves a más de mil kilómetros por hora… y nunca lo sentiste. ' +
  '¿Por qué? ¿Y qué pasaría si eso se detuviera de golpe? ' +
  'Hoy vamos a detener la Tierra dos veces. Primero de golpe, como en las películas. ' +
  'Después muy despacio, como lo haría la naturaleza.';

// Candidatas en español latinoamericano (es-US): Chirp 3 HD (más expresivas) + Neural2 (clásicas muy claras).
const CANDIDATAS = [
  {archivo: 'google-chirp3-charon.mp3', name: 'es-US-Chirp3-HD-Charon', nota: 'Chirp 3 HD · hombre, informativo y firme'},
  {archivo: 'google-chirp3-puck.mp3', name: 'es-US-Chirp3-HD-Puck', nota: 'Chirp 3 HD · hombre, entusiasta y ágil'},
  {archivo: 'google-chirp3-fenrir.mp3', name: 'es-US-Chirp3-HD-Fenrir', nota: 'Chirp 3 HD · hombre, expresivo y cálido'},
  {archivo: 'google-chirp3-kore.mp3', name: 'es-US-Chirp3-HD-Kore', nota: 'Chirp 3 HD · mujer, clara y firme'},
  {archivo: 'google-neural2-b.mp3', name: 'es-US-Neural2-B', nota: 'Neural2 · hombre, neutro'},
  {archivo: 'google-neural2-c.mp3', name: 'es-US-Neural2-C', nota: 'Neural2 · hombre, algo más grave'},
];

const args = new Set(process.argv.slice(2));

function leerApiKey() {
  if (!existsSync(envPath)) return '';
  const lineas = readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const l of lineas) {
    const m = l.match(/^\s*GOOGLE_TTS_API_KEY\s*=\s*(.+?)\s*$/);
    if (m) return m[1].replace(/^["']|["']$/g, '').trim();
  }
  return '';
}

function guardarApiKey(clave) {
  const contenido = existsSync(envPath) ? readFileSync(envPath, 'utf8') : '';
  const lineas = contenido ? contenido.split(/\r?\n/) : [];
  let actualizada = false;
  const nuevas = lineas.map((l) => {
    if (/^\s*GOOGLE_TTS_API_KEY\s*=/.test(l)) {
      actualizada = true;
      return `GOOGLE_TTS_API_KEY=${clave}`;
    }
    return l;
  });
  if (!actualizada) {
    if (nuevas.length && nuevas[nuevas.length - 1] !== '') nuevas.push('');
    nuevas.push(`GOOGLE_TTS_API_KEY=${clave}`);
  }
  writeFileSync(envPath, nuevas.join('\n').replace(/\n*$/, '\n'), 'utf8');
}

if (args.has('--configurar')) {
  const rl = createInterface({input: stdin, output: stdout});
  const clave = (await rl.question('Pega tu API Key de Google Cloud Text-to-Speech: ')).trim();
  rl.close();
  if (!clave) {
    console.error('No se pegó ninguna clave.');
    process.exit(1);
  }
  guardarApiKey(clave);
  console.log('Listo: GOOGLE_TTS_API_KEY guardada en herramientas/.env (sin tocar ElevenLabs).');
  console.log('Ahora corre: node probar-voz-google.mjs');
  process.exit(0);
}

const apiKey = leerApiKey();
if (!apiKey) {
  console.error(
    'Falta GOOGLE_TTS_API_KEY en herramientas/.env.\n' +
      'Sigue los 3 pasos de herramientas/probar-voz-google.md y luego corre:\n' +
      '  node probar-voz-google.mjs --configurar',
  );
  process.exit(1);
}

if (args.has('--listar')) {
  const r = await fetch(`${API}/voices?languageCode=es-US&key=${encodeURIComponent(apiKey)}`);
  const datos = await r.json();
  if (!r.ok) {
    console.error(`Error ${r.status}: ${datos.error?.message ?? JSON.stringify(datos)}`);
    process.exit(1);
  }
  const voces = (datos.voices ?? []).filter((v) => /Chirp3-HD|Neural2/.test(v.name));
  console.log(`Voces es-US (Chirp 3 HD y Neural2) disponibles: ${voces.length}\n`);
  for (const v of voces) console.log(`  ${v.name.padEnd(28)} ${v.ssmlGender}`);
  process.exit(0);
}

mkdirSync(salidaDir, {recursive: true});
const forzar = args.has('--forzar');
let caracteres = 0;

for (const v of CANDIDATAS) {
  const destino = `${salidaDir}${v.archivo}`;
  if (existsSync(destino) && !forzar) {
    console.log(`ya existe (usa --forzar para regenerar): canal/pruebas-de-voz/${v.archivo}`);
    continue;
  }
  const r = await fetch(`${API}/text:synthesize?key=${encodeURIComponent(apiKey)}`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json; charset=UTF-8'},
    body: JSON.stringify({
      input: {text: TEXTO},
      voice: {languageCode: 'es-US', name: v.name},
      audioConfig: {audioEncoding: 'MP3'},
    }),
  });
  const datos = await r.json();
  if (!r.ok) {
    console.error(`Error con ${v.name} (${r.status}): ${datos.error?.message ?? JSON.stringify(datos)}`);
    continue;
  }
  writeFileSync(destino, Buffer.from(datos.audioContent, 'base64'));
  caracteres += TEXTO.length;
  console.log(`listo: canal/pruebas-de-voz/${v.archivo}  (${v.nota})`);
}

console.log(`\nCaracteres usados en esta prueba: ${caracteres} (de 1.000.000 gratis/mes).`);
console.log('Compara estos MP3 contra canal/pruebas-de-voz/santiago.mp3.');
