import type React from 'react';
import {Interactive} from 'remotion';
import {CONTINENTES, HIELO, type Punto} from './continentes';

// Mapa del mundo plano (800 × 400 px, proyección equirrectangular: longitud → x, latitud → y).
// Lo que se pase como `children` se dibuja encima, en las mismas coordenadas (usar aPlano()).
type MapaPlanoProps = {
  readonly colorOceano: string;
  readonly colorTierra: string;
  readonly opacidadContinentes: number;
  readonly children?: React.ReactNode;
  readonly style?: React.CSSProperties;
};

export const aPlano = (lon: number, lat: number) => ({x: ((lon + 180) / 360) * 800, y: ((90 - lat) / 180) * 400});

const camino = (puntos: readonly Punto[]) =>
  `M ${puntos
    .map((p) => {
      const {x, y} = aPlano(p[0], p[1]);
      return `${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' L ')} Z`;

const MapaPlanoInner: React.FC<MapaPlanoProps> = ({colorOceano, colorTierra, opacidadContinentes, children, style}) => (
  <svg width={800} height={400} viewBox="0 0 800 400" style={{position: 'absolute', overflow: 'visible', ...style}}>
    <defs>
      <clipPath id="mapa-plano-borde">
        <rect x={0} y={0} width={800} height={400} rx={28} />
      </clipPath>
    </defs>
    <g clipPath="url(#mapa-plano-borde)">
      <rect x={0} y={0} width={800} height={400} fill={colorOceano} />
      <g opacity={opacidadContinentes}>
        {CONTINENTES.map((c) => (
          <path key={`p-${c[0][0]}-${c[0][1]}`} d={camino(c)} fill={colorTierra} stroke={colorTierra} strokeWidth={1.5} strokeLinejoin="round" />
        ))}
        {HIELO.map((c, i) => (
          <path key={`h-${i === 0 ? 'sur' : 'norte'}`} d={camino(c)} fill="#eef3ff" />
        ))}
      </g>
      {children}
    </g>
  </svg>
);

export const MapaPlano = Interactive.create({
  Component: MapaPlanoInner,
  layout: 'none',
  schema: {
    colorOceano: {type: 'color', default: '#3159b8', description: 'Color del océano'},
    colorTierra: {type: 'color', default: '#45b07a', description: 'Color de los continentes'},
    opacidadContinentes: {type: 'number', hiddenFromList: false, default: 1, min: 0, max: 1, step: 0.01, description: 'Opacidad de los continentes'},
  },
});
