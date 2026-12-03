// Uso: node perfil.mjs archivo.wav [paso_s] — nivel RMS (dBFS) cada `paso` segundos.
import {readFileSync} from 'node:fs';
const b = readFileSync(process.argv[2]); const paso = Number(process.argv[3] ?? 0.5);
let p = 12, datos, sr;
while (p < b.length) { const id = b.toString('ascii', p, p + 4), t = b.readUInt32LE(p + 4); if (id === 'fmt ') sr = b.readUInt32LE(p + 12); if (id === 'data') { datos = b.subarray(p + 8, p + 8 + t); break; } p += 8 + t; }
const n = datos.length / 2; const out = [];
for (let t = 0; t * sr < n; t += paso) { let s = 0, k = 0; for (let i = Math.floor(t * sr); i < Math.min(n, Math.floor((t + paso) * sr)); i++) { const v = datos.readInt16LE(i * 2) / 32768; s += v * v; k++; } out.push(`${t.toFixed(1)}:${(10 * Math.log10(s / k + 1e-12)).toFixed(0)}`); }
console.log(out.join(' '));
