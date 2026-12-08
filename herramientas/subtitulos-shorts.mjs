// Genera los subtítulos (.srt) de un Short vertical a partir de su narración aprobada. No gasta créditos.
// Lee los tiempos directamente del código del Short y los calcula igual que src/comun/shorts/tiempos.ts:
//   · Shorts con narración propia: `armarTiempos(indice, [voz1, voz2, …], {…})`.
//   · Shorts recortados de un video largo: `armarTramos(TRAMOS, {…})` con `{voz, desde, hasta, mayuscula?}`
//     (como src/comun/shorts/tramos.tsx).
// Uso (pares de código y salida, rutas desde la carpeta del proyecto):
//   node herramientas/subtitulos-shorts.mjs <Short.tsx> <salida.srt> [<Short.tsx> <salida.srt> …]
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname, resolve} from 'node:path';
import assert from 'node:assert/strict';

const raiz = fileURLToPath(new URL('../', import.meta.url));
const leer = (ruta) => readFileSync(resolve(raiz, ruta), 'utf8');
const guardar = (ruta, texto) => {
  const destino = resolve(raiz, ruta);
  mkdirSync(dirname(destino), {recursive: true});
  writeFileSync(destino, texto);
};

// Palabras con las que no conviene terminar un subtítulo: el renglón quedaría colgando ("y más de mil" / "cien
// millones de casas" se lee como dos números distintos).
const DEBILES = new Set(
  'y e o u ni que de del a al en con por para sin entre sobre la el lo los las un una unos unas su sus tu tus mi mis como casi más mil'.split(' '),
);
const limpia = (palabra) => palabra.toLowerCase().replace(/[¿¡"“”«»()]/g, '');

// Renglones de hasta 40 caracteres y 3,5 s, cortados en cada punto o en cada pausa de más de 0,6 s. Cuando hay que
// cortar por largo: si la palabra que entra cierra la frase o una coma, se deja entrar (hasta 48 caracteres y 4,5 s) para
// que no quede sola en el renglón siguiente ("tú."); si no, se corta en la última coma del renglón o, si no hay, antes de
// las palabras débiles del final.
const agrupar = (palabras) => {
  const grupos = [];
  let grupo = [];
  const cerrar = () => {
    if (!grupo.length) return;
    grupos.push({texto: grupo.map((p) => p.palabra).join(' '), inicio: grupo[0].inicio, fin: grupo.at(-1).fin});
    grupo = [];
  };
  for (const p of palabras) {
    const largo = grupo.map((w) => w.palabra).join(' ').length + p.palabra.length + 1;
    const duracion = grupo.length ? p.fin - grupo[0].inicio : 0;
    if (grupo.length && p.inicio - grupo.at(-1).fin > 0.6) cerrar();
    else if (grupo.length && (largo > 40 || duracion > 3.5)) {
      const entra = /[.!?,;:]$/.test(p.palabra) && largo <= 48 && duracion <= 4.5;
      if (!entra) {
        const coma = grupo.findLastIndex((w) => /[,;:]$/.test(w.palabra));
        let corte = grupo.length;
        if (coma >= 1) corte = coma + 1;
        else while (corte > 1 && DEBILES.has(limpia(grupo[corte - 1].palabra))) corte--;
        const resto = grupo.slice(corte);
        grupo = grupo.slice(0, corte);
        cerrar();
        grupo = resto;
      }
    }
    grupo.push(p);
    if (/[.!?]$/.test(p.palabra)) cerrar();
  }
  cerrar();
  return grupos;
};
const reloj = (segundos) => {
  const ms = Math.round(segundos * 1000);
  const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(ms % 1000).padStart(3, '0')}`;
};
const conMayuscula = (palabra) => palabra.replace(/\p{L}/u, (letra) => letra.toUpperCase());
// Opciones como `{antes: 4, entre: 12, despues: 90}`; lo que falta toma los valores de armarTiempos.
const opciones = (texto) => ({
  fps: 30,
  antes: 6,
  entre: 8,
  despues: 18,
  ...Object.fromEntries([...(texto ?? '').matchAll(/(\w+): (\d+)/g)].map((m) => [m[1], Number(m[2])])),
});

const subtitular = (rutaCodigo) => {
  const codigo = leer(rutaCodigo);
  const carpeta = dirname(resolve(raiz, rutaCodigo));
  const json = Object.fromEntries(
    [...codigo.matchAll(/import (\w+) from '([^']+\.json)'/g)].map((m) => [m[1], JSON.parse(readFileSync(resolve(carpeta, m[2]), 'utf8'))]),
  );
  // Cada escena del Short: sus palabras (en segundos desde su inicio) y su largo en fotogramas.
  let escenas;
  let o;
  const tramos = codigo.match(/armarTramos\(TRAMOS(?:, \{([^}]*)\})?\)/);
  const narracion = codigo.match(/armarTiempos\((\w+), \[([^\]]+)\](?:, \{([^}]*)\})?\)/);
  if (tramos) {
    o = opciones(tramos[1]);
    escenas = [...codigo.matchAll(/\{voz: (\w+), desde: ([\d.]+), hasta: ([\d.]+)(, mayuscula: true)?\}/g)].map((m) => {
      const voz = json[m[1]];
      assert(voz, `No se encontró ${m[1]} entre los import del Short`);
      const desde = Math.round(Number(m[2]) * o.fps) / o.fps;
      const hasta = Math.round(Number(m[3]) * o.fps) / o.fps;
      const palabras = voz.palabras
        .filter((p) => p.inicio >= desde && p.inicio < hasta)
        .map((p, j) => ({palabra: m[4] && j === 0 ? conMayuscula(p.palabra) : p.palabra, inicio: p.inicio - desde, fin: Math.min(p.fin, hasta) - desde}));
      return {palabras, largo: Math.ceil(((hasta * o.fps - desde * o.fps) / o.fps - 1e-6) * o.fps)};
    });
  } else if (narracion) {
    o = opciones(narracion[3]);
    const indice = json[narracion[1]];
    const voces = narracion[2].split(',').map((v) => json[v.trim()]);
    assert(indice && voces.every(Boolean), `No se encontró la narración del Short en ${rutaCodigo}`);
    assert.equal(indice.escenas.length, voces.length, 'El índice y las escenas deben coincidir');
    escenas = voces.map((voz, i) => ({palabras: voz.palabras, largo: Math.ceil(indice.escenas[i].duracion * o.fps)}));
  } else {
    throw new Error(`No se encontró armarTramos ni armarTiempos en ${rutaCodigo}`);
  }
  assert(escenas.length >= 1, `Sin escenas en ${rutaCodigo}`);

  let t = o.antes;
  const subtitulos = [];
  escenas.forEach((escena, i) => {
    const inicio = t / o.fps;
    subtitulos.push(...agrupar(escena.palabras.map((p) => ({...p, inicio: p.inicio + inicio, fin: p.fin + inicio}))));
    t += escena.largo + (i < escenas.length - 1 ? o.entre : 0);
  });
  const total = t + o.despues;
  subtitulos.forEach((g, i) => {
    assert(g.inicio >= 0 && g.fin > g.inicio && g.fin <= total / o.fps, `Tiempo fuera del Short en el subtítulo ${i + 1}`);
    assert(i === 0 || g.inicio >= subtitulos[i - 1].fin - 0.001, `Subtítulos superpuestos en el ${i + 1}`);
    assert(g.texto.length <= 48, `Subtítulo demasiado largo: ${g.texto}`); // 40 + lo que deja entrar `agrupar` para no dejar una palabra sola
  });
  return {srt: subtitulos.map((g, i) => `${i + 1}\n${reloj(g.inicio)} --> ${reloj(g.fin)}\n${g.texto}\n`).join('\n'), total, fps: o.fps, cantidad: subtitulos.length};
};

const args = process.argv.slice(2);
assert(args.length >= 2 && args.length % 2 === 0, 'Uso: node herramientas/subtitulos-shorts.mjs <Short.tsx> <salida.srt> [<Short.tsx> <salida.srt> …]');
for (let i = 0; i < args.length; i += 2) {
  const r = subtitular(args[i]);
  guardar(args[i + 1], r.srt);
  console.log(`${args[i + 1]} · ${r.cantidad} subtítulos · el Short dura ${r.total} fotogramas (${(r.total / r.fps).toFixed(2)} s)`);
}
