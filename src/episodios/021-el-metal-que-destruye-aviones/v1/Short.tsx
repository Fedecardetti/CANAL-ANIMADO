import type React from 'react';
import {AbsoluteFill, Interactive, interpolate, useCurrentFrame} from 'remotion';
import indice from '../../../../public/021-el-metal-que-destruye-aviones/voz-v1/narracion.json';
import voz1 from '../../../../public/021-el-metal-que-destruye-aviones/voz-v1/escena-01.json';
import voz2 from '../../../../public/021-el-metal-que-destruye-aviones/voz-v1/escena-02.json';
import voz3 from '../../../../public/021-el-metal-que-destruye-aviones/voz-v1/escena-03.json';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Texto} from '../../../comun/graficos/Texto';
import {faseBucle, RelojDelFinal} from '../../../comun/shorts/bucle';
import {LupaRayosX} from '../../../comun/shorts/LupaRayosX';
import {MusicaShort, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {CierreSuscripcion, RotuloPorDentro} from '../../../comun/shorts/seriePorDentro';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import {GalioExterior, GalioInteriorRayosX} from './objetos';

// Short 021 v1 · "El metal que derrites en tu mano y prohíben en aviones" (28–34 s · lupa rayos X + Ajo reaccionando a la fractura).
export const T021 = armarTiempos(indice, [voz1, voz2, voz3], {despues: 76});
const FIN = T021.total;
const cue = T021.cue;

const C = {
  galio: cue(2, 'galio'),
  aluminio: cue(2, 'aluminio'),
  granos: cue(2, 'granos'),
  fragil: cue(3, 'frágil'),
  suscribete: cue(3, 'Suscríbete'),
};

const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sombra = '0 6px 0 #0b0d17';
const arco = (f: number, a: number, b: number, h: number) => (f < a || f > b ? 0 : -Math.sin(((f - a) / (b - a)) * Math.PI) * h);
type Expresion = 'feliz' | 'sorprendido' | 'pensativo' | 'asustado' | 'guino' | 'dudoso';
type Pose = 'reposo' | 'lupa' | 'saludo' | 'brazosArriba' | 'hombros' | 'taza';

const Short021Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const fase = faseBucle(frame, 12, FIN);

  const opGancho = interpolate(frame, [0, 50, 64], [1, 1, 0], fijo);

  // Secuencia con vuelta exacta al frame 0 para bucle limpio.
  const derretido = interpolate(frame, [0, C.galio + 24, C.aluminio - 6, FIN - 14, FIN - 1], [0.15, 0.95, 1, 0.15, 0.15], fijo);
  const modoAla = interpolate(frame, [0, C.aluminio - 6, C.aluminio + 8, FIN - 18, FIN - 8], [0, 0, 1, 1, 0], fijo);
  const infiltracion = interpolate(frame, [0, C.aluminio + 6, C.granos + 22, FIN - 18, FIN - 8], [0, 0.08, 1, 1, 0], fijo);
  const roto = interpolate(frame, [0, C.fragil - 6, C.fragil + 12, FIN - 18, FIN - 8], [0, 0, 1, 1, 0], fijo);

  // Lupa de rayos X aparece al entrar al aluminio y se retira al partirse la placa como galleta.
  const opacidadLupa = interpolate(
    frame,
    [0, C.aluminio, C.aluminio + 14, C.fragil - 14, C.fragil - 2, FIN - 1],
    [0, 0, 1, 1, 0, 0],
    fijo,
  );
  const lupaR = interpolate(frame, [C.aluminio, C.granos, C.fragil - 12], [235, 305, 310], fijo);

  // Micro-sacudida al romperse la placa de aluminio.
  const ampSacudida =
    frame >= C.fragil - 4 && frame <= C.fragil + 16 ? interpolate(frame, [C.fragil - 4, C.fragil + 16], [14, 0], fijo) : 0;
  const sacudidaX = Math.sin(frame * 2.7) * ampSacudida;
  const sacudidaY = Math.cos(frame * 3.3) * ampSacudida * 0.65;

  // Coreografía activa de Ajo: se asoma cerca del galio derritiéndose, corre a la derecha con la lupa al aparecer el aluminio
  // (temblando mientras los granos se rompen), y pega un brinco espectacular hacia la izquierda al quebrarse como galleta!
  const asustadoGranos = frame >= C.granos && frame < C.fragil - 4;
  const temblorAjo = asustadoGranos ? Math.sin(frame * 2.6) * 4 : 0;
  const ajoX =
    interpolate(
      frame,
      [0, C.galio, C.aluminio - 6, C.aluminio + 16, C.fragil - 6, C.fragil + 20, FIN - 16, FIN - 1],
      [96, 150, 150, 695, 685, 80, 96, 96],
      fijo,
    ) + temblorAjo;
  const saltosAjo =
    arco(frame, C.galio - 4, C.galio + 14, 52) +
    arco(frame, C.aluminio - 6, C.aluminio + 16, 90) +
    arco(frame, C.fragil - 6, C.fragil + 22, 125) +
    arco(frame, C.suscribete - 4, C.suscribete + 14, 42);
  const ajoY = 892 + saltosAjo + Math.sin(fase * 2) * 5;
  const ajoRot =
    interpolate(
      frame,
      [0, C.galio, C.aluminio + 16, C.fragil - 4, C.fragil + 18, C.suscribete, FIN - 14, FIN - 1],
      [7, 11, -8, -14, 6, 0, 7, 7],
      fijo,
    ) +
    Math.sin(fase * 2) * 2.5;
  const voltearAjo = frame >= C.aluminio + 4 && frame < C.fragil + 4;
  const anguloMango = interpolate(ajoX, [80, 695], [134, 42], fijo);

  const expresion: Expresion =
    frame >= C.suscribete && frame < FIN - 20
      ? 'feliz'
      : frame >= C.fragil - 4 && frame < C.suscribete
        ? 'sorprendido'
        : frame >= C.aluminio && frame < C.fragil - 4
          ? 'asustado'
          : 'pensativo';
  const pose: Pose =
    frame >= C.suscribete && frame < FIN - 20
      ? 'saludo'
      : frame >= C.fragil - 6 && frame < C.suscribete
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
        style={{left: 0, top: 0, scale: 0.8, transformOrigin: '0 0'}}
      />
    </div>
  );

  return (
    <AbsoluteFill style={{backgroundColor: '#120b08'}}>
      <div style={{position: 'absolute', inset: 0, transform: `translate(${sacudidaX.toFixed(1)}px, ${sacudidaY.toFixed(1)}px)`}}>
        <LupaRayosX
          cx={540 + Math.sin(fase) * 16}
          cy={680}
          radio={lupaR}
          opacidadLupa={opacidadLupa}
          anguloMango={anguloMango}
          colorAro={infiltracion > 0.45 ? '#e63946' : '#f4c430'}
          etiqueta="RAYOS X · ALUMINIO"
          fase={fase}
          exterior={<GalioExterior derretido={derretido} modoAla={modoAla} roto={roto} fase={fase} />}
          interior={<GalioInteriorRayosX infiltracion={infiltracion} fase={fase} />}
        />
      </div>

      <Texto
        name="Gancho PROHIBIDO EN AVIONES"
        style={{
          left: 60,
          width: 960,
          top: 176,
          textAlign: 'center',
          fontFamily: 'Fredoka',
          fontWeight: 700,
          fontSize: 70,
          lineHeight: 1.05,
          color: '#f4c430',
          textShadow: sombra,
          opacity: opGancho,
        }}
      >
        PROHIBIDO EN AVIONES
      </Texto>

      {relojFinal ? <RelojDelFinal fin={FIN}>{ajoNodo}</RelojDelFinal> : ajoNodo}

      <RotuloPorDentro />
      <SubtitulosShort tiempos={T021} top={1290} />
      <CierreSuscripcion pregunta="¿Conocías el galio?" tiempos={T021} />

      <VozShort slug="021-el-metal-que-destruye-aviones" version="v1" tiempos={T021} />
      <MusicaShort src="comun/musica/musica-shorts-v1.mp3" desdeSegundos={9} volumen={0.18} tiempos={T021} />
    </AbsoluteFill>
  );
};

export const Short021 = Interactive.create({
  Component: Short021Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
