import type React from 'react';
import {AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';
import indice from '../../../../public/013-como-funciona-pantalla-tactil/voz-v1/narracion.json';
import voz1 from '../../../../public/013-como-funciona-pantalla-tactil/voz-v1/escena-01.json';
import voz2 from '../../../../public/013-como-funciona-pantalla-tactil/voz-v1/escena-02.json';
import voz3 from '../../../../public/013-como-funciona-pantalla-tactil/voz-v1/escena-03.json';
import voz4 from '../../../../public/013-como-funciona-pantalla-tactil/voz-v1/escena-04.json';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Texto} from '../../../comun/graficos/Texto';
import {ap, avance, entra, lineal} from '../../../comun/shorts/animar';
import {faseBucle, RelojDelFinal} from '../../../comun/shorts/bucle';
import {MusicaShort, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {CierreSuscripcion, RotuloPorDentro} from '../../../comun/shorts/seriePorDentro';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import {CapasExplotadas, DedoToque, FondoElectrico, GuanteLana, PantallaCapacitiva, SalchichaConductora} from './objetos';

// Short 013 v1 · "Por qué tu pantalla ignora un guante" (con narración real de Santiago y escenas dinámicas).
export const T013 = armarTiempos(indice, [voz1, voz2, voz3, voz4], {despues: 96});
const FIN = T013.total;
const cue = T013.cue;

const C = {
  circuito: cue(1, 'circuito'),
  guante1: cue(1, 'guante'),
  vidrio: cue(2, 'vidrio'),
  rejilla: cue(2, 'rejilla'),
  cuerpo: cue(2, 'cuerpo'),
  campo: cue(2, 'campo'),
  chip: cue(3, 'chip'),
  ubica: cue(3, 'ubica'),
  guante3: cue(3, 'guante'),
  salchicha: cue(3, 'salchicha'),
  suscribete: cue(4, 'Suscríbete'),
};

const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sombra = '0 6px 0 #0b0d17';
const PX = 240 + 56 + 3 * ((600 - 112) / 5);
const PY = 365 + 66 + 3 * ((740 - 132) / 7);

type Expresion = 'feliz' | 'sorprendido' | 'pensativo' | 'asustado' | 'guino' | 'dudoso';
type Pose = 'reposo' | 'lupa' | 'saludo' | 'brazosArriba' | 'hombros' | 'taza';

const Short013Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const fase = faseBucle(frame, 14, FIN);

  // 1) Vista de capas 3D explotadas (escena 2: "Bajo el vidrio hay una rejilla transparente...")
  const opCapas = ap(frame, C.vidrio - 4, C.cuerpo - 4, 8);
  const sepCapas = Easing.out(Easing.back(1.3))(lineal(frame, C.vidrio, C.rejilla + 16));
  const opPantalla = 1 - opCapas;

  // 2) Cámara dinámica: zoom suave hacia el punto de toque, rebote en guante y salchicha, vuelve a 1 al final.
  const camEscala = interpolate(
    frame,
    [0, C.circuito, C.vidrio - 6, C.cuerpo, C.chip, C.salchicha, C.suscribete, FIN - 14, FIN - 1],
    [1, 1.08, 1, 1.1, 1.02, 1.08, 1, 1, 1],
    fijo,
  );
  // Micro-sacudida cuando el guante golpea y rebota sin conducir.
  const impactoGuante = frame >= C.guante3 + 10 && frame < C.guante3 + 22 ? Math.sin((frame - C.guante3) * 2.5) * 10 : 0;

  const opRejilla = interpolate(
    frame,
    [0, C.cuerpo - 6, C.cuerpo + 4, C.suscribete, FIN - 18, FIN - 1],
    [0.28, 0.28, 1, 0.72, 0.28, 0.28],
    fijo,
  );

  const opDedo =
    frame < C.guante3 - 4
      ? interpolate(frame, [0, 8, C.guante3 - 10, C.guante3 - 4], [1, 1, 1, 0], fijo)
      : interpolate(frame, [FIN - 24, FIN - 8], [0, 1], fijo);
  const progDedo =
    frame < C.guante3
      ? interpolate(frame, [0, 12, C.cuerpo, C.chip, C.guante3 - 10], [0.85, 1, 1, 1, 1], fijo)
      : interpolate(frame, [FIN - 24, FIN - 1], [0.35, 0.85], fijo);

  const opGuante = ap(frame, C.guante3 - 4, C.salchicha - 6, 7);
  const progGuante = Easing.out(Easing.back(1.5))(lineal(frame, C.guante3 - 2, C.guante3 + 12));

  const opSalchicha = ap(frame, C.salchicha - 4, C.suscribete - 6, 7);
  const progSalchicha = Easing.out(Easing.back(1.6))(lineal(frame, C.salchicha - 2, C.salchicha + 12));

  const fuerzaToque = Math.max(
    opDedo * interpolate(progDedo, [0.7, 1], [0.55, 1], fijo),
    opSalchicha * interpolate(progSalchicha, [0.65, 1], [0, 1], fijo),
  );
  const opCampo = interpolate(frame, [0, C.circuito, C.campo, C.suscribete, FIN - 1], [0.6, 0.95, 1, 0.7, 0.6], fijo);
  const opIones = ap(frame, C.cuerpo - 4, C.chip - 4, 8);
  const escaner = lineal(frame, C.chip - 2, C.ubica + 12);
  const mostrarCoords = ap(frame, C.ubica - 6, C.guante3 - 4, 7);
  const festejo = opSalchicha * avance(frame, C.salchicha + 8, C.salchicha + 24);

  const opGancho = interpolate(frame, [0, 56, 70], [1, 1, 0], fijo);
  const opIto = ap(frame, C.vidrio, C.cuerpo - 4, 7);
  const opLogoCierre = ap(frame, C.suscribete - 2, FIN - 20, 8);

  // Ajo reacciona y salta un poco con la salchicha.
  const saltoAjo = opSalchicha > 0.2 ? -Math.abs(Math.sin((frame - C.salchicha) * 0.45)) * 28 : 0;
  const expresion: Expresion =
    frame >= C.suscribete && frame < FIN - 24
      ? 'feliz'
      : frame >= C.salchicha && frame < C.suscribete
        ? 'sorprendido'
        : frame >= C.guante3 && frame < C.salchicha
          ? 'dudoso'
          : frame >= C.guante1 && frame < C.vidrio
            ? 'pensativo'
            : 'feliz';

  const pose: Pose =
    frame >= C.suscribete && frame < FIN - 24
      ? 'saludo'
      : frame >= C.salchicha && frame < C.suscribete
        ? 'brazosArriba'
        : 'lupa';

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
      style={{left: 92, top: 830 + saltoAjo, scale: 0.78, transformOrigin: '0 0'}}
    />
  );

  return (
    <AbsoluteFill style={{backgroundColor: '#0b0d17'}}>
      <FondoElectrico fase={fase} />

      {/* Escenario principal con movimiento de cámara */}
      <Interactive.Div
        name="Cámara escenario"
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translateX(${impactoGuante}px) scale(${camEscala})`,
          transformOrigin: '540px 700px',
        }}
      >
        <Interactive.Div name="Capa celular" style={{position: 'absolute', inset: 0, opacity: opPantalla}}>
          <PantallaCapacitiva
            opRejilla={opRejilla}
            opCampo={opCampo}
            opIones={opIones}
            escaner={escaner}
            toqueX={3}
            toqueY={3}
            fuerzaToque={fuerzaToque}
            mostrarCoords={mostrarCoords}
            fase={fase}
            rechazado={opGuante * progGuante}
            festejo={festejo}
            opLogoCierre={opLogoCierre}
          />
          <DedoToque x={PX} y={PY} progreso={progDedo} opacidad={opDedo} fase={fase} />
          <GuanteLana x={PX} y={PY} progreso={progGuante} opacidad={opGuante} />
          <SalchichaConductora x={PX} y={PY} progreso={progSalchicha} opacidad={opSalchicha} />
        </Interactive.Div>

        <CapasExplotadas separacion={sepCapas} opacidad={opCapas} fase={fase} />
      </Interactive.Div>

      {opIto > 0.01 ? (
        <Interactive.Div
          name="Etiqueta ITO"
          style={{
            position: 'absolute',
            left: 160,
            width: 760,
            top: 235,
            textAlign: 'center',
            ...entra(frame, C.vidrio, C.cuerpo - 4),
          }}
        >
          <span
            style={{
              display: 'inline-block',
              padding: '10px 28px',
              borderRadius: 24,
              backgroundColor: 'rgba(11,13,23,0.88)',
              border: '3px solid #5fe0d0',
              fontFamily: 'Nunito',
              fontWeight: 800,
              fontSize: 34,
              color: '#5fe0d0',
            }}
          >
            ITO · Óxido de indio y estaño
          </span>
        </Interactive.Div>
      ) : null}

      <Texto
        name="Gancho REJILLA INVISIBLE"
        style={{
          left: 60,
          width: 960,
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
        REJILLA INVISIBLE
      </Texto>

      {relojFinal ? <RelojDelFinal fin={FIN}>{ajoNodo}</RelojDelFinal> : ajoNodo}

      <RotuloPorDentro />
      <SubtitulosShort tiempos={T013} top={1290} />
      <CierreSuscripcion pregunta="¿Alguna vez intentaste usar el celular con guantes?" tiempos={T013} />

      <VozShort slug="013-como-funciona-pantalla-tactil" version="v1" tiempos={T013} />
      <MusicaShort src="comun/musica/musica-shorts-v1.mp3" desdeSegundos={0} volumen={0.18} tiempos={T013} />
    </AbsoluteFill>
  );
};

export const Short013 = Interactive.create({
  Component: Short013Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
