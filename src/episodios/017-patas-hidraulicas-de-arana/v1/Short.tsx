import type React from 'react';
import {AbsoluteFill, Interactive, interpolate, useCurrentFrame} from 'remotion';
import indice from '../../../../public/017-patas-hidraulicas-de-arana/voz-v1/narracion.json';
import voz1 from '../../../../public/017-patas-hidraulicas-de-arana/voz-v1/escena-01.json';
import voz2 from '../../../../public/017-patas-hidraulicas-de-arana/voz-v1/escena-02.json';
import voz3 from '../../../../public/017-patas-hidraulicas-de-arana/voz-v1/escena-03.json';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Texto} from '../../../comun/graficos/Texto';
import {faseBucle, RelojDelFinal} from '../../../comun/shorts/bucle';
import {LupaRayosX} from '../../../comun/shorts/LupaRayosX';
import {MusicaShort, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {CierreSuscripcion, RotuloPorDentro} from '../../../comun/shorts/seriePorDentro';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import {AranaExterior, AranaInteriorRayosX, ExcavadoraFondo, ExcavadoraFrente} from './objetos';

// Short 017 v1 · "Las arañas funcionan como excavadoras" (28–34 s · lupa de rayos X + Ajo subido a la excavadora).
export const T017 = armarTiempos(indice, [voz1, voz2, voz3], {despues: 76});
const FIN = T017.total;
const cue = T017.cue;

const C = {
  excavadora: cue(1, 'excavadora'),
  musculos: cue(2, 'músculos'),
  bombean: cue(2, 'bombean'),
  pierden: cue(3, 'pierden'),
  cierran: cue(3, 'cierran'),
  suscribete: cue(3, 'Suscríbete'),
};

const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sombra = '0 6px 0 #0b0d17';
const arco = (f: number, a: number, b: number, h: number) => (f < a || f > b ? 0 : -Math.sin(((f - a) / (b - a)) * Math.PI) * h);
type Expresion = 'feliz' | 'sorprendido' | 'pensativo' | 'asustado' | 'guino' | 'dudoso';
type Pose = 'reposo' | 'lupa' | 'saludo' | 'brazosArriba' | 'hombros' | 'taza';

const Short017Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const fase = faseBucle(frame, 12, FIN);

  const opGancho = interpolate(frame, [0, 50, 64], [1, 1, 0], fijo);

  // Presión hidráulica alta en escena 1-2, cae a 0 en escena 3 ("pierden esa presión"), y vuelve a 1 al final (bucle).
  const presion = interpolate(frame, [0, C.pierden - 4, C.pierden + 16, FIN - 24, FIN - 8], [1, 1, 0, 0, 1], fijo);
  const encogida = 1 - presion;

  // La lupa de rayos X abre sobre la araña (centrada arriba para dejar espacio a la excavadora abajo a la derecha).
  const lupaX = interpolate(frame, [0, C.musculos, C.bombean + 10, C.cierran, FIN - 16, FIN - 1], [360, 440, 540, 540, 360, 360], fijo);
  const lupaY = interpolate(frame, [0, C.musculos, C.bombean + 10, C.cierran, FIN - 16, FIN - 1], [590, 615, 625, 640, 590, 590], fijo);
  const lupaR = interpolate(frame, [0, C.musculos, C.bombean + 10, C.suscribete, FIN - 14, FIN - 1], [155, 225, 295, 260, 155, 155], fijo);

  // La excavadora entra rodando por la derecha cuando dicen "excavadora" y sale cuando cae la presión.
  const exX = interpolate(
    frame,
    [0, C.excavadora - 12, C.excavadora + 6, C.pierden - 8, C.pierden + 16, FIN - 1],
    [1360, 1360, 770, 770, 1360, 1360],
    fijo,
  );
  const exY = 1100;
  const opExcavadora = interpolate(
    frame,
    [0, C.excavadora - 12, C.excavadora - 4, C.pierden + 8, C.pierden + 16, FIN - 1],
    [0, 0, 1, 1, 0, 0],
    fijo,
  );

  // Ajo arranca a la izquierda con lupa, SALTA Y SE SUBE A LA CABINA de la excavadora para manejarla,
  // bombea feliz adentro al ritmo hidráulico, y salta de vuelta a la izquierda al encogerse las patas!
  const enCabina = frame >= C.excavadora + 10 && frame <= C.pierden - 6;
  const ajoX = interpolate(
    frame,
    [0, C.excavadora - 6, C.excavadora + 14, C.pierden - 6, C.pierden + 18, FIN - 16, FIN - 1],
    [84, 96, 686, 686, 84, 84, 84],
    fijo,
  );
  const saltosAjo =
    arco(frame, C.excavadora - 6, C.excavadora + 14, 150) +
    arco(frame, C.pierden - 6, C.pierden + 18, 135) +
    arco(frame, C.suscribete - 4, C.suscribete + 14, 42);
  const baseY = interpolate(
    frame,
    [0, C.excavadora - 6, C.excavadora + 14, C.pierden - 6, C.pierden + 18, FIN - 16, FIN - 1],
    [895, 895, 926, 926, 895, 895, 895],
    fijo,
  );
  const vibCabina = enCabina ? Math.sin(fase * 3) * 7 : Math.sin(fase * 2) * 5;
  const ajoY = baseY + saltosAjo + vibCabina;
  const ajoEscala = interpolate(
    frame,
    [0, C.excavadora - 6, C.excavadora + 14, C.pierden - 6, C.pierden + 18, FIN - 16, FIN - 1],
    [0.8, 0.8, 0.56, 0.56, 0.8, 0.8, 0.8],
    fijo,
  );
  const ajoRot =
    interpolate(
      frame,
      [0, C.excavadora, C.excavadora + 14, C.pierden - 6, C.pierden + 18, C.suscribete, FIN - 14, FIN - 1],
      [6, 12, -3, -3, -10, 0, 6, 6],
      fijo,
    ) + (enCabina ? Math.sin(fase * 3) * 4 : Math.sin(fase * 2) * 2);
  const voltearAjo = frame >= C.excavadora + 4 && frame < C.pierden + 4;
  const anguloMango = interpolate(ajoX, [84, 686], [134, 46], fijo);

  const expresion: Expresion =
    frame >= C.suscribete && frame < FIN - 20
      ? 'feliz'
      : frame >= C.pierden - 4 && frame < C.cierran + 18
        ? 'asustado'
        : frame >= C.cierran + 18 && frame < C.suscribete
          ? 'sorprendido'
          : enCabina
            ? 'guino'
            : 'pensativo';
  const pose: Pose =
    frame >= C.suscribete && frame < FIN - 20
      ? 'saludo'
      : frame >= C.pierden - 4 && frame < C.suscribete
        ? 'brazosArriba'
        : enCabina
          ? 'reposo'
          : 'lupa';

  const relojFinal = frame >= C.suscribete - 2;
  const ajoNodo = (
    <div
      style={{
        position: 'absolute',
        left: ajoX,
        top: ajoY,
        transform: `rotate(${ajoRot.toFixed(1)}deg)`,
        transformOrigin: '100px 220px',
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
        style={{left: 0, top: 0, scale: ajoEscala, transformOrigin: '0 0'}}
      />
    </div>
  );

  return (
    <AbsoluteFill style={{backgroundColor: '#0d081d'}}>
      <LupaRayosX
        cx={lupaX}
        cy={lupaY}
        radio={lupaR}
        anguloMango={anguloMango}
        colorAro="#f4c430"
        etiqueta="RAYOS X"
        fase={fase}
        exterior={<AranaExterior encogida={encogida} fase={fase} />}
        interior={<AranaInteriorRayosX encogida={encogida} presion={presion} fase={fase} />}
      />

      <Texto
        name="Gancho PATAS HIDRÁULICAS"
        style={{
          left: 40,
          width: 1000,
          top: 182,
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
        PATAS HIDRÁULICAS
      </Texto>

      {/* Excavadora en dos capas para que Ajo quede sentado adentro manejando */}
      <ExcavadoraFondo x={exX} y={exY} fase={fase} opacidad={opExcavadora} />
      {relojFinal ? <RelojDelFinal fin={FIN}>{ajoNodo}</RelojDelFinal> : ajoNodo}
      <ExcavadoraFrente x={exX} y={exY} fase={fase} opacidad={opExcavadora} />

      <RotuloPorDentro />
      <SubtitulosShort tiempos={T017} top={1290} />
      <CierreSuscripcion pregunta="¿Sabías que las arañas eran hidráulicas?" tiempos={T017} />

      <VozShort slug="017-patas-hidraulicas-de-arana" version="v1" tiempos={T017} />
      <MusicaShort src="comun/musica/musica-shorts-v1.mp3" desdeSegundos={3} volumen={0.18} tiempos={T017} />
    </AbsoluteFill>
  );
};

export const Short017 = Interactive.create({
  Component: Short017Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
