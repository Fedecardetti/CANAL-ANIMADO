import React from "react";
import { useCurrentFrame } from "remotion";
import { actuacion, curvaBrazo, curva } from "./actuacion";

// Variante experimental del dibujo aprobado; no modifica src/comun/ajo/Ajo.tsx.
// Cabeza pivota en el cuello (180,315), brazos en hombros; manos en coordenadas locales.
export const AjoActuado: React.FC = () => {
  const f = useCurrentFrame();
  const p = actuacion(f);
  const e = curvaBrazo(p.manoX, p.manoY);
  const muneca = curva(f, [0, 58, 108, 126, 155, 180, 230], [75, 75, -15, -15, 55, 55, 0]);
  const mirar = curva(f, [0, 18, 32, 258, 275], [0, 0, 1, 1, 0]);
  const gx = Math.max(-8, Math.min(8, (p.esferaX - 732) / 30)) * mirar;
  const gy = Math.max(-7, Math.min(7, (p.esferaY - 490) / 28)) * mirar;
  const parpadeo = curva(
    f,
    [0, 24, 27, 30, 191, 194, 197],
    [1, 1, 0.08, 1, 1, 0.08, 1],
  );
  const guino = curva(f, [0, 268, 274, 285, 292], [0, 0, 1, 1, 0]);
  const branquias = [
    { x: 92, y: 196, d: "M 92 196 Q 54 164 36 136" },
    { x: 80, y: 232, d: "M 80 232 Q 40 226 18 204" },
    { x: 90, y: 266, d: "M 90 266 Q 50 286 28 278" },
  ];
  return (
    <svg
      width="504"
      height="728"
      viewBox="0 0 360 520"
      style={{ overflow: "visible" }}
    >
      <ellipse
        cx="180"
        cy="505"
        rx={95 + p.salto * 0.4}
        ry="12"
        fill="#040610"
        opacity="0.5"
      />
      <g transform={`translate(0 ${p.salto})`}>
        <g
          transform={`rotate(${4 * Math.sin(f / 14) + p.sorpresa * 12} 226 420)`}
        >
          <path
            d="M 226 440 Q 330 452 338 372 Q 306 424 226 404 Z"
            fill="#f6a5c0"
          />
          <path
            d="M 238 432 Q 318 438 330 390"
            stroke="#dc88a5"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
          />
        </g>
        <ellipse cx="146" cy="482" rx="28" ry="20" fill="#f6a5c0" />
        <ellipse cx="214" cy="482" rx="28" ry="20" fill="#f6a5c0" />
        <ellipse cx="180" cy="400" rx="76" ry="86" fill="#f6a5c0" />
        <ellipse cx="180" cy="418" rx="48" ry="58" fill="#fcdde6" />
        <g transform={`rotate(${p.cabeza} 180 315)`}>
          {[false, true].map((derecha) => (
            <g
              key={String(derecha)}
              transform={derecha ? "translate(360 0) scale(-1 1)" : undefined}
            >
              {branquias.map((b, i) => (
                <path
                  key={b.y}
                  d={b.d}
                  transform={`rotate(${Math.sin(f / 13 + i) * 4 + p.sorpresa * 13} ${b.x} ${b.y})`}
                  fill="none"
                  stroke="#e05a8f"
                  strokeWidth="20"
                  strokeLinecap="round"
                />
              ))}
            </g>
          ))}
          <ellipse cx="180" cy="232" rx="112" ry="90" fill="#f6a5c0" />
          <circle cx="158" cy="166" r="6" fill="#dc88a5" />
          <circle cx="194" cy="158" r="4" fill="#dc88a5" />
          <circle cx="216" cy="176" r="5" fill="#dc88a5" />
          <circle cx="106" cy="252" r="15" fill="#f07aa0" opacity="0.6" />
          <circle cx="254" cy="252" r="15" fill="#f07aa0" opacity="0.6" />
          {[118, 242].map((x, i) => (
            <g
              key={x}
              transform={`translate(${x} 216) scale(1 ${Math.max(0.08, parpadeo * (i === 0 ? 1 - guino : 1))})`}
            >
              <circle r={21 + p.sorpresa * 3} fill="#fff8f4" />
              <circle cx={gx} cy={gy} r={11 + p.sorpresa * 2} fill="#1a1208" />
              <circle cx={gx + 3} cy={gy - 4} r="4" fill="white" />
            </g>
          ))}
          <path
            d={`M 102 ${189 - p.sorpresa * 8} Q 118 ${185 - p.sorpresa * 14} 134 ${190 - p.sorpresa * 8}`}
            stroke="#8c3a5a"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M 226 ${190 - p.sorpresa * 8} Q 242 ${185 - p.sorpresa * 14} 258 ${189 - p.sorpresa * 8}`}
            stroke="#8c3a5a"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 132 252 Q 180 290 228 252"
            fill="none"
            stroke="#8c3a5a"
            strokeWidth="7"
            strokeLinecap="round"
            opacity={1 - p.sorpresa}
          />
          <ellipse
            cx="180"
            cy="266"
            rx={15 * p.sorpresa}
            ry={19 * p.sorpresa}
            fill="#8c3a5a"
          />
        </g>
        <g
          transform={`rotate(${curva(f, [0, 132, 145, 180, 240], [0, 0, 35, 20, 0])} 116 378)`}
        >
          <path
            d="M 116 378 Q 88 410 100 442"
            fill="none"
            stroke="#e494af"
            strokeWidth="27"
            strokeLinecap="round"
          />
          <path
            d="M 116 378 Q 88 410 100 442"
            fill="none"
            stroke="#f6a5c0"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <circle cx="100" cy="446" r="13" fill="#f6a5c0" />
        </g>
        <path
          d={`M 244 378 Q ${e.x} ${e.y} ${p.manoX} ${p.manoY}`}
          fill="none"
          stroke="#dc88a5"
          strokeWidth="27"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path
          d={`M 244 378 Q ${e.x} ${e.y} ${p.manoX} ${p.manoY}`}
          fill="none"
          stroke="#f6a5c0"
          strokeWidth="22"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <g transform={`translate(${p.manoX} ${p.manoY}) rotate(${muneca})`}>
          <path d="M -11 -5 Q -9 -11 -3 -8 L 4 -3 L 13 -5 Q 19 -5 17 1 Q 11 9 0 10 Q -10 10 -11 3 Z" fill="#f6a5c0" />
          <path d="M 2 3 Q 8 5 13 1" stroke="#dc88a5" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
};
