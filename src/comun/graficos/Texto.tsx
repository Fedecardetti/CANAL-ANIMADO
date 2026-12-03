import type React from 'react';
import {Interactive} from 'remotion';
import '../fuentes';

// Texto en pantalla con el estilo del canal (Nunito, crema). Cada instancia pasa su
// posición, tamaño y animación en `style`; todo se puede editar desde Studio.
type TextoProps = {
  readonly children: React.ReactNode;
  readonly style?: React.CSSProperties;
};

const TextoInner: React.FC<TextoProps> = ({children, style}) => (
  <div
    style={{
      position: 'absolute',
      fontFamily: 'Nunito',
      fontWeight: 800,
      color: '#fff4d2',
      lineHeight: 1.15,
      whiteSpace: 'pre-line',
      ...style,
    }}
  >
    {children}
  </div>
);

export const Texto = Interactive.create({
  Component: TextoInner,
  layout: 'none',
  schema: {
    ...Interactive.textSchema,
    ...Interactive.childrenSchema,
  },
});
