// Genera los subtítulos (.srt), los capítulos y los tiempos del video largo 012 v1 a partir de la narración aprobada.
// No gasta créditos. Los tiempos se calculan igual que src/episodios/012-mas-cerca-del-sol-en-enero/v1/tiempos.ts y
// Video.tsx: cada escena dura 12 fotogramas + su voz + 24 (la 16, 18 más), la pantalla final 600, y las escenas se
// superponen 12 fotogramas en cada fundido.
// Uso: node herramientas/preparar-publicacion-012.mjs
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname, resolve} from 'node:path';
import assert from 'node:assert/strict';

const raiz = fileURLToPath(new URL('../', import.meta.url));
const slug = '012-mas-cerca-del-sol-en-enero';
const leer = (ruta) => readFileSync(resolve(raiz, ruta), 'utf8');
const guardar = (ruta, texto) => {
  const destino = resolve(raiz, ruta);
  mkdirSync(dirname(destino), {recursive: true});
  writeFileSync(destino, texto);
};

const FPS = 30;
const ANTES = 12;
const DESPUES = 24;
const FUNDIDO = 12;
const indice = JSON.parse(leer(`public/${slug}/voz-v1/narracion.json`));
assert.equal(indice.escenas.length, 16);
const duraciones = [
  ...indice.escenas.map((e, i) => ANTES + Math.ceil(e.duracion * FPS) + DESPUES + (i === 15 ? 18 : 0)),
  600,
];
const inicios = [];
let cursor = 0;
for (const d of duraciones) {
  inicios.push(cursor);
  cursor += d - FUNDIDO;
}
const total = cursor + FUNDIDO;
assert.equal(total, 13312, 'El total tiene que coincidir con Ep012-Video-v1 y con el MP4 aprobado (13.312 fotogramas)');

const escenas = indice.escenas.map((_, i) => JSON.parse(leer(`public/${slug}/voz-v1/escena-${String(i + 1).padStart(2, '0')}.json`)));
const normal = (t) => t.replace(/\s+/g, ' ').trim();
for (const e of escenas) {
  assert.equal(normal(e.palabras.map((p) => p.palabra).join(' ')), normal(e.texto), `Texto distinto en la escena ${e.escena}`);
}

// Mismo criterio que herramientas/subtitulos-shorts.mjs: renglones de hasta 40 caracteres y 3,5 s, cortados en cada
// punto o pausa de más de 0,6 s; si hay que cortar por largo, no deja sola la última palabra de una frase y prefiere
// cortar en una coma o antes de las palabras débiles.
const DEBILES = new Set(
  'y e o u ni que de del a al en con por para sin entre sobre la el lo los las un una unos unas su sus tu tus mi mis como casi más mil'.split(' '),
);
const limpia = (palabra) => palabra.toLowerCase().replace(/[¿¡"“”«»()]/g, '');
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

const subtitulos = escenas.flatMap((e, i) => {
  const desplazamiento = (inicios[i] + ANTES) / FPS;
  return agrupar(e.palabras.map((p) => ({...p, inicio: p.inicio + desplazamiento, fin: p.fin + desplazamiento})));
});
subtitulos.forEach((g, i) => {
  assert(g.inicio >= 0 && g.fin > g.inicio && g.fin <= total / FPS, `Renglón ${i + 1} fuera del video`);
  assert(i === 0 || g.inicio >= subtitulos[i - 1].fin - 0.001, `Renglón ${i + 1} se pisa con el anterior`);
  assert(g.texto.length <= 48, `Renglón ${i + 1} demasiado largo: ${g.texto}`);
});
guardar(
  `episodios/${slug}/subtitulos/${slug}-subtitulos-v1.srt`,
  subtitulos.map((g, i) => `${i + 1}\n${reloj(g.inicio)} --> ${reloj(g.fin)}\n${g.texto}\n`).join('\n'),
);

// Capítulos: empiezan en el primer fotograma de su escena (YouTube pide el primero en 0:00, al menos tres y de 10 s o más).
const capitulos = [
  [0, 'Más cerca del Sol en enero… ¿y hace frío?'],
  [2, 'Una órbita casi redonda'],
  [3, 'La prueba: dos estaciones a la vez'],
  [4, 'La Tierra está torcida'],
  [5, 'La linterna: luz derecha o de costado'],
  [6, 'Días largos, días cortos'],
  [7, 'Solsticios y equinoccios'],
  [8, 'Lo que decide de verdad'],
  [9, 'El día más largo no es el más caluroso'],
  [10, '¿Y si vives cerca del ecuador?'],
  [11, '¿La distancia no hace nada?'],
  [12, 'Urano, un planeta acostado'],
  [13, '¿Y si la Tierra estuviera derecha?'],
  [14, 'El 2 de enero'],
  [15, '¿Navidad con calor o con frío?'],
].map(([i, nombre]) => ({segundos: Math.floor(inicios[i] / FPS), nombre}));
assert.equal(capitulos[0].segundos, 0);
assert(capitulos.length >= 3);
capitulos.forEach((c, i) => assert((capitulos[i + 1]?.segundos ?? total / FPS) - c.segundos >= 10, `Capítulo corto: ${c.nombre}`));
const textoCapitulos = capitulos
  .map((c) => `${String(Math.floor(c.segundos / 60)).padStart(2, '0')}:${String(c.segundos % 60).padStart(2, '0')} ${c.nombre}`)
  .join('\n');
guardar(`episodios/${slug}/publicacion/capitulos-v1.txt`, `${textoCapitulos}\n`);
guardar(
  `episodios/${slug}/publicacion/tiempos-v1.json`,
  JSON.stringify({fps: FPS, totalFotogramas: total, inicios, duraciones, capitulos}, null, 2),
);
let descripcion = '';
try {
  descripcion = leer(`episodios/${slug}/publicacion/descripcion-v1.txt`);
} catch {
  // Todavía no existe: se escribe después con estos capítulos.
}
if (descripcion && !descripcion.includes(textoCapitulos)) console.warn('Ojo: la descripción no tiene estos capítulos.');
console.log(JSON.stringify({totalFotogramas: total, segundos: total / FPS, renglones: subtitulos.length, capitulos: capitulos.length}));
console.log(textoCapitulos);
