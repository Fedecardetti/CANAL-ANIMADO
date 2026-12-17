import type React from 'react';
import {AbsoluteFill, Interactive, interpolate, useCurrentFrame} from 'remotion';
import indice from '../../../../public/020-por-que-el-hielo-sale-blanco/voz-v1/narracion.json';
import voz1 from '../../../../public/020-por-que-el-hielo-sale-blanco/voz-v1/escena-01.json';
import voz2 from '../../../../public/020-por-que-el-hielo-sale-blanco/voz-v1/escena-02.json';
import voz3 from '../../../../public/020-por-que-el-hielo-sale-blanco/voz-v1/escena-03.json';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Texto} from '../../../comun/graficos/Texto';
import {GorroLana} from '../../../comun/objetos/Accesorios';
import {faseBucle, RelojDelFinal} from '../../../comun/shorts/bucle';
import {LupaRayosX} from '../../../comun/shorts/LupaRayosX';
import {MusicaShort, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {CierreSuscripcion, RotuloPorDentro} from '../../../comun/shorts/seriePorDentro';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import {HieloExterior, HieloInteriorRayosX} from './objetos';

// Short 020 v1 · "Por qué tu hielo sale blanco y no transparente" (28–34 s · lupa rayos X + Ajo patinando con gorro de lana).
export const T020 = armarTiempos(indice, [voz1, voz2, voz3], {despues: 76});
const FIN = T020.total;
const cue = T020.cue;

const C = {
  cristales: cue(2, 'cristales'),
  atrapa: cue(2, 'atrapa'),
  bares: cue(3, 'bares'),
  cristal: cue(3, 'cristal'),
  suscribete: cue(3, 'Suscríbete'),
};

const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sombra = '0 6px 0 #0b0d17';
const arco = (f: number, a: number, b: number, h: number) => (f < a || f > b ? 0 : -Math.sin(((f - a) / (b - a)) * Math.PI) * h);
const estiloBaseAjo = {left: 0, top: 0, scale: 0.78, transformOrigin: '0 0'} as const;
type Expresion = 'feliz' | 'sorprendido' | 'pensativo' | 'asustado' | 'guino' | 'dudoso';
type Pose = 'reposo' | 'lupa' | 'saludo' | 'brazosArriba' | 'hombros' | 'taza';

const Short020Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const fase = faseBucle(frame, 12, FIN);

  const opGancho = interpolate(frame, [0, 50, 64], [1, 1, 0], fijo);

  // Estado interior y exterior con regreso limpio al frame 0 para bucle sin salto.
  const cierre4Lados = interpolate(frame, [0, C.cristales, C.atrapa + 18, FIN - 14, FIN - 1], [0.22, 0.35, 1, 0.22, 0.22], fijo);
  const modoDireccional = interpolate(frame, [0, C.bares - 6, C.bares + 8, FIN - 18, FIN - 8], [0, 0, 1, 1, 0], fijo);
  const avanceArriba = interpolate(frame, [C.bares, C.cristal + 10, FIN - 18, FIN - 8], [0.1, 1, 1, 0.1], fijo);
  const modoCristal = interpolate(frame, [0, C.cristal - 8, C.cristal + 10, FIN - 18, FIN - 8], [0, 0, 1, 1, 0], fijo);

  // Al revelar "cristal puro" retiramos la lupa suavemente para lucir el cubo 100 % cristal exterior (y vuelve al final para bucle).
  const opacidadLupa = interpolate(frame, [0, C.cristal - 2, C.cristal + 12, FIN - 16, FIN - 6], [1, 1, 0, 0, 1], fijo);
  const lupaR = interpolate(frame, [0, C.cristales, C.bares, FIN - 14, FIN - 1], [230, 295, 305, 230, 230], fijo);
  const lupaX = 540 + Math.sin(fase) * 16;
  const lupaY = 665;

  // Coreografía activa de Ajo con gorro de lana: tirita un poco de frío en escena 1, patina de izquierda a derecha en escena 2,
  // y regresa saltando feliz a presumir el cubo 100 % cristal en escena 3!
  const tiritar = frame < C.cristales ? Math.sin(frame * 2.2) * 3 : 0;
  const ajoX =
    interpolate(
      frame,
      [0, C.cristales - 6, C.atrapa + 10, C.bares - 6, C.cristal - 8, C.cristal + 16, FIN - 16, FIN - 1],
      [82, 95, 685, 690, 415, 84, 82, 82],
      fijo,
    ) + tiritar;
  const saltosAjo =
    arco(frame, C.atrapa - 8, C.atrapa + 14, 70) +
    arco(frame, C.bares - 6, C.bares + 16, 75) +
    arco(frame, C.cristal - 4, C.cristal + 20, 105) +
    arco(frame, C.suscribete - 4, C.suscribete + 14, 42);
  const ajoY = 898 + saltosAjo + Math.sin(fase * 2) * 6;
  const ajoRot =
    interpolate(
      frame,
      [0, C.cristales, C.atrapa, C.bares, C.cristal, C.suscribete, FIN - 14, FIN - 1],
      [4, 11, -10, -8, 9, 0, 4, 4],
      fijo,
    ) +
    Math.sin(fase * 2) * 2.5;
  const voltearAjo = frame >= C.atrapa - 6 && frame < C.cristal - 2;
  const anguloMango = interpolate(ajoX, [82, 690], [134, 44], fijo);

  const expresion: Expresion =
    frame >= C.suscribete && frame < FIN - 20
      ? 'feliz'
      : frame >= C.cristal && frame < C.suscribete
        ? 'guino'
        : frame >= C.atrapa && frame < C.bares
          ? 'sorprendido'
          : 'pensativo';
  const pose: Pose =
    frame >= C.suscribete && frame < FIN - 20
      ? 'saludo'
      : (frame >= C.cristal - 4 && frame < C.suscribete) || (frame >= C.atrapa && frame < C.atrapa + 32)
        ? 'brazosArriba'
        : 'lupa';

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
        style={estiloBaseAjo}
      />
      <GorroLana name="Gorro de lana" color="#38bdf8" voltear={voltearAjo} style={estiloBaseAjo} />
    </div>
  );

  return (
    <AbsoluteFill style={{backgroundColor: '#071321'}}>
      <LupaRayosX
        cx={lupaX}
        cy={lupaY}
        radio={lupaR}
        opacidadLupa={opacidadLupa}
        anguloMango={anguloMango}
        colorAro={modoDireccional > 0.5 ? '#5fe0d0' : '#38bdf8'}
        etiqueta={modoDireccional > 0.5 ? 'CONGELACIÓN DIRECCIONAL' : 'RAYOS X · HIELO'}
        fase={fase}
        exterior={<HieloExterior modoCristal={modoCristal} fase={fase} />}
        interior={
          <HieloInteriorRayosX
            cierre4Lados={cierre4Lados}
            modoDireccional={modoDireccional}
            avanceArriba={avanceArriba}
            fase={fase}
          />
        }
      />

      <Texto
        name="Gancho ¿POR QUÉ ES BLANCO?"
        style={{
          left: 60,
          width: 960,
          top: 176,
          textAlign: 'center',
          fontFamily: 'Fredoka',
          fontWeight: 700,
          fontSize: 74,
          lineHeight: 1.05,
          color: '#f4c430',
          textShadow: sombra,
          opacity: opGancho,
        }}
      >
        ¿POR QUÉ ES BLANCO?
      </Texto>

      {relojFinal ? <RelojDelFinal fin={FIN}>{ajoNodo}</RelojDelFinal> : ajoNodo}

      <RotuloPorDentro />
      <SubtitulosShort tiempos={T020} top={1290} />
      <CierreSuscripcion pregunta="¿Alguna vez hiciste hielo transparente?" tiempos={T020} />

      <VozShort slug="020-por-que-el-hielo-sale-blanco" version="v1" tiempos={T020} />
      <MusicaShort src="comun/musica/musica-shorts-v1.mp3" desdeSegundos={36} volumen={0.18} tiempos={T020} />
    </AbsoluteFill>
  );
};

export const Short020 = Interactive.create({
  Component: Short020Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
