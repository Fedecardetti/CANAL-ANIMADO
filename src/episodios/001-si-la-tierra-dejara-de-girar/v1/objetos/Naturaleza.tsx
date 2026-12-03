import type React from 'react';
import {useId} from 'react';
import {Interactive} from 'remotion';

type Estilo = {readonly style?: React.CSSProperties};

const svgBase = (w: number, h: number, style?: React.CSSProperties): React.SVGProps<SVGSVGElement> => ({
  width: w,
  height: h,
  viewBox: `0 0 ${w} ${h}`,
  style: {position: 'absolute', overflow: 'visible', ...style},
});

// Tornado estilizado (320 × 520): embudo de anillos que giran (`giro` en grados).
const TornadoInner: React.FC<Estilo & {giro: number}> = ({giro, style}) => (
  <svg {...svgBase(320, 520, style)}>
    {new Array(9).fill(true).map((_, i) => {
      const y = 40 + i * 54;
      const rx = 150 - i * 15;
      const dx = 10 * Math.sin((giro * Math.PI) / 180 + i * 0.8);
      return (
        <g key={`anillo-${i}`}>
          <ellipse cx={160 + dx} cy={y} rx={rx} ry={26 - i * 1.5} fill="#8f8bb3" opacity={0.85 - i * 0.03} />
          <path
            d={`M ${160 + dx - rx * 0.8} ${y + 4} Q ${160 + dx} ${y + 18 + 6 * Math.sin((giro * Math.PI) / 90 + i)} ${160 + dx + rx * 0.8} ${y + 4}`}
            stroke="#d8d4ea"
            strokeWidth={5}
            fill="none"
            strokeLinecap="round"
            opacity={0.7}
          />
        </g>
      );
    })}
    <ellipse cx={160} cy={500} rx={70} ry={14} fill="#000000" opacity={0.25} />
  </svg>
);

export const Tornado = Interactive.create({
  Component: TornadoInner,
  layout: 'none',
  schema: {giro: {type: 'number', hiddenFromList: false, default: 0, step: 1, description: 'Giro (grados)'}},
});

// Huracán visto desde arriba (520 × 520): brazos en espiral alrededor del ojo.
const HuracanInner: React.FC<Estilo & {giro: number}> = ({giro, style}) => (
  <svg {...svgBase(520, 520, style)}>
    <g transform={`rotate(${giro} 260 260)`}>
      {[0, 120, 240].map((a) => (
        <g key={`brazo-${a}`} transform={`rotate(${a} 260 260)`}>
          <path d="M 260 220 Q 380 170 420 260 Q 450 360 330 440 Q 230 500 130 470" stroke="#ffffff" strokeWidth={46} fill="none" strokeLinecap="round" opacity={0.8} />
          <path d="M 260 220 Q 380 170 420 260 Q 450 360 330 440 Q 230 500 130 470" stroke="#d8d4ea" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.7} />
        </g>
      ))}
      <circle cx={260} cy={260} r={90} fill="#ffffff" opacity={0.85} />
    </g>
    <circle cx={260} cy={260} r={30} fill="#3159b8" />
  </svg>
);

export const Huracan = Interactive.create({
  Component: HuracanInner,
  layout: 'none',
  schema: {giro: {type: 'number', hiddenFromList: false, default: 0, step: 1, description: 'Giro (grados)'}},
});

// Pingüino (220 × 280).
const PinguinoInner: React.FC<Estilo & {parpadeo: boolean}> = ({parpadeo, style}) => (
  <svg {...svgBase(220, 280, style)}>
    <ellipse cx={110} cy={270} rx={70} ry={9} fill="#000000" opacity={0.25} />
    <ellipse cx={80} cy={262} rx={30} ry={12} fill="#f4c430" />
    <ellipse cx={140} cy={262} rx={30} ry={12} fill="#f4c430" />
    <ellipse cx={110} cy={160} rx={86} ry={104} fill="#1d2240" />
    <ellipse cx={110} cy={176} rx={60} ry={84} fill="#fff4d2" />
    <ellipse cx={28} cy={170} rx={18} ry={58} fill="#1d2240" transform="rotate(14 28 170)" />
    <ellipse cx={192} cy={170} rx={18} ry={58} fill="#1d2240" transform="rotate(-14 192 170)" />
    {parpadeo ? (
      <>
        <path d="M 78 104 Q 86 98 94 104" stroke="#1a1208" strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M 126 104 Q 134 98 142 104" stroke="#1a1208" strokeWidth={5} fill="none" strokeLinecap="round" />
      </>
    ) : (
      <>
        <circle cx={86} cy={104} r={9} fill="#1a1208" />
        <circle cx={134} cy={104} r={9} fill="#1a1208" />
        <circle cx={89} cy={101} r={3} fill="#ffffff" />
        <circle cx={137} cy={101} r={3} fill="#ffffff" />
      </>
    )}
    <path d="M 96 120 L 124 120 L 110 140 Z" fill="#f4c430" />
    <circle cx={72} cy={130} r={10} fill="#f07aa0" opacity={0.5} />
    <circle cx={148} cy={130} r={10} fill="#f07aa0" opacity={0.5} />
  </svg>
);

export const Pinguino = Interactive.create({
  Component: PinguinoInner,
  layout: 'none',
  schema: {parpadeo: {type: 'boolean', default: false, description: 'Ojos cerrados'}},
});

// Trompo (260 × 360) que gira: `giro` mueve sus franjas y `cabeceo` lo inclina (grados).
const TrompoInner: React.FC<Estilo & {giro: number; cabeceo: number}> = ({giro, cabeceo, style}) => {
  const fase = ((giro % 360) + 360) % 360;
  return (
    <svg {...svgBase(260, 360, style)}>
      <defs>
        <clipPath id="trompo-cuerpo">
          <path d="M 30 150 Q 130 80 230 150 Q 210 250 130 330 Q 50 250 30 150 Z" />
        </clipPath>
      </defs>
      <ellipse cx={130} cy={344} rx={46} ry={8} fill="#000000" opacity={0.3} />
      <g transform={`rotate(${cabeceo} 130 338)`}>
        <line x1={130} y1={318} x2={130} y2={340} stroke="#d8d4ea" strokeWidth={8} strokeLinecap="round" />
        <path d="M 30 150 Q 130 80 230 150 Q 210 250 130 330 Q 50 250 30 150 Z" fill="#e63946" />
        <g clipPath="url(#trompo-cuerpo)">
          {[-2, -1, 0, 1, 2, 3].map((k) => {
            const x = 30 + ((fase / 360) * 200 + k * 70);
            return <rect key={`franja-${k}`} x={x} y={80} width={28} height={260} fill="#f4c430" opacity={0.9} />;
          })}
          <rect x={30} y={80} width={200} height={260} fill="url(#trompo-sombra)" />
        </g>
        <ellipse cx={130} cy={142} rx={100} ry={30} fill="#f05a64" />
        <rect x={118} y={86} width={24} height={60} rx={10} fill="#2b3160" />
      </g>
      <defs>
        <linearGradient id="trompo-sombra" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.2} />
          <stop offset="60%" stopColor="#000000" stopOpacity={0} />
          <stop offset="100%" stopColor="#000000" stopOpacity={0.3} />
        </linearGradient>
      </defs>
    </svg>
  );
};

export const Trompo = Interactive.create({
  Component: TrompoInner,
  layout: 'none',
  schema: {
    giro: {type: 'number', hiddenFromList: false, default: 0, step: 1, description: 'Giro (grados)'},
    cabeceo: {type: 'number', hiddenFromList: false, default: 0, step: 0.1, description: 'Inclinación (grados)'},
  },
});

// Dinosaurio que mira su reloj de pulsera (520 × 460). Personaje original del canal.
const DinosaurioInner: React.FC<Estilo & {color: string}> = ({color, style}) => (
  <svg {...svgBase(520, 460, style)}>
    <ellipse cx={250} cy={448} rx={170} ry={12} fill="#000000" opacity={0.25} />
    {/* Cola */}
    <path d="M 160 330 Q 40 360 10 300 Q 70 340 170 280 Z" fill={color} />
    {/* Patas */}
    <rect x={170} y={350} width={56} height={92} rx={24} fill={color} />
    <rect x={262} y={350} width={56} height={92} rx={24} fill={color} />
    {/* Cuerpo y panza */}
    <ellipse cx={240} cy={300} rx={110} ry={100} fill={color} />
    <ellipse cx={262} cy={318} rx={64} ry={70} fill="#fff4d2" opacity={0.85} />
    {/* Púas */}
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={`pua-${i}`} d={`M ${130 + i * 32} ${236 - i * 16} l 18 -30 l 18 30 Z`} fill="#f4c430" />
    ))}
    {/* Cabeza */}
    <ellipse cx={350} cy={150} rx={110} ry={82} fill={color} />
    <ellipse cx={420} cy={180} rx={60} ry={40} fill={color} />
    <circle cx={350} cy={122} r={16} fill="#1a1208" />
    <circle cx={355} cy={116} r={5} fill="#ffffff" />
    <path d="M 386 194 Q 420 210 456 190" stroke="#1a1208" strokeWidth={6} fill="none" strokeLinecap="round" />
    <circle cx={444} cy={160} r={5} fill="#1a1208" />
    <circle cx={320} cy={170} r={14} fill="#f07aa0" opacity={0.5} />
    {/* Bracito con reloj, a la altura de la vista */}
    <path d="M 320 262 Q 362 252 372 214" stroke={color} strokeWidth={30} fill="none" strokeLinecap="round" />
    <rect x={354} y={208} width={42} height={30} rx={8} fill="#2b3160" />
    <circle cx={375} cy={223} r={13} fill="#fff4d2" />
    <line x1={375} y1={223} x2={375} y2={214} stroke="#e63946" strokeWidth={3} strokeLinecap="round" />
  </svg>
);

export const Dinosaurio = Interactive.create({
  Component: DinosaurioInner,
  layout: 'none',
  schema: {color: {type: 'color', default: '#2a9d8f', description: 'Color'}},
});

// Concha fósil (420 × 360) con anillos de crecimiento: `capas` de 0 a 1 los va mostrando.
const ConchaInner: React.FC<Estilo & {capas: number}> = ({capas, style}) => {
  const total = 30;
  const visibles = Math.round(total * Math.max(0, Math.min(1, capas)));
  const recorte = `concha-${useId().replace(/:/g, '')}`;
  return (
    <svg {...svgBase(420, 360, style)}>
      <defs>
        <clipPath id={recorte}>
          <path d="M 210 330 L 30 160 Q 60 20 210 14 Q 360 20 390 160 Z" />
        </clipPath>
      </defs>
      <path d="M 210 330 L 30 160 Q 60 20 210 14 Q 360 20 390 160 Z" fill="#d9c49a" />
      <g clipPath={`url(#${recorte})`}>
      {new Array(9).fill(true).map((_, i) => {
        const a = (-70 + i * 17.5) * (Math.PI / 180);
        return <line key={`costilla-${i}`} x1={210} y1={330} x2={210 + 300 * Math.sin(a)} y2={330 - 300 * Math.cos(a)} stroke="#b89f6e" strokeWidth={5} />;
      })}
      {new Array(visibles).fill(true).map((_, i) => {
        const r = 30 + (i + 1) * 9.4;
        return (
          <path
            key={`capa-${i}`}
            d={`M ${210 - r * 0.93} ${330 - r * 0.36} Q 210 ${330 - r * 1.25} ${210 + r * 0.93} ${330 - r * 0.36}`}
            stroke="#7a5f33"
            strokeWidth={2.5}
            fill="none"
            opacity={0.75}
          />
        );
      })}
      </g>
      <path d="M 170 330 L 250 330 L 230 352 L 190 352 Z" fill="#b89f6e" />
    </svg>
  );
};

export const Concha = Interactive.create({
  Component: ConchaInner,
  layout: 'none',
  schema: {capas: {type: 'number', hiddenFromList: false, default: 1, min: 0, max: 1, step: 0.01, description: 'Capas visibles (0 a 1)'}},
});
