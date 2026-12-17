import {Audio} from '@remotion/media';
import React from 'react';
import {interpolate, staticFile} from 'remotion';
import {ANTES, duracionVoz, FPS} from './tiempos';

// Música del 025 v1: reutiliza la pista licenciada del canal (001 v1, ElevenLabs Starter) en tramos limpios
// sin gastar créditos extra, atenuada automáticamente a 0,16 mientras habla Santiago y subiendo suave en pausas.
const PISTA = staticFile('001-si-la-tierra-dejara-de-girar/musica/musica-v1.mp3');
const CRUCE = 120;
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const s = (segundos: number) => Math.round(segundos * FPS);

const envolvente = (f: number, largo: number, entra: number, sale: number) =>
  sale > 0 ? interpolate(f, [0, entra, largo - sale, largo], [0, 1, 1, 0], fijo) : interpolate(f, [0, entra], [0, 1], fijo);

export const Musica025: React.FC<{inicios: number[]; duracion: number}> = ({inicios, duracion}) => {
  const voces = inicios.slice(0, 16).map((inicio, i) => ({
    desde: inicio + ANTES,
    hasta: inicio + ANTES + Math.ceil(duracionVoz(i + 1) * FPS),
  }));
  const nivel = (f: number) => {
    const hablando = Math.max(0, ...voces.map((v) => interpolate(f, [v.desde - 8, v.desde, v.hasta, v.hasta + 8], [0, 1, 1, 0], fijo)));
    const final = interpolate(f, [inicios[16], inicios[16] + 45], [0, 0.12], fijo);
    return (0.16 + (1 - hablando) * 0.12 + final) * interpolate(f, [duracion - 90, duracion - 1], [1, 0], fijo);
  };

  const cruce1 = inicios[4] - CRUCE / 2;
  const fin2 = Math.min(duracion - s(100), cruce1 + s(175));
  const cruce2 = fin2 - CRUCE;
  const fin3 = Math.min(duracion - s(60), cruce2 + s(72));
  const cruce3 = fin3 - CRUCE;

  const tramos = [
    {nombre: '1 · arranque y curiosidad', desde: 0, hasta: cruce1 + CRUCE, pista: 0, entra: 18, sale: CRUCE},
    {nombre: '2 · exploración celular', desde: cruce1, hasta: fin2, pista: 191.2, entra: CRUCE, sale: CRUCE},
    {nombre: '3 · giro humano y medicina', desde: cruce2, hasta: fin3, pista: 20.5, entra: CRUCE, sale: CRUCE},
    {nombre: '4 · Xochimilco y cierre', desde: cruce3, hasta: duracion, pista: 368.5, entra: CRUCE, sale: 0},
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
