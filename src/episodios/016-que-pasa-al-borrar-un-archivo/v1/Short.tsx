import type React from 'react';
import {AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';
import indice from '../../../../public/016-que-pasa-al-borrar-un-archivo/voz-v1/narracion.json';
import voz1 from '../../../../public/016-que-pasa-al-borrar-un-archivo/voz-v1/escena-01.json';
import voz2 from '../../../../public/016-que-pasa-al-borrar-un-archivo/voz-v1/escena-02.json';
import voz3 from '../../../../public/016-que-pasa-al-borrar-un-archivo/voz-v1/escena-03.json';
import voz4 from '../../../../public/016-que-pasa-al-borrar-un-archivo/voz-v1/escena-04.json';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Texto} from '../../../comun/graficos/Texto';
import {ap, avance, lineal} from '../../../comun/shorts/animar';
import {faseBucle, RelojDelFinal} from '../../../comun/shorts/bucle';
import {MusicaShort, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {CierreSuscripcion, RotuloPorDentro} from '../../../comun/shorts/seriePorDentro';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import {BibliotecaMemoria, EscenaPapeleraRayosX, FondoMemoria, HardwareDiscoVsTrim} from './objetos';

// Short 016 v1 · "Cuando borras un archivo, ¿desaparece?" (con narración real de Santiago y 3 escenas dinámicas).
export const T016 = armarTiempos(indice, [voz1, voz2, voz3, voz4], {despues: 96});
const FIN = T016.total;
const cue = T016.cue;

const C = {
  borras: cue(1, 'borras'),
  vacias: cue(1, 'vacías'),
  instante: cue(1, 'instante'),
  biblioteca: cue(2, 'biblioteca'),
  tacha: cue(2, 'tacha'),
  libre: cue(2, 'libre'),
  clasicos: cue(3, 'clásicos'),
  tapa: cue(3, 'tapa'),
  modernos: cue(3, 'modernos'),
  trim: cue(3, 'TRIM'),
  suscribete: cue(4, 'Suscríbete'),
};

const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sombra = '0 6px 0 #0b0d17';
type Expresion = 'feliz' | 'sorprendido' | 'pensativo' | 'asustado' | 'guino' | 'dudoso';
type Pose = 'reposo' | 'lupa' | 'saludo' | 'brazosArriba' | 'hombros' | 'taza';

const Short016Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const fase = faseBucle(frame, 14, FIN);

  const opGancho = interpolate(frame, [0, 56, 70], [1, 1, 0], fijo);

  // Escena 1: papelera que traga la foto + rayos X a la bóveda de memoria; regresa al final para cerrar el loop exacto.
  const opPapelera =
    frame < C.biblioteca + 4
      ? interpolate(frame, [0, C.biblioteca - 8, C.biblioteca + 2], [1, 1, 0], fijo)
      : interpolate(frame, [FIN - 24, FIN - 8], [0, 1], fijo);
  const caidaFoto = frame < C.biblioteca ? avance(frame, C.borras, C.vacias + 12) : 0;
  const rayosX = frame < C.biblioteca ? avance(frame, C.instante - 8, C.instante + 16) : 0;

  // Escena 2: biblioteca + índice + golpe de sello LIBRE.
  const opBiblioteca = ap(frame, C.biblioteca - 6, C.clasicos - 2, 8);
  const tachado = avance(frame, C.tacha - 2, C.tacha + 14);
  const sello = Easing.out(Easing.back(1.5))(lineal(frame, C.libre - 2, C.libre + 12));
  const shakeSello = frame >= C.libre + 6 && frame < C.libre + 16 ? Math.sin((frame - C.libre) * 2.5) * 9 : 0;

  // Escena 3 y 4: duelo visual Disco clásico vs SSD TRIM.
  const opHardware = ap(frame, C.clasicos - 6, FIN - 20, 8);
  const sobrescrito = avance(frame, C.tapa - 4, C.tapa + 18);
  const focoTrim = avance(frame, C.modernos - 4, C.modernos + 12);
  const barridoTrim = avance(frame, C.trim - 2, C.trim + 30);

  const expresion: Expresion =
    frame >= C.suscribete && frame < FIN - 24
      ? 'feliz'
      : frame >= C.tacha && frame < C.clasicos
        ? 'sorprendido'
        : frame >= C.borras && frame < C.tacha
          ? 'pensativo'
          : 'feliz';
  const pose: Pose = frame >= C.suscribete && frame < FIN - 24 ? 'saludo' : 'lupa';

  const relojFinal = frame >= C.suscribete - 2;
  const ajoNodo = (
    <Ajo
      name="Ajo"
      expresion={expresion}
      pose={pose}
      colorPiel="#f6a5c0"
      colorBranquias="#e05a8f"
      voltear={false}
      animado
      style={{left: 385, top: 945, scale: 0.78, transformOrigin: '0 0'}}
    />
  );

  return (
    <AbsoluteFill style={{backgroundColor: '#0b0d17'}}>
      <FondoMemoria fase={fase} />

      <Interactive.Div name="Cámara memoria" style={{position: 'absolute', inset: 0, transform: `translateX(${shakeSello}px)`}}>
        <EscenaPapeleraRayosX opacidad={opPapelera} caidaFoto={caidaFoto} rayosX={rayosX} fase={fase} />
        <BibliotecaMemoria opacidad={opBiblioteca} tachado={tachado} sello={sello} fase={fase} />
        <HardwareDiscoVsTrim opacidad={opHardware} sobrescrito={sobrescrito} barridoTrim={barridoTrim} focoTrim={focoTrim} fase={fase} />
      </Interactive.Div>

      <Texto
        name="Gancho SIGUE AHÍ"
        style={{
          left: 60,
          width: 960,
          top: 185,
          textAlign: 'center',
          fontFamily: 'Fredoka',
          fontWeight: 700,
          fontSize: 82,
          lineHeight: 1.05,
          color: '#f4c430',
          textShadow: sombra,
          opacity: opGancho,
        }}
      >
        SIGUE AHÍ
      </Texto>

      {relojFinal ? <RelojDelFinal fin={FIN}>{ajoNodo}</RelojDelFinal> : ajoNodo}

      <RotuloPorDentro />
      <SubtitulosShort tiempos={T016} top={1290} />
      <CierreSuscripcion pregunta="¿Qué objeto cotidiano quieres que Ajo abra por dentro?" tiempos={T016} />

      <VozShort slug="016-que-pasa-al-borrar-un-archivo" version="v1" tiempos={T016} />
      <MusicaShort src="comun/musica/musica-shorts-v1.mp3" desdeSegundos={6} volumen={0.18} tiempos={T016} />
    </AbsoluteFill>
  );
};

export const Short016 = Interactive.create({
  Component: Short016Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
