import type React from 'react';
import {Interactive} from 'remotion';

type NicoProps = {
  readonly colorSueter: string;
  readonly colorBufanda: string;
  readonly style?: React.CSSProperties;
};

// Propuesta A · Nico: humano curioso, anteojos grandes y bufanda amarilla.
// Dibujo de 360 × 520 px; los pies quedan en y = 500.
const NicoInner: React.FC<NicoProps> = ({colorSueter, colorBufanda, style}) => {
  return (
    <svg
      width={360}
      height={520}
      viewBox="0 0 360 520"
      style={{position: 'absolute', overflow: 'visible', ...style}}
    >
      <ellipse cx={180} cy={505} rx={95} ry={12} fill="rgba(0,0,0,0.35)" />
      {/* Piernas y zapatillas */}
      <rect x={140} y={400} width={34} height={90} rx={14} fill="#2b3160" />
      <rect x={186} y={400} width={34} height={90} rx={14} fill="#2b3160" />
      <ellipse cx={150} cy={493} rx={32} ry={14} fill="#e63946" />
      <ellipse cx={212} cy={493} rx={32} ry={14} fill="#e63946" />
      {/* Brazos */}
      <path d="M 122 318 Q 92 362 100 408" stroke={colorSueter} strokeWidth={28} strokeLinecap="round" fill="none" />
      <path d="M 238 318 Q 286 282 292 226" stroke={colorSueter} strokeWidth={28} strokeLinecap="round" fill="none" />
      <circle cx={100} cy={414} r={16} fill="#f2c29b" />
      <circle cx={293} cy={219} r={16} fill="#f2c29b" />
      {/* Torso */}
      <rect x={112} y={290} width={136} height={135} rx={48} fill={colorSueter} />
      <rect x={112} y={392} width={136} height={14} fill="rgba(0,0,0,0.14)" />
      {/* Bufanda */}
      <rect x={196} y={292} width={28} height={78} rx={11} fill={colorBufanda} transform="rotate(10 210 292)" />
      <rect x={126} y={270} width={108} height={34} rx={17} fill={colorBufanda} />
      <rect x={140} y={280} width={80} height={5} rx={2.5} fill="rgba(0,0,0,0.12)" />
      {/* Orejas y cabeza */}
      <circle cx={84} cy={192} r={19} fill="#e8b48a" />
      <circle cx={276} cy={192} r={19} fill="#e8b48a" />
      <circle cx={180} cy={182} r={100} fill="#f2c29b" />
      {/* Pelo */}
      <path
        d="M 82 178 Q 78 82 180 78 Q 284 82 278 172 Q 252 124 208 130 Q 218 110 202 100 Q 186 132 142 127 Q 102 132 82 178 Z"
        fill="#3b2a1e"
      />
      <path d="M 172 84 Q 156 40 196 44 Q 176 56 192 82 Z" fill="#3b2a1e" />
      {/* Cejas */}
      <path d="M 116 146 Q 138 130 162 142" stroke="#3b2a1e" strokeWidth={8} strokeLinecap="round" fill="none" />
      <path d="M 198 142 Q 222 130 244 146" stroke="#3b2a1e" strokeWidth={8} strokeLinecap="round" fill="none" />
      {/* Anteojos y ojos */}
      <line x1={108} y1={186} x2={88} y2={182} stroke="#1a1208" strokeWidth={6} strokeLinecap="round" />
      <line x1={252} y1={186} x2={272} y2={182} stroke="#1a1208" strokeWidth={6} strokeLinecap="round" />
      <circle cx={140} cy={192} r={33} fill="#ffffff" stroke="#1a1208" strokeWidth={7} />
      <circle cx={220} cy={192} r={33} fill="#ffffff" stroke="#1a1208" strokeWidth={7} />
      <path d="M 172 190 Q 180 182 188 190" stroke="#1a1208" strokeWidth={6} fill="none" />
      <circle cx={147} cy={196} r={12} fill="#1a1208" />
      <circle cx={227} cy={196} r={12} fill="#1a1208" />
      <circle cx={151} cy={191} r={4} fill="#ffffff" />
      <circle cx={231} cy={191} r={4} fill="#ffffff" />
      {/* Mejillas y boca */}
      <circle cx={114} cy={240} r={15} fill="#e9967a" opacity={0.55} />
      <circle cx={246} cy={240} r={15} fill="#e9967a" opacity={0.55} />
      <path d="M 156 238 Q 180 268 204 238 Z" fill="#6b2430" />
      <path d="M 166 250 Q 180 262 194 250 Q 180 246 166 250 Z" fill="#e5707e" />
    </svg>
  );
};

export const Nico = Interactive.create({
  Component: NicoInner,
  layout: 'none',
  schema: {
    colorSueter: {type: 'color', default: '#2a9d8f', description: 'Color del suéter'},
    colorBufanda: {type: 'color', default: '#f4c430', description: 'Color de la bufanda'},
  },
});
