import type React from 'react';
import {Interactive} from 'remotion';
import '../fuentes';

// Barra horizontal de un gráfico comparativo: etiqueta arriba, barra que crece y valor al final.
// `progreso` va de 0 (vacía) a 1 (largo completo).
type BarraProps = {
  readonly etiqueta: string;
  readonly valor: string;
  readonly progreso: number;
  readonly largo: number;
  readonly color: string;
  readonly style?: React.CSSProperties;
};

const BarraInner: React.FC<BarraProps> = ({etiqueta, valor, progreso, largo, color, style}) => (
  <div style={{position: 'absolute', width: largo + 300, ...style}}>
    <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 32, color: '#fff4d2', marginBottom: 8}}>{etiqueta}</div>
    <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
      <div
        style={{
          width: Math.max(0, largo * progreso),
          minWidth: progreso > 0 ? 14 : 0,
          height: 46,
          borderRadius: 23,
          backgroundColor: color,
          boxShadow: `0 0 24px ${color}55`,
        }}
      />
      <div
        style={{
          fontFamily: 'Fredoka',
          fontWeight: 600,
          fontSize: 40,
          color: '#f4c430',
          opacity: progreso > 0.002 ? 1 : 0,
          whiteSpace: 'nowrap',
        }}
      >
        {valor}
      </div>
    </div>
  </div>
);

export const Barra = Interactive.create({
  Component: BarraInner,
  layout: 'none',
  schema: {
    etiqueta: {type: 'string', default: 'Etiqueta', description: 'Etiqueta'},
    valor: {type: 'string', default: '0', description: 'Valor que se muestra'},
    progreso: {type: 'number', hiddenFromList: false, default: 1, min: 0, max: 1, step: 0.01, description: 'Progreso (0 a 1)'},
    largo: {type: 'number', hiddenFromList: false, default: 700, min: 0, max: 1800, step: 1, description: 'Largo máximo (px)'},
    color: {type: 'color', default: '#2a9d8f', description: 'Color'},
  },
});
