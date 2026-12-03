import type React from 'react';
import {Interactive} from 'remotion';

// Fondo del canal: degradé radial oscuro con una luz suave en el centro.
type FondoProps = {
  readonly colorCentro: string;
  readonly colorBorde: string;
  readonly style?: React.CSSProperties;
};

const FondoInner: React.FC<FondoProps> = ({colorCentro, colorBorde, style}) => (
  <div
    style={{
      position: 'absolute',
      left: 0,
      top: 0,
      width: '100%',
      height: '100%',
      background: `radial-gradient(ellipse 75% 70% at 50% 50%, ${colorCentro} 0%, ${colorBorde} 78%)`,
      ...style,
    }}
  />
);

export const Fondo = Interactive.create({
  Component: FondoInner,
  layout: 'none',
  schema: {
    colorCentro: {type: 'color', default: '#1d2240', description: 'Color del centro'},
    colorBorde: {type: 'color', default: '#0b0d17', description: 'Color del borde'},
  },
});
