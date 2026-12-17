import type React from 'react';
import {AbsoluteFill, Interactive, interpolate, useCurrentFrame} from 'remotion';
import indice from '../../../../public/015-como-funciona-bluetooth/voz-v1/narracion.json';
import voz1 from '../../../../public/015-como-funciona-bluetooth/voz-v1/escena-01.json';
import voz2 from '../../../../public/015-como-funciona-bluetooth/voz-v1/escena-02.json';
import voz3 from '../../../../public/015-como-funciona-bluetooth/voz-v1/escena-03.json';
import voz4 from '../../../../public/015-como-funciona-bluetooth/voz-v1/escena-04.json';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Texto} from '../../../comun/graficos/Texto';
import {Auriculares} from '../../../comun/objetos/Accesorios';
import {ap, lineal} from '../../../comun/shorts/animar';
import {faseBucle, RelojDelFinal} from '../../../comun/shorts/bucle';
import {MusicaShort, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {CierreSuscripcion, RotuloPorDentro} from '../../../comun/shorts/seriePorDentro';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import {AutopistaBluetooth, CaosBanda24, FondoRadio} from './objetos';

// Short 015 v1 · "Por qué tu Bluetooth no se mezcla con nadie" (con narración real de Santiago y escenas dinámicas).
export const T015 = armarTiempos(indice, [voz1, voz2, voz3, voz4], {despues: 96});
const FIN = T015.total;
const cue = T015.cue;

const C = {
  cruza: cue(1, 'cruza'),
  divide: cue(2, 'divide'),
  salta: cue(2, 'salta'),
  celular: cue(3, 'celular'),
  wifi3: cue(3, 'wifi'),
  suscribete: cue(4, 'Suscríbete'),
};

const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sombra = '0 6px 0 #0b0d17';
type Expresion = 'feliz' | 'sorprendido' | 'pensativo' | 'asustado' | 'guino' | 'dudoso';
type Pose = 'reposo' | 'lupa' | 'saludo' | 'brazosArriba' | 'hombros' | 'taza';

const SEQ_TODOS = [0, 4, 2, 6, 1, 5, 3, 0, 6, 2, 4, 1];
const SEQ_LIBRES = [0, 5, 1, 6, 4, 0, 6, 1, 5, 4];

const Short015Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const fase = faseBucle(frame, 16, FIN);

  const opGancho = interpolate(frame, [0, 56, 70], [1, 1, 0], fijo);

  // Escena 1: caos de dispositivos reales; escena 2-4: autopista de 79 canales; vuelve al caos en los últimos 20 cuadros (bucle).
  const opCarriles = interpolate(frame, [C.divide - 8, C.divide + 6, FIN - 24, FIN - 8], [0, 1, 1, 0], fijo);
  const opCaos = 1 - opCarriles;

  const wifiOcupado = ap(frame, C.wifi3 - 4, FIN - 18, 8);
  const opContador = ap(frame, C.salta - 4, C.celular - 4, 8);
  const contadorSaltos = interpolate(lineal(frame, C.salta - 2, C.salta + 32), [0, 1], [120, 1600], fijo);
  const opSincronia = ap(frame, C.celular - 2, FIN - 18, 8);

  // Micro-sacudida al aparecer el bloqueo Wi-Fi.
  const shakeWifi = frame >= C.wifi3 && frame < C.wifi3 + 12 ? Math.sin((frame - C.wifi3) * 2.4) * 9 : 0;

  const pasoSalto = Math.floor(frame / 5);
  const progSalto = (frame % 5) / 5;
  const seq = wifiOcupado > 0.3 ? SEQ_LIBRES : SEQ_TODOS;
  const carrilActivo = seq[pasoSalto % seq.length];
  const carrilPrevio = seq[(pasoSalto - 1 + seq.length) % seq.length];

  const expresion: Expresion =
    frame >= C.suscribete && frame < FIN - 24
      ? 'feliz'
      : frame >= C.salta && frame < C.celular
        ? 'sorprendido'
        : frame >= C.cruza && frame < C.divide
          ? 'pensativo'
          : 'feliz';
  const pose: Pose =
    frame >= C.suscribete && frame < FIN - 24
      ? 'saludo'
      : frame >= C.divide && frame < C.suscribete
        ? 'lupa'
        : 'reposo';

  const relojFinal = frame >= C.suscribete - 2;
  const ajoNodo = (
    <Interactive.Div name="Ajo Bluetooth" style={{position: 'absolute', left: 385, top: 960}}>
      <Ajo
        name="Ajo"
        expresion={expresion}
        pose={pose}
        colorPiel="#f6a5c0"
        colorBranquias="#e05a8f"
        voltear={false}
        animado
        style={{left: 0, top: 0, scale: 0.78, transformOrigin: '0 0'}}
      />
      <Auriculares name="Auriculares BT" color="#f4c430" voltear={false} style={{left: 0, top: 0, scale: 0.78, transformOrigin: '0 0'}} />
    </Interactive.Div>
  );

  return (
    <AbsoluteFill style={{backgroundColor: '#0b0d17'}}>
      <FondoRadio fase={fase} />

      <Interactive.Div name="Cámara radio" style={{position: 'absolute', inset: 0, transform: `translateX(${shakeWifi}px)`}}>
        <CaosBanda24 opacidad={opCaos} fase={fase} />
        <AutopistaBluetooth
          opacidad={opCarriles}
          carrilActivo={carrilActivo}
          carrilPrevio={carrilPrevio}
          progresoSalto={progSalto}
          wifiOcupado={wifiOcupado}
          opSincronia={opSincronia}
          contadorSaltos={contadorSaltos}
          opContador={opContador}
          fase={fase}
        />
      </Interactive.Div>

      <Texto
        name="Gancho 1.600 SALTOS / SEG"
        style={{
          left: 40,
          width: 1000,
          top: 182,
          textAlign: 'center',
          fontFamily: 'Fredoka',
          fontWeight: 700,
          fontSize: 76,
          lineHeight: 1.05,
          color: '#f4c430',
          textShadow: sombra,
          opacity: opGancho,
        }}
      >
        1.600 SALTOS / SEG
      </Texto>

      {relojFinal ? <RelojDelFinal fin={FIN}>{ajoNodo}</RelojDelFinal> : ajoNodo}

      <RotuloPorDentro />
      <SubtitulosShort tiempos={T015} top={1290} />
      <CierreSuscripcion pregunta="¿Cuántos aparatos Bluetooth tienes conectados ahora?" tiempos={T015} />

      <VozShort slug="015-como-funciona-bluetooth" version="v1" tiempos={T015} />
      <MusicaShort src="comun/musica/musica-shorts-v1.mp3" desdeSegundos={24} volumen={0.18} tiempos={T015} />
    </AbsoluteFill>
  );
};

export const Short015 = Interactive.create({
  Component: Short015Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
