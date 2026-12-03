import type React from 'react';
import {useId} from 'react';
import {Interactive} from 'remotion';

// La Luna (200 × 200 px, radio 90). Puede tener cara: es la "culpable" del episodio 001.
type Cara = 'ninguna' | 'culpable' | 'feliz';

type LunaProps = {
  readonly cara: Cara;
  readonly color: string;
  readonly style?: React.CSSProperties;
};

const OSCURO = '#2b2440';

const LunaInner: React.FC<LunaProps> = ({cara, color, style}) => {
  const id = useId().replace(/:/g, '');
  return (
    <svg width={200} height={200} viewBox="0 0 200 200" style={{position: 'absolute', overflow: 'visible', ...style}}>
      <defs>
        <radialGradient id={`luna-${id}`} cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.25} />
          <stop offset="55%" stopColor="#ffffff" stopOpacity={0} />
          <stop offset="100%" stopColor="#0b0d17" stopOpacity={0.45} />
        </radialGradient>
      </defs>
      <circle cx={100} cy={100} r={100} fill="#fff4d2" opacity={0.14} />
      <circle cx={100} cy={100} r={90} fill={color} />
      <circle cx={58} cy={52} r={14} fill="#000000" opacity={0.08} />
      <circle cx={140} cy={66} r={10} fill="#000000" opacity={0.08} />
      <circle cx={128} cy={146} r={16} fill="#000000" opacity={0.08} />
      <circle cx={52} cy={136} r={8} fill="#000000" opacity={0.08} />
      {cara === 'culpable' ? (
        <>
          <path d="M 62 80 Q 74 72 86 78" stroke={OSCURO} strokeWidth={5} strokeLinecap="round" fill="none" />
          <path d="M 114 78 Q 126 72 138 80" stroke={OSCURO} strokeWidth={5} strokeLinecap="round" fill="none" />
          <circle cx={80} cy={96} r={8} fill={OSCURO} />
          <circle cx={130} cy={96} r={8} fill={OSCURO} />
          <circle cx={83} cy={93} r={2.6} fill="#ffffff" />
          <circle cx={133} cy={93} r={2.6} fill="#ffffff" />
          <path d="M 84 128 Q 94 122 104 128 Q 114 134 124 126" stroke={OSCURO} strokeWidth={5} strokeLinecap="round" fill="none" />
          <circle cx={62} cy={116} r={9} fill="#f07aa0" opacity={0.45} />
          <circle cx={146} cy={116} r={9} fill="#f07aa0" opacity={0.45} />
          <path d="M 160 52 Q 170 68 160 76 Q 150 68 160 52 Z" fill="#bfe6ff" />
        </>
      ) : null}
      {cara === 'feliz' ? (
        <>
          <circle cx={76} cy={94} r={7} fill={OSCURO} />
          <circle cx={124} cy={94} r={7} fill={OSCURO} />
          <path d="M 76 120 Q 100 140 124 120" stroke={OSCURO} strokeWidth={5} strokeLinecap="round" fill="none" />
          <circle cx={60} cy={114} r={9} fill="#f07aa0" opacity={0.45} />
          <circle cx={140} cy={114} r={9} fill="#f07aa0" opacity={0.45} />
        </>
      ) : null}
      <circle cx={100} cy={100} r={90} fill={`url(#luna-${id})`} />
    </svg>
  );
};

export const Luna = Interactive.create({
  Component: LunaInner,
  layout: 'none',
  schema: {
    cara: {
      type: 'enum',
      default: 'ninguna',
      description: 'Cara',
      variants: {ninguna: {}, culpable: {}, feliz: {}},
    },
    color: {type: 'color', default: '#d8d4ea', description: 'Color'},
  },
});
