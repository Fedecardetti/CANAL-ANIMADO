import type React from 'react';

// Dibujos a pantalla completa del Short 020: Cubo de hielo gigante (blanco con burbujas encerradas vs cristal puro
// por congelación direccional). Color dominante propio: Azul glaciar (#0d2f4f) + Celeste (#38bdf8).

export const HieloExterior: React.FC<{modoCristal: number; fase: number}> = ({modoCristal, fase}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920">
    <defs>
      <radialGradient id="bg020ext" cx="50%" cy="38%" r="68%">
        <stop offset="0%" stopColor="#124572" />
        <stop offset="100%" stopColor="#071321" />
      </radialGradient>
      <linearGradient id="cuboGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.92" />
        <stop offset="100%" stopColor="#0284c7" stopOpacity="0.72" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#bg020ext)" />

    {/* Copitos flotando */}
    {Array.from({length: 14}, (_, i) => {
      const cx = 80 + ((i * 211) % 920);
      const cy = 180 + ((i * 293) % 1320) + Math.sin(fase + i) * 20;
      return <circle key={i} cx={cx} cy={cy} r={4 + (i % 3) * 2} fill="#bae6fd" opacity={0.25} />;
    })}

    {/* Cubo de hielo gigante a pantalla completa */}
    <g transform={`translate(540, 665) rotate(${Math.sin(fase) * 2})`}>
      <rect x={-265} y={-265} width={530} height={530} rx={68} fill="url(#cuboGrad)" stroke="#e0f2fe" strokeWidth={10} />
      {/* Núcleo blanco nublado (desaparece al pasar a modoCristal = 1) */}
      <ellipse cx={0} cy={12} rx={158} ry={142} fill="#ffffff" opacity={0.86 * (1 - modoCristal)} />
      <ellipse cx={-28} cy={-16} rx={94} ry={82} fill="#f0f9ff" opacity={0.9 * (1 - modoCristal)} />

      {/* Destellos de cristal puro cuando modoCristal = 1 */}
      {modoCristal > 0.2 ? (
        <g opacity={modoCristal}>
          <path d="M -180 -190 L -60 -190 L -190 -60 L -190 -180 Z" fill="#ffffff" opacity={0.48} />
          <path d="M 140 -170 L 154 -135 L 190 -122 L 154 -108 L 140 -72 L 126 -108 L 90 -122 L 126 -135 Z" fill="#fff4d2" />
          <rect x={-165} y={175} width={330} height={60} rx={18} fill="#071321" stroke="#5fe0d0" strokeWidth={4} />
          <text x={0} y={215} textAnchor="middle" fill="#5fe0d0" fontFamily="Fredoka" fontWeight={700} fontSize={32}>
            ✦ 100 % CRISTAL
          </text>
        </g>
      ) : null}

      {/* Brillo superior del cubo */}
      <rect x={-225} y={-225} width={160} height={42} rx={21} fill="#ffffff" opacity={0.35} />
    </g>
  </svg>
);

export const HieloInteriorRayosX: React.FC<{
  cierre4Lados: number; // 0..1 paredes congelando desde los 4 lados
  modoDireccional: number; // 0 = 4 lados (trampa), 1 = solo desde arriba (bar)
  avanceArriba: number; // 0..1 frente de congelación bajando desde arriba
  fase: number;
}> = ({cierre4Lados, modoDireccional, avanceArriba, fase}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920">
    <rect width={1080} height={1920} fill="#051629" />

    <g transform="translate(540, 665)">
      <rect x={-265} y={-265} width={530} height={530} rx={52} fill="#0b2847" stroke="#38bdf8" strokeWidth={8} />

      {/* MODO 1: Congelación por los 4 lados (atrapando burbujas en el centro) */}
      {modoDireccional < 0.5 ? (
        <g opacity={1 - modoDireccional * 2}>
          {/* Paredes de hielo avanzando desde los 4 lados */}
          <rect
            x={-260}
            y={-260}
            width={520}
            height={520}
            rx={44}
            fill="none"
            stroke="#7dd3fc"
            strokeWidth={30 + cierre4Lados * 115}
            opacity={0.42}
          />
          {/* Flechas de frío entrando por los 4 lados */}
          <text x={0} y={-182} textAnchor="middle" fill="#38bdf8" fontFamily="Nunito" fontWeight={900} fontSize={24}>
            ↓ FRÍO ↓
          </text>
          <text x={0} y={196} textAnchor="middle" fill="#38bdf8" fontFamily="Nunito" fontWeight={900} fontSize={24}>
            ↑ FRÍO ↑
          </text>

          {/* Millones de burbujas de aire empujadas al centro */}
          {Array.from({length: 18}, (_, i) => {
            const ang = (i / 18) * Math.PI * 2;
            const spread = (1 - cierre4Lados * 0.62) * (95 + (i % 3) * 44);
            const bx = Math.cos(ang + fase * 0.25) * spread;
            const by = Math.sin(ang + fase * 0.25) * spread;
            return <circle key={i} cx={bx} cy={by} r={10 + (i % 3) * 5} fill="#ffffff" stroke="#38bdf8" strokeWidth={3} opacity={0.92} />;
          })}

          {/* Rayo de luz Ámbar rebotando en el núcleo de burbujas */}
          <path d="M -255 -40 L -35 0 L -115 95 M -35 0 L 70 -75 M -35 0 L 95 65" fill="none" stroke="#f4c430" strokeWidth={7} strokeLinecap="round" />
          <rect x={-158} y={96} width={316} height={50} rx={15} fill="#051629" stroke="#f4c430" strokeWidth={3.5} />
          <text x={0} y={129} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={23}>
            AIRE ATRAPADO = BLANCO
          </text>
        </g>
      ) : (
        /* MODO 2: Congelación direccional (aislado a los costados, solo frío arriba) */
        <g opacity={(modoDireccional - 0.5) * 2}>
          {/* Aislante grueso en lados y fondo */}
          <path d="M -275 -240 L -275 275 L 275 275 L 275 -240" fill="none" stroke="#f4c430" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
          {/* Frente de hielo puro bajando desde arriba */}
          <rect x={-255} y={-255} width={510} height={80 + avanceArriba * 310} rx={24} fill="#38bdf8" opacity={0.34} />
          <line x1={-255} y1={-175 + avanceArriba * 310} x2={255} y2={-175 + avanceArriba * 310} stroke="#5fe0d0" strokeWidth={8} />
          {/* Burbujas empujadas limpiamente al fondo */}
          {Array.from({length: 14}, (_, i) => {
            const bx = -200 + (i % 7) * 66 + Math.sin(fase + i) * 8;
            const by = Math.max(-140 + avanceArriba * 320, 175 + Math.floor(i / 7) * 34);
            return <circle key={i} cx={bx} cy={by} r={11} fill="#ffffff" opacity={0.85} />;
          })}
          <text x={0} y={-162} textAnchor="middle" fill="#5fe0d0" fontFamily="Fredoka" fontWeight={700} fontSize={26}>
            ↓ FRÍO SOLO ARRIBA ↓
          </text>
          <text x={0} y={-40} textAnchor="middle" fill="#e0f2fe" fontFamily="Fredoka" fontWeight={700} fontSize={34}>
            CRISTAL PURO
          </text>
        </g>
      )}
    </g>
  </svg>
);
