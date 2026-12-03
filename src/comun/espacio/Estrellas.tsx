import type React from 'react';
import {Interactive, random, useCurrentFrame, useVideoConfig} from 'remotion';

// Cielo estrellado de fondo: estrellas fijas que titilan suave.
type EstrellasProps = {
  readonly cantidad: number;
  readonly semilla: number;
  readonly style?: React.CSSProperties;
};

const EstrellasInner: React.FC<EstrellasProps> = ({cantidad, semilla, style}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const t = frame / fps;
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{position: 'absolute', left: 0, top: 0, ...style}}
    >
      {new Array(cantidad).fill(true).map((_, i) => {
        const x = random(`x-${semilla}-${i}`) * width;
        const y = random(`y-${semilla}-${i}`) * height;
        const r = 0.8 + random(`r-${semilla}-${i}`) * 2.2;
        const fase = random(`f-${semilla}-${i}`) * Math.PI * 2;
        const brillo = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(t * (0.6 + random(`v-${semilla}-${i}`)) * 2 + fase));
        return <circle key={`estrella-${i}`} cx={x} cy={y} r={r} fill="#fff4d2" opacity={brillo} />;
      })}
    </svg>
  );
};

export const Estrellas = Interactive.create({
  Component: EstrellasInner,
  layout: 'none',
  schema: {
    cantidad: {type: 'number', hiddenFromList: false, default: 140, min: 0, max: 600, step: 1, description: 'Cantidad de estrellas'},
    semilla: {type: 'number', hiddenFromList: false, default: 1, min: 0, max: 999, step: 1, description: 'Semilla (otra distribución)'},
  },
});
