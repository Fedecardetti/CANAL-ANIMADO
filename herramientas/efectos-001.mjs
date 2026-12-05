// Generación acotada del episodio 001: 8 segundos en total; no repite archivos existentes.
import {existsSync, mkdirSync, writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {client} from './elevenlabs.mjs';

const carpeta = fileURLToPath(new URL('../public/001-si-la-tierra-dejara-de-girar/efectos/', import.meta.url));
const pedidos = [
  {archivo: 'viento-v1.mp3', durationSeconds: 3, text: 'Soft stylized gust of wind sweeping past, airy and smooth, educational animation, no voices, no music, gentle onset and fade out.'},
  {archivo: 'agua-v1.mp3', durationSeconds: 3, text: 'A small soft ocean wave washing and receding, clean gentle water swish for a science animation, no voices, no music, gentle onset and fade out.'},
  {archivo: 'campana-v1.mp3', durationSeconds: 2, text: 'One delicate glass bell ding with a soft short decay, friendly scientific discovery, not a melody, no voices, no music, no harsh attack.'},
];
assert.equal(pedidos.reduce((n, p) => n + p.durationSeconds, 0), 8);
assert.equal(new Set(pedidos.map(p => p.archivo)).size, pedidos.length);
if (pedidos.every(p => existsSync(`${carpeta}/${p.archivo}`))) {
  console.log('Los tres efectos ya existen; no se consume crédito ni se cambia el registro.');
  process.exit(0);
}
mkdirSync(carpeta, {recursive: true});
const creditos = async () => {
  try { return (await client.user.subscription.get()).characterCount; }
  catch { console.error('No se pudo consultar el contador de créditos.'); process.exit(1); }
};
const antes = await creditos();
for (const {archivo, ...pedido} of pedidos) {
  const salida = `${carpeta}/${archivo}`;
  if (existsSync(salida)) { console.log(`Ya existe: ${archivo}`); continue; }
  try {
    const audio = await client.textToSoundEffects.convert({...pedido, modelId: 'eleven_text_to_sound_v3', promptInfluence: 0.5}, {maxRetries: 0});
    const partes = [];
    for await (const parte of audio) partes.push(Buffer.from(parte));
    const buffer = Buffer.concat(partes);
    assert(buffer.length > 1000, 'Audio vacío o incompleto');
    writeFileSync(salida, buffer, {flag: 'wx'});
    console.log(`Generado: ${archivo} (${buffer.length} bytes)`);
  } catch (error) {
    console.error(`No se pudo generar ${archivo}; código HTTP: ${error.statusCode ?? 'no disponible'}. No se reintenta automáticamente.`);
    process.exitCode = 1;
    break;
  }
}
const despues = await creditos();
writeFileSync(`${carpeta}/generacion-v1.json`, JSON.stringify({modelo: 'eleven_text_to_sound_v3', antes, despues, consumoObservado: despues - antes, pedidos}, null, 2));
console.log(`Contador: ${antes} → ${despues}; puede actualizarse con demora.`);
