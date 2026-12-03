import type React from 'react';
import {Interactive} from 'remotion';

type AjoProps = {
  readonly colorPiel: string;
  readonly colorBranquias: string;
  readonly style?: React.CSSProperties;
};

// Propuesta B · Ajo: ajolote científico con lupa.
// Dibujo de 360 × 520 px; los pies quedan en y = 500.
const AjoInner: React.FC<AjoProps> = ({colorPiel, colorBranquias, style}) => {
  return (
    <svg
      width={360}
      height={520}
      viewBox="0 0 360 520"
      style={{position: 'absolute', overflow: 'visible', ...style}}
    >
      <ellipse cx={180} cy={505} rx={95} ry={12} fill="rgba(0,0,0,0.35)" />
      {/* Cola */}
      <path d="M 226 440 Q 330 452 338 372 Q 306 424 226 404 Z" fill={colorPiel} />
      <path d="M 238 432 Q 318 438 330 390" stroke="rgba(0,0,0,0.12)" strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* Patas */}
      <ellipse cx={146} cy={482} rx={28} ry={20} fill={colorPiel} />
      <ellipse cx={214} cy={482} rx={28} ry={20} fill={colorPiel} />
      {/* Cuerpo y panza */}
      <ellipse cx={180} cy={400} rx={76} ry={86} fill={colorPiel} />
      <ellipse cx={180} cy={418} rx={48} ry={58} fill="#fcdde6" />
      {/* Brazos y lupa */}
      <path d="M 116 378 Q 88 410 100 442" stroke={colorPiel} strokeWidth={22} strokeLinecap="round" fill="none" />
      <path d="M 244 378 Q 276 360 284 334" stroke={colorPiel} strokeWidth={22} strokeLinecap="round" fill="none" />
      <line x1={286} y1={330} x2={300} y2={306} stroke="#8a6a12" strokeWidth={10} strokeLinecap="round" />
      <circle cx={312} cy={278} r={32} fill="rgba(190,225,255,0.35)" stroke="#f4c430" strokeWidth={9} />
      <path d="M 296 266 Q 304 254 318 254" stroke="rgba(255,255,255,0.7)" strokeWidth={5} strokeLinecap="round" fill="none" />
      <circle cx={284} cy={336} r={13} fill={colorPiel} />
      {/* Branquias (detrás de la cabeza) */}
      <path d="M 92 196 Q 54 164 36 136" stroke={colorBranquias} strokeWidth={20} strokeLinecap="round" fill="none" />
      <path d="M 80 232 Q 40 226 18 204" stroke={colorBranquias} strokeWidth={20} strokeLinecap="round" fill="none" />
      <path d="M 90 266 Q 50 286 28 278" stroke={colorBranquias} strokeWidth={20} strokeLinecap="round" fill="none" />
      <path d="M 268 196 Q 306 164 324 136" stroke={colorBranquias} strokeWidth={20} strokeLinecap="round" fill="none" />
      <path d="M 280 232 Q 320 226 342 204" stroke={colorBranquias} strokeWidth={20} strokeLinecap="round" fill="none" />
      <path d="M 270 266 Q 310 286 332 278" stroke={colorBranquias} strokeWidth={20} strokeLinecap="round" fill="none" />
      {/* Cabeza */}
      <ellipse cx={180} cy={232} rx={112} ry={90} fill={colorPiel} />
      <circle cx={158} cy={166} r={6} fill="rgba(0,0,0,0.08)" />
      <circle cx={194} cy={158} r={4} fill="rgba(0,0,0,0.08)" />
      <circle cx={216} cy={176} r={5} fill="rgba(0,0,0,0.08)" />
      {/* Ojos, mejillas y boca */}
      <circle cx={118} cy={216} r={14} fill="#1a1208" />
      <circle cx={242} cy={216} r={14} fill="#1a1208" />
      <circle cx={122} cy={211} r={5} fill="#ffffff" />
      <circle cx={246} cy={211} r={5} fill="#ffffff" />
      <circle cx={106} cy={252} r={15} fill="#f07aa0" opacity={0.6} />
      <circle cx={254} cy={252} r={15} fill="#f07aa0" opacity={0.6} />
      <path d="M 132 252 Q 180 290 228 252" stroke="#8c3a5a" strokeWidth={7} strokeLinecap="round" fill="none" />
    </svg>
  );
};

export const Ajo = Interactive.create({
  Component: AjoInner,
  layout: 'none',
  schema: {
    colorPiel: {type: 'color', default: '#f6a5c0', description: 'Color de la piel'},
    colorBranquias: {type: 'color', default: '#e05a8f', description: 'Color de las branquias'},
  },
});
