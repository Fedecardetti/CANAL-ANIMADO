import {armarTiempos, type EscenaVoz, type IndiceVoz, type Palabra, type TiemposShort} from './tiempos';

// Estima los tiempos palabra por palabra a partir del texto de cada escena (≈ 155 palabras/min,
// el ritmo medido de Santiago en canal/voz.md). Permite animar y previsualizar un Short en Studio
// ANTES de generar la narración con ElevenLabs; al aprobar y narrar, se cambia por `armarTiempos`
// con los JSON reales sin reescribir la animación.
export const armarTiemposEstimados = (
  textos: string[],
  opciones: {fps?: number; antes?: number; entre?: number; despues?: number; ppm?: number} = {},
): TiemposShort => {
  const {ppm = 155, ...resto} = opciones;
  const segBase = 60 / ppm;

  const escenas: EscenaVoz[] = [];
  const indice: IndiceVoz = {escenas: []};

  textos.forEach((texto, idx) => {
    const tokens = texto.trim().split(/\s+/).filter(Boolean);
    const palabras: Palabra[] = [];
    let t = 0.08;
    for (const tok of tokens) {
      const letras = tok.replace(/[^a-zA-ZáéíóúüñÁÉÍÓÚÜÑ0-9]/g, '').length;
      const peso = Math.max(0.55, Math.min(1.65, 0.55 + letras * 0.095));
      const dur = segBase * peso;
      const inicio = Number(t.toFixed(3));
      const fin = Number((t + dur * 0.88).toFixed(3));
      palabras.push({palabra: tok, inicio, fin});
      const pausa = /[.?!…]$/.test(tok) ? 0.24 : /[,;:]$/.test(tok) ? 0.14 : 0.03;
      t += dur + pausa;
    }
    const duracion = Number((t + 0.12).toFixed(3));
    escenas.push({escena: idx + 1, palabras});
    indice.escenas.push({escena: idx + 1, duracion});
  });

  return armarTiempos(indice, escenas, resto);
};
