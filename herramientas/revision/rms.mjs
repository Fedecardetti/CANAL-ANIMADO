// Uso: node rms.mjs archivo.wav — nivel RMS medio y pico (dBFS) de un WAV PCM 16 bits.
import {readFileSync} from 'node:fs';
const b = readFileSync(process.argv[2]);
let p = 12, datos = null, canales = 1;
while (p < b.length) {
  const id = b.toString('ascii', p, p + 4), tam = b.readUInt32LE(p + 4);
  if (id === 'fmt ') canales = b.readUInt16LE(p + 10);
  if (id === 'data') { datos = b.subarray(p + 8, p + 8 + tam); break; }
  p += 8 + tam;
}
let suma = 0, pico = 0; const n = Math.floor(datos.length / 2);
for (let i = 0; i < n; i++) { const v = datos.readInt16LE(i * 2) / 32768; suma += v * v; pico = Math.max(pico, Math.abs(v)); }
const db = (x) => (20 * Math.log10(x)).toFixed(1);
console.log(`RMS ${db(Math.sqrt(suma / n))} dBFS · pico ${db(pico)} dBFS (${canales} canal/es)`);
