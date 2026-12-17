import type React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import indice from '../../../../public/028-si-tus-huesos-fueran-de-acero/voz-v1/narracion.json';
import v1 from '../../../../public/028-si-tus-huesos-fueran-de-acero/voz-v1/escena-01.json';
import v2 from '../../../../public/028-si-tus-huesos-fueran-de-acero/voz-v1/escena-02.json';
import v3 from '../../../../public/028-si-tus-huesos-fueran-de-acero/voz-v1/escena-03.json';
import {faseBucle} from '../../../comun/shorts/bucle';
import {CamaraShort, GanchoChoque} from '../../../comun/shorts/CamaraShort';
import {PistaSfx} from '../../../comun/shorts/EfectosSfx';
import {MusicaShort, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import {Plano1AutoYPaso, Plano2Peso4x, Plano3Mochila30kg, Plano4TunelMedula, Plano5AceroSella} from './Planos';

export const T028 = armarTiempos(indice, [v1, v2, v3], {despues: 20});
const SLUG = '028-si-tus-huesos-fueran-de-acero';
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const Short028: React.FC = () => {
  const f = useCurrentFrame();
  const FIN = T028.total;
  const fase = faseBucle(f, 16, FIN);

  const cInvencible = T028.cue(1, 'invencible');
  const cPaso = T028.cue(1, 'paso');
  const cCuatro = T028.cue(1, 'cuatro');
  const cTreinta = T028.cue(2, 'treinta');
  const cAdentro = T028.cue(2, 'adentro');
  const cDos = T028.cue(3, 'dos');
  const cAcero3 = T028.cue(3, 'acero');
  const cSangre = T028.cue(3, 'sangre');

  // 5 planos independientes con cortes secos cada 4–6 s
  const tP2 = cPaso + 24;
  const tP3 = cTreinta - 18;
  const tP4 = cAdentro - 8;
  const tP5 = cAcero3 - 10;
  const tLoop = FIN - 14;

  const opGancho = interpolate(f, [0, 48, 60, FIN - 8, FIN - 1], [1, 1, 0, 0, 1], fijo);
  // Cortinilla rápida metálica al regresar al cuadro 0
  const cortinaX = interpolate(f, [FIN - 24, FIN - 14, FIN - 2, FIN - 1], [-1080, 0, 1080, 1080], fijo);
  const muestraCortina = f >= FIN - 24 && f < FIN - 2;

  return (
    <AbsoluteFill style={{backgroundColor: '#101316'}}>
      <CamaraShort
        sacudidas={[cPaso - 2, cCuatro - 4, cSangre - 2]}
        planos={[
          {f: 0, zoom: 1.0, x: 0, y: 0},
          {f: tP2 - 1, zoom: 1.08, x: 0, y: -15},
          {f: tP2, zoom: 1.0, x: 0, y: 0},
          {f: tP3 - 1, zoom: 1.05, x: 0, y: 0},
          {f: tP3, zoom: 1.0, x: 0, y: 0},
          {f: tP4 - 1, zoom: 1.08, x: -15, y: 0},
          {f: tP4, zoom: 1.0, x: 0, y: 0},
          {f: tP5 - 1, zoom: 1.06, x: 0, y: 0},
          {f: tP5, zoom: 1.0, x: 0, y: 0},
          {f: cSangre + 8, zoom: 1.08, x: 0, y: 0},
          {f: tLoop, zoom: 1.0, x: 0, y: 0},
          {f: FIN - 1, zoom: 1.0, x: 0, y: 0},
        ]}
      >
        {f >= tLoop ? (
          <Plano1AutoYPaso f={0} fase={fase} cInvencible={cInvencible} cPaso={cPaso} />
        ) : f < tP2 ? (
          <Plano1AutoYPaso f={f} fase={fase} cInvencible={cInvencible} cPaso={cPaso} />
        ) : f < tP3 ? (
          <Plano2Peso4x f={f} inicio={tP2} cCuatro={cCuatro} fase={fase} />
        ) : f < tP4 ? (
          <Plano3Mochila30kg f={f} inicio={tP3} fase={fase} />
        ) : f < tP5 ? (
          <Plano4TunelMedula f={f} inicio={tP4} cDos={cDos} fase={fase} />
        ) : (
          <Plano5AceroSella f={f} inicio={tP5} cSangre={cSangre} fase={fase} />
        )}
      </CamaraShort>

      {/* Cortinilla metálica reluciente cerrando el bucle limpio */}
      {muestraCortina ? (
        <div
          style={{
            position: 'absolute',
            left: cortinaX,
            top: 0,
            width: 1080,
            height: 1920,
            background: 'linear-gradient(90deg, #334155 0%, #cbd5e1 50%, #334155 100%)',
            borderLeft: '10px solid #f4c430',
            borderRight: '10px solid #f4c430',
            pointerEvents: 'none',
          }}
        />
      ) : null}

      <GanchoChoque texto="4× MÁS PESADO" subtexto="ACERO VS. HUESO REAL" opacidad={opGancho} borde="#f4c430" />
      <SubtitulosShort tiempos={T028} top={1315} />
      <VozShort slug={SLUG} version="v1" tiempos={T028} />
      <MusicaShort src="comun/musica/musica-shorts-v1.mp3" desdeSegundos={32} volumen={0.16} tiempos={T028} />
      <PistaSfx
        eventos={[
          {sfx: 'metal', desde: 6, volumen: 0.34},
          {sfx: 'impacto', desde: cPaso - 2, volumen: 0.38},
          {sfx: 'whoosh', desde: tP2 - 2, volumen: 0.32},
          {sfx: 'metal', desde: cCuatro - 4, volumen: 0.36},
          {sfx: 'whoosh', desde: tP3 - 2, volumen: 0.3},
          {sfx: 'whoosh', desde: tP4 - 2, volumen: 0.32},
          {sfx: 'latido', desde: cDos - 4, volumen: 0.34},
          {sfx: 'impacto', desde: cSangre - 4, volumen: 0.38},
          {sfx: 'alarma', desde: cSangre + 2, volumen: 0.3},
          {sfx: 'whoosh', desde: FIN - 22, volumen: 0.28},
        ]}
      />
    </AbsoluteFill>
  );
};
