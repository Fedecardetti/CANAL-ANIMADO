// Genera los subtítulos (.srt) de los Shorts 02 y 03 v2 del 001 a partir de la narración aprobada.
// Lee los tramos y las pausas directamente del código de cada Short (TRAMOS y armarTramos) y calcula los
// tiempos igual que src/comun/shorts/tramos.tsx y tiempos.ts. No gasta créditos.
// Uso: node herramientas/subtitulos-shorts-001-v2.mjs
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname} from 'node:path';
import assert from 'node:assert/strict';

const raiz = new URL('../', import.meta.url);
const slug = '001-si-la-tierra-dejara-de-girar';
const leer = (p) => readFileSync(new URL(p, raiz), 'utf8');
const guardar = (p, texto) => {
  const ruta = fileURLToPath(new URL(p, raiz));
  mkdirSync(dirname(ruta), {recursive: true});
  writeFileSync(ruta, texto);
};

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
    if (grupo.length && (largo > 40 || p.fin - grupo[0].inicio > 3.5 || p.inicio - grupo.at(-1).fin > 0.6)) cerrar();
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

const shorts = [
  {numero: 2, archivo: 'Short02.tsx', composicion: 'Ep001-Short02-v2'},
  {numero: 3, archivo: 'Short03.tsx', composicion: 'Ep001-Short03-v2'},
];
const resumen = [];
for (const short of shorts) {
  const codigo = leer(`src/episodios/${slug}/v2/${short.archivo}`);
  const escenaDe = Object.fromEntries(
    [...codigo.matchAll(/import (voz\d+) from '[^']*\/escena-(\d+)\.json'/g)].map((m) => [m[1], Number(m[2])]),
  );
  const tramos = [...codigo.matchAll(/\{voz: (voz\d+), desde: ([\d.]+), hasta: ([\d.]+)\}/g)].map((m) => ({
    escena: escenaDe[m[1]],
    desde: Number(m[2]),
    hasta: Number(m[3]),
  }));
  const opciones = codigo.match(/armarTramos\(TRAMOS, \{antes: (\d+), entre: (\d+), despues: (\d+)\}\)/);
  assert(tramos.length >= 2 && tramos.every((t) => t.escena), `No se pudieron leer los tramos de ${short.archivo}`);
  assert(opciones, `No se pudieron leer las pausas de ${short.archivo}`);
  const [antes, entre, despues] = opciones.slice(1).map(Number);

  const fps = 30;
  let t = antes;
  const subtitulos = [];
  tramos.forEach((tramo, i) => {
    const desde = Math.round(tramo.desde * fps) / fps;
    const hasta = Math.round(tramo.hasta * fps) / fps;
    const inicioTramo = t / fps;
    const voz = JSON.parse(leer(`public/${slug}/voz-v1/escena-${String(tramo.escena).padStart(2, '0')}.json`));
    const palabras = voz.palabras
      .filter((p) => p.inicio >= desde && p.inicio < hasta)
      .map((p) => ({palabra: p.palabra, inicio: p.inicio - desde + inicioTramo, fin: Math.min(p.fin, hasta) - desde + inicioTramo}));
    subtitulos.push(...agrupar(palabras));
    t += Math.ceil(((hasta * fps - desde * fps) / fps - 1e-6) * fps) + (i < tramos.length - 1 ? entre : 0);
  });
  const total = t + despues;
  const registro = leer(`src/episodios/${slug}/v2/Registro.tsx`);
  assert(registro.includes(`id="${short.composicion}"`), `Falta ${short.composicion} en Registro.tsx`);
  subtitulos.forEach((g, i) => {
    assert(g.inicio >= 0 && g.fin > g.inicio && g.fin <= total / fps, `Tiempo fuera del Short en el subtítulo ${i + 1}`);
    assert(i === 0 || g.inicio >= subtitulos[i - 1].fin - 0.001, `Subtítulos superpuestos en el ${i + 1}`);
    assert(g.texto.length <= 40, `Subtítulo demasiado largo: ${g.texto}`);
  });
  const srt = subtitulos.map((g, i) => `${i + 1}\n${reloj(g.inicio)} --> ${reloj(g.fin)}\n${g.texto}\n`).join('\n');
  const ruta = `episodios/${slug}/subtitulos/${slug}-short-0${short.numero}-v2.srt`;
  guardar(ruta, srt);
  resumen.push({short: short.composicion, fotogramas: total, segundos: Number((total / fps).toFixed(2)), subtitulos: subtitulos.length, archivo: ruta});
}
console.log(JSON.stringify(resumen, null, 2));
