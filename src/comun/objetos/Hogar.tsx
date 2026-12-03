import type React from 'react';
import {Interactive, random} from 'remotion';

// La sala de Ajo (1920 × 1080). Se arma en dos capas para que Ajo quede "sentado":
// <SalaFondo /> (pared, ventana, lámpara, respaldo) · Ajo · <SalaFrente /> (almohadón y apoyabrazos).
// Ajo sentado: escala 0,9 con los pies en (960, 800) → left 798, top 350.
type SalaProps = {
  readonly colorSillon: string;
  readonly style?: React.CSSProperties;
};

const Lienzo: React.FC<{style?: React.CSSProperties; children: React.ReactNode}> = ({style, children}) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, ...style}}>
    {children}
  </svg>
);

const VENTANAS_CIUDAD = new Array(26).fill(true).map((_, i) => ({
  x: 1210 + random(`vx-${i}`) * 380,
  y: 470 + random(`vy-${i}`) * 70,
}));

const SalaFondoInner: React.FC<SalaProps> = ({colorSillon, style}) => (
  <Lienzo style={style}>
    <defs>
      <radialGradient id="sala-luz" cx="0.17" cy="0.3" r="0.55">
        <stop offset="0%" stopColor="#f4c430" stopOpacity={0.35} />
        <stop offset="100%" stopColor="#f4c430" stopOpacity={0} />
      </radialGradient>
      <linearGradient id="sala-cielo" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0b0d17" />
        <stop offset="100%" stopColor="#2b3160" />
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={1920} height={1080} fill="#232858" />
    <rect x={0} y={860} width={1920} height={220} fill="#1a1d3f" />
    <rect x={0} y={852} width={1920} height={12} fill="#2f356b" />
    {/* Ventana con la ciudad de noche */}
    <rect x={1170} y={170} width={460} height={400} rx={18} fill="#3a417a" />
    <rect x={1190} y={190} width={420} height={360} rx={8} fill="url(#sala-cielo)" />
    <circle cx={1290} cy={260} r={3} fill="#fff4d2" />
    <circle cx={1450} cy={230} r={2.5} fill="#fff4d2" />
    <circle cx={1540} cy={300} r={2} fill="#fff4d2" />
    <circle cx={1360} cy={320} r={2} fill="#fff4d2" />
    <path d="M 1190 550 L 1190 470 L 1250 470 L 1250 430 L 1310 430 L 1310 490 L 1370 490 L 1370 410 L 1440 410 L 1440 460 L 1500 460 L 1500 440 L 1560 440 L 1560 480 L 1610 480 L 1610 550 Z" fill="#151937" />
    {VENTANAS_CIUDAD.map((v, i) => (
      <rect key={`vc-${i}`} x={v.x} y={v.y} width={8} height={10} fill="#f4c430" opacity={0.75} />
    ))}
    <rect x={1396} y={190} width={8} height={360} fill="#3a417a" />
    <rect x={1190} y={366} width={420} height={8} fill="#3a417a" />
    {/* Lámpara de pie y su luz */}
    <rect x={0} y={0} width={1920} height={1080} fill="url(#sala-luz)" />
    <rect x={322} y={380} width={10} height={480} fill="#151937" />
    <ellipse cx={327} cy={860} rx={60} ry={12} fill="#151937" />
    <path d="M 252 380 L 402 380 L 370 290 L 284 290 Z" fill="#f4c430" />
    {/* Alfombra y respaldo del sillón */}
    <ellipse cx={960} cy={950} rx={560} ry={60} fill="#2b3160" />
    <rect x={620} y={560} width={680} height={230} rx={60} fill={colorSillon} />
    <rect x={640} y={580} width={640} height={16} rx={8} fill="#ffffff" opacity={0.12} />
  </Lienzo>
);

const SalaFrenteInner: React.FC<SalaProps> = ({colorSillon, style}) => (
  <Lienzo style={style}>
    <rect x={600} y={752} width={720} height={112} rx={36} fill={colorSillon} />
    <rect x={600} y={752} width={720} height={112} rx={36} fill="#000000" opacity={0.12} />
    <rect x={548} y={640} width={120} height={230} rx={50} fill={colorSillon} />
    <rect x={1252} y={640} width={120} height={230} rx={50} fill={colorSillon} />
    <rect x={566} y={652} width={30} height={160} rx={15} fill="#ffffff" opacity={0.12} />
    <rect x={640} y={862} width={26} height={40} rx={8} fill="#151937" />
    <rect x={1254} y={862} width={26} height={40} rx={8} fill="#151937" />
  </Lienzo>
);

export const SalaFondo = Interactive.create({
  Component: SalaFondoInner,
  layout: 'none',
  schema: {colorSillon: {type: 'color', default: '#e63946', description: 'Color del sillón'}},
});

export const SalaFrente = Interactive.create({
  Component: SalaFrenteInner,
  layout: 'none',
  schema: {colorSillon: {type: 'color', default: '#e63946', description: 'Color del sillón'}},
});

// Taza de café con vapor (120 × 140 px).
const TazaInner: React.FC<{color: string; style?: React.CSSProperties}> = ({color, style}) => (
  <svg width={120} height={140} viewBox="0 0 120 140" style={{position: 'absolute', overflow: 'visible', ...style}}>
    <path d="M 40 40 Q 32 26 40 14 Q 48 2 40 -10" stroke="#fff4d2" strokeOpacity={0.5} strokeWidth={5} strokeLinecap="round" fill="none" />
    <path d="M 66 40 Q 58 26 66 14 Q 74 2 66 -10" stroke="#fff4d2" strokeOpacity={0.5} strokeWidth={5} strokeLinecap="round" fill="none" />
    <path d="M 92 74 Q 118 74 116 96 Q 114 118 90 114" stroke={color} strokeWidth={10} fill="none" />
    <rect x={14} y={50} width={84} height={84} rx={16} fill={color} />
    <ellipse cx={56} cy={56} rx={38} ry={8} fill="#5a3418" />
    <rect x={14} y={50} width={84} height={12} rx={6} fill="#000000" opacity={0.12} />
  </svg>
);

export const Taza = Interactive.create({
  Component: TazaInner,
  layout: 'none',
  schema: {color: {type: 'color', default: '#e63946', description: 'Color'}},
});
