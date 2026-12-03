import type React from 'react';
import {Interactive} from 'remotion';
import {formatearNumero} from '../fuentes';

// Instrumentos y objetos simples para explicar: reloj, calendario, termómetro, balanza y celular.
type Estilo = {readonly style?: React.CSSProperties};

const svgBase = (w: number, h: number, style?: React.CSSProperties): React.SVGProps<SVGSVGElement> => ({
  width: w,
  height: h,
  viewBox: `0 0 ${w} ${h}`,
  style: {position: 'absolute', overflow: 'visible', ...style},
});

// Reloj de agujas (240 × 240). `hora` admite decimales: 9.5 = 9:30.
const RelojInner: React.FC<Estilo & {hora: number; color: string}> = ({hora, color, style}) => {
  const anguloHora = ((hora % 12) / 12) * 360;
  const anguloMinuto = (hora % 1) * 360;
  return (
    <svg {...svgBase(240, 240, style)}>
      <circle cx={120} cy={120} r={114} fill={color} />
      <circle cx={120} cy={120} r={96} fill="#fff4d2" />
      {new Array(12).fill(true).map((_, i) => (
        <line
          key={`marca-${i}`}
          x1={120}
          y1={34}
          x2={120}
          y2={i % 3 === 0 ? 52 : 44}
          stroke="#2b3160"
          strokeWidth={i % 3 === 0 ? 7 : 4}
          strokeLinecap="round"
          transform={`rotate(${i * 30} 120 120)`}
        />
      ))}
      <line x1={120} y1={120} x2={120} y2={70} stroke="#2b3160" strokeWidth={11} strokeLinecap="round" transform={`rotate(${anguloHora} 120 120)`} />
      <line x1={120} y1={120} x2={120} y2={46} stroke="#e63946" strokeWidth={6} strokeLinecap="round" transform={`rotate(${anguloMinuto} 120 120)`} />
      <circle cx={120} cy={120} r={10} fill="#2b3160" />
    </svg>
  );
};

// Hoja de calendario (260 × 300) con el número de día.
const CalendarioInner: React.FC<Estilo & {dia: number; etiqueta: string}> = ({dia, etiqueta, style}) => (
  <svg {...svgBase(260, 300, style)}>
    <rect x={10} y={30} width={240} height={260} rx={26} fill="#fff4d2" />
    <path d="M 10 100 L 10 56 Q 10 30 36 30 L 224 30 Q 250 30 250 56 L 250 100 Z" fill="#e63946" />
    <rect x={62} y={12} width={16} height={40} rx={8} fill="#2b3160" />
    <rect x={182} y={12} width={16} height={40} rx={8} fill="#2b3160" />
    <text x={130} y={80} textAnchor="middle" fontFamily="Fredoka" fontWeight={600} fontSize={34} fill="#fff4d2">
      {etiqueta}
    </text>
    <text x={130} y={236} textAnchor="middle" fontFamily="Fredoka" fontWeight={600} fontSize={dia >= 100 ? 104 : 120} fill="#2b3160">
      {formatearNumero(Math.round(dia))}
    </text>
  </svg>
);

// Termómetro (140 × 420). `nivel` de 0 a 1.
const TermometroInner: React.FC<Estilo & {nivel: number; color: string}> = ({nivel, color, style}) => {
  const alto = 270 * Math.max(0, Math.min(1, nivel));
  return (
    <svg {...svgBase(140, 420, style)}>
      <rect x={44} y={20} width={52} height={330} rx={26} fill="#fff4d2" />
      <circle cx={70} cy={350} r={52} fill="#fff4d2" />
      <rect x={58} y={330 - alto} width={24} height={alto + 20} rx={12} fill={color} />
      <circle cx={70} cy={350} r={38} fill={color} />
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={`t-${i}`} x1={100} y1={70 + i * 55} x2={118} y2={70 + i * 55} stroke="#fff4d2" strokeWidth={5} strokeLinecap="round" />
      ))}
    </svg>
  );
};

// Balanza de baño (420 × 150) con pantalla.
const BalanzaInner: React.FC<Estilo & {texto: string}> = ({texto, style}) => (
  <svg {...svgBase(420, 150, style)}>
    <rect x={0} y={20} width={420} height={110} rx={40} fill="#d8d4ea" />
    <rect x={0} y={100} width={420} height={30} rx={15} fill="#000000" opacity={0.12} />
    <rect x={110} y={34} width={200} height={62} rx={14} fill="#151937" />
    <text x={210} y={80} textAnchor="middle" fontFamily="Fredoka" fontWeight={600} fontSize={40} fill="#5fe0d0">
      {texto}
    </text>
  </svg>
);

// Celular (100 × 180).
const CelularInner: React.FC<Estilo & {color: string}> = ({color, style}) => (
  <svg {...svgBase(100, 180, style)}>
    <rect x={0} y={0} width={100} height={180} rx={18} fill="#151937" />
    <rect x={8} y={14} width={84} height={150} rx={10} fill={color} />
    <rect x={38} y={5} width={24} height={5} rx={2.5} fill="#2b3160" />
    <circle cx={30} cy={40} r={9} fill="#fff4d2" opacity={0.7} />
    <rect x={46} y={34} width={36} height={12} rx={6} fill="#fff4d2" opacity={0.5} />
    <rect x={18} y={64} width={64} height={10} rx={5} fill="#fff4d2" opacity={0.35} />
    <rect x={18} y={82} width={50} height={10} rx={5} fill="#fff4d2" opacity={0.35} />
  </svg>
);

export const Reloj = Interactive.create({
  Component: RelojInner,
  layout: 'none',
  schema: {
    hora: {type: 'number', hiddenFromList: false, default: 9, min: 0, max: 24, step: 0.01, description: 'Hora (9,5 = 9:30)'},
    color: {type: 'color', default: '#2a9d8f', description: 'Color del borde'},
  },
});

export const Calendario = Interactive.create({
  Component: CalendarioInner,
  layout: 'none',
  schema: {
    dia: {type: 'number', hiddenFromList: false, default: 1, min: 0, step: 1, description: 'Número de día'},
    etiqueta: {type: 'string', default: 'DÍA', description: 'Encabezado'},
  },
});

export const Termometro = Interactive.create({
  Component: TermometroInner,
  layout: 'none',
  schema: {
    nivel: {type: 'number', hiddenFromList: false, default: 0.5, min: 0, max: 1, step: 0.01, description: 'Nivel (0 a 1)'},
    color: {type: 'color', default: '#e63946', description: 'Color'},
  },
});

export const Balanza = Interactive.create({
  Component: BalanzaInner,
  layout: 'none',
  schema: {texto: {type: 'string', default: '70 kg', description: 'Texto de la pantalla'}},
});

export const Celular = Interactive.create({
  Component: CelularInner,
  layout: 'none',
  schema: {color: {type: 'color', default: '#7b61ff', description: 'Color de la pantalla'}},
});
