import type React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import indice from '../../../../public/029-si-la-gravedad-se-duplicara-un-minuto/voz-v1/narracion.json';
import v1 from '../../../../public/029-si-la-gravedad-se-duplicara-un-minuto/voz-v1/escena-01.json';
import v2 from '../../../../public/029-si-la-gravedad-se-duplicara-un-minuto/voz-v1/escena-02.json';
import v3 from '../../../../public/029-si-la-gravedad-se-duplicara-un-minuto/voz-v1/escena-03.json';
import {faseBucle} from '../../../comun/shorts/bucle';
import {CamaraShort, GanchoChoque} from '../../../comun/shorts/CamaraShort';
import {PistaSfx} from '../../../comun/shorts/EfectosSfx';
import {MusicaShort, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import {Plano1Clon2G, Plano2BrazoPesado, Plano3SaltoSplit, Plano4BombaCorazon, Plano5Alivio1G} from './Planos';

export const T029 = armarTiempos(indice, [v1, v2, v3], {despues: 20});
const SLUG = '029-si-la-gravedad-se-duplicara-un-minuto';
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const Short029: React.FC = () => {
  const f = useCurrentFrame();
  const FIN = T029.total;
  const fase = faseBucle(f, 16, FIN);

  const cGolpe = T029.cue(1, 'golpe');
  const cHombros = T029.cue(1, 'hombros');
  const cBrazo = T029.cue(1, 'brazo');
  const cSaltar = T029.cue(2, 'saltar');
  const cMitad = T029.cue(2, 'mitad');
  const cVeinte = T029.cue(2, 'veinte');
  const cCorazon = T029.cue(3, 'corazon');
  const cDesmayarte = T029.cue(3, 'desmayarte');
  const cMinuto = T029.cue(3, 'minuto');

  // 5 planos independientes con cortes secos cada 4–6 s
  const tP2 = cBrazo - 18;
  const tP3 = cSaltar - 8;
  const tP4 = cVeinte - 8;
  const tP5 = cMinuto - 4;
  const tLoop = FIN - 14;

  const opGancho = interpolate(f, [0, 48, 60, FIN - 8, FIN - 1], [1, 1, 0, 0, 1], fijo);
  const opReloj = interpolate(f, [56, 68, FIN - 20, FIN - 10], [0, 1, 1, 0], fijo);

  // Cronómetro narrativo 00:01 -> 01:00 sincronizado a los hitos
  const enAlivio = f >= tP5 && f < tLoop;
  const alertaRoja = f >= tP4 && f < tP5;
  const segNarrativo = enAlivio
    ? 60
    : f >= cVeinte
      ? Math.min(59, Math.round(interpolate(f, [cVeinte, tP5], [20, 59], fijo)))
      : Math.max(1, Math.round(interpolate(f, [0, cVeinte], [1, 19], fijo)));
  const textoReloj = segNarrativo >= 60 ? '01:00' : `00:${String(segNarrativo).padStart(2, '0')}`;
  const gravedadTxt = enAlivio ? '1G · ALIVIO' : alertaRoja ? '2G · ALERTA' : '2G · DOBLE PESO';

  // Efecto túnel oscuro (G-LOC) alrededor de los bordes cuando menciona "desmayarte"
  const tunel = interpolate(f, [cDesmayarte - 10, cDesmayarte + 16, tP5 - 4, tP5 + 2], [0, 0.78, 0.78, 0], fijo);

  // Cortinilla rápida ámbar de centrífuga cerrando el bucle en cuadro 0
  const flashBucle = interpolate(f, [FIN - 24, FIN - 14, FIN - 3, FIN - 1], [0, 1, 0, 0], fijo);

  return (
    <AbsoluteFill style={{backgroundColor: '#140d05'}}>
      <CamaraShort
        sacudidas={[cGolpe - 2, cMitad - 4, cVeinte - 4, cDesmayarte - 2]}
        planos={[
          {f: 0, zoom: 1.0, x: 0, y: 0},
          {f: tP2 - 1, zoom: 1.08, x: 0, y: -15},
          {f: tP2, zoom: 1.0, x: 0, y: 0},
          {f: tP3 - 1, zoom: 1.06, x: 0, y: 0},
          {f: tP3, zoom: 1.0, x: 0, y: 0},
          {f: tP4 - 1, zoom: 1.04, x: 0, y: 0},
          {f: tP4, zoom: 1.0, x: 0, y: 0},
          {f: cDesmayarte + 12, zoom: 1.1, x: 0, y: -15},
          {f: tP5 - 1, zoom: 1.1, x: 0, y: -15},
          {f: tP5, zoom: 1.0, x: 0, y: 0},
          {f: tLoop, zoom: 1.0, x: 0, y: 0},
          {f: FIN - 1, zoom: 1.0, x: 0, y: 0},
        ]}
      >
        {f >= tLoop ? (
          <Plano1Clon2G f={0} fase={fase} cGolpe={cGolpe} cHombros={cHombros} />
        ) : f < tP2 ? (
          <Plano1Clon2G f={f} fase={fase} cGolpe={cGolpe} cHombros={cHombros} />
        ) : f < tP3 ? (
          <Plano2BrazoPesado f={f} inicio={tP2} fase={fase} />
        ) : f < tP4 ? (
          <Plano3SaltoSplit f={f} inicio={tP3} cMitad={cMitad} fase={fase} />
        ) : f < tP5 ? (
          <Plano4BombaCorazon f={f} inicio={tP4} cCorazon={cCorazon} cDesmayarte={cDesmayarte} fase={fase} />
        ) : (
          <Plano5Alivio1G f={f} inicio={tP5} fase={fase} />
        )}
      </CamaraShort>

      {/* Efecto túnel G-LOC en bordes al llegar "desmayarte" */}
      {tunel > 0.01 ? (
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 38%, rgba(6,2,2,${tunel.toFixed(3)}) 100%)`,
            pointerEvents: 'none',
          }}
        />
      ) : null}

      {/* Cortinilla orgánica de pulso ámbar al cerrar el bucle */}
      {flashBucle > 0.01 ? (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 50%, rgba(244,196,48,${(flashBucle * 0.96).toFixed(3)}) 0%, rgba(30,18,6,${flashBucle.toFixed(3)}) 100%)`,
            pointerEvents: 'none',
          }}
        />
      ) : null}

      {/* Cronómetro en vivo FUERA de cámara (nunca se apila con el gancho) */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 98,
          display: 'flex',
          justifyContent: 'center',
          opacity: opReloj,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            padding: '10px 30px',
            borderRadius: 999,
            backgroundColor: 'rgba(18,12,6,0.92)',
            border: `4px solid ${enAlivio ? '#5fe0d0' : alertaRoja ? '#ff595e' : '#f4c430'}`,
            boxShadow: '0 8px 22px rgba(0,0,0,0.45)',
          }}
        >
          <span style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 48, color: '#fff4d2', letterSpacing: 2}}>
            {textoReloj}
          </span>
          <span style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 26, color: enAlivio ? '#5fe0d0' : alertaRoja ? '#ff9ca0' : '#f4c430', letterSpacing: 1.5}}>
            {gravedadTxt}
          </span>
        </div>
      </div>

      <GanchoChoque texto="DOBLE GRAVEDAD" subtexto="00:01 · CARGAS TU CLON" opacidad={opGancho} borde="#f4c430" />
      <SubtitulosShort tiempos={T029} top={1315} />
      <VozShort slug={SLUG} version="v1" tiempos={T029} />
      <MusicaShort src="comun/musica/musica-shorts-v1.mp3" desdeSegundos={46} volumen={0.16} tiempos={T029} />
      <PistaSfx
        eventos={[
          {sfx: 'impacto', desde: cGolpe - 2, volumen: 0.36},
          {sfx: 'tictac', desde: cHombros - 2, volumen: 0.28},
          {sfx: 'whoosh', desde: tP2 - 2, volumen: 0.32},
          {sfx: 'resorte', desde: cSaltar - 2, volumen: 0.34},
          {sfx: 'impacto', desde: cMitad - 4, volumen: 0.36},
          {sfx: 'whoosh', desde: tP4 - 2, volumen: 0.32},
          {sfx: 'latido', desde: cCorazon - 4, volumen: 0.36},
          {sfx: 'alarma', desde: cDesmayarte - 6, volumen: 0.3},
          {sfx: 'campana', desde: tP5, volumen: 0.34},
          {sfx: 'whoosh', desde: FIN - 22, volumen: 0.28},
        ]}
      />
    </AbsoluteFill>
  );
};
