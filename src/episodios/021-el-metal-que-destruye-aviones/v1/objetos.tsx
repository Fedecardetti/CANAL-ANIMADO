import type React from 'react';

// Dibujos a pantalla completa del Short 021: Galio derritiéndose a 29,8 °C en la mano + placa/ala de aluminio
// invadida en rayos X por átomos de galio rompiendo sus bordes de grano hasta partirse como galleta.
// Color dominante propio: Ámbar metálico (#3b240c) + Coral alarma (#e63946).

export const GalioExterior: React.FC<{
  derretido: number; // 0 = cubo sólido, 1 = charco líquido plateado
  modoAla: number; // 0 = mano con galio, 1 = placa de aluminio de avión
  roto: number; // 0..1 grietas y fractura como galleta
  fase: number;
}> = ({derretido, modoAla, roto, fase}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920">
    <defs>
      <radialGradient id="bg021ext" cx="50%" cy="38%" r="68%">
        <stop offset="0%" stopColor="#4a2b10" />
        <stop offset="100%" stopColor="#120b08" />
      </radialGradient>
      <linearGradient id="metalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f8fafc" />
        <stop offset="50%" stopColor="#94a3b8" />
        <stop offset="100%" stopColor="#475569" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#bg021ext)" />

    {/* ESCENA A: Bloque de GALIO (Ga) derritiéndose en la mano a 29,8 °C */}
    {modoAla < 0.5 ? (
      <g opacity={1 - modoAla * 2}>
        {/* Palma estilizada */}
        <path
          d="M 160 820 C 180 730, 880 730, 920 820 C 900 910, 200 910, 160 820 Z"
          fill="#f7c8a0"
          stroke="#0b0d17"
          strokeWidth={10}
        />
        {/* Cubo sólido que se achata y vuelve charco líquido */}
        <g transform="translate(540, 745)">
          {/* Charco líquido expandiéndose */}
          <ellipse cx={0} cy={38} rx={75 + derretido * 175} ry={24 + derretido * 32} fill="url(#metalGrad)" stroke="#e2e8f0" strokeWidth={5} />
          {/* Bloque sólido encogiéndose */}
          {derretido < 0.92 ? (
            <g transform={`translate(0, ${derretido * 50}) scale(${1 - derretido * 0.72})`} opacity={1 - derretido}>
              <rect x={-110} y={-180} width={220} height={200} rx={26} fill="url(#metalGrad)" stroke="#0b0d17" strokeWidth={8} />
              <text x={0} y={-76} textAnchor="middle" fill="#0b0d17" fontFamily="Fredoka" fontWeight={700} fontSize={72}>
                Ga
              </text>
              <text x={0} y={-28} textAnchor="middle" fill="#1e293b" fontFamily="Nunito" fontWeight={900} fontSize={28}>
                GALIO · 31
              </text>
            </g>
          ) : null}
        </g>

        {/* Termómetro 29,8 °C */}
        <g transform="translate(860, 520)">
          <rect x={-95} y={-44} width={190} height={88} rx={22} fill="#0b0d17" stroke="#f4c430" strokeWidth={4} />
          <text x={0} y={-2} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={36}>
            29,8 °C
          </text>
          <text x={0} y={28} textAnchor="middle" fill="#fff4d2" fontFamily="Nunito" fontWeight={800} fontSize={20}>
            SE FUNDE
          </text>
        </g>

        {/* Sello avión tachado */}
        <g transform={`translate(220, 495) rotate(${-8 + Math.sin(fase) * 3})`}>
          <circle r={76} fill="#0b0d17" stroke="#e63946" strokeWidth={10} />
          <path d="M -42 0 L 42 0 M 0 -38 L 14 0 L 0 38" stroke="#fff4d2" strokeWidth={10} strokeLinecap="round" fill="none" />
          <line x1={-54} y1={-54} x2={54} y2={54} stroke="#e63946" strokeWidth={12} strokeLinecap="round" />
        </g>
      </g>
    ) : (
      /* ESCENA B: Placa / ala de ALUMINIO de avión rompiéndose como galleta */
      <g opacity={(modoAla - 0.5) * 2} transform="translate(540, 680)">
        {/* Mitad izquierda de la placa de aluminio (se inclina y parte con roto) */}
        <g transform={`translate(${-roto * 38}, ${roto * 24}) rotate(${-roto * 14})`}>
          <path d="M -380 -140 L 8 -140 L -24 -45 L 22 35 L -16 140 L -380 140 Z" fill="url(#metalGrad)" stroke="#0b0d17" strokeWidth={9} />
          <text x={-190} y={14} textAnchor="middle" fill="#0b0d17" fontFamily="Fredoka" fontWeight={700} fontSize={44}>
            ALUMINIO
          </text>
        </g>
        {/* Mitad derecha (se despega y quiebra) */}
        <g transform={`translate(${roto * 38}, ${roto * 28}) rotate(${roto * 15})`}>
          <path d="M 8 -140 L 380 -140 L 380 140 L -16 140 L 22 35 L -24 -45 Z" fill="url(#metalGrad)" stroke="#0b0d17" strokeWidth={9} />
          <text x={195} y={14} textAnchor="middle" fill="#0b0d17" fontFamily="Fredoka" fontWeight={700} fontSize={44}>
            DE AVIÓN
          </text>
        </g>
        {/* Gota plateada de galio encima de la grieta */}
        <ellipse cx={0} cy={-136} rx={68} ry={22} fill="#e2e8f0" stroke="#f4c430" strokeWidth={4} opacity={1 - roto * 0.7} />
        {/* Pedacitos saltando al quebrarse */}
        {roto > 0.35 ? (
          <g>
            {[-45, 10, 58, -12].map((dx, i) => (
              <polygon
                key={i}
                points="0,-16 18,4 4,18 -14,6"
                fill="#cbd5e1"
                stroke="#e63946"
                strokeWidth={3}
                transform={`translate(${dx * (1 + roto)}, ${roto * 165 + i * 24}) rotate(${roto * 140 + i * 50})`}
              />
            ))}
            <rect x={-215} y={-240} width={430} height={68} rx={20} fill="#e63946" stroke="#fff4d2" strokeWidth={4} />
            <text x={0} y={-194} textAnchor="middle" fill="#fff4d2" fontFamily="Fredoka" fontWeight={700} fontSize={36}>
              FRÁGIL COMO GALLETA
            </text>
          </g>
        ) : null}
      </g>
    )}
  </svg>
);

export const GalioInteriorRayosX: React.FC<{infiltracion: number; fase: number}> = ({infiltracion, fase}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920">
    <rect width={1080} height={1920} fill="#160c12" />
    {/* Granos cristalinos del aluminio invadidos por el galio líquido */}
    <g transform="translate(540, 680)">
      {[
        {pts: '-240,-210 -40,-220 -20,-40 -220,-20', dx: -1, dy: -1},
        {pts: '-20,-220 220,-200 240,-10 0,-30', dx: 1, dy: -1},
        {pts: '-220,0 -10,-15 -35,210 -240,190', dx: -1, dy: 1},
        {pts: '10,-10 235,10 215,210 -15,215', dx: 1, dy: 1},
      ].map((g, i) => (
        <polygon
          key={i}
          points={g.pts}
          fill="#334155"
          stroke={infiltracion > 0.35 ? '#e63946' : '#94a3b8'}
          strokeWidth={7}
          transform={`translate(${g.dx * infiltracion * 22}, ${g.dy * infiltracion * 22})`}
        />
      ))}

      {/* Átomos líquidos de galio infiltrándose por las grietas */}
      {Array.from({length: 12}, (_, i) => {
        const t = Math.min(1, Math.max(0, infiltracion * 1.4 - i * 0.06));
        const x = i % 2 === 0 ? -15 + Math.sin(fase + i) * 10 : -180 + t * 360;
        const y = i % 2 === 0 ? -220 + t * 420 : -10 + Math.cos(fase + i) * 10;
        return (
          <g key={i} opacity={t}>
            <circle cx={x} cy={y} r={18} fill="#f4c430" stroke="#0b0d17" strokeWidth={4} />
            <text x={x} y={y + 6} textAnchor="middle" fill="#0b0d17" fontFamily="Nunito" fontWeight={900} fontSize={16}>
              Ga
            </text>
          </g>
        );
      })}

      <rect x={-188} y={142} width={376} height={50} rx={15} fill="#0b0d17" stroke="#f4c430" strokeWidth={4} />
      <text x={0} y={175} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={22}>
        ROMPE LOS BORDES DE GRANO
      </text>
    </g>
  </svg>
);
