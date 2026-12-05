import type React from 'react';
import {Interactive, useCurrentFrame, useVideoConfig} from 'remotion';

// Sonda tipo Voyager en estilo plano (420 × 320 px). Dibujo propio, sin copiar planos ni fotos.
// Antena grande al centro (x = 210, y = 120), cuerpo de diez lados debajo, brazo de los
// generadores a la izquierda, brazo de instrumentos a la derecha y magnetómetro largo arriba.
// `senal` (0 a 1) dibuja ondas que salen de la antena hacia la izquierda (hacia la Tierra).
type VoyagerProps = {
  readonly colorAntena: string;
  readonly colorCuerpo: string;
  readonly senal: number;
  readonly disco: boolean;
  readonly camaraEncendida: boolean;
  readonly style?: React.CSSProperties;
};

const VoyagerInner: React.FC<VoyagerProps> = ({colorAntena, colorCuerpo, senal, disco, camaraEncendida, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  // Ondas decorativas: tres arcos que se alejan de la antena en ciclos de 1,2 s.
  const fase = (frame / (1.2 * fps)) % 1;
  return (
    <svg width={420} height={320} viewBox="0 0 420 320" style={{position: 'absolute', overflow: 'visible', ...style}}>
      {senal > 0
        ? [0, 1 / 3, 2 / 3].map((d) => {
            const p = (fase + d) % 1;
            const r = 40 + p * 150;
            return (
              <path
                key={`onda-${d}`}
                d={`M ${110 - p * 150} ${120 - r * 0.55} Q ${70 - p * 190} 120 ${110 - p * 150} ${120 + r * 0.55}`}
                stroke="#f4c430"
                strokeWidth={6}
                strokeLinecap="round"
                fill="none"
                opacity={senal * (1 - p)}
              />
            );
          })
        : null}
      {/* Magnetómetro: brazo largo y fino hacia arriba a la derecha */}
      <line x1={252} y1={196} x2={410} y2={18} stroke="#8a8fa8" strokeWidth={3} strokeDasharray="10 6" />
      <circle cx={410} cy={18} r={7} fill="#d8d4ea" />
      {/* Brazo de los generadores (izquierda abajo) con tres cilindros */}
      <line x1={170} y1={226} x2={40} y2={282} stroke="#8a8fa8" strokeWidth={6} strokeLinecap="round" />
      {[0, 1, 2].map((i) => (
        <g key={`rtg-${i}`} transform={`translate(${118 - i * 34} ${248 + i * 14.6}) rotate(-23)`}>
          <rect x={-15} y={-13} width={30} height={26} rx={5} fill="#5c6178" />
          {[-10, -3, 4, 11].map((x) => (
            <rect key={`aleta-${x}`} x={x - 1.5} y={-19} width={3} height={38} fill="#8a8fa8" />
          ))}
        </g>
      ))}
      {/* Brazo de instrumentos (derecha abajo) con la plataforma de cámaras */}
      <line x1={252} y1={226} x2={352} y2={262} stroke="#8a8fa8" strokeWidth={6} strokeLinecap="round" />
      <rect x={338} y={244} width={46} height={34} rx={6} fill="#5c6178" />
      <rect x={350} y={252} width={22} height={18} rx={4} fill="#151937" />
      <circle cx={361} cy={261} r={6} fill={camaraEncendida ? '#2a9d8f' : '#2b3160'} />
      {/* Cuerpo de diez lados con mantas térmicas */}
      <polygon points="160,200 182,186 238,186 260,200 260,236 238,250 182,250 160,236" fill={colorCuerpo} />
      <polygon points="160,200 182,186 238,186 260,200 260,212 160,212" fill="#ffffff" opacity={0.25} />
      <line x1={196} y1={188} x2={196} y2={250} stroke="#000000" strokeOpacity={0.15} strokeWidth={3} />
      <line x1={224} y1={188} x2={224} y2={250} stroke="#000000" strokeOpacity={0.15} strokeWidth={3} />
      {disco ? (
        <>
          <circle cx={210} cy={226} r={17} fill="#d9a520" />
          <circle cx={210} cy={226} r={11} fill="none" stroke="#f4c430" strokeWidth={2} />
          <circle cx={210} cy={226} r={3} fill="#8a6a12" />
        </>
      ) : null}
      {/* Antena de alta ganancia (vista de tres cuartos) */}
      <ellipse cx={210} cy={186} rx={30} ry={8} fill="#5c6178" />
      <ellipse cx={210} cy={120} rx={112} ry={104} fill="#c9c4b4" />
      <ellipse cx={204} cy={116} rx={104} ry={98} fill={colorAntena} />
      <ellipse cx={204} cy={116} rx={70} ry={66} fill="#000000" opacity={0.05} />
      <ellipse cx={204} cy={116} rx={36} ry={34} fill="#000000" opacity={0.05} />
      <path d="M 130 60 Q 160 34 204 30" stroke="#ffffff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.7} />
      {/* Bocina de alimentación con sus tres soportes */}
      <line x1={204} y1={116} x2={150} y2={60} stroke="#8a8fa8" strokeWidth={3} />
      <line x1={204} y1={116} x2={262} y2={66} stroke="#8a8fa8" strokeWidth={3} />
      <line x1={204} y1={116} x2={204} y2={196} stroke="#8a8fa8" strokeWidth={3} />
      <circle cx={204} cy={116} r={15} fill="#5c6178" />
      <circle cx={204} cy={116} r={7} fill="#2b3160" />
    </svg>
  );
};

export const Voyager = Interactive.create({
  Component: VoyagerInner,
  layout: 'none',
  schema: {
    colorAntena: {type: 'color', default: '#f2eee0', description: 'Color de la antena'},
    colorCuerpo: {type: 'color', default: '#c9cfe0', description: 'Color del cuerpo'},
    senal: {type: 'number', hiddenFromList: false, default: 0, min: 0, max: 1, step: 0.01, description: 'Ondas de señal (0 a 1)'},
    disco: {type: 'boolean', default: true, description: 'Mostrar el disco dorado'},
    camaraEncendida: {type: 'boolean', default: true, description: 'Cámara encendida'},
  },
});
