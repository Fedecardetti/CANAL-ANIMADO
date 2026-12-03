import type React from 'react';
import {Interactive} from 'remotion';

type BitProps = {
  readonly colorCuerpo: string;
  readonly colorLuz: string;
  readonly style?: React.CSSProperties;
};

// Propuesta C · Bit: pequeña sonda robot con cara de pantalla. Flota con un propulsor.
// Dibujo de 360 × 520 px; la sombra queda en y = 505.
const BitInner: React.FC<BitProps> = ({colorCuerpo, colorLuz, style}) => {
  return (
    <svg
      width={360}
      height={520}
      viewBox="0 0 360 520"
      style={{position: 'absolute', overflow: 'visible', ...style}}
    >
      <ellipse cx={180} cy={505} rx={70} ry={10} fill="rgba(0,0,0,0.35)" />
      {/* Propulsor y su luz */}
      <path d="M 162 456 Q 180 506 198 456 Z" fill="#f4c430" />
      <path d="M 170 456 Q 180 486 190 456 Z" fill="#fff4d2" />
      <path d="M 158 438 L 202 438 L 194 460 L 166 460 Z" fill="#2b3160" />
      {/* Brazos */}
      <path d="M 124 352 Q 90 372 92 404" stroke="#2b3160" strokeWidth={12} strokeLinecap="round" fill="none" />
      <path d="M 236 352 Q 270 322 274 288" stroke="#2b3160" strokeWidth={12} strokeLinecap="round" fill="none" />
      <circle cx={92} cy={410} r={14} fill={colorCuerpo} stroke="#2b3160" strokeWidth={4} />
      <circle cx={275} cy={282} r={14} fill={colorCuerpo} stroke="#2b3160" strokeWidth={4} />
      {/* Cuerpo con núcleo luminoso */}
      <rect x={120} y={318} width={120} height={124} rx={42} fill={colorCuerpo} />
      <rect x={120} y={408} width={120} height={12} fill="rgba(0,0,0,0.08)" />
      <circle cx={180} cy={378} r={24} fill="#2a9d8f" />
      <circle cx={180} cy={378} r={11} fill={colorLuz} />
      {/* Cuello */}
      <rect x={164} y={298} width={32} height={24} rx={6} fill="#2b3160" />
      {/* Antena */}
      <line x1={180} y1={114} x2={180} y2={72} stroke="#2b3160" strokeWidth={7} strokeLinecap="round" />
      <circle cx={180} cy={62} r={28} fill="rgba(244,196,48,0.28)" />
      <circle cx={180} cy={62} r={14} fill="#f4c430" />
      {/* Orejas */}
      <rect x={60} y={172} width={26} height={64} rx={11} fill="#2a9d8f" />
      <rect x={274} y={172} width={26} height={64} rx={11} fill="#2a9d8f" />
      {/* Cabeza y pantalla */}
      <rect x={80} y={108} width={200} height={194} rx={72} fill={colorCuerpo} />
      <rect x={104} y={138} width={152} height={128} rx={50} fill="#0b0d17" />
      <path d="M 124 162 Q 140 148 164 146" stroke="rgba(255,255,255,0.14)" strokeWidth={7} strokeLinecap="round" fill="none" />
      {/* Cara en la pantalla */}
      <rect x={132} y={174} width={36} height={50} rx={18} fill={colorLuz} opacity={0.25} />
      <rect x={192} y={174} width={36} height={50} rx={18} fill={colorLuz} opacity={0.25} />
      <rect x={138} y={180} width={24} height={38} rx={12} fill={colorLuz} />
      <rect x={198} y={180} width={24} height={38} rx={12} fill={colorLuz} />
      <path d="M 158 238 Q 180 254 202 238" stroke={colorLuz} strokeWidth={6} strokeLinecap="round" fill="none" />
      <circle cx={124} cy={236} r={6} fill="#e63946" opacity={0.75} />
      <circle cx={236} cy={236} r={6} fill="#e63946" opacity={0.75} />
    </svg>
  );
};

export const Bit = Interactive.create({
  Component: BitInner,
  layout: 'none',
  schema: {
    colorCuerpo: {type: 'color', default: '#f1e6d2', description: 'Color del cuerpo'},
    colorLuz: {type: 'color', default: '#5fe0d0', description: 'Color de la cara y el núcleo'},
  },
});
