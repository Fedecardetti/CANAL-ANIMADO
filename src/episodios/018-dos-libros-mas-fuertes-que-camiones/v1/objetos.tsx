import type React from 'react';

// Dibujos a pantalla completa del Short 018: Dos libros intercalados tirados por dos camionetas con cabina abierta
// (para que Ajo los maneje al volante!) + interior rayos X mostrando la fricción autoamplificada (PRL 2016).
// Color dominante propio: Coral energético (#451526) + Ámbar (#f4c430).

export const posicionCamiones = (tiron: number, fase: number) => {
  const vib = Math.sin(fase * 6) * tiron * 6;
  return {
    izqX: 136 - tiron * 16 + vib,
    derX: 944 + tiron * 16 - vib,
    y: 725,
    vib,
  };
};

export const LibrosExterior: React.FC<{tiron: number; fase: number}> = ({tiron, fase}) => {
  const {izqX, derX, y, vib} = posicionCamiones(tiron, fase);
  const humo = ((fase / (Math.PI * 2)) * 3) % 1;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <radialGradient id="bg018ext" cx="50%" cy="40%" r="68%">
          <stop offset="0%" stopColor="#52192d" />
          <stop offset="100%" stopColor="#120914" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#bg018ext)" />

      {/* Carretera */}
      <rect x={0} y={768} width={1080} height={180} fill="#1b1829" />
      <line x1={0} y1={858} x2={1080} y2={858} stroke="#f4c430" strokeWidth={8} strokeDasharray="36 28" opacity={0.5} />

      {/* Cuerdas tensas hacia las dos camionetas */}
      <line x1={izqX + 82} y1={695 + vib * 0.4} x2={370} y2={695} stroke="#fff4d2" strokeWidth={12} />
      <line x1={710} y1={695} x2={derX - 82} y2={695 - vib * 0.4} stroke="#fff4d2" strokeWidth={12} />

      {/* Fondo de cabina izquierda (detrás de Ajo conductor) */}
      <g transform={`translate(${izqX.toFixed(1)}, ${y})`}>
        <circle cx={-85} cy={46} r={18 + humo * 26} fill="#fff4d2" opacity={(1 - humo) * 0.48 * tiron} />
        <path d="M -72 -42 L -46 -118 L 54 -118 L 70 -42 Z" fill="#181b2e" stroke="#0b0d17" strokeWidth={7} />
        <text x={-5} y={-136} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={32}>
          ← TIRA
        </text>
      </g>

      {/* Fondo de cabina derecha (detrás de Ajo conductor) */}
      <g transform={`translate(${derX.toFixed(1)}, ${y}) scale(-1, 1)`}>
        <circle cx={-85} cy={46} r={18 + humo * 26} fill="#fff4d2" opacity={(1 - humo) * 0.48 * tiron} />
        <path d="M -72 -42 L -46 -118 L 54 -118 L 70 -42 Z" fill="#181b2e" stroke="#0b0d17" strokeWidth={7} />
      </g>
      <text x={derX} y={y - 136} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={32}>
        TIRA →
      </text>

      {/* DOS LIBROS GIGANTES INTERCALADOS EN EL CENTRO (inmóviles!) */}
      <g transform="translate(540, 695)">
        <rect x={-195} y={-115} width={155} height={230} rx={18} fill="#e63946" stroke="#0b0d17" strokeWidth={8} />
        <rect x={-172} y={-92} width={108} height={184} rx={8} fill="#fff4d2" opacity={0.18} />
        <rect x={40} y={-115} width={155} height={230} rx={18} fill="#2a9d8f" stroke="#0b0d17" strokeWidth={8} />
        <rect x={64} y={-92} width={108} height={184} rx={8} fill="#fff4d2" opacity={0.18} />
        <rect x={-72} y={-105} width={144} height={210} rx={10} fill="#fff4d2" stroke="#0b0d17" strokeWidth={7} />
        {Array.from({length: 13}, (_, i) => (
          <line key={i} x1={-68} y1={-90 + i * 15} x2={68} y2={-90 + i * 15} stroke={i % 2 === 0 ? '#e63946' : '#2a9d8f'} strokeWidth={4} />
        ))}
        {/* Medidor de fuerza arriba (despejado incluso con la lupa expandida) */}
        <g transform="translate(0, -372)">
          <rect x={-185} y={-32} width={370} height={60} rx={20} fill="#0b0d17" stroke="#f4c430" strokeWidth={4} />
          <text x={0} y={10} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={30}>
            {tiron > 0.7 ? '🔥 ¡NI SE MUEVEN!' : 'FUERZA: SUBIENDO'}
          </text>
        </g>
      </g>
    </svg>
  );
};

// Frente de las camionetas (puertas, volantes, parantes y ruedas) dibujado DELANTE de Ajo para que quede adentro manejando!
export const CamionetasFrente: React.FC<{tiron: number; fase: number}> = ({tiron, fase}) => {
  const {izqX, derX, y} = posicionCamiones(tiron, fase);
  const giroRueda = ((fase * 180) / Math.PI) * 3;
  const dibujarFrente = (color: string) => (
    <>
      {/* Techo y parantes de la cabina (ventanilla abierta para ver a Ajo) */}
      <path d="M -68 -42 L -46 -118 L 54 -118 L 68 -42" fill="none" stroke={color} strokeWidth={12} strokeLinejoin="round" />
      {/* Volante */}
      <line x1={-24} y1={-40} x2={-42} y2={-64} stroke="#0b0d17" strokeWidth={8} strokeLinecap="round" />
      <line x1={-52} y1={-76} x2={-32} y2={-52} stroke="#fff4d2" strokeWidth={7} strokeLinecap="round" />
      {/* Carrocería / puerta (cubre la cintura de Ajo) */}
      <rect x={-105} y={-44} width={205} height={78} rx={16} fill={color} stroke="#0b0d17" strokeWidth={7} />
      <rect x={-96} y={-28} width={24} height={18} rx={5} fill="#f4c430" />
      {/* Ruedas girando */}
      {[-54, 48].map((rx) => (
        <g key={rx} transform={`translate(${rx}, 38) rotate(${(-giroRueda).toFixed(0)})`}>
          <circle r={28} fill="#0b0d17" stroke="#fff4d2" strokeWidth={6} />
          <line x1={-14} y1={0} x2={14} y2={0} stroke="#f4c430" strokeWidth={4} />
          <line x1={0} y1={-14} x2={0} y2={14} stroke="#f4c430" strokeWidth={4} />
        </g>
      ))}
    </>
  );

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      <g transform={`translate(${izqX.toFixed(1)}, ${y})`}>{dibujarFrente('#e63946')}</g>
      <g transform={`translate(${derX.toFixed(1)}, ${y}) scale(-1, 1)`}>{dibujarFrente('#2a9d8f')}</g>
    </svg>
  );
};

export const LibrosInteriorRayosX: React.FC<{tiron: number; fase: number}> = ({tiron, fase}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920">
    <rect width={1080} height={1920} fill="#0b1424" />
    <g transform="translate(540, 695)">
      <rect x={-260} y={-145} width={36} height={290} rx={10} fill="#e63946" />
      <rect x={224} y={-145} width={36} height={290} rx={10} fill="#2a9d8f" />

      {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((k) => {
        const yLomo = k * 24;
        const yCentro = k * (15 - tiron * 3.5);
        const esIzq = k % 2 === 0;
        return (
          <path
            key={k}
            d={esIzq ? `M -224 ${yLomo} L -95 ${yCentro} L 95 ${yCentro}` : `M 224 ${yLomo} L 95 ${yCentro} L -95 ${yCentro}`}
            fill="none"
            stroke={esIzq ? '#ff8fa3' : '#5fe0d0'}
            strokeWidth={7}
            strokeLinecap="round"
          />
        );
      })}

      {[-55, 0, 55].map((fx, i) => {
        const push = Math.sin(fase * 3 + i) * 6 + tiron * 22;
        return (
          <g key={fx}>
            <line x1={fx} y1={-175 + push} x2={fx} y2={-110 + push} stroke="#f4c430" strokeWidth={10} strokeLinecap="round" />
            <polygon points={`${fx},${-92 + push} ${fx - 16},${-116 + push} ${fx + 16},${-116 + push}`} fill="#f4c430" />
            <line x1={fx} y1={175 - push} x2={fx} y2={110 - push} stroke="#f4c430" strokeWidth={10} strokeLinecap="round" />
            <polygon points={`${fx},${92 - push} ${fx - 16},${116 - push} ${fx + 16},${116 - push}`} fill="#f4c430" />
          </g>
        );
      })}

      <rect x={-168} y={142} width={336} height={52} rx={16} fill="#0b0d17" stroke="#f4c430" strokeWidth={4} />
      <text x={0} y={176} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={24}>
        FRICCIÓN × CADA HOJA
      </text>
    </g>
  </svg>
);
