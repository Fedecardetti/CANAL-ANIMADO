import type React from 'react';
import {AbsoluteFill, Interactive, interpolate, useCurrentFrame} from 'remotion';
import indice from '../../../../public/019-el-objeto-mas-filoso-del-mundo/voz-v1/narracion.json';
import voz1 from '../../../../public/019-el-objeto-mas-filoso-del-mundo/voz-v1/escena-01.json';
import voz2 from '../../../../public/019-el-objeto-mas-filoso-del-mundo/voz-v1/escena-02.json';
import voz3 from '../../../../public/019-el-objeto-mas-filoso-del-mundo/voz-v1/escena-03.json';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Texto} from '../../../comun/graficos/Texto';
import {GorroChef} from '../../../comun/objetos/Accesorios';
import {faseBucle, RelojDelFinal} from '../../../comun/shorts/bucle';
import {LupaRayosX} from '../../../comun/shorts/LupaRayosX';
import {MusicaShort, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {CierreSuscripcion, RotuloPorDentro} from '../../../comun/shorts/seriePorDentro';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import {AccionAjoFilos, CocinaDeAjo, FilosExterior, FilosInteriorMicroscopio} from './objetos';

// Short 019 v1 · "El objeto más filoso del mundo" (28–34 s · Ajo cambia de acción en CADA filo:
// cuchillo cocinando -> hoja de afeitar afeitándose -> obsidiana cirujano -> aguja tungsteno científico atómico).
export const T019 = armarTiempos(indice, [voz1, voz2, voz3], {despues: 76});
const FIN = T019.total;
const cue = T019.cue;

const C = {
  afeitar: cue(2, 'afeitar'),
  obsidiana: cue(2, 'obsidiana'),
  aguja: cue(3, 'aguja'),
  atomo: cue(3, 'átomo'),
  suscribete: cue(3, 'Suscríbete'),
};

const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sombra = '0 6px 0 #0b0d17';
const arco = (f: number, a: number, b: number, h: number) => (f < a || f > b ? 0 : -Math.sin(((f - a) / (b - a)) * Math.PI) * h);
type Expresion = 'feliz' | 'sorprendido' | 'pensativo' | 'asustado' | 'guino' | 'dudoso';
type Pose = 'reposo' | 'lupa' | 'saludo' | 'brazosArriba' | 'hombros' | 'taza';

const Short019Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const fase = faseBucle(frame, 12, FIN);

  const opGancho = interpolate(frame, [0, 50, 64], [1, 1, 0], fijo);

  // Escalera de filos: 0 = cuchillo -> 1 = afeitar -> 2 = obsidiana -> 3 = aguja 1 átomo -> 0 al final (bucle).
  const etapa =
    frame >= FIN - 14
      ? 0
      : frame >= C.aguja - 4
        ? 3
        : frame >= C.obsidiana - 6
          ? 2
          : frame >= C.afeitar - 4
            ? 1
            : 0;

  const zoomTexto = etapa === 0 ? '×1.000' : etapa === 1 ? '×10.000' : etapa === 2 ? '×1.000.000' : '×10.000.000';
  const lupaR = interpolate(frame, [0, C.afeitar, C.obsidiana, C.atomo, FIN - 14, FIN - 1], [235, 265, 290, 315, 235, 235], fijo);

  const opCocina = interpolate(frame, [0, C.afeitar - 14, C.afeitar - 4, FIN - 14, FIN - 6], [1, 1, 0, 0, 1], fijo);
  const usandoCuchillo = opCocina > 0.5;
  const enCierre = frame >= C.suscribete - 2 && frame < FIN - 14;

  const ajoX = interpolate(
    frame,
    [0, C.afeitar - 6, C.afeitar + 14, C.obsidiana - 6, C.obsidiana + 16, C.aguja - 6, C.aguja + 16, C.suscribete - 12, C.suscribete + 8, FIN - 14, FIN - 1],
    [74, 74, 680, 670, 390, 400, 695, 685, 74, 74, 74],
    fijo,
  );
  const saltosAjo =
    arco(frame, C.afeitar - 6, C.afeitar + 14, 82) +
    arco(frame, C.obsidiana - 6, C.obsidiana + 16, 86) +
    arco(frame, C.aguja - 6, C.aguja + 16, 95) +
    arco(frame, C.atomo - 4, C.atomo + 18, 92) +
    arco(frame, C.suscribete - 12, C.suscribete + 8, 84);
  const reboteAccion = usandoCuchillo ? Math.abs(Math.sin(fase * 7)) * -8 : Math.sin(fase * 2) * 5;
  const ajoY = 890 + saltosAjo + reboteAccion;
  const ajoEscala = interpolate(frame, [0, C.obsidiana, C.atomo, C.suscribete, FIN - 14, FIN - 1], [0.78, 0.85, 0.86, 0.78, 0.78, 0.78], fijo);
  const ajoRot =
    interpolate(
      frame,
      [0, C.afeitar + 14, C.obsidiana + 16, C.atomo, C.suscribete, FIN - 14, FIN - 1],
      [4, -7, 4, -8, 0, 4, 4],
      fijo,
    ) + (usandoCuchillo ? Math.sin(fase * 7) * 3.5 : Math.sin(fase * 2) * 2.5);
  const voltearAjo = (frame >= C.afeitar + 2 && frame < C.obsidiana + 2) || (frame >= C.aguja + 2 && frame < C.suscribete - 2);
  const anguloMango = interpolate(ajoX, [74, 695], [134, 44], fijo);

  const expresion: Expresion =
    enCierre
      ? 'feliz'
      : etapa === 3
        ? 'sorprendido'
        : etapa === 2
          ? 'guino'
          : etapa === 1
            ? 'dudoso'
            : 'guino';
  const pose: Pose = enCierre ? 'saludo' : 'reposo';

  const estiloAjo = {left: 0, top: 0, scale: ajoEscala, transformOrigin: '0 0'} as const;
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
      {opCocina > 0.05 ? (
        <div style={{position: 'absolute', inset: 0, opacity: opCocina}}>
          <GorroChef name="Gorro de chef" color="#fff9ee" voltear={voltearAjo} style={estiloAjo} />
        </div>
      ) : null}
      <AccionAjoFilos etapa={etapa} enCierre={enCierre} voltear={voltearAjo} fase={fase} style={estiloAjo} />
    </div>
  );

  return (
    <AbsoluteFill style={{backgroundColor: '#071318'}}>
      <LupaRayosX
        cx={540 + Math.sin(fase) * 18}
        cy={680}
        radio={lupaR}
        anguloMango={anguloMango}
        colorAro={etapa === 3 ? '#f4c430' : '#5fe0d0'}
        etiqueta={`MICROSCOPIO ${zoomTexto}`}
        fase={fase}
        exterior={<FilosExterior etapa={etapa} zoomTexto={zoomTexto} fase={fase} />}
        interior={<FilosInteriorMicroscopio etapa={etapa} fase={fase} />}
      />

      <Texto
        name="Gancho EL FILO #1"
        style={{
          left: 60,
          width: 960,
          top: 146,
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
        EL FILO #1
      </Texto>

      {relojFinal ? <RelojDelFinal fin={FIN}>{ajoNodo}</RelojDelFinal> : ajoNodo}
      <CocinaDeAjo fase={fase} opacidad={opCocina} />

      <RotuloPorDentro />
      <SubtitulosShort tiempos={T019} top={1290} />
      <CierreSuscripcion pregunta="¿Conocías la obsidiana quirúrgica?" tiempos={T019} />

      <VozShort slug="019-el-objeto-mas-filoso-del-mundo" version="v1" tiempos={T019} />
      <MusicaShort src="comun/musica/musica-shorts-v1.mp3" desdeSegundos={27} volumen={0.18} tiempos={T019} />
    </AbsoluteFill>
  );
};

export const Short019 = Interactive.create({
  Component: Short019Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
