import type React from 'react';
import {Interactive} from 'remotion';
import '../fuentes';

// Ficha de sección ("Escenario 1 · De golpe", "Cambio 2 · El mar se muda"):
// etiqueta chica arriba y título grande, sobre una tarjeta redondeada (ancho automático).
type FichaProps = {
  readonly etiqueta: string;
  readonly titulo: string;
  readonly color: string;
  readonly style?: React.CSSProperties;
};

const FichaInner: React.FC<FichaProps> = ({etiqueta, titulo, color, style}) => (
  <div
    style={{
      position: 'absolute',
      padding: '26px 56px 34px',
      borderRadius: 40,
      backgroundColor: '#151937',
      border: `6px solid ${color}`,
      boxShadow: `0 0 60px ${color}44`,
      textAlign: 'center',
      ...style,
    }}
  >
    <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 38, color, letterSpacing: 2, textTransform: 'uppercase'}}>{etiqueta}</div>
    <div style={{fontFamily: 'Fredoka', fontWeight: 600, fontSize: 96, color: '#fff4d2', lineHeight: 1.05, whiteSpace: 'nowrap'}}>{titulo}</div>
  </div>
);

export const Ficha = Interactive.create({
  Component: FichaInner,
  layout: 'none',
  schema: {
    etiqueta: {type: 'string', default: 'Escenario 1', description: 'Etiqueta'},
    titulo: {type: 'string', default: 'De golpe', description: 'Título'},
    color: {type: 'color', default: '#e63946', description: 'Color'},
  },
});
