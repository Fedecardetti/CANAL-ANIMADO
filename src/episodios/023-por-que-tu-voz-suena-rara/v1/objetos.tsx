import type React from 'react';

// Dibujos a pantalla completa del Short 023: Burbuja de audio de celular + perfil acústico gigante con
// lupa de rayos X mostrando conducción por AIRE (turquesa) vs HUESOS DEL CRÁNEO (ámbar, más grave) + micrófono.
// Color dominante propio: Rubí acústico (#56162f) + Ámbar (#f4c430) + Menta (#5fe0d0).

const BARRAS = [18, 36, 62, 42, 82, 54, 90, 38, 74, 86, 48, 66, 30, 52, 24];

export const VozExterior: React.FC<{
  modoCabeza: number; // 0 = audio de celular reproduciéndose, 1 = perfil + micrófono
  modoMicro: number; // 0 = dos caminos, 1 = solo aire al micrófono
  fase: number;
}> = ({modoCabeza, modoMicro, fase}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920">
    <defs>
      <radialGradient id="bg023ext" cx="50%" cy="38%" r="68%">
        <stop offset="0%" stopColor="#56162f" />
        <stop offset="100%" stopColor="#12060d" />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#bg023ext)" />

    {/* ESCENA 1: Burbuja gigante de audio de WhatsApp reproduciéndose */}
    {modoCabeza < 0.5 ? (
      <g opacity={1 - modoCabeza * 2} transform="translate(540, 610)">
        <rect x={-420} y={-135} width={840} height={270} rx={52} fill="#14532d" stroke="#5fe0d0" strokeWidth={8} />
        {/* Botón Play */}
        <circle cx={-315} cy={0} r={62} fill="#5fe0d0" stroke="#0b0d17" strokeWidth={7} />
        <polygon points="-332,-28 -282,0 -332,28" fill="#0b0d17" />
        {/* Barras de audio animadas */}
        {BARRAS.map((h, i) => {
          const pulso = h * (0.65 + 0.35 * Math.abs(Math.sin(fase * 4 + i * 0.6)));
          const x = -210 + i * 36;
          return (
            <rect
              key={i}
              x={x}
              y={-pulso / 2}
              width={18}
              height={pulso}
              rx={9}
              fill={i < 9 ? '#f4c430' : '#bbf7d0'}
            />
          );
        })}
        <text x={355} y={14} textAnchor="middle" fill="#fff4d2" fontFamily="Fredoka" fontWeight={700} fontSize={36}>
          0:04
        </text>
        {/* Etiqueta reacción arriba */}
        <rect x={-205} y={165} width={410} height={58} rx={18} fill="#0b0d17" stroke="#f4c430" strokeWidth={4} />
        <text x={0} y={204} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={30}>
          🔊 AUDIO DE VOZ RECIENTE
        </text>
      </g>
    ) : (
      /* ESCENA 2–3: Cabeza de perfil + ondas por el aire hacia el micrófono */
      <g opacity={(modoCabeza - 0.5) * 2} transform="translate(540, 650)">
        {/* Silueta amigable de cabeza de perfil a la izquierda */}
        <g transform="translate(-170, 0)">
          <circle cx={0} cy={-25} r={168} fill="#f7c8a0" stroke="#0b0d17" strokeWidth={10} />
          <path d="M 155 -20 L 195 16 L 155 44" fill="#f7c8a0" stroke="#0b0d17" strokeWidth={9} strokeLinejoin="round" />
          {/* Oído externo */}
          <ellipse cx={-35} cy={12} rx={28} ry={44} fill="#eab68a" stroke="#0b0d17" strokeWidth={7} />
          {/* Boca hablando */}
          <ellipse cx={136} cy={78} rx={22} ry={14 + Math.abs(Math.sin(fase * 5)) * 12} fill="#8c3a5a" stroke="#0b0d17" strokeWidth={5} />
        </g>

        {/* Ondas turquesa viajando por el AIRE hacia el micrófono */}
        {[0, 1, 2].map((k) => {
          const shift = ((fase / (Math.PI * 2)) * 2.5 + k * 0.33) % 1;
          const x = 15 + shift * 210;
          return (
            <path
              key={k}
              d={`M ${x} -30 Q ${x + 36} 35 ${x} 100`}
              fill="none"
              stroke="#5fe0d0"
              strokeWidth={10}
              strokeLinecap="round"
              opacity={1 - shift * 0.65}
            />
          );
        })}

        {/* Micrófono de estudio a la derecha */}
        <g transform="translate(300, 35)">
          <rect x={-52} y={-110} width={104} height={156} rx={52} fill="#cbd5e1" stroke="#0b0d17" strokeWidth={9} />
          {[-70, -44, -18, 8].map((y) => (
            <line key={y} x1={-40} y1={y} x2={40} y2={y} stroke="#475569" strokeWidth={6} strokeLinecap="round" />
          ))}
          <path d="M -72 -10 C -72 72, 72 72, 72 -10" fill="none" stroke="#f4c430" strokeWidth={12} strokeLinecap="round" />
          <line x1={0} y1={68} x2={0} y2={132} stroke="#f4c430" strokeWidth={12} strokeLinecap="round" />
          <rect x={-64} y={128} width={128} height={22} rx={11} fill="#0b0d17" stroke="#f4c430" strokeWidth={4} />
        </g>

        {/* Cartel superior (despejado de la etiqueta de la lupa) */}
        <g transform="translate(0, -385)">
          <rect x={-245} y={-32} width={490} height={62} rx={20} fill="#0b0d17" stroke={modoMicro > 0.5 ? '#5fe0d0' : '#f4c430'} strokeWidth={4} />
          <text x={0} y={10} textAnchor="middle" fill={modoMicro > 0.5 ? '#5fe0d0' : '#f4c430'} fontFamily="Fredoka" fontWeight={700} fontSize={30}>
            {modoMicro > 0.5 ? '🎙️ SOLO AIRE = TU VOZ REAL' : 'AIRE + HUESOS DEL CRÁNEO'}
          </text>
        </g>
      </g>
    )}
  </svg>
);

export const VozInteriorRayosX: React.FC<{fase: number}> = ({fase}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920">
    <rect width={1080} height={1920} fill="#081322" />
    <g transform="translate(370, 650)">
      {/* Cráneo en rayos X */}
      <circle cx={0} cy={-25} r={168} fill="#11223b" stroke="#5fe0d0" strokeWidth={7} strokeDasharray="12 10" />
      {/* Cóclea / oído interno */}
      <circle cx={-35} cy={12} r={34} fill="#0b0d17" stroke="#f4c430" strokeWidth={7} />
      <path d="M -35 12 m -14 0 a 14 14 0 1 0 28 0 a 10 10 0 1 0 -20 0" fill="none" stroke="#f4c430" strokeWidth={5} />

      {/* Ondas gruesas ÁMBAR vibrando POR LOS HUESOS desde la garganta/boca hacia la cóclea */}
      {[0, 1, 2, 3].map((k) => {
        const t = ((fase / (Math.PI * 2)) * 2.5 + k * 0.25) % 1;
        const cx = 110 - t * 145;
        const cy = 92 - t * 80;
        return <circle key={k} cx={cx} cy={cy} r={22 + t * 28} fill="none" stroke="#f4c430" strokeWidth={8} opacity={1 - t * 0.7} />;
      })}
      <path d="M 110 92 Q 35 62 -15 24" fill="none" stroke="#f4c430" strokeWidth={12} strokeLinecap="round" />

      {/* Etiqueta dentro de la lupa */}
      <rect x={-160} y={138} width={320} height={50} rx={15} fill="#081322" stroke="#f4c430" strokeWidth={4} />
      <text x={0} y={171} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={23}>
        🦴 HUESOS = MÁS GRAVE
      </text>
    </g>
  </svg>
);

// Accesorios activos de Ajo en su lienzo 360×520:
//   etapa 0: Ajo sosteniendo un celular reproduciendo su audio con ondas de susto
//   etapa 2: pequeño micrófono en mano (los Auriculares van con el componente oficial `Auriculares`!)
export const AccionAjo023: React.FC<{
  etapa: number;
  voltear: boolean;
  fase: number;
  style?: React.CSSProperties;
}> = ({etapa, voltear, fase, style}) => {
  if (etapa === 1 || etapa === 3) return null;
  const vib = Math.sin(fase * 8) * 6;
  return (
    <svg width={360} height={520} viewBox="0 0 360 520" style={{position: 'absolute', overflow: 'visible', pointerEvents: 'none', ...style}}>
      <g transform={voltear ? 'translate(360 0) scale(-1 1)' : undefined}>
        {/* ETAPA 0: Celular en la mano emitiendo ondas sonoras */}
        {etapa === 0 ? (
          <g transform={`translate(285, ${(352 + vib).toFixed(1)}) rotate(-16)`}>
            <rect x={-32} y={-56} width={64} height={112} rx={14} fill="#1e293b" stroke="#0b0d17" strokeWidth={6} />
            <rect x={-24} y={-44} width={48} height={84} rx={8} fill="#14532d" />
            <rect x={-16} y={-10} width={32} height={18} rx={6} fill="#5fe0d0" />
            {/* Ondas sonoras saliendo del celular */}
            <path d="M 44 -20 Q 62 0 44 20" fill="none" stroke="#f4c430" strokeWidth={6} strokeLinecap="round" />
            <path d="M 60 -32 Q 84 0 60 32" fill="none" stroke="#e63946" strokeWidth={6} strokeLinecap="round" />
            <circle cx={-12} cy={32} r={17} fill="#f6a5c0" stroke="#0b0d17" strokeWidth={4} />
          </g>
        ) : null}

        {/* ETAPA 2: Micrófono de mano mientras escucha con auriculares */}
        {etapa === 2 ? (
          <g transform={`translate(278, ${(375 + Math.sin(fase * 4) * 8).toFixed(1)}) rotate(-20)`}>
            <rect x={-9} y={-5} width={18} height={72} rx={8} fill="#334155" stroke="#0b0d17" strokeWidth={5} />
            <circle cx={0} cy={-24} r={24} fill="#cbd5e1" stroke="#0b0d17" strokeWidth={5} />
            <line x1={-22} y1={-24} x2={22} y2={-24} stroke="#475569" strokeWidth={4} />
            <circle cx={0} cy={36} r={17} fill="#f6a5c0" stroke="#0b0d17" strokeWidth={4} />
          </g>
        ) : null}
      </g>
    </svg>
  );
};
