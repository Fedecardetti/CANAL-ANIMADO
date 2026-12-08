// Genera música instrumental con ElevenLabs Music (modelo music_v2_5). CONSUME CRÉDITOS.
// No pisa archivos existentes.
//
//   node musica.mjs muestra <salida.mp3> <segundos> "<descripción en inglés>"
//       Pista corta a partir de una descripción (para elegir estilo).
//   node musica.mjs plan <plan.json> <salida.mp3>
//       Pista completa a partir de un plan por secciones (chunks con duration_ms y estilos).
//       OJO: en un plan, `text` es la LETRA de la sección (cada renglón se canta o se dice) y la API no deja forzar
//       la música instrumental. Por eso de cada `text` se manda solo el nombre de la sección ("[Intro]"); los renglones
//       de abajo quedan como notas para nosotros y la música se guía con los estilos. Con `"letra": true` en el plan se
//       manda el texto completo (solo para una canción con letra). El Short 008 v1 salió con una voz que "decía" las
//       descripciones por esto. La muestra (`muestra`) sí es instrumental garantizada.
//
// Rutas relativas a la carpeta del proyecto. Al terminar muestra la duración del archivo y
// los créditos que consumió (diferencia del contador de la cuenta antes y después).
import {createWriteStream, existsSync, mkdirSync, readFileSync} from 'node:fs';
import {dirname, resolve} from 'node:path';
import {pipeline} from 'node:stream/promises';
import {Readable} from 'node:stream';
import {execSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {client} from './elevenlabs.mjs';

const MODELO_MUSICA = 'music_v2_5';
const raiz = fileURLToPath(new URL('../', import.meta.url));
const [modo, ...args] = process.argv.slice(2);

const creditosUsados = async () => (await client.user.subscription.get()).characterCount;

const guardar = async (audio, salida) => {
  mkdirSync(dirname(salida), {recursive: true});
  const flujo = typeof audio.getReader === 'function' ? Readable.fromWeb(audio) : audio;
  await pipeline(flujo, createWriteStream(salida, {flags: 'wx'}));
};

// Sin letra: solo "[Sección]" y estilos negativos de voz, para que nada se cante ni se diga.
const SIN_VOZ = ['vocals', 'singing', 'spoken word', 'voice', 'humming', 'choir'];
const soloSeccion = (texto) => {
  const primera = texto.split('\n')[0].trim();
  return /^\[.{1,100}\]$/.test(primera) ? primera : '[Instrumental]';
};

const duracion = (archivo) =>
  Number(execSync(`npx remotion ffprobe -v error -show_entries format=duration -of csv=p=0 "${archivo}"`, {cwd: raiz, encoding: 'utf8'}).trim());

let salida;
let pedido;
if (modo === 'muestra' && args.length === 3) {
  const [archivo, segundos, descripcion] = args;
  salida = resolve(raiz, archivo);
  pedido = {prompt: descripcion, musicLengthMs: Math.round(Number(segundos) * 1000), forceInstrumental: true, modelId: MODELO_MUSICA};
} else if (modo === 'plan' && args.length === 2) {
  const [planArchivo, archivo] = args;
  salida = resolve(raiz, archivo);
  const plan = JSON.parse(readFileSync(resolve(raiz, planArchivo), 'utf8'));
  const conLetra = plan.letra === true;
  pedido = {
    compositionPlan: {
      chunks: plan.chunks.map((c) => ({
        text: conLetra ? c.text : soloSeccion(c.text),
        durationMs: c.duration_ms,
        positiveStyles: c.positive_styles,
        negativeStyles: conLetra ? c.negative_styles : [...new Set([...(c.negative_styles ?? []), ...SIN_VOZ])],
        contextAdherence: c.context_adherence ?? 'high',
      })),
    },
    modelId: MODELO_MUSICA,
    ...(plan.seed !== undefined ? {seed: plan.seed} : {}),
  };
} else {
  console.error('Uso:\n  node musica.mjs muestra <salida.mp3> <segundos> "<descripción>"\n  node musica.mjs plan <plan.json> <salida.mp3>');
  process.exit(1);
}

if (existsSync(salida)) {
  console.error(`Ya existe ${salida}. No se pisa: elegí otro nombre (otra versión).`);
  process.exit(1);
}

const antes = await creditosUsados();
const audio = await client.music.compose(pedido);
await guardar(audio, salida);
// El contador de la cuenta se actualiza con unos segundos de demora: esperar hasta 60 s.
let despues = await creditosUsados();
for (let i = 0; i < 12 && despues === antes; i++) {
  await new Promise((r) => setTimeout(r, 5000));
  despues = await creditosUsados();
}
console.log(`Listo: ${salida}`);
console.log(`Duración: ${duracion(salida).toFixed(1)} s · créditos consumidos: ${despues - antes} (usados en el mes: ${despues})`);
