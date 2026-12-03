import type React from 'react';
import {Interactive} from 'remotion';

type KeyProps = {
  readonly color: string;
  readonly style?: React.CSSProperties;
};

// Llave de 260 × 100 px, horizontal. La punta queda en (254, 50).
const KeyInner: React.FC<KeyProps> = ({color, style}) => {
  return (
    <svg
      width={260}
      height={100}
      viewBox="0 0 260 100"
      style={{
        position: 'absolute',
        overflow: 'visible',
        filter: 'drop-shadow(0 14px 16px rgba(0,0,0,0.55))',
        ...style,
      }}
    >
      {/* Ojo de la llave */}
      <path
        d="M 6 50 a 42 42 0 1 0 84 0 a 42 42 0 1 0 -84 0 Z M 30 50 a 18 18 0 1 0 36 0 a 18 18 0 1 0 -36 0 Z"
        fill={color}
        fillRule="evenodd"
      />
      <circle
        cx={48}
        cy={50}
        r={31}
        fill="none"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth={3}
      />
      {/* Collar y caña */}
      <rect x={86} y={37} width={14} height={26} rx={3} fill={color} />
      <rect x={98} y={43} width={150} height={14} rx={3} fill={color} />
      <path d="M 247 43 L 254 50 L 247 57 Z" fill={color} />
      {/* Paletón */}
      <path
        d="M 196 56 L 244 56 L 244 72 L 234 72 L 234 64 L 224 64 L 224 82 L 210 82 L 210 70 L 196 70 Z"
        fill={color}
      />
      {/* Brillo */}
      <rect
        x={102}
        y={45}
        width={138}
        height={3}
        rx={1.5}
        fill="rgba(255,255,255,0.5)"
      />
      <rect
        x={98}
        y={53}
        width={150}
        height={4}
        fill="rgba(0,0,0,0.18)"
      />
    </svg>
  );
};

export const Key = Interactive.create({
  Component: KeyInner,
  layout: 'none',
  schema: {
    color: {
      type: 'color',
      default: '#f4c430',
      description: 'Color de la llave',
    },
  },
});
