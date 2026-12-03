import type React from 'react';
import {useId} from 'react';
import {Interactive} from 'remotion';
import {CONTINENTES, HIELO} from './continentes';
import {paralelo, proyectarLinea, proyectarPoligono} from './proyeccion';

// La Tierra vista desde el espacio (400 × 400 px, radio 190, centro en 200, 200).
// `longitud` es el meridiano que mira a la cámara: si baja con el tiempo, la Tierra
// gira como la real (de oeste a este). `inclinacion` mira un poco desde el norte.
type TierraProps = {
  readonly longitud: number;
  readonly inclinacion: number;
  readonly colorOceano: string;
  readonly colorTierra: string;
  readonly ecuador: boolean;
  readonly sombra: boolean;
  readonly style?: React.CSSProperties;
};

const TierraInner: React.FC<TierraProps> = ({
  longitud,
  inclinacion,
  colorOceano,
  colorTierra,
  ecuador,
  sombra,
  style,
}) => {
  const id = useId().replace(/:/g, '');
  const vista = {lon0: longitud, lat0: inclinacion, cx: 200, cy: 200, r: 190};
  return (
    <svg width={400} height={400} viewBox="0 0 400 400" style={{position: 'absolute', overflow: 'visible', ...style}}>
      <defs>
        <radialGradient id={`luz-${id}`} cx="34%" cy="28%" r="78%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.22} />
          <stop offset="45%" stopColor="#ffffff" stopOpacity={0} />
          <stop offset="100%" stopColor="#050818" stopOpacity={0.6} />
        </radialGradient>
      </defs>
      <circle cx={200} cy={200} r={201} fill="none" stroke="#8fd3ff" strokeOpacity={0.1} strokeWidth={14} />
      <circle cx={200} cy={200} r={194} fill="none" stroke="#8fd3ff" strokeOpacity={0.35} strokeWidth={6} />
      <circle cx={200} cy={200} r={190} fill={colorOceano} />
      {CONTINENTES.map((contorno) => (
        <path
          key={`c-${contorno[0][0]}-${contorno[0][1]}`}
          d={proyectarPoligono(contorno, vista)}
          fill={colorTierra}
          stroke={colorTierra}
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
      ))}
      {HIELO.map((contorno, i) => (
        <path key={`h-${i === 0 ? 'sur' : 'norte'}`} d={proyectarPoligono(contorno, vista)} fill="#eef3ff" />
      ))}
      {ecuador ? (
        <path
          d={proyectarLinea(paralelo(0), vista)}
          fill="none"
          stroke="#f4c430"
          strokeWidth={4}
          strokeDasharray="10 8"
          strokeLinecap="round"
        />
      ) : null}
      {sombra ? <circle cx={200} cy={200} r={190} fill={`url(#luz-${id})`} /> : null}
    </svg>
  );
};

export const Tierra = Interactive.create({
  Component: TierraInner,
  layout: 'none',
  schema: {
    longitud: {type: 'number', hiddenFromList: false, default: -60, step: 1, description: 'Meridiano de frente (grados)'},
    inclinacion: {type: 'number', hiddenFromList: false, default: 15, min: -90, max: 90, step: 1, description: 'Mirar desde el norte (grados)'},
    colorOceano: {type: 'color', default: '#3159b8', description: 'Color del océano'},
    colorTierra: {type: 'color', default: '#45b07a', description: 'Color de los continentes'},
    ecuador: {type: 'boolean', default: false, description: 'Marcar el ecuador'},
    sombra: {type: 'boolean', default: true, description: 'Luz y sombra'},
  },
});
