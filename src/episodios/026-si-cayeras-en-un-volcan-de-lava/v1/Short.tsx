import type React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import indice from '../../../../public/026-si-cayeras-en-un-volcan-de-lava/voz-v1/narracion.json';
import v1 from '../../../../public/026-si-cayeras-en-un-volcan-de-lava/voz-v1/escena-01.json';
import v2 from '../../../../public/026-si-cayeras-en-un-volcan-de-lava/voz-v1/escena-02.json';
import v3 from '../../../../public/026-si-cayeras-en-un-volcan-de-lava/voz-v1/escena-03.json';
import {faseBucle} from '../../../comun/shorts/bucle';
import {CamaraShort, GanchoChoque} from '../../../comun/shorts/CamaraShort';
import {PistaSfx} from '../../../comun/shorts/EfectosSfx';
import {MusicaShort, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import {Plano1Pelicula, Plano2Rebote, Plano3Balanza, Plano4Tanques, Plano5Geiser} from './Planos';

export const T026 = armarTiempos(indice, [v1, v2, v3], {despues: 20});
const SLUG = '026-si-cayeras-en-un-volcan-de-lava';
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const Short026: React.FC = () => {
  const f = useCurrentFrame();
  const FIN = T026.total;
  const fase = faseBucle(f, 16, FIN);

  // Hitos sincronizados a las palabras exactas de Santiago
  const cCae = T026.cue(1, 'cae');
  const cHunde = T026.cue(1, 'hunde');
  const cImposible = T026.cue(1, 'imposible');
  const cRebot = T026.cue(1, 'rebotarias');
  const cCemento = T026.cue(1, 'cemento');
  const cRoca = T026.cue(2, 'roca');
  const cTres = T026.cue(2, 'tres');
  const cEspesa = T026.cue(2, 'espesa');
  const cFlotarias = T026.cue(2, 'flotarias');
  const cMil = T026.cue(3, 'mil');
  const cVapor = T026.cue(3, 'vapor');
  const cEmpujaria = T026.cue(3, 'empujaria');

  // Cortes secos de plano cada 4–6 segundos (5 mundos/encuadres completamente distintos!)
  const tP2 = cImposible + 2;
  const tP3 = cRoca - 6;
  const tP4 = cEspesa - 14;
  const tP5 = cMil - 22;
  const tLoop = FIN - 14; // Nube de vapor despeja limpiamente al cuadro 0 exacto

  const opGancho = interpolate(f, [0, 48, 60, FIN - 8, FIN - 1], [1, 1, 0, 0, 1], fijo);

  // Cortinilla rápida de nube de vapor entre Plano 5 y el retorno exacto a Plano 1 (frame 0 === FIN - 1)
  const cortinaVapor = interpolate(f, [FIN - 26, FIN - 14, FIN - 4, FIN - 1], [0, 1, 0, 0], fijo);

  // Qué plano se muestra (el último tramo vuelve al estado exacto de frame 0 para bucle perfecto)
  const enLoop = f >= tLoop;

  return (
    <AbsoluteFill style={{backgroundColor: '#120503'}}>
      <CamaraShort
        sacudidas={[cImposible - 14, cRebot, cTres - 2, cTres + 12, cTres + 26, cVapor - 2]}
        planos={[
          {f: 0, zoom: 1.0, x: 0, y: 0},
          {f: cHunde + 12, zoom: 1.12, x: -30, y: -40},
          {f: tP2 - 1, zoom: 1.12, x: -30, y: -40},
          {f: tP2, zoom: 1.02, x: 0, y: 0, rot: -1.5},
          {f: cCemento + 16, zoom: 1.12, x: -20, y: -15, rot: 0},
          {f: tP3 - 1, zoom: 1.12, x: -20, y: -15, rot: 0},
          {f: tP3, zoom: 1.0, x: 0, y: 0},
          {f: tP4 - 1, zoom: 1.08, x: 0, y: -15},
          {f: tP4, zoom: 1.0, x: 0, y: 0},
          {f: tP5 - 1, zoom: 1.05, x: 0, y: 0},
          {f: tP5, zoom: 1.02, x: 0, y: 0},
          {f: cEmpujaria + 12, zoom: 1.15, x: 0, y: 25},
          {f: tLoop, zoom: 1.0, x: 0, y: 0},
          {f: FIN - 1, zoom: 1.0, x: 0, y: 0},
        ]}
      >
        {enLoop ? (
          <Plano1Pelicula f={0} fase={fase} cCae={cCae} cHunde={cHunde} cImposible={cImposible} />
        ) : f < tP2 ? (
          <Plano1Pelicula f={f} fase={fase} cCae={cCae} cHunde={cHunde} cImposible={cImposible} />
        ) : f < tP3 ? (
          <Plano2Rebote f={f} inicio={tP2} cRebot={cRebot} cCemento={cCemento} fase={fase} />
        ) : f < tP4 ? (
          <Plano3Balanza f={f} inicio={tP3} cTres={cTres} fase={fase} />
        ) : f < tP5 ? (
          <Plano4Tanques f={f} inicio={tP4} cFlotarias={cFlotarias} fase={fase} />
        ) : (
          <Plano5Geiser f={f} inicio={tP5} cMil={cMil} cVapor={cVapor} cEmpujaria={cEmpujaria} FIN={FIN} fase={fase} />
        )}
      </CamaraShort>

      {/* Cortinilla orgánica de vapor blanco al cerrar el bucle */}
      {cortinaVapor > 0.01 ? (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: cortinaVapor}}>
          <circle cx={260} cy={520} r={460 * cortinaVapor + 180} fill="#fff8eb" />
          <circle cx={820} cy={620} r={480 * cortinaVapor + 180} fill="#ffffff" />
          <circle cx={540} cy={1120} r={560 * cortinaVapor + 200} fill="#fff8eb" />
          <circle cx={540} cy={1580} r={500 * cortinaVapor + 180} fill="#ffffff" />
        </svg>
      ) : null}

      <GanchoChoque texto="NO TE HUNDES" subtexto="LAVA REAL · 1.100 °C" opacidad={opGancho} borde="#ff8c00" />
      <SubtitulosShort tiempos={T026} top={1315} />
      <VozShort slug={SLUG} version="v1" tiempos={T026} />
      <MusicaShort src="comun/musica/musica-shorts-v1.mp3" desdeSegundos={4} volumen={0.16} tiempos={T026} />
      <PistaSfx
        eventos={[
          {sfx: 'whoosh', desde: cCae - 4, volumen: 0.34},
          {sfx: 'impacto', desde: cImposible - 14, volumen: 0.38},
          {sfx: 'resorte', desde: cRebot - 2, volumen: 0.38},
          {sfx: 'pop', desde: cCemento - 2, volumen: 0.32},
          {sfx: 'impacto', desde: cTres - 4, volumen: 0.34},
          {sfx: 'metal', desde: cTres + 12, volumen: 0.32},
          {sfx: 'whoosh', desde: tP4 - 2, volumen: 0.32},
          {sfx: 'campana', desde: cFlotarias - 4, volumen: 0.32},
          {sfx: 'alarma', desde: cMil - 6, volumen: 0.32},
          {sfx: 'vapor', desde: cVapor - 4, volumen: 0.38},
          {sfx: 'whoosh', desde: FIN - 24, volumen: 0.3},
        ]}
      />
    </AbsoluteFill>
  );
};
