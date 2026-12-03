// Lista voces de la biblioteca de ElevenLabs en español, sin costo extra por caracter.
// No genera audio ni consume créditos.
//
//   node buscar-voces.mjs                      # resumen de acentos disponibles
//   node buscar-voces.mjs --acento "latin american" --uso narrative_story
import {client} from './elevenlabs.mjs';

const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};

const pedido = {
  language: 'es',
  pageSize: 100,
  sort: 'usage_character_count_1y',
  includeCustomRates: false,
  accent: opt('acento'),
  useCases: opt('uso'),
  gender: opt('genero'),
};

const {voices} = await client.voices.getShared(pedido);

if (!opt('acento') && !opt('uso')) {
  const cuenta = {};
  for (const v of voices) {
    const clave = `${v.accent || '?'} | ${v.useCase || '?'}`;
    cuenta[clave] = (cuenta[clave] || 0) + 1;
  }
  console.log(`${voices.length} voces en español. Acento | uso:`);
  for (const [k, n] of Object.entries(cuenta).sort((a, b) => b[1] - a[1])) {
    console.log(`  ${String(n).padStart(3)}  ${k}`);
  }
} else {
  for (const v of voices) {
    console.log(
      [
        v.voiceId,
        v.name.slice(0, 28).padEnd(28),
        (v.gender || '?').padEnd(7),
        (v.age || '?').padEnd(12),
        (v.accent || '?').padEnd(16),
        (v.useCase || '?').padEnd(22),
        `aviso ${v.noticePeriod ?? '—'} d`.padEnd(12),
        `clonada ${v.clonedByCount}`,
      ].join('  '),
    );
    if (v.description) console.log(`      ${v.description.slice(0, 140)}`);
  }
}
