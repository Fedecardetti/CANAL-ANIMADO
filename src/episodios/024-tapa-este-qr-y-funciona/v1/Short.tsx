import type React from 'react';
import {AbsoluteFill, Interactive, interpolate, useCurrentFrame} from 'remotion';
import indice from '../../../../public/024-tapa-este-qr-y-funciona/voz-v1/narracion.json';
import voz1 from '../../../../public/024-tapa-este-qr-y-funciona/voz-v1/escena-01.json';
import voz2 from '../../../../public/024-tapa-este-qr-y-funciona/voz-v1/escena-02.json';
import voz3 from '../../../../public/024-tapa-este-qr-y-funciona/voz-v1/escena-03.json';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Texto} from '../../../comun/graficos/Texto';
import {faseBucle, RelojDelFinal} from '../../../comun/shorts/bucle';
import {LupaRayosX} from '../../../comun/shorts/LupaRayosX';
import {MusicaShort, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {CierreSuscripcion, RotuloPorDentro} from '../../../comun/shorts/seriePorDentro';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import {AccionAjo024, QrExterior, QrInteriorRayosX} from './objetos';

// Short 024 v1 · "Tapa este código QR… y sigue funcionando" (QR real nivel H de @Curiosolote + Ajo tapándolo, rayos X y escaneando).
export const T024 = armarTiempos(indice, [voz1, voz2, voz3], {despues: 76});
const FIN = T024.total;
const cue = T024.cue;

const C = {
  tapar: cue(1, 'tapar'),
  prueba: cue(1, 'prueba'),
  esconde: cue(2, 'esconde'),
  reconstruir: cue(2, 'reconstruir'),
  treinta: cue(3, 'treinta'),
  suscribete: cue(3, 'Suscríbete'),
};

const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sombra = '0 6px 0 #0b0d17';
const arco = (f: number, a: number, b: number, h: number) => (f < a || f > b ? 0 : -Math.sin(((f - a) / (b - a)) * Math.PI) * h);
type Expresion = 'feliz' | 'sorprendido' | 'pensativo' | 'asustado' | 'guino' | 'dudoso';
type Pose = 'reposo' | 'lupa' | 'saludo' | 'brazosArriba' | 'hombros' | 'taza';

const Short024Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const fase = faseBucle(frame, 12, FIN);

  const opGancho = interpolate(frame, [0, 50, 64], [1, 1, 0], fijo);

  // El parche rojo se pega apenas dice "tapar" y se queda hasta el final (vuelve suavemente al cuadro 0).
  const tapado = interpolate(frame, [0, C.tapar, C.tapar + 12, FIN - 14, FIN - 4], [0.9, 1, 1, 1, 0.9], fijo);
  const escaneado = interpolate(frame, [0, C.treinta - 8, C.treinta + 6, FIN - 16, FIN - 6], [0, 0, 1, 1, 0], fijo);

  // La lupa de rayos X se abre sobre el QR durante escena 2 ("esconde copias matemáticas...") y se retira para el escaneo final!
  const opacidadLupa = interpolate(
    frame,
    [0, C.esconde - 8, C.esconde + 6, C.treinta - 12, C.treinta - 2, FIN - 1],
    [0, 0, 1, 1, 0, 0],
    fijo,
  );
  const lupaR = interpolate(frame, [C.esconde - 8, C.reconstruir, C.treinta - 10], [210, 295, 290], fijo);

  // Etapas de Ajo: 0 = pegando parche rojo "TAPADO" -> 1 = escaneando con lupa rayos X las copias Reed-Solomon
  // -> 2 = levantando su celular escaneando el QR tapado -> 3 = saludo final.
  const etapa =
    frame >= FIN - 14
      ? 0
      : frame >= C.suscribete - 2
        ? 3
        : frame >= C.treinta - 10
          ? 2
          : frame >= C.esconde - 8
            ? 1
            : 0;

  const ajoX = interpolate(
    frame,
    [0, C.prueba, C.esconde - 8, C.esconde + 14, C.treinta - 10, C.treinta + 10, C.suscribete - 8, C.suscribete + 8, FIN - 14, FIN - 1],
    [90, 145, 145, 685, 675, 405, 405, 80, 90, 90],
    fijo,
  );
  const saltos =
    arco(frame, C.tapar, C.tapar + 14, 58) +
    arco(frame, C.esconde - 8, C.esconde + 14, 90) +
    arco(frame, C.treinta - 10, C.treinta + 10, 95) +
    arco(frame, C.suscribete - 8, C.suscribete + 8, 76);
  const ajoY = 895 + saltos + Math.sin(fase * 2) * 5;
  const ajoRot =
    interpolate(frame, [0, C.prueba, C.esconde + 14, C.treinta + 10, C.suscribete + 8, FIN - 14, FIN - 1], [6, 10, -8, 6, 0, 6, 6], fijo) +
    Math.sin(fase * 2) * 2.5;
  const voltearAjo = etapa === 1;
  const anguloMango = interpolate(ajoX, [80, 685], [134, 42], fijo);

  const expresion: Expresion =
    etapa === 3 ? 'feliz' : etapa === 2 ? 'sorprendido' : etapa === 1 ? 'pensativo' : 'guino';
  const pose: Pose = etapa === 3 ? 'saludo' : etapa === 1 ? 'lupa' : 'reposo';

  const estiloAjo = {left: 0, top: 0, scale: 0.78, transformOrigin: '0 0'} as const;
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
      <AccionAjo024 etapa={etapa} voltear={voltearAjo} fase={fase} style={estiloAjo} />
    </div>
  );

  return (
    <AbsoluteFill style={{backgroundColor: '#061418'}}>
      <LupaRayosX
        cx={540 + Math.sin(fase) * 14}
        cy={645}
        radio={lupaR}
        opacidadLupa={opacidadLupa}
        anguloMango={anguloMango}
        colorAro="#f4c430"
        etiqueta="RAYOS X · REED-SOLOMON"
        fase={fase}
        exterior={<QrExterior tapado={tapado} escaneado={escaneado} fase={fase} />}
        interior={<QrInteriorRayosX fase={fase} />}
      />

      <Texto
        name="Gancho TÁPALO Y ESCANÉALO"
        style={{
          left: 40,
          width: 1000,
          top: 176,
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
        TÁPALO Y ESCANÉALO
      </Texto>

      {relojFinal ? <RelojDelFinal fin={FIN}>{ajoNodo}</RelojDelFinal> : ajoNodo}

      <RotuloPorDentro />
      <SubtitulosShort tiempos={T024} top={1290} />
      <CierreSuscripcion pregunta="¿Te funcionó escanearlo tapado?" tiempos={T024} />

      <VozShort slug="024-tapa-este-qr-y-funciona" version="v1" tiempos={T024} />
      <MusicaShort src="comun/musica/musica-shorts-v1.mp3" desdeSegundos={31} volumen={0.18} tiempos={T024} />
    </AbsoluteFill>
  );
};

export const Short024 = Interactive.create({
  Component: Short024Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
