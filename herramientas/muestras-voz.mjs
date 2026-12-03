// Genera una muestra corta con cada voz candidata, leyendo el mismo texto, para elegir
// la voz del canal. CONSUME CRÉDITOS (aprox. un crédito por caracter y por voz).
//
//   node muestras-voz.mjs            # genera las muestras que falten (no repite las existentes)
//
// Salida: canal/pruebas-de-voz/<nombre>.mp3
import {existsSync, mkdirSync, createWriteStream} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {Readable} from 'node:stream';
import {pipeline} from 'node:stream/promises';
import {client, MODELO, IDIOMA, AJUSTES_NARRACION} from './elevenlabs.mjs';

// Candidatas: biblioteca de ElevenLabs, español neutro latinoamericano, sin costo extra,
// aviso de 730 días antes de que el dueño pueda retirarlas (búsqueda del 2026-12-03).
const CANDIDATAS = [
  {nombre: 'santiago', voiceId: 'w7IU2bIH6xHcyfkUUWi3', nota: 'hombre, adulto, entusiasta; muy usada'},
  {nombre: 'mateo', voiceId: 'WMpAKHr8NOKA29XOHZkk', nota: 'hombre, joven, "creador de contenido"; poco usada'},
  {nombre: 'ninoska', voiceId: 'zl1Ut8dvwcVSuQSB9XkG', nota: 'mujer, adulta, para videos explicativos'},
  {nombre: 'tatiana', voiceId: '2rigMbVWLdqtBSCahJFX', nota: 'mujer, adulta, tono sabio; muy usada'},
];

// Gancho + promesa del guion 001: representa el tono real del canal.
const TEXTO =
  'Ahora mismo te mueves a más de mil kilómetros por hora… y nunca lo sentiste. ' +
  '¿Por qué? ¿Y qué pasaría si eso se detuviera de golpe? ' +
  'Hoy vamos a detener la Tierra dos veces. Primero de golpe, como en las películas. ' +
  'Después muy despacio, como lo haría la naturaleza.';

const salida = fileURLToPath(new URL('../canal/pruebas-de-voz/', import.meta.url));
mkdirSync(salida, {recursive: true});

let caracteres = 0;
for (const v of CANDIDATAS) {
  const archivo = `${salida}${v.nombre}.mp3`;
  if (existsSync(archivo)) {
    console.log(`ya existe, no se regenera: ${v.nombre}.mp3`);
    continue;
  }
  const audio = await client.textToSpeech.convert(v.voiceId, {
    text: TEXTO,
    modelId: MODELO,
    languageCode: IDIOMA,
    voiceSettings: AJUSTES_NARRACION,
  });
  // convert() devuelve un ReadableStream web: se pasa a stream de Node para escribirlo.
  await pipeline(Readable.fromWeb(audio), createWriteStream(archivo));
  caracteres += TEXTO.length;
  console.log(`listo: canal/pruebas-de-voz/${v.nombre}.mp3  (${v.nota})`);
}
console.log(`\nCaracteres enviados: ${caracteres}`);
