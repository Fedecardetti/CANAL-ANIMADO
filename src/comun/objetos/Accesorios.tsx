import type React from 'react';
import {Interactive} from 'remotion';

// Accesorios para Ajo. Se dibujan en el mismo lienzo que Ajo (360 × 520): para ponérselos,
// usar exactamente el mismo `style` (left, top, scale, transformOrigin) que la instancia de Ajo.
type AccesorioProps = {
  readonly color: string;
  readonly voltear: boolean;
  readonly style?: React.CSSProperties;
};

const Lienzo: React.FC<{voltear: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({voltear, style, children}) => (
  <svg width={360} height={520} viewBox="0 0 360 520" style={{position: 'absolute', overflow: 'visible', ...style}}>
    <g transform={voltear ? 'translate(360 0) scale(-1 1)' : undefined}>{children}</g>
  </svg>
);

// Gorro de lana con pompón.
const GorroLanaInner: React.FC<AccesorioProps> = ({color, voltear, style}) => (
  <Lienzo voltear={voltear} style={style}>
    <path d="M 104 184 Q 112 92 180 88 Q 248 92 256 184 Z" fill={color} />
    <path d="M 140 104 Q 150 140 146 182" stroke="rgba(0,0,0,0.12)" strokeWidth={6} fill="none" />
    <path d="M 220 104 Q 210 140 214 182" stroke="rgba(0,0,0,0.12)" strokeWidth={6} fill="none" />
    <rect x={96} y={166} width={168} height={34} rx={17} fill="#fff4d2" />
    <rect x={96} y={178} width={168} height={8} fill={color} opacity={0.5} />
    <circle cx={180} cy={80} r={22} fill="#f4c430" />
    <circle cx={172} cy={73} r={7} fill="#ffffff" opacity={0.35} />
  </Lienzo>
);

// Gorro de pizzero (cocinero).
const GorroChefInner: React.FC<AccesorioProps> = ({color, voltear, style}) => (
  <Lienzo voltear={voltear} style={style}>
    <circle cx={138} cy={122} r={36} fill={color} />
    <circle cx={222} cy={122} r={36} fill={color} />
    <circle cx={180} cy={100} r={44} fill={color} />
    <rect x={118} y={120} width={124} height={46} fill={color} />
    <rect x={112} y={154} width={136} height={34} rx={10} fill={color} />
    <rect x={112} y={170} width={136} height={6} fill="rgba(0,0,0,0.08)" />
  </Lienzo>
);

// Auriculares grandes, sobre la cabeza (vincha arriba y una almohadilla a cada lado).
const AuricularesInner: React.FC<AccesorioProps> = ({color, voltear, style}) => (
  <Lienzo voltear={voltear} style={style}>
    <path d="M 74 236 Q 66 118 180 112 Q 294 118 286 236" stroke="#2b3160" strokeWidth={16} strokeLinecap="round" fill="none" />
    <rect x={52} y={206} width={40} height={70} rx={16} fill={color} />
    <rect x={268} y={206} width={40} height={70} rx={16} fill={color} />
    <rect x={60} y={216} width={10} height={50} rx={5} fill="#ffffff" opacity={0.25} />
    <rect x={276} y={216} width={10} height={50} rx={5} fill="#ffffff" opacity={0.25} />
  </Lienzo>
);

// Radio de mano, en la mano derecha de la pose "reposo" (la mano queda en x = 260, y = 446).
const RadioInner: React.FC<AccesorioProps> = ({color, voltear, style}) => (
  <Lienzo voltear={voltear} style={style}>
    <line x1={274} y1={392} x2={274} y2={338} stroke="#2b3160" strokeWidth={7} strokeLinecap="round" />
    <circle cx={274} cy={336} r={7} fill="#e63946" />
    <rect x={238} y={388} width={50} height={78} rx={12} fill={color} />
    <rect x={246} y={398} width={34} height={20} rx={5} fill="#a8e6df" />
    {[428, 438, 448].map((y) => (
      <line key={`rejilla-${y}`} x1={248} y1={y} x2={278} y2={y} stroke="#0b0d17" strokeOpacity={0.35} strokeWidth={4} strokeLinecap="round" />
    ))}
    <circle cx={248} cy={452} r={13} fill="#f6a5c0" />
  </Lienzo>
);

const schemaAccesorio = (color: string) =>
  ({
    color: {type: 'color', default: color, description: 'Color'},
    voltear: {type: 'boolean', default: false, description: 'Mirar hacia el otro lado (igual que Ajo)'},
  }) as const;

export const GorroLana = Interactive.create({
  Component: GorroLanaInner,
  layout: 'none',
  schema: schemaAccesorio('#e63946'),
});

export const GorroChef = Interactive.create({
  Component: GorroChefInner,
  layout: 'none',
  schema: schemaAccesorio('#fff9ee'),
});

export const Auriculares = Interactive.create({
  Component: AuricularesInner,
  layout: 'none',
  schema: schemaAccesorio('#2a9d8f'),
});

export const Radio = Interactive.create({
  Component: RadioInner,
  layout: 'none',
  schema: schemaAccesorio('#2b3160'),
});
