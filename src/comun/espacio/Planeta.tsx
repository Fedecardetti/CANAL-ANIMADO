import type React from 'react';
import {useId} from 'react';
import {Interactive} from 'remotion';

// Planeta genérico en estilo plano (400 × 400 px, radio 150, centro en 200, 200).
// Sirve para Júpiter (bandas + mancha), Saturno (bandas + anillos), Ío, Titán (bruma) y otros.
type PlanetaProps = {
  readonly color: string;
  readonly colorBandas: string;
  readonly bandas: boolean;
  readonly mancha: boolean;
  readonly anillos: boolean;
  readonly colorAnillos: string;
  readonly bruma: boolean;
  readonly style?: React.CSSProperties;
};

const BANDAS = [
  {y: 92, alto: 22},
  {y: 136, alto: 30},
  {y: 196, alto: 18},
  {y: 236, alto: 34},
  {y: 290, alto: 20},
];

// Mitad de los anillos: la de atrás se dibuja antes del planeta y la de adelante después.
const Anillos: React.FC<{color: string; mitad: 'atras' | 'adelante'}> = ({color, mitad}) => {
  // En pantalla (y hacia abajo), barrido 1 va por arriba: esa es la mitad de atrás.
  const barrido = mitad === 'atras' ? 1 : 0;
  const arco = (rx: number, ry: number) => `M ${200 - rx} 200 A ${rx} ${ry} 0 0 ${barrido} ${200 + rx} 200`;
  return (
    <g transform="rotate(-14 200 200)">
      <path d={arco(290, 62)} stroke={color} strokeWidth={26} fill="none" opacity={0.85} />
      <path d={arco(250, 52)} stroke={color} strokeWidth={14} fill="none" opacity={0.55} />
      <path d={arco(222, 46)} stroke={color} strokeWidth={8} fill="none" opacity={0.4} />
    </g>
  );
};

const PlanetaInner: React.FC<PlanetaProps> = ({color, colorBandas, bandas, mancha, anillos, colorAnillos, bruma, style}) => {
  const id = useId().replace(/:/g, '');
  return (
    <svg width={400} height={400} viewBox="0 0 400 400" style={{position: 'absolute', overflow: 'visible', ...style}}>
      <defs>
        <clipPath id={`disco-${id}`}>
          <circle cx={200} cy={200} r={150} />
        </clipPath>
        <radialGradient id={`luz-${id}`} cx="32%" cy="30%" r="85%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.28} />
          <stop offset="50%" stopColor="#ffffff" stopOpacity={0} />
          <stop offset="100%" stopColor="#0b0d17" stopOpacity={0.55} />
        </radialGradient>
      </defs>
      {anillos ? <Anillos color={colorAnillos} mitad="atras" /> : null}
      {bruma ? <circle cx={200} cy={200} r={166} fill={color} opacity={0.25} /> : null}
      <circle cx={200} cy={200} r={150} fill={color} />
      <g clipPath={`url(#disco-${id})`}>
        {bandas
          ? BANDAS.map((b) => (
              <path
                key={`banda-${b.y}`}
                d={`M 40 ${b.y} Q 200 ${b.y - 10} 360 ${b.y} L 360 ${b.y + b.alto} Q 200 ${b.y + b.alto - 10} 40 ${b.y + b.alto} Z`}
                fill={colorBandas}
                opacity={0.75}
              />
            ))
          : null}
        {mancha ? <ellipse cx={246} cy={262} rx={34} ry={20} fill="#c8553d" stroke="#f3d3b0" strokeWidth={4} /> : null}
        <circle cx={200} cy={200} r={150} fill={`url(#luz-${id})`} />
      </g>
      {anillos ? <Anillos color={colorAnillos} mitad="adelante" /> : null}
    </svg>
  );
};

export const Planeta = Interactive.create({
  Component: PlanetaInner,
  layout: 'none',
  schema: {
    color: {type: 'color', default: '#d9a77a', description: 'Color'},
    colorBandas: {type: 'color', default: '#a8714d', description: 'Color de las bandas'},
    bandas: {type: 'boolean', default: true, description: 'Bandas'},
    mancha: {type: 'boolean', default: false, description: 'Gran mancha (Júpiter)'},
    anillos: {type: 'boolean', default: false, description: 'Anillos (Saturno)'},
    colorAnillos: {type: 'color', default: '#e8d6a8', description: 'Color de los anillos'},
    bruma: {type: 'boolean', default: false, description: 'Bruma alrededor (Titán)'},
  },
});
