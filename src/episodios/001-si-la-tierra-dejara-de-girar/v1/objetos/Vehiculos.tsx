import type React from 'react';
import {Interactive} from 'remotion';

// Cabina de avión (1920 × 1080) en dos capas, con Ajo sentado en el medio:
// <CabinaFondo /> (pared, ventanilla con nubes, asiento) · Ajo · <CabinaFrente /> (mesita y vaso).
// Ajo sentado: escala 0,85 con los pies en (720, 900) → left 567, top 475.
type CabinaProps = {
  readonly desplazamiento: number;
  readonly agua: number;
  readonly style?: React.CSSProperties;
};

const NUBES = [
  {x: 0, y: 330, s: 1},
  {x: 260, y: 470, s: 0.7},
  {x: 470, y: 260, s: 0.85},
  {x: 650, y: 520, s: 1.1},
  {x: 820, y: 380, s: 0.6},
];

const Nube: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={90} ry={34} fill="#ffffff" />
    <circle cx={-30} cy={-24} r={34} fill="#ffffff" />
    <circle cx={22} cy={-30} r={42} fill="#ffffff" />
  </g>
);

const CabinaFondoInner: React.FC<CabinaProps> = ({desplazamiento, style}) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, ...style}}>
    <defs>
      <clipPath id="ventanilla">
        <rect x={1180} y={210} width={440} height={460} rx={150} />
      </clipPath>
      <linearGradient id="cielo-dia" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4a78e0" />
        <stop offset="100%" stopColor="#a9c8ff" />
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={1920} height={1080} fill="#2b3160" />
    <rect x={0} y={0} width={1920} height={140} fill="#232858" />
    <rect x={0} y={960} width={1920} height={120} fill="#1a1d3f" />
    <rect x={1150} y={180} width={500} height={520} rx={170} fill="#d8d4ea" />
    <g clipPath="url(#ventanilla)">
      <rect x={1180} y={210} width={440} height={460} fill="url(#cielo-dia)" />
      {NUBES.map((n) => (
        <Nube key={`nube-${n.x}`} x={1180 + ((((n.x - desplazamiento) % 900) + 900) % 900) - 120} y={n.y} s={n.s} />
      ))}
    </g>
    <rect x={1180} y={210} width={440} height={460} rx={150} fill="none" stroke="#b9b3d1" strokeWidth={10} />
    {/* Asiento */}
    <rect x={500} y={360} width={440} height={600} rx={90} fill="#2a9d8f" />
    <rect x={560} y={380} width={320} height={110} rx={40} fill="#fff4d2" opacity={0.9} />
    <rect x={500} y={560} width={60} height={400} rx={30} fill="#000000" opacity={0.08} />
  </svg>
);

const CabinaFrenteInner: React.FC<CabinaProps> = ({agua, style}) => {
  const alto = 96 * Math.max(0, Math.min(1, agua));
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, ...style}}>
      <rect x={470} y={800} width={110} height={170} rx={30} fill="#23877b" />
      <rect x={860} y={800} width={110} height={170} rx={30} fill="#23877b" />
      <rect x={520} y={776} width={560} height={34} rx={12} fill="#d8d4ea" />
      <rect x={520} y={800} width={560} height={10} fill="#000000" opacity={0.12} />
      {/* Vaso: el agua sube y su superficie queda plana */}
      <rect x={942} y={772 - alto} width={76} height={alto} fill="#7fc8ff" opacity={0.85} />
      {alto > 2 ? <rect x={942} y={772 - alto} width={76} height={6} fill="#d6efff" /> : null}
      <path d="M 936 660 L 946 776 L 1014 776 L 1024 660" stroke="#fff4d2" strokeOpacity={0.8} strokeWidth={6} fill="none" strokeLinejoin="round" />
    </svg>
  );
};

export const CabinaFondo = Interactive.create({
  Component: CabinaFondoInner,
  layout: 'none',
  schema: {
    desplazamiento: {type: 'number', hiddenFromList: false, default: 0, step: 1, description: 'Avance de las nubes (px)'},
    agua: {type: 'number', hiddenFromList: false, default: 0, min: 0, max: 1, step: 0.01, description: 'Agua en el vaso (0 a 1)'},
  },
});

export const CabinaFrente = Interactive.create({
  Component: CabinaFrenteInner,
  layout: 'none',
  schema: {
    desplazamiento: {type: 'number', hiddenFromList: false, default: 0, step: 1, description: 'Avance de las nubes (px)'},
    agua: {type: 'number', hiddenFromList: false, default: 1, min: 0, max: 1, step: 0.01, description: 'Agua en el vaso (0 a 1)'},
  },
});

// Auto visto de costado (640 × 320). La ventanilla es un hueco: lo que se dibuje detrás
// (por ejemplo Ajo a escala 0,42 en left +234, top −8 respecto del auto) se ve por ella.
const AutoInner: React.FC<{color: string; ruedas: number; style?: React.CSSProperties}> = ({color, ruedas, style}) => (
  <svg width={640} height={320} viewBox="0 0 640 320" style={{position: 'absolute', overflow: 'visible', ...style}}>
    <path
      fillRule="evenodd"
      d="M 30 270 L 30 170 Q 30 130 80 125 L 150 120 Q 175 40 230 32 L 420 32 Q 470 36 500 110 L 580 125 Q 620 132 620 180 L 620 270 Z
         M 196 116 Q 212 58 240 54 L 410 54 Q 446 58 468 116 Z"
      fill={color}
    />
    <rect x={30} y={200} width={590} height={14} fill="#000000" opacity={0.12} />
    <rect x={566} y={150} width={40} height={22} rx={8} fill="#f4c430" />
    <rect x={36} y={150} width={26} height={22} rx={8} fill="#e63946" opacity={0.85} />
    {[150, 490].map((x) => (
      <g key={`rueda-${x}`} transform={`rotate(${ruedas} ${x} 270)`}>
        <circle cx={x} cy={270} r={50} fill="#151937" />
        <circle cx={x} cy={270} r={22} fill="#d8d4ea" />
        <rect x={x - 4} y={226} width={8} height={30} fill="#d8d4ea" />
      </g>
    ))}
  </svg>
);

export const Auto = Interactive.create({
  Component: AutoInner,
  layout: 'none',
  schema: {
    color: {type: 'color', default: '#7b61ff', description: 'Color'},
    ruedas: {type: 'number', hiddenFromList: false, default: 0, step: 1, description: 'Giro de las ruedas (grados)'},
  },
});
