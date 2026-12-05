// Verifica la voz y sus marcas; prepara la única fuente de tiempos del episodio.
import assert from "node:assert/strict";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const raiz = new URL("../", import.meta.url);
const leer = (ruta) => readFileSync(new URL(ruta, raiz), "utf8");
const json = (ruta) => JSON.parse(leer(ruta));
const base = "public/002-el-nino/voz-v1/";
const indice = json(`${base}narracion.json`);
const normalizar = (t) =>
  t
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, "");
const guion = leer("episodios/002-el-nino/guion/002-el-nino-guion-v1.md");
const seccion = guion.slice(
  guion.indexOf("## Guion por escenas"),
  guion.indexOf("## Fuentes de los datos"),
);
const textos = seccion
  .split(/\n### Escena /)
  .slice(1)
  .map((b) =>
    b
      .split("\n")
      .filter((l) => l.startsWith("> "))
      .map((l) => l.slice(2).trim())
      .join(" "),
  );
assert.equal(indice.escenas.length, 17);
assert.equal(textos.length, 17);
let inicio = 0;
const escenas = indice.escenas.map((e, i) => {
  const datos = json(`${base}escena-${String(e.escena).padStart(2, "0")}.json`);
  assert.equal(e.escena, i + 1);
  assert.equal(
    datos.texto,
    textos[i],
    `Texto distinto del guion en escena ${i + 1}`,
  );
  assert.ok(existsSync(new URL(`${base}${e.archivo}`, raiz)));
  assert.ok(e.duracion > 0 && Number.isFinite(e.duracion));
  assert.ok(datos.palabras.length > 0);
  for (const [n, p] of datos.palabras.entries()) {
    assert.ok(p.inicio >= 0 && p.fin >= p.inicio && p.fin <= e.duracion + 0.1);
    if (n) assert.ok(p.inicio >= datos.palabras[n - 1].inicio);
  }
  const duracionFrames = Math.ceil(e.duracion * 30) + 48;
  const salida = { ...e, inicio, duracionFrames, palabras: datos.palabras };
  inicio += duracionFrames - 12;
  return salida;
});
let marcas = 0;
for (const archivo of ["EscenasA.tsx", "EscenasB.tsx", "EscenasC.tsx"]) {
  const codigo = leer(`src/episodios/002-el-nino/v1/${archivo}`);
  for (const bloque of codigo.matchAll(
    /const \w+ = \(\) => \{([\s\S]*?)\n\};/g,
  )) {
    const numero = Number(bloque[1].match(/useEscena\((\d+)\)/)?.[1]);
    if (!numero) continue;
    const palabras = escenas[numero - 1].palabras.map((p) =>
      normalizar(p.palabra),
    );
    const frases = [
      ...bloque[1].matchAll(/marca\(["']([^"']+)["']\)/g),
      ...bloque[1].matchAll(/frase: ["']([^"']+)["']/g),
    ];
    for (const [, frase] of frases) {
      const partes = normalizar(frase).split(" ");
      assert.ok(
        palabras.some((_, i) => partes.every((p, k) => palabras[i + k] === p)),
        `Escena ${numero}: falta marca «${frase}»`,
      );
      marcas++;
    }
  }
}
assert.ok(marcas > 60, "Debe verificar las marcas de las escenas");
const total = inicio + 600;
assert.ok(total > 8 * 60 * 30 && total < 10 * 60 * 30);
writeFileSync(
  new URL("public/002-el-nino/sincronia-v1.json", raiz),
  JSON.stringify(escenas, null, 1),
);
console.log(
  JSON.stringify(
    {
      escenas: escenas.length,
      marcasVerificadas: marcas,
      duracionFrames: total,
      segundos: total / 30,
      caracteresNarrados: textos.reduce((n, t) => n + t.length, 0),
    },
    null,
    2,
  ),
);
