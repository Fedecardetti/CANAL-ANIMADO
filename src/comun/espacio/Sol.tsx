import type React from 'react';
import {Interactive} from 'remotion';

// El Sol (300 × 300 px, núcleo de radio 95 con halo). Con color coral sirve de gigante roja.
type SolProps = {
  readonly color: string;
  readonly halo: string;
  readonly style?: React.CSSProperties;
};

const SolInner: React.FC<SolProps> = ({color, halo, style}) => (
  <svg width={300} height={300} viewBox="0 0 300 300" style={{position: 'absolute', overflow: 'visible', ...style}}>
    <circle cx={150} cy={150} r={150} fill={halo} opacity={0.12} />
    <circle cx={150} cy={150} r={125} fill={halo} opacity={0.2} />
    <circle cx={150} cy={150} r={106} fill={halo} opacity={0.35} />
    <circle cx={150} cy={150} r={95} fill={color} />
    <circle cx={122} cy={118} r={42} fill="#ffffff" opacity={0.18} />
  </svg>
);

export const Sol = Interactive.create({
  Component: SolInner,
  layout: 'none',
  schema: {
    color: {type: 'color', default: '#f4c430', description: 'Color'},
    halo: {type: 'color', default: '#ffb347', description: 'Color del halo'},
  },
});
