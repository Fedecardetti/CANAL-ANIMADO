import type React from 'react';
import {AbsoluteFill, Interactive, interpolate, useCurrentFrame} from 'remotion';
import indice from '../../../../public/018-dos-libros-mas-fuertes-que-camiones/voz-v1/narracion.json';
import voz1 from '../../../../public/018-dos-libros-mas-fuertes-que-camiones/voz-v1/escena-01.json';
import voz2 from '../../../../public/018-dos-libros-mas-fuertes-que-camiones/voz-v1/escena-02.json';
import voz3 from '../../../../public/018-dos-libros-mas-fuertes-que-camiones/voz-v1/escena-03.json';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Texto} from '../../../comun/graficos/Texto';
import {faseBucle, RelojDelFinal} from '../../../comun/shorts/bucle';
import {LupaRayosX} from '../../../comun/shorts/LupaRayosX';
import {MusicaShort, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {CierreSuscripcion, RotuloPorDentro} from '../../../comun/shorts/seriePorDentro';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import {CamionetasFrente, LibrosExterior, LibrosInteriorRayosX, posicionCamiones} from './objetos';

// Short 018 v1 · "Dos libros que ni dos camiones separan" (28–34 s · Ajo manejando los dos camiones + lupa rayos X).
export const T018 = armarTiempos(indice, [voz1, voz2, voz3], {despues: 76});
const FIN = T018.total;
const cue = T018.cue;

const C = {
  camionetas: cue(1, 'camionetas'),
  inclinadas: cue(2, 'inclinadas'),
  multiplica: cue(2, 'multiplica'),
  fuerte: cue(3, 'fuerte'),
  suscribete: cue(3, 'suscríbete'),
};

const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sombra = '0 6px 0 #0b0d17';
const arco = (f: number, a: number, b: number, h: number) => (f < a || f > b ? 0 : -Math.sin(((f - a) / (b - a)) * Math.PI) * h);
type Expresion = 'feliz' | 'sorprendido' | 'pensativo' | 'asustado' | 'guino' | 'dudoso';
type Pose = 'reposo' | 'lupa' | 'saludo' | 'brazosArriba' | 'hombros' | 'taza';

const Short018Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const fase = faseBucle(frame, 14, FIN);

  const opGancho = interpolate(frame, [0, 50, 64], [1, 1, 0], fijo);
  const tiron = interpolate(frame, [0, C.camionetas, C.fuerte, C.suscribete, FIN - 16, FIN - 1], [0.4, 0.85, 1, 0.7, 0.4, 0.4], fijo);
  const {izqX, derX, y: camY} = posicionCamiones(tiron, fase);

  // Lupa de rayos X pequeña en el cuadro 0 sobre los libros y se abre grande en escena 2 ("inclinadas...").
  const lupaR = interpolate(frame, [0, C.inclinadas - 8, C.inclinadas + 12, C.fuerte + 18, FIN - 18, FIN - 1], [110, 110, 315, 285, 110, 110], fijo);
  const lupaX = 540 + Math.sin(fase) * 16;
  const lupaY = 695;

  // Ajo maneja LAS DOS CAMIONETAS al volante durante todo el tirón, y además baja un Ajo investigador en escena 2-3
  // (saltando desde la camioneta izquierda hacia la lupa de rayos X y regresando al final para el cierre!).
  const enPiso = frame >= C.inclinadas - 10 && frame <= FIN - 6;
  const opAjoPiso = interpolate(frame, [0, C.inclinadas - 12, C.inclinadas - 4, FIN - 14, FIN - 6], [0, 0, 1, 1, 0], fijo);
  const ajoX = interpolate(
    frame,
    [0, C.inclinadas - 10, C.inclinadas + 16, C.fuerte - 6, C.fuerte + 20, FIN - 16, FIN - 1],
    [110, 110, 690, 680, 82, 82, 110],
    fijo,
  );
  const saltosAjo =
    arco(frame, C.inclinadas - 10, C.inclinadas + 16, 115) +
    arco(frame, C.multiplica - 4, C.multiplica + 16, 55) +
    arco(frame, C.fuerte - 6, C.fuerte + 20, 115) +
    arco(frame, C.suscribete - 4, C.suscribete + 14, 42);
  const baseY = interpolate(frame, [0, C.inclinadas - 10, C.inclinadas + 16, FIN - 1], [690, 690, 895, 895], fijo);
  const ajoY = baseY + saltosAjo + Math.sin(fase * 2) * 5;
  const ajoEscala = interpolate(frame, [0, C.inclinadas - 10, C.inclinadas + 16, FIN - 1], [0.42, 0.42, 0.8, 0.8], fijo);
  const ajoRot =
    interpolate(
      frame,
      [0, C.inclinadas + 16, C.fuerte - 6, C.fuerte + 20, C.suscribete, FIN - 14, FIN - 1],
      [0, -8, 10, -6, 0, 0, 0],
      fijo,
    ) +
    Math.sin(fase * 2) * 2.5;
  const voltearAjo = frame >= C.inclinadas && frame < C.fuerte + 6;
  const anguloMango = enPiso ? interpolate(ajoX, [82, 690], [134, 44], fijo) : 48;

  const expConductor: Expresion = tiron > 0.78 ? 'asustado' : 'dudoso';
  const expresion: Expresion =
    frame >= C.suscribete && frame < FIN - 20
      ? 'feliz'
      : frame >= C.multiplica && frame < C.suscribete
        ? 'sorprendido'
        : 'pensativo';
  const pose: Pose =
    frame >= C.suscribete && frame < FIN - 20
      ? 'saludo'
      : frame >= C.fuerte - 6 && frame < C.suscribete
        ? 'brazosArriba'
        : 'lupa';

  const relojFinal = frame >= C.suscribete - 2;
  const ajoPisoNodo = (
    <div
      style={{
        position: 'absolute',
        left: ajoX,
        top: ajoY,
        opacity: opAjoPiso,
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
        style={{left: 0, top: 0, scale: ajoEscala, transformOrigin: '0 0'}}
      />
    </div>
  );

  // Dos Ajos conductores sentados dentro de las cabinas manejando las camionetas (recorte limpio en la puerta).
  const conductores = (
    <>
      <div
        style={{
          position: 'absolute',
          left: izqX - 66,
          top: camY - 144 + Math.sin(fase * 6) * 2.5,
          width: 150,
          height: 112,
          overflow: 'hidden',
          transform: `rotate(${(-4 - tiron * 8).toFixed(1)}deg)`,
          transformOrigin: '65px 100px',
        }}
      >
        <Ajo
          name="Ajo conductor izquierda"
          expresion={expConductor}
          pose="reposo"
          colorPiel="#f6a5c0"
          colorBranquias="#e05a8f"
          voltear
          animado
          style={{left: 0, top: 0, scale: 0.38, transformOrigin: '0 0'}}
        />
      </div>
      <div
        style={{
          position: 'absolute',
          left: derX - 72,
          top: camY - 144 - Math.sin(fase * 6) * 2.5,
          width: 150,
          height: 112,
          overflow: 'hidden',
          transform: `rotate(${(4 + tiron * 8).toFixed(1)}deg)`,
          transformOrigin: '65px 100px',
        }}
      >
        <Ajo
          name="Ajo conductor derecha"
          expresion={expConductor}
          pose="reposo"
          colorPiel="#f6a5c0"
          colorBranquias="#e05a8f"
          voltear={false}
          animado
          style={{left: 0, top: 0, scale: 0.38, transformOrigin: '0 0'}}
        />
      </div>
    </>
  );

  return (
    <AbsoluteFill style={{backgroundColor: '#120914'}}>
      <LupaRayosX
        cx={lupaX}
        cy={lupaY}
        radio={lupaR}
        anguloMango={anguloMango}
        colorAro="#e63946"
        etiqueta="RAYOS X"
        fase={fase}
        exterior={<LibrosExterior tiron={tiron} fase={fase} />}
        interior={<LibrosInteriorRayosX tiron={tiron} fase={fase} />}
      />

      {/* Ajos al volante de ambas camionetas + frente de cabina cubriéndoles la cintura */}
      {relojFinal ? <RelojDelFinal fin={FIN}>{conductores}</RelojDelFinal> : conductores}
      <CamionetasFrente tiron={tiron} fase={fase} />

      <Texto
        name="Gancho 2 LIBROS > 2 CAMIONES"
        style={{
          left: 30,
          width: 1020,
          top: 182,
          textAlign: 'center',
          fontFamily: 'Fredoka',
          fontWeight: 700,
          fontSize: 72,
          lineHeight: 1.05,
          color: '#f4c430',
          textShadow: sombra,
          opacity: opGancho,
        }}
      >
        2 LIBROS &gt; 2 CAMIONES
      </Texto>

      {opAjoPiso > 0.01 ? relojFinal ? <RelojDelFinal fin={FIN}>{ajoPisoNodo}</RelojDelFinal> : ajoPisoNodo : null}

      <RotuloPorDentro />
      <SubtitulosShort tiempos={T018} top={1290} />
      <CierreSuscripcion pregunta="¿Lo vas a probar con dos cuadernos?" tiempos={T018} />

      <VozShort slug="018-dos-libros-mas-fuertes-que-camiones" version="v1" tiempos={T018} />
      <MusicaShort src="comun/musica/musica-shorts-v1.mp3" desdeSegundos={15} volumen={0.18} tiempos={T018} />
    </AbsoluteFill>
  );
};

export const Short018 = Interactive.create({
  Component: Short018Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
