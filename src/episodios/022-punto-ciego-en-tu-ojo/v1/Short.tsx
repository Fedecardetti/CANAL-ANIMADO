import type React from 'react';
import {AbsoluteFill, Interactive, interpolate, useCurrentFrame} from 'remotion';
import indice from '../../../../public/022-punto-ciego-en-tu-ojo/voz-v1/narracion.json';
import voz1 from '../../../../public/022-punto-ciego-en-tu-ojo/voz-v1/escena-01.json';
import voz2 from '../../../../public/022-punto-ciego-en-tu-ojo/voz-v1/escena-02.json';
import voz3 from '../../../../public/022-punto-ciego-en-tu-ojo/voz-v1/escena-03.json';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Texto} from '../../../comun/graficos/Texto';
import {faseBucle, RelojDelFinal} from '../../../comun/shorts/bucle';
import {LupaRayosX} from '../../../comun/shorts/LupaRayosX';
import {MusicaShort, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {CierreSuscripcion, RotuloPorDentro} from '../../../comun/shorts/seriePorDentro';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import {AccionAjo022, PuntoCiegoExterior, PuntoCiegoInteriorRayosX} from './objetos';

// Short 022 v1 · "Tu cerebro te oculta un punto ciego ahora mismo" (prueba en vivo + lupa rayos X + Ajo pintor).
export const T022 = armarTiempos(indice, [voz1, voz2, voz3], {despues: 76});
const FIN = T022.total;
const cue = T022.cue;

const C = {
  ojo: cue(2, 'ojo'),
  nervio: cue(2, 'nervio'),
  pinta: cue(3, 'pinta'),
  suscribete: cue(3, 'Suscríbete'),
};

const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sombra = '0 6px 0 #0b0d17';
const arco = (f: number, a: number, b: number, h: number) => (f < a || f > b ? 0 : -Math.sin(((f - a) / (b - a)) * Math.PI) * h);
type Expresion = 'feliz' | 'sorprendido' | 'pensativo' | 'asustado' | 'guino' | 'dudoso';
type Pose = 'reposo' | 'lupa' | 'saludo' | 'brazosArriba' | 'hombros' | 'taza';

const Short022Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const fase = faseBucle(frame, 12, FIN);

  const opGancho = interpolate(frame, [0, 56, 70], [1, 1, 0], fijo);

  // Secuencia con vuelta exacta al cuadro 0 para bucle limpio.
  const modoOjo = interpolate(frame, [0, C.ojo - 16, C.ojo - 4, FIN - 18, FIN - 8], [0, 0, 1, 1, 0], fijo);
  const pintado = interpolate(frame, [0, C.pinta - 6, C.pinta + 18, FIN - 18, FIN - 8], [0, 0, 1, 1, 0], fijo);
  const opacidadLupa = interpolate(frame, [0, C.ojo - 8, C.ojo + 6, FIN - 18, FIN - 8], [0, 0, 1, 1, 0], fijo);
  const lupaR = interpolate(frame, [C.ojo - 8, C.nervio, C.pinta + 10], [210, 295, 285], fijo);

  // Etapas de Ajo: 0 = parche pirata dentro del círculo de prueba en vivo -> 1 = lupa rayos X sobre la retina
  // -> 2 = boina de pintor y pincel pintando el hueco -> 3 = saludo de cierre.
  const etapa =
    frame >= FIN - 14
      ? 0
      : frame >= C.suscribete - 2
        ? 3
        : frame >= C.pinta - 10
          ? 2
          : frame >= C.ojo - 10
            ? 1
            : 0;

  // En etapa 0 Ajo está ARRIBA a la izquierda dentro del círculo de fijación ("1. MIRA A AJO") para que la prueba
  // funcione de verdad en el celular! Luego salta abajo a la derecha con la lupa, cruza al centro pintando y cierra a la izquierda.
  const ajoX = interpolate(
    frame,
    [0, C.ojo - 12, C.ojo + 10, C.pinta - 12, C.pinta + 8, C.suscribete - 10, C.suscribete + 8, FIN - 16, FIN - 4, FIN - 1],
    [138, 138, 680, 670, 395, 395, 78, 78, 138, 138],
    fijo,
  );
  const baseY = interpolate(
    frame,
    [0, C.ojo - 12, C.ojo + 10, FIN - 16, FIN - 4, FIN - 1],
    [486, 486, 892, 892, 486, 486],
    fijo,
  );
  const saltos =
    arco(frame, C.ojo - 12, C.ojo + 10, 110) +
    arco(frame, C.pinta - 12, C.pinta + 8, 86) +
    arco(frame, C.suscribete - 10, C.suscribete + 8, 82);
  const ajoY = baseY + saltos + Math.sin(fase * 2) * (etapa === 0 ? 3 : 5);
  const ajoEscala = interpolate(frame, [0, C.ojo - 12, C.ojo + 10, FIN - 16, FIN - 4, FIN - 1], [0.48, 0.48, 0.8, 0.8, 0.48, 0.48], fijo);
  const ajoRot =
    interpolate(frame, [0, C.ojo + 10, C.pinta + 8, C.suscribete + 8, FIN - 14, FIN - 1], [0, -8, 6, 0, 0, 0], fijo) +
    (etapa === 0 ? 0 : Math.sin(fase * 2) * 2.5);
  const voltearAjo = etapa === 1;
  const anguloMango = interpolate(ajoX, [78, 680], [134, 44], fijo);

  const expresion: Expresion =
    etapa === 3 ? 'feliz' : etapa === 2 ? 'guino' : etapa === 1 ? 'sorprendido' : 'pensativo';
  const pose: Pose = etapa === 3 ? 'saludo' : etapa === 1 ? 'lupa' : 'reposo';

  const estiloAjo = {left: 0, top: 0, scale: ajoEscala, transformOrigin: '0 0'} as const;
  const relojFinal = frame >= C.suscribete - 2;
  const ajoNodo = (
    <div
      style={{
        position: 'absolute',
        left: ajoX,
        top: ajoY,
        transform: `rotate(${ajoRot.toFixed(1)}deg)`,
        transformOrigin: '120px 260px',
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
      <AccionAjo022 etapa={etapa} voltear={voltearAjo} fase={fase} style={estiloAjo} />
    </div>
  );

  return (
    <AbsoluteFill style={{backgroundColor: '#09061a'}}>
      <LupaRayosX
        cx={565 + Math.sin(fase) * 14}
        cy={650}
        radio={lupaR}
        opacidadLupa={opacidadLupa}
        anguloMango={anguloMango}
        colorAro={pintado > 0.5 ? '#5fe0d0' : '#f4c430'}
        etiqueta="RAYOS X · RETINA"
        fase={fase}
        exterior={<PuntoCiegoExterior modoOjo={modoOjo} pintado={pintado} fase={fase} />}
        interior={<PuntoCiegoInteriorRayosX pintado={pintado} fase={fase} />}
      />

      <Texto
        name="Gancho PRUÉBALO EN 5 SEGUNDOS"
        style={{
          left: 40,
          width: 1000,
          top: 170,
          textAlign: 'center',
          fontFamily: 'Fredoka',
          fontWeight: 700,
          fontSize: 68,
          lineHeight: 1.05,
          color: '#f4c430',
          textShadow: sombra,
          opacity: opGancho,
        }}
      >
        PRUÉBALO EN 5 SEGUNDOS
      </Texto>

      {relojFinal ? <RelojDelFinal fin={FIN}>{ajoNodo}</RelojDelFinal> : ajoNodo}

      <RotuloPorDentro />
      <SubtitulosShort tiempos={T022} top={1290} />
      <CierreSuscripcion pregunta="¿Te desapareció el punto dorado?" tiempos={T022} />

      <VozShort slug="022-punto-ciego-en-tu-ojo" version="v1" tiempos={T022} />
      <MusicaShort src="comun/musica/musica-shorts-v1.mp3" desdeSegundos={6} volumen={0.18} tiempos={T022} />
    </AbsoluteFill>
  );
};

export const Short022 = Interactive.create({
  Component: Short022Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
