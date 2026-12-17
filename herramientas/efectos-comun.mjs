// Genera la librería reutilizable de 10 efectos de sonido (SFX) en public/comun/efectos/
// usando ElevenLabs Sound Effects (plan Starter, uso comercial). No regenera archivos que ya existen.
import {existsSync, mkdirSync, writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {client} from './elevenlabs.mjs';

const carpeta = fileURLToPath(new URL('../public/comun/efectos/', import.meta.url));
const pedidos = [
  {archivo: 'whoosh.mp3', durationSeconds: 0.8, text: 'Fast crisp clean motion graphics whoosh transition sound, airy modern explainer animation, no music, no voice.'},
  {archivo: 'pop.mp3', durationSeconds: 0.6, text: 'Single snappy playful cartoon UI pop sound effect for text appearing on screen, clean crisp, no music.'},
  {archivo: 'impacto.mp3', durationSeconds: 1.0, text: 'Deep clean stylized bass thud impact sound for heavy weight landing in a 2D animation, punchy, no distortion, no music.'},
  {archivo: 'resorte.mp3', durationSeconds: 0.9, text: 'Short playful stylized bouncy boing spring sound for a cute animated character bouncing, clean modern cartoon, no music.'},
  {archivo: 'vapor.mp3', durationSeconds: 1.4, text: 'Crisp short pressurized white steam hiss burst releasing upward, clean science animation sound effect, no music.'},
  {archivo: 'tictac.mp3', durationSeconds: 1.5, text: 'Three crisp mechanical stopwatch ticks in steady tense rhythm, clean minimal timer sound effect, no music.'},
  {archivo: 'alarma.mp3', durationSeconds: 1.1, text: 'Two short subtle sci-fi laboratory caution beeps, clean and modern, not harsh or loud, educational animation, no music.'},
  {archivo: 'latido.mp3', durationSeconds: 1.6, text: 'Clear rhythmic double human heartbeat lub-dub lub-dub, warm low thump for anatomy science animation, no music.'},
  {archivo: 'metal.mp3', durationSeconds: 1.0, text: 'Single clean solid steel clang ring sound effect, crisp metallic resonance for science explainer animation, no music.'},
  {archivo: 'campana.mp3', durationSeconds: 1.2, text: 'Single bright friendly crystal chime ding for a scientific aha moment or challenge complete, clean decay, no music.'},
];

mkdirSync(carpeta, {recursive: true});
const creditos = async () => (await client.user.subscription.get()).characterCount;
const antes = await creditos();

for (const {archivo, ...pedido} of pedidos) {
  const salida = `${carpeta}/${archivo}`;
  if (existsSync(salida)) {
    console.log(`Ya existe: ${archivo}`);
    continue;
  }
  const audio = await client.textToSoundEffects.convert(
    {...pedido, modelId: 'eleven_text_to_sound_v3', promptInfluence: 0.55},
    {maxRetries: 1},
  );
  const partes = [];
  for await (const parte of audio) partes.push(Buffer.from(parte));
  const buffer = Buffer.concat(partes);
  assert(buffer.length > 800, `Audio vacío en ${archivo}`);
  writeFileSync(salida, buffer, {flag: 'wx'});
  console.log(`SFX generado: ${archivo} (${buffer.length} bytes)`);
}

const despues = await creditos();
writeFileSync(
  `${carpeta}/licencia.json`,
  JSON.stringify({fuente: 'ElevenLabs Sound Effects (plan Starter, uso comercial)', modelo: 'eleven_text_to_sound_v3', fecha: '2026-12-17', antes, despues, pedidos}, null, 2),
);
console.log(`Librería SFX lista en public/comun/efectos/ (contador: ${antes} → ${despues})`);
