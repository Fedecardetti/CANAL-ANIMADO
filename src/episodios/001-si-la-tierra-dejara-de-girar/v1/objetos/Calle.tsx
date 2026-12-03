import type React from 'react';
import {Interactive} from 'remotion';

// Calle a las 9 de la mañana (1920 × 1080): lo que está "sujeto a la roca" (edificios,
// árbol, farol, vereda). Lo suelto (Ajo, silla, café, autos, mar, aire) va encima, aparte.
const CalleFondoInner: React.FC<{temblor: number; style?: React.CSSProperties}> = ({temblor, style}) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, ...style}}>
    <defs>
      <linearGradient id="calle-cielo" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3f51b5" />
        <stop offset="100%" stopColor="#9fb0f2" />
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={1920} height={1080} fill="url(#calle-cielo)" />
    <circle cx={1640} cy={170} r={70} fill="#f4c430" />
    <circle cx={1640} cy={170} r={100} fill="#f4c430" opacity={0.2} />
    <g transform={`translate(${temblor} 0)`}>
      {/* Edificios */}
      <rect x={180} y={360} width={260} height={420} fill="#2b3160" />
      <rect x={470} y={250} width={220} height={530} fill="#3a417a" />
      <rect x={1180} y={300} width={240} height={480} fill="#2b3160" />
      <rect x={1450} y={400} width={300} height={380} fill="#3a417a" />
      {[180, 470, 1180, 1450].flatMap((bx, b) =>
        new Array(5).fill(true).flatMap((_, fila) =>
          new Array(3).fill(true).map((__, col) => (
            <rect
              key={`v-${b}-${fila}-${col}`}
              x={bx + 34 + col * 70}
              y={[400, 290, 340, 440][b] + fila * 72}
              width={36}
              height={44}
              rx={4}
              fill="#fff4d2"
              opacity={(fila + col + b) % 3 === 0 ? 0.85 : 0.35}
            />
          )),
        ),
      )}
      {/* Árbol y farol */}
      <rect x={900} y={560} width={30} height={220} fill="#5a3418" />
      <circle cx={915} cy={520} r={90} fill="#2a9d8f" />
      <circle cx={860} cy={570} r={60} fill="#2a9d8f" />
      <circle cx={975} cy={575} r={62} fill="#23877b" />
      <rect x={1080} y={470} width={14} height={310} fill="#151937" />
      <path d="M 1087 470 Q 1087 440 1120 440" stroke="#151937" strokeWidth={12} fill="none" />
      <ellipse cx={1126} cy={446} rx={26} ry={12} fill="#f4c430" />
      {/* Vereda y calle */}
      <rect x={0} y={780} width={1920} height={60} fill="#b9b3d1" />
      <rect x={0} y={840} width={1920} height={240} fill="#232858" />
      {new Array(10).fill(true).map((_, i) => (
        <rect key={`linea-${i}`} x={i * 210 + 30} y={950} width={120} height={14} rx={7} fill="#fff4d2" opacity={0.6} />
      ))}
    </g>
  </svg>
);

export const CalleFondo = Interactive.create({
  Component: CalleFondoInner,
  layout: 'none',
  schema: {temblor: {type: 'number', hiddenFromList: false, default: 0, step: 1, description: 'Temblor horizontal (px)'}},
});

// Silla de café (220 × 260).
const SillaInner: React.FC<{color: string; style?: React.CSSProperties}> = ({color, style}) => (
  <svg width={220} height={260} viewBox="0 0 220 260" style={{position: 'absolute', overflow: 'visible', ...style}}>
    <rect x={30} y={0} width={20} height={250} rx={8} fill={color} />
    <rect x={30} y={130} width={170} height={22} rx={8} fill={color} />
    <rect x={180} y={140} width={18} height={110} rx={8} fill={color} />
    <rect x={50} y={150} width={16} height={100} rx={8} fill={color} opacity={0.8} />
    <rect x={30} y={20} width={20} height={90} rx={8} fill="#000000" opacity={0.15} />
  </svg>
);

export const Silla = Interactive.create({
  Component: SillaInner,
  layout: 'none',
  schema: {color: {type: 'color', default: '#f4c430', description: 'Color'}},
});

// Mar que avanza (800 × 300): agua con cresta de ola.
const MarInner: React.FC<{fase: number; style?: React.CSSProperties}> = ({fase, style}) => {
  const ola = new Array(17)
    .fill(true)
    .map((_, i) => `${i * 50} ${70 + 16 * Math.sin(i * 0.9 + fase)}`)
    .join(' L ');
  return (
    <svg width={800} height={300} viewBox="0 0 800 300" style={{position: 'absolute', overflow: 'visible', ...style}}>
      <path d={`M 0 300 L ${ola} L 800 300 Z`} fill="#3159b8" />
      <path d={`M 0 300 L ${ola} L 800 300 Z`} fill="#7fc8ff" opacity={0.25} transform="translate(0 18)" />
      <path d={`M ${ola}`} stroke="#d6efff" strokeWidth={8} fill="none" strokeLinecap="round" />
    </svg>
  );
};

export const Mar = Interactive.create({
  Component: MarInner,
  layout: 'none',
  schema: {fase: {type: 'number', hiddenFromList: false, default: 0, step: 0.01, description: 'Fase de las olas'}},
});

// Ráfagas de viento (900 × 400): líneas que corren hacia la derecha.
const VientoInner: React.FC<{avance: number; color: string; style?: React.CSSProperties}> = ({avance, color, style}) => (
  <svg width={900} height={400} viewBox="0 0 900 400" style={{position: 'absolute', overflow: 'visible', ...style}}>
    {new Array(9).fill(true).map((_, i) => {
      const y = 30 + i * 42;
      const largo = 120 + ((i * 53) % 140);
      const x = ((((i * 137 + avance) % 1100) + 1100) % 1100) - 200;
      return (
        <path
          key={`rafaga-${i}`}
          d={`M ${x} ${y} L ${x + largo} ${y} Q ${x + largo + 40} ${y} ${x + largo + 40} ${y - 26}`}
          stroke={color}
          strokeWidth={8}
          strokeLinecap="round"
          fill="none"
          opacity={0.75}
        />
      );
    })}
  </svg>
);

export const Viento = Interactive.create({
  Component: VientoInner,
  layout: 'none',
  schema: {
    avance: {type: 'number', hiddenFromList: false, default: 0, step: 1, description: 'Avance (px)'},
    color: {type: 'color', default: '#fff4d2', description: 'Color'},
  },
});
