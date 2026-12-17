import type React from 'react';
import {Interactive} from 'remotion';

// Firma visual de la serie "POR DENTRO": la lupa de rayos X de Ajo.
// Renderiza dos capas a pantalla completa (`exterior` e `interior`): la capa `interior` solo se revela dentro
// del círculo animado de la lupa (usando `clipPath: circle(...)`), con aro brillante, escáner y mango.
// Archivo nuevo en src/comun/shorts/: no modifica ninguna versión aprobada.
export const LupaRayosX: React.FC<{
  cx: number;
  cy: number;
  radio: number;
  colorAro?: string;
  etiqueta?: string;
  opacidadLupa?: number;
  anguloMango?: number; // grados (45 = abajo-derecha, 135 = abajo-izquierda)
  fase?: number;
  exterior: React.ReactNode;
  interior: React.ReactNode;
}> = ({
  cx,
  cy,
  radio,
  colorAro = '#5fe0d0',
  etiqueta = 'RAYOS X',
  opacidadLupa = 1,
  anguloMango = 48,
  fase = 0,
  exterior,
  interior,
}) => {
  const rad = (anguloMango * Math.PI) / 180;
  const x1 = cx + Math.cos(rad) * (radio + 6);
  const y1 = cy + Math.sin(rad) * (radio + 6);
  const x2 = cx + Math.cos(rad) * (radio + 150);
  const y2 = cy + Math.sin(rad) * (radio + 150);
  const rEf = Math.max(0, radio * opacidadLupa);

  return (
    <Interactive.Div name="Escena con Lupa de Rayos X" style={{position: 'absolute', inset: 0}}>
      {/* Capa exterior completa */}
      <div style={{position: 'absolute', inset: 0}}>{exterior}</div>

      {/* Capa interior recortada exactamente al círculo de la lupa */}
      {rEf > 2 ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            clipPath: `circle(${rEf.toFixed(1)}px at ${cx.toFixed(1)}px ${cy.toFixed(1)}px)`,
          }}
        >
          {interior}
        </div>
      ) : null}

      {/* Aro, reflejo de vidrio, cuadrícula sutil y mango de la lupa */}
      {opacidadLupa > 0.02 && rEf > 4 ? (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: opacidadLupa}}>
          {/* Mango */}
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0b0d17" strokeWidth={38} strokeLinecap="round" />
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#f4c430" strokeWidth={24} strokeLinecap="round" />
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fff4d2" strokeWidth={6} strokeLinecap="round" opacity={0.45} />

          {/* Halo de rayos X */}
          <circle cx={cx} cy={cy} r={rEf + 12} fill="none" stroke={colorAro} strokeWidth={10} opacity={0.22 + 0.1 * Math.sin(fase * 2)} />
          {/* Aro principal */}
          <circle cx={cx} cy={cy} r={rEf} fill="none" stroke="#0b0d17" strokeWidth={22} />
          <circle cx={cx} cy={cy} r={rEf} fill="none" stroke={colorAro} strokeWidth={12} />
          {/* Aro giratorio punteado interior */}
          <circle
            cx={cx}
            cy={cy}
            r={Math.max(10, rEf - 16)}
            fill="none"
            stroke="#fff4d2"
            strokeWidth={3}
            strokeDasharray="16 14"
            opacity={0.4}
            transform={`rotate(${(fase * 180) / Math.PI}, ${cx}, ${cy})`}
          />
          {/* Brillo curvo del cristal */}
          <path
            d={`M ${cx - rEf * 0.68} ${cy - rEf * 0.35} A ${rEf * 0.8} ${rEf * 0.8} 0 0 1 ${cx - rEf * 0.25} ${cy - rEf * 0.72}`}
            fill="none"
            stroke="#ffffff"
            strokeWidth={10}
            strokeLinecap="round"
            opacity={0.32}
          />
          {/* Etiqueta superior del lente (ancho dinámico según longitud del texto) */}
          {etiqueta ? (() => {
            const ancho = Math.max(192, etiqueta.length * 16 + 48);
            return (
              <g transform={`translate(${cx}, ${cy - rEf - 30})`}>
                <rect x={-ancho / 2} y={-24} width={ancho} height={44} rx={14} fill="#0b0d17" stroke={colorAro} strokeWidth={3} />
                <text x={0} y={8} textAnchor="middle" fill={colorAro} fontFamily="Nunito" fontWeight={900} fontSize={22} letterSpacing={2}>
                  {etiqueta}
                </text>
              </g>
            );
          })() : null}
        </svg>
      ) : null}
    </Interactive.Div>
  );
};
