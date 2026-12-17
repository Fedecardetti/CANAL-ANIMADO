import type React from 'react';
import {AbsoluteFill, Interactive, interpolate, useCurrentFrame} from 'remotion';
import indice from '../../../../public/023-por-que-tu-voz-suena-rara/voz-v1/narracion.json';
import voz1 from '../../../../public/023-por-que-tu-voz-suena-rara/voz-v1/escena-01.json';
import voz2 from '../../../../public/023-por-que-tu-voz-suena-rara/voz-v1/escena-02.json';
import voz3 from '../../../../public/023-por-que-tu-voz-suena-rara/voz-v1/escena-03.json';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Texto} from '../../../comun/graficos/Texto';
import {Auriculares} from '../../../comun/objetos/Accesorios';
import {faseBucle, RelojDelFinal} from '../../../comun/shorts/bucle';
import {LupaRayosX} from '../../../comun/shorts/LupaRayosX';
import {MusicaShort, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {CierreSuscripcion, RotuloPorDentro} from '../../../comun/shorts/seriePorDentro';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import {AccionAjo023, VozExterior, VozInteriorRayosX} from './objetos';

// Short 023 v1 · "Por qué tu voz grabada suena tan rara" (Ajo escuchando su audio espantado -> rayos X cráneo -> auriculares + mic).
export const T023 = armarTiempos(indice, [voz1, voz2, voz3], {despues: 76});
const FIN = T023.total;
const cue = T023.cue;

const C = {
  audio: cue(1, 'audio'),
  aguda: cue(1, 'aguda'),
  hablas: cue(2, 'hablas'),
  huesos: cue(2, 'huesos'),
  microfono: cue(3, 'micrófono'),
  suscribete: cue(3, 'Suscríbete'),
};

const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sombra = '0 6px 0 #0b0d17';
const arco = (f: number, a: number, b: number, h: number) => (f < a || f > b ? 0 : -Math.sin(((f - a) / (b - a)) * Math.PI) * h);
type Expresion = 'feliz' | 'sorprendido' | 'pensativo' | 'asustado' | 'guino' | 'dudoso';
type Pose = 'reposo' | 'lupa' | 'saludo' | 'brazosArriba' | 'hombros' | 'taza';

const Short023Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const fase = faseBucle(frame, 12, FIN);

  const opGancho = interpolate(frame, [0, 50, 64], [1, 1, 0], fijo);

  const modoCabeza = interpolate(frame, [0, C.hablas - 10, C.hablas + 4, FIN - 18, FIN - 8], [0, 0, 1, 1, 0], fijo);
  const modoMicro = interpolate(frame, [0, C.microfono - 6, C.microfono + 8, FIN - 18, FIN - 8], [0, 0, 1, 1, 0], fijo);
  const opacidadLupa = interpolate(
    frame,
    [0, C.hablas + 2, C.hablas + 14, C.microfono - 8, C.microfono + 4, FIN - 1],
    [0, 0, 1, 1, 0, 0],
    fijo,
  );
  const lupaR = interpolate(frame, [C.hablas + 2, C.huesos, C.microfono - 6], [190, 265, 265], fijo);

  // Etapas de Ajo: 0 = sosteniendo celular y saltando espantado al oír su audio -> 1 = investigando con lupa rayos X los huesos
  // -> 2 = con auriculares y micrófono de estudio -> 3 = saludo de cierre.
  const etapa =
    frame >= FIN - 14
      ? 0
      : frame >= C.suscribete - 2
        ? 3
        : frame >= C.microfono - 8
          ? 2
          : frame >= C.hablas - 4
            ? 1
            : 0;

  const sustoVib = frame >= C.aguda - 6 && frame < C.hablas - 6 ? Math.sin(frame * 2.8) * 6 : 0;
  const ajoX =
    interpolate(
      frame,
      [0, C.aguda - 6, C.hablas - 4, C.hablas + 16, C.microfono - 8, C.microfono + 12, C.suscribete - 8, C.suscribete + 8, FIN - 14, FIN - 1],
      [95, 130, 130, 685, 675, 405, 405, 82, 95, 95],
      fijo,
    ) + sustoVib;
  const saltos =
    arco(frame, C.aguda - 6, C.aguda + 14, 96) +
    arco(frame, C.hablas - 4, C.hablas + 16, 90) +
    arco(frame, C.microfono - 8, C.microfono + 12, 80) +
    arco(frame, C.suscribete - 8, C.suscribete + 8, 76);
  const ajoY = 890 + saltos + Math.sin(fase * 2) * 5;
  const ajoRot =
    interpolate(
      frame,
      [0, C.aguda, C.hablas + 16, C.microfono + 12, C.suscribete + 8, FIN - 14, FIN - 1],
      [4, -14, -8, 6, 0, 4, 4],
      fijo,
    ) +
    Math.sin(fase * 2) * 2.5;
  const voltearAjo = etapa === 1;
  const anguloMango = interpolate(ajoX, [82, 685], [134, 42], fijo);

  const expresion: Expresion =
    etapa === 3
      ? 'feliz'
      : etapa === 2
        ? 'guino'
        : etapa === 1
          ? 'sorprendido'
          : frame >= C.audio
            ? 'asustado'
            : 'pensativo';
  const pose: Pose =
    etapa === 3
      ? 'saludo'
      : etapa === 1
        ? 'lupa'
        : etapa === 0 && frame >= C.aguda - 6
          ? 'brazosArriba'
          : 'reposo';

  const estiloAjo = {left: 0, top: 0, scale: 0.8, transformOrigin: '0 0'} as const;
  const relojFinal = frame >= C.suscribete - 2;
  const ajoNodo = (
    <div
      style={{
        position: 'absolute',
        left: ajoX,
        top: ajoY,
        transform: `rotate(${ajoRot.toFixed(1)}deg)`,
        transformOrigin: '140px 320px',
      }}
    >
      <Ajo
        name="Ajo"
        expresion={expresion}
        pose={pose}
        colorPiel="#f6a5c0"
        colorBranquias="#e05a8f"
        voltear={voltearAjo}
        animado
        style={estiloAjo}
      />
      {etapa === 2 ? <Auriculares name="Auriculares de Ajo" color="#5fe0d0" voltear={voltearAjo} style={estiloAjo} /> : null}
      <AccionAjo023 etapa={etapa} voltear={voltearAjo} fase={fase} style={estiloAjo} />
    </div>
  );

  return (
    <AbsoluteFill style={{backgroundColor: '#12060d'}}>
      <LupaRayosX
        cx={370 + Math.sin(fase) * 12}
        cy={650}
        radio={lupaR}
        opacidadLupa={opacidadLupa}
        anguloMango={anguloMango}
        colorAro="#f4c430"
        etiqueta="RAYOS X · CRÁNEO"
        fase={fase}
        exterior={<VozExterior modoCabeza={modoCabeza} modoMicro={modoMicro} fase={fase} />}
        interior={<VozInteriorRayosX fase={fase} />}
      />

      <Texto
        name="Gancho ¿ESA ES MI VOZ?"
        style={{
          left: 60,
          width: 960,
          top: 176,
          textAlign: 'center',
          fontFamily: 'Fredoka',
          fontWeight: 700,
          fontSize: 80,
          lineHeight: 1.05,
          color: '#f4c430',
          textShadow: sombra,
          opacity: opGancho,
        }}
      >
        ¿ESA ES MI VOZ?
      </Texto>

      {relojFinal ? <RelojDelFinal fin={FIN}>{ajoNodo}</RelojDelFinal> : ajoNodo}

      <RotuloPorDentro />
      <SubtitulosShort tiempos={T023} top={1290} />
      <CierreSuscripcion pregunta="¿También odias escuchar tus audios?" tiempos={T023} />

      <VozShort slug="023-por-que-tu-voz-suena-rara" version="v1" tiempos={T023} />
      <MusicaShort src="comun/musica/musica-shorts-v1.mp3" desdeSegundos={20} volumen={0.18} tiempos={T023} />
    </AbsoluteFill>
  );
};

export const Short023 = Interactive.create({
  Component: Short023Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
