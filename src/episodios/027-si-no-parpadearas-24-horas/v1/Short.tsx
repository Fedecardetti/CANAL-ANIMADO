import type React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import indice from '../../../../public/027-si-no-parpadearas-24-horas/voz-v1/narracion.json';
import v1 from '../../../../public/027-si-no-parpadearas-24-horas/voz-v1/escena-01.json';
import v2 from '../../../../public/027-si-no-parpadearas-24-horas/voz-v1/escena-02.json';
import v3 from '../../../../public/027-si-no-parpadearas-24-horas/voz-v1/escena-03.json';
import {faseBucle} from '../../../comun/shorts/bucle';
import {CamaraShort, GanchoChoque} from '../../../comun/shorts/CamaraShort';
import {PistaSfx} from '../../../comun/shorts/EfectosSfx';
import {MusicaShort, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import {Plano1Reto, Plano2OjoGigante, Plano3Cornea, Plano4Borroso, Plano5Cerebro} from './Planos';

export const T027 = armarTiempos(indice, [v1, v2, v3], {despues: 20});
const SLUG = '027-si-no-parpadearas-24-horas';
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const Short027: React.FC = () => {
  const f = useCurrentFrame();
  const FIN = T027.total;
  const fase = faseBucle(f, 16, FIN);

  const cDiez = T027.cue(1, 'diez');
  const cRomperse = T027.cue(1, 'romperse');
  const cCornea = T027.cue(2, 'cornea');
  const cOxigeno = T027.cue(2, 'oxigeno');
  const cSeca = T027.cue(2, 'seca');
  const cBorroso = T027.cue(2, 'borroso');
  const cVeinti = T027.cue(3, 'veinticuatro');
  const cCerebro = T027.cue(3, 'cerebro');
  const cAuto = T027.cue(3, 'automatico');

  // 5 planos independientes con cortes secos cada 4–6 s
  const tP2 = cDiez - 6;
  const tP3 = cCornea - 8;
  const tP4 = cSeca - 14;
  const tP5 = cVeinti - 8;
  const tLoop = FIN - 14; // Los párpados se abren revelando el cuadro 0 exacto!

  const opGancho = interpolate(f, [0, 48, 60, FIN - 8, FIN - 1], [1, 1, 0, 0, 1], fijo);
  const opReloj = interpolate(f, [56, 68, FIN - 20, FIN - 10], [0, 1, 1, 0], fijo);
  const segReal = Math.min(31, Math.floor(f / 30));

  // Parpadeo gigante tipo limpiaparabrisas (cierra completo en cAuto+6 y también sirve de cortinilla limpia al bucle)
  const parpadeoAuto = interpolate(f, [cAuto - 4, cAuto + 4, cAuto + 14], [0, 1, 0], fijo);
  const parpadeoBucle = interpolate(f, [FIN - 24, FIN - 14, FIN - 3, FIN - 1], [0, 1, 0, 0], fijo);
  const cierreParpado = Math.max(parpadeoAuto, parpadeoBucle);

  return (
    <AbsoluteFill style={{backgroundColor: '#f0e6d2'}}>
      <CamaraShort
        sacudidas={[cRomperse - 4, cBorroso - 4, cAuto - 6]}
        planos={[
          {f: 0, zoom: 1.0, x: 0, y: 0},
          {f: tP2 - 1, zoom: 1.08, x: 0, y: 0},
          {f: tP2, zoom: 1.0, x: 0, y: 0},
          {f: tP3 - 1, zoom: 1.08, x: 0, y: -15},
          {f: tP3, zoom: 1.0, x: 0, y: 0},
          {f: tP4 - 1, zoom: 1.06, x: 0, y: 0},
          {f: tP4, zoom: 1.0, x: 0, y: 0},
          {f: tP5 - 1, zoom: 1.04, x: 0, y: 0},
          {f: tP5, zoom: 1.0, x: 0, y: 0},
          {f: cAuto + 6, zoom: 1.1, x: 0, y: -20},
          {f: tLoop, zoom: 1.0, x: 0, y: 0},
          {f: FIN - 1, zoom: 1.0, x: 0, y: 0},
        ]}
      >
        {f >= tLoop ? (
          <Plano1Reto f={0} fase={fase} fin={tP2} />
        ) : f < tP2 ? (
          <Plano1Reto f={f} fase={fase} fin={tP2} />
        ) : f < tP3 ? (
          <Plano2OjoGigante f={f} inicio={tP2} cRomperse={cRomperse} fase={fase} />
        ) : f < tP4 ? (
          <Plano3Cornea f={f} inicio={tP3} cOxigeno={cOxigeno} fase={fase} />
        ) : f < tP5 ? (
          <Plano4Borroso f={f} inicio={tP4} cBorroso={cBorroso} fase={fase} />
        ) : (
          <Plano5Cerebro f={f} inicio={tP5} cCerebro={cCerebro} cAuto={cAuto} fase={fase} />
        )}
      </CamaraShort>

      {/* Párpados gigantes superior e inferior cerrándose como limpiaparabrisas (en reflejo y cierre en bucle) */}
      {cierreParpado > 0.01 ? (
        <>
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 0,
              height: `${(cierreParpado * 52).toFixed(1)}%`,
              backgroundColor: '#0f766e',
              borderBottom: '12px solid #5fe0d0',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              height: `${(cierreParpado * 52).toFixed(1)}%`,
              backgroundColor: '#0f766e',
              borderTop: '12px solid #5fe0d0',
              pointerEvents: 'none',
            }}
          />
        </>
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
            padding: '10px 30px 12px',
            borderRadius: 999,
            backgroundColor: f >= cVeinti && f < cAuto ? '#b91c1c' : '#144943',
            border: '4px solid #f4c430',
            color: '#fff4d2',
            fontFamily: 'Fredoka',
            fontWeight: 700,
            fontSize: 42,
            boxShadow: '0 8px 22px rgba(0,0,0,0.28)',
          }}
        >
          {f >= cAuto ? '¡PARPADEO AUTOMÁTICO!' : `SIN PARPADEAR · 00:${String(segReal).padStart(2, '0')}`}
        </div>
      </div>

      <GanchoChoque
        texto="RETO EN VIVO"
        subtexto="¿AGUANTAS SIN PARPADEAR?"
        opacidad={opGancho}
        fondo="#144943"
        borde="#f4c430"
        top={126}
      />
      <SubtitulosShort tiempos={T027} top={1315} />
      <VozShort slug={SLUG} version="v1" tiempos={T027} />
      <MusicaShort src="comun/musica/musica-shorts-v1.mp3" desdeSegundos={18} volumen={0.16} tiempos={T027} />
      <PistaSfx
        eventos={[
          {sfx: 'tictac', desde: 6, volumen: 0.34},
          {sfx: 'whoosh', desde: tP2 - 2, volumen: 0.32},
          {sfx: 'pop', desde: cRomperse - 4, volumen: 0.34},
          {sfx: 'whoosh', desde: tP3 - 2, volumen: 0.32},
          {sfx: 'vapor', desde: tP4, volumen: 0.32},
          {sfx: 'alarma', desde: tP5, volumen: 0.32},
          {sfx: 'impacto', desde: cAuto - 6, volumen: 0.36},
          {sfx: 'campana', desde: cAuto + 2, volumen: 0.36},
          {sfx: 'whoosh', desde: FIN - 22, volumen: 0.3},
        ]}
      />
    </AbsoluteFill>
  );
};
