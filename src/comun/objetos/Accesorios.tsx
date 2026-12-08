import type React from 'react';
import {Interactive, useCurrentFrame, useVideoConfig} from 'remotion';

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

// Gorro de Navidad: cono rojo con la punta caída hacia la nuca (a la derecha del dibujo), ribete y pompón crema.
// Se apoya arriba de la cabeza sin tapar las cejas, así todas las expresiones se leen.
// Con `animado` (igual que Ajo) respira con él y la punta se balancea sola; `viento` (en grados) levanta
// la punta hacia atrás, para cuando Ajo corre o vuela. La punta gira alrededor de PIVOTE_PUNTA, que queda
// en el doblez del cono, así nunca se despega del gorro.
type GorroNavidadProps = AccesorioProps & {
  readonly animado: boolean;
  readonly viento: number;
};

const PIVOTE_PUNTA = {x: 236, y: 52};

const girar = (x: number, y: number, grados: number) => {
  const a = (grados * Math.PI) / 180;
  const dx = x - PIVOTE_PUNTA.x;
  const dy = y - PIVOTE_PUNTA.y;
  return `${(PIVOTE_PUNTA.x + dx * Math.cos(a) - dy * Math.sin(a)).toFixed(2)} ${(PIVOTE_PUNTA.y + dx * Math.sin(a) + dy * Math.cos(a)).toFixed(2)}`;
};

const GorroNavidadInner: React.FC<GorroNavidadProps> = ({color, voltear, animado, viento, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = animado ? frame / fps : 0;
  // La misma respiración que Ajo (src/comun/ajo/Ajo.tsx), para que el gorro no flote sobre la cabeza.
  const respiracion = 1 + 0.012 * Math.sin(2 * Math.PI * 0.4 * t);
  // Positivo = la punta baja; el viento la levanta.
  const angulo = 4 * Math.sin(2 * Math.PI * 0.5 * t + 0.6) - viento;
  const p = (x: number, y: number) => girar(x, y, angulo);
  const cono = [
    'M 102 150',
    'C 108 92, 150 44, 212 34',
    `C ${p(262, 28)}, ${p(296, 58)}, ${p(304, 88)}`,
    `L ${p(290, 96)}`,
    `C ${p(282, 74)}, ${p(262, 62)}, 240 70`,
    'C 248 96, 256 122, 258 150',
    'Q 180 92 102 150 Z',
  ].join(' ');
  const [pomponX, pomponY] = p(298, 94).split(' ').map(Number);

  return (
    <Lienzo voltear={voltear} style={style}>
      <g transform={`translate(180 500) scale(1 ${respiracion}) translate(-180 -500)`}>
        <path d={cono} fill={color} />
        {/* Sombra del lado de la nuca y brillo del frente, para darle volumen */}
        <path d="M 236 82 Q 250 112 252 146" stroke="rgba(0,0,0,0.14)" strokeWidth={10} strokeLinecap="round" fill="none" />
        <path d="M 124 128 Q 138 80 184 52" stroke="rgba(255,255,255,0.2)" strokeWidth={7} strokeLinecap="round" fill="none" />
        {/* Ribete */}
        <path d="M 92 180 Q 180 116 268 180 Q 286 166 270 150 Q 180 86 90 150 Q 74 166 92 180 Z" fill="#fff4d2" />
        <path d="M 100 174 Q 180 120 260 174" stroke="rgba(0,0,0,0.08)" strokeWidth={6} strokeLinecap="round" fill="none" />
        <circle cx={140} cy={128} r={4} fill="rgba(0,0,0,0.06)" />
        <circle cx={196} cy={118} r={3} fill="rgba(0,0,0,0.06)" />
        <circle cx={236} cy={136} r={4} fill="rgba(0,0,0,0.06)" />
        {/* Pompón */}
        <circle cx={pomponX} cy={pomponY} r={21} fill="#fff4d2" />
        <circle cx={pomponX - 7} cy={pomponY - 7} r={7} fill="#ffffff" opacity={0.6} />
      </g>
    </Lienzo>
  );
};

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

export const GorroNavidad = Interactive.create({
  Component: GorroNavidadInner,
  layout: 'none',
  schema: {
    ...schemaAccesorio('#e63946'),
    animado: {type: 'boolean', default: true, description: 'Respira con Ajo y la punta se balancea (igual que Ajo)'},
    viento: {type: 'number', hiddenFromList: false, default: 0, min: -20, max: 70, step: 1, description: 'Viento: cuánto se levanta la punta (grados)'},
  },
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
