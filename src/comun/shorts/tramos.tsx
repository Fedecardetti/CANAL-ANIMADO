import {Audio} from '@remotion/media';
import type React from 'react';
import {staticFile} from 'remotion';
import {armarTiempos, type EscenaVoz, type TiemposShort} from './tiempos';

// Shorts recortados de un video largo: se arman con tramos de su narración aprobada, sin generar voz
// nueva. Cada tramo es un pedazo de una escena (en segundos de su escena-NN.mp3) y dentro del Short
// cuenta como una "escena": `cue(n, palabra)` y `SubtitulosShort` funcionan igual que en los Shorts
// originales. Los tramos se pueden poner en otro orden que el del video largo.
// `mayuscula: true` escribe con mayúscula la primera palabra del tramo en los subtítulos (para un tramo que
// empieza a mitad de frase, como "en Quito…"); la voz no cambia.
export type Tramo = {readonly voz: EscenaVoz; readonly desde: number; readonly hasta: number; readonly mayuscula?: boolean};

const conMayuscula = (palabra: string) => palabra.replace(/\p{L}/u, (letra) => letra.toUpperCase());

type Opciones = {fps?: number; antes?: number; entre?: number; despues?: number};

// Bordes del tramo redondeados a fotogramas enteros, igual que el audio que se recorta.
const bordes = (tramo: Tramo, fps: number) => ({
  desde: Math.round(tramo.desde * fps),
  hasta: Math.round(tramo.hasta * fps),
});

export const armarTramos = (tramos: Tramo[], opciones: Opciones = {}): TiemposShort => {
  const fps = opciones.fps ?? 30;
  const indice = {
    escenas: tramos.map((tramo, i) => {
      const b = bordes(tramo, fps);
      return {escena: i + 1, duracion: (b.hasta - b.desde) / fps - 1e-6};
    }),
  };
  const escenas = tramos.map((tramo, i) => {
    const b = bordes(tramo, fps);
    const desde = b.desde / fps;
    const hasta = b.hasta / fps;
    return {
      escena: i + 1,
      palabras: tramo.voz.palabras
        .filter((p) => p.inicio >= desde && p.inicio < hasta)
        .map((p, j) => ({
          palabra: tramo.mayuscula && j === 0 ? conMayuscula(p.palabra) : p.palabra,
          inicio: p.inicio - desde,
          fin: Math.min(p.fin, hasta) - desde,
        })),
    };
  });
  return armarTiempos(indice, escenas, opciones);
};

// La voz de cada tramo, en su lugar del Short. `carpeta` es la de la narración en public/ (voz-v<N>).
export const VozTramos: React.FC<{carpeta: string; tramos: Tramo[]; tiempos: TiemposShort}> = ({carpeta, tramos, tiempos}) => (
  <>
    {tramos.map((tramo, i) => {
      const b = bordes(tramo, tiempos.fps);
      return (
        <Audio
          key={`tramo-${tramo.voz.escena}-${b.desde}`}
          name={`Voz ${i + 1}: escena ${tramo.voz.escena} (${tramo.desde}–${tramo.hasta} s)`}
          src={staticFile(`${carpeta}/escena-${String(tramo.voz.escena).padStart(2, '0')}.mp3`)}
          from={tiempos.inicios[i]}
          trimBefore={b.desde}
          trimAfter={b.hasta}
        />
      );
    })}
  </>
);
