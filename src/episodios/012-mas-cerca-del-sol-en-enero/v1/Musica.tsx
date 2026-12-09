import {Audio} from '@remotion/media';
import React from 'react';
import {interpolate, staticFile} from 'remotion';
import {ANTES, duracionVoz, FPS} from './tiempos';

// Música del 012 v1: se reutiliza la del 001 v1 ("electrónica curiosa", ElevenLabs Music, 2026-12-03), sin generar
// nada nuevo (pedido del usuario el 2026-12-09: "Reutilizar una"). Se saltan sus tramos de urgencia y de tensión
// (93,7–191,2 s de la pista), que no van con este video. Cuatro tramos, con fundidos cruzados de 4 s:
//   1 · pista 0–91 s (arranque, promesa y groove): escenas 1 a 4. El corte seco del arranque (a los 9 s de la pista)
//       cae justo cuando empieza la escena 2.
//   2 · pista 191,2–368,5 s (calma, curiosidad y misterio): escenas 5 a 10.
//   3 · pista 20,5–93,7 s (final de la promesa y el groove otra vez): escenas 10 a 12. Empieza en 20,5 para que el
//       cierre de la pista (que se apaga solo a los ≈ 480 s) termine con el video y arranque con la escena 16.
//   4 · pista 368,5 s hasta el final (asombro y cierre): escenas 12 a 16 y pantalla final.
// Volumen como en el 002 v1 (misma pista y misma voz): 0,17 mientras se habla y 0,29 en las pausas; 0,4 en la
// pantalla final, porque el cierre de la pista es suave.

const PISTA = staticFile('001-si-la-tierra-dejara-de-girar/musica/musica-v1.mp3');
const CRUCE = 120;
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const s = (segundos: number) => Math.round(segundos * FPS);

type Tramo = {nombre: string; desde: number; hasta: number; pista: number; entra: number; sale: number};

// Sube al entrar y baja al salir (sin bajada si `sale` es 0).
const envolvente = (f: number, largo: number, entra: number, sale: number) =>
  sale > 0 ? interpolate(f, [0, entra, largo - sale, largo], [0, 1, 1, 0], fijo) : interpolate(f, [0, entra], [0, 1], fijo);

export const Musica012: React.FC<{inicios: number[]; duracion: number}> = ({inicios, duracion}) => {
  const voces = inicios.slice(0, 16).map((inicio, i) => ({
    desde: inicio + ANTES,
    hasta: inicio + ANTES + Math.ceil(duracionVoz(i + 1) * FPS),
  }));
  const nivel = (f: number) => {
    const hablando = Math.max(0, ...voces.map((v) => interpolate(f, [v.desde - 8, v.desde, v.hasta, v.hasta + 8], [0, 1, 1, 0], fijo)));
    const final = interpolate(f, [inicios[16], inicios[16] + 45], [0, 0.11], fijo);
    return (0.17 + (1 - hablando) * 0.12 + final) * interpolate(f, [duracion - 90, duracion - 1], [1, 0], fijo);
  };
  const inicio1 = inicios[1] - s(9);
  const cruce1 = inicios[4] - CRUCE / 2;
  const fin2 = cruce1 + s(368.5 - 191.2);
  const cruce2 = fin2 - CRUCE;
  const fin3 = cruce2 + s(93.7 - 20.5);
  const cruce3 = fin3 - CRUCE;
  const tramos: Tramo[] = [
    {nombre: '1 · arranque y groove', desde: inicio1, hasta: cruce1 + CRUCE, pista: 0, entra: 30, sale: CRUCE},
    {nombre: '2 · calma, curiosidad y misterio', desde: cruce1, hasta: fin2, pista: 191.2, entra: CRUCE, sale: CRUCE},
    {nombre: '3 · el groove otra vez', desde: cruce2, hasta: fin3, pista: 20.5, entra: CRUCE, sale: CRUCE},
    {nombre: '4 · asombro y cierre', desde: cruce3, hasta: duracion, pista: 368.5, entra: CRUCE, sale: 0},
  ];
  return (
    <>
      {tramos.map((t) => {
        const largo = t.hasta - t.desde;
        return (
          <Audio
            key={t.nombre}
            name={`Música · ${t.nombre}`}
            src={PISTA}
            from={t.desde}
            durationInFrames={largo}
            trimBefore={s(t.pista)}
            volume={(f) => nivel(f + t.desde) * envolvente(f, largo, t.entra, t.sale)}
          />
        );
      })}
    </>
  );
};
