// Tiempos de un Short a partir de su narración aprobada (public/<slug>/voz-v<N>/).
// Cada escena dura lo que su audio; entre escenas hay una pausa corta. `cue` da el fotograma
// del Short en que la voz empieza a decir una palabra, para sincronizar la animación con ella.

export type Palabra = {palabra: string; inicio: number; fin: number};
export type EscenaVoz = {escena: number; palabras: Palabra[]};
export type IndiceVoz = {escenas: {escena: number; duracion: number}[]};

export type TiemposShort = {
  readonly fps: number;
  readonly escenas: EscenaVoz[];
  readonly inicios: number[]; // fotograma en que empieza la voz de cada escena
  readonly largos: number[]; // fotogramas de audio de cada escena
  readonly total: number; // duración del Short en fotogramas
  readonly cue: (escena: number, palabra: string, vez?: number) => number;
  readonly fin: (escena: number) => number;
};

// Minúsculas, sin tildes ni signos: "¿Tendrías" → "tendrias".
const normal = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]/g, '');

export const armarTiempos = (
  indice: IndiceVoz,
  escenas: EscenaVoz[],
  {fps = 30, antes = 6, entre = 8, despues = 18}: {fps?: number; antes?: number; entre?: number; despues?: number} = {},
): TiemposShort => {
  const largos = indice.escenas.map((e) => Math.ceil(e.duracion * fps));
  const inicios: number[] = [];
  let t = antes;
  largos.forEach((l, i) => {
    inicios.push(t);
    t += l + (i < largos.length - 1 ? entre : 0);
  });
  const cue = (escena: number, palabra: string, vez = 1) => {
    const buscada = normal(palabra);
    const halladas = escenas[escena - 1].palabras.filter((p) => normal(p.palabra) === buscada);
    const p = halladas[vez - 1];
    if (!p) {
      throw new Error(`No está la palabra "${palabra}" (vez ${vez}) en la escena ${escena}`);
    }
    return inicios[escena - 1] + Math.round(p.inicio * fps);
  };
  return {
    fps,
    escenas,
    inicios,
    largos,
    total: t + despues,
    cue,
    fin: (escena: number) => inicios[escena - 1] + largos[escena - 1],
  };
};
