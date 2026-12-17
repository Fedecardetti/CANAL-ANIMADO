import type React from 'react';
import {AbsoluteFill, Interactive, interpolate, useCurrentFrame} from 'remotion';
import indice from '../../../../public/014-cancelacion-de-ruido/voz-v1/narracion.json';
import voz1 from '../../../../public/014-cancelacion-de-ruido/voz-v1/escena-01.json';
import voz2 from '../../../../public/014-cancelacion-de-ruido/voz-v1/escena-02.json';
import voz3 from '../../../../public/014-cancelacion-de-ruido/voz-v1/escena-03.json';
import voz4 from '../../../../public/014-cancelacion-de-ruido/voz-v1/escena-04.json';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Texto} from '../../../comun/graficos/Texto';
import {Auriculares} from '../../../comun/objetos/Accesorios';
import {ap, avance} from '../../../comun/shorts/animar';
import {faseBucle, RelojDelFinal} from '../../../comun/shorts/bucle';
import {MusicaShort, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {CierreSuscripcion, RotuloPorDentro} from '../../../comun/shorts/seriePorDentro';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import {ComparativaANC, EscenaAvionRuido, EscenarioOndas, FondoSonido} from './objetos';

// Short 014 v1 · "Cómo tus auriculares fabrican silencio" (con narración real de Santiago y escenas dinámicas).
export const T014 = armarTiempos(indice, [voz1, voz2, voz3, voz4], {despues: 96});
const FIN = T014.total;
const cue = T014.cue;

const C = {
  suman: cue(1, 'suman'),
  microfono: cue(2, 'micrófono'),
  chip: cue(2, 'chip'),
  reves: cue(2, 'revés'),
  chocan: cue(3, 'chocan'),
  plana: cue(3, 'plana'),
  graves: cue(3, 'graves'),
  suscribete: cue(4, 'Suscríbete'),
};

const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sombra = '0 6px 0 #0b0d17';
type Expresion = 'feliz' | 'sorprendido' | 'pensativo' | 'asustado' | 'guino' | 'dudoso';
type Pose = 'reposo' | 'lupa' | 'saludo' | 'brazosArriba' | 'hombros' | 'taza';

const Short014Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const fase = faseBucle(frame, 18, FIN);

  const opGancho = interpolate(frame, [0, 56, 70], [1, 1, 0], fijo);

  // Escena 1: avión con ondas de ruido; vuelve al final para cerrar el bucle exactamente en el cuadro 0!
  const opAvion =
    frame < C.microfono + 6
      ? interpolate(frame, [0, C.microfono - 6, C.microfono + 4], [1, 1, 0], fijo)
      : interpolate(frame, [FIN - 24, FIN - 8], [0, 1], fijo);
  const mostrarMasSonido = ap(frame, C.suman - 2, C.microfono - 4, 6);

  // Escena 2 y 3a: interior del auricular con onda roja + inversión animada 0°->180° + colisión a 0.
  const opOndas = ap(frame, C.microfono - 6, C.graves - 2, 8);
  const opMicro = ap(frame, C.microfono, C.graves - 6, 8);
  const opChip = ap(frame, C.chip, C.graves - 6, 8);
  const opInversa = ap(frame, C.chip + 4, C.graves - 4, 8);
  const giro180 = avance(frame, C.reves - 4, C.reves + 22);
  const fusion = frame < C.graves ? avance(frame, C.chocan - 2, C.plana + 6) : 0;

  // Escena 3b y 4: comparativa motor vs espuma.
  const opComparativa = ap(frame, C.graves - 4, FIN - 20, 8);
  const progComp = avance(frame, C.graves - 4, C.graves + 14);

  // Cámara con ligero zoom-in al momento del choque de ondas.
  const camEscala = interpolate(frame, [0, C.chocan - 10, C.plana, C.graves, FIN - 1], [1, 1, 1.07, 1, 1], fijo);

  const expresion: Expresion =
    frame >= C.suscribete && frame < FIN - 24
      ? 'feliz'
      : frame >= C.plana && frame < C.graves
        ? 'guino'
        : frame >= C.suman && frame < C.microfono
          ? 'sorprendido'
          : 'feliz';
  const pose: Pose =
    frame >= C.suscribete && frame < FIN - 24
      ? 'saludo'
      : frame >= C.chip && frame < C.plana
        ? 'lupa'
        : 'reposo';

  const relojFinal = frame >= C.suscribete - 2;
  const ajoConAuriculares = (
    <Interactive.Div name="Ajo con auriculares" style={{position: 'absolute', left: 375, top: 885}}>
      <Ajo
        name="Ajo"
        expresion={expresion}
        pose={pose}
        colorPiel="#f6a5c0"
        colorBranquias="#e05a8f"
        voltear={false}
        animado
        style={{left: 0, top: 0, scale: 0.85, transformOrigin: '0 0'}}
      />
      <Auriculares
        name="Auriculares de Ajo"
        color="#5fe0d0"
        voltear={false}
        style={{left: 0, top: 0, scale: 0.85, transformOrigin: '0 0'}}
      />
    </Interactive.Div>
  );

  return (
    <AbsoluteFill style={{backgroundColor: '#0b0d17'}}>
      <FondoSonido fase={fase} />

      <Interactive.Div
        name="Cámara ondas"
        style={{position: 'absolute', inset: 0, transform: `scale(${camEscala})`, transformOrigin: '540px 650px'}}
      >
        <EscenaAvionRuido opacidad={opAvion} fase={fase} mostrarMasSonido={mostrarMasSonido} />
        <EscenarioOndas
          opacidad={opOndas}
          fase={fase}
          opInversa={opInversa}
          giro180={giro180}
          fusion={fusion}
          opMicro={opMicro}
          opChip={opChip}
        />
        <ComparativaANC opacidad={opComparativa} progreso={progComp} fase={fase} />
      </Interactive.Div>

      <Texto
        name="Gancho RUIDO + RUIDO = 0"
        style={{
          left: 50,
          width: 980,
          top: 185,
          textAlign: 'center',
          fontFamily: 'Fredoka',
          fontWeight: 700,
          fontSize: 78,
          lineHeight: 1.05,
          color: '#f4c430',
          textShadow: sombra,
          opacity: opGancho,
        }}
      >
        RUIDO + RUIDO = 0
      </Texto>

      {relojFinal ? <RelojDelFinal fin={FIN}>{ajoConAuriculares}</RelojDelFinal> : ajoConAuriculares}

      <RotuloPorDentro />
      <SubtitulosShort tiempos={T014} top={1290} />
      <CierreSuscripcion pregunta="¿Usas cancelación de ruido o prefieres escuchar todo?" tiempos={T014} />

      <VozShort slug="014-cancelacion-de-ruido" version="v1" tiempos={T014} />
      <MusicaShort src="comun/musica/musica-shorts-v1.mp3" desdeSegundos={12} volumen={0.18} tiempos={T014} />
    </AbsoluteFill>
  );
};

export const Short014 = Interactive.create({
  Component: Short014Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
