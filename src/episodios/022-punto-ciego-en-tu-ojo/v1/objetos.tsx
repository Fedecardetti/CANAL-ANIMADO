import type React from 'react';

// Dibujos a pantalla completa del Short 022: Prueba real del punto ciego (Ajo con parche a la izquierda,
// punto dorado a la derecha) + corte anatómico del ojo en rayos X con disco óptico y cerebro pintando el hueco.
// Color dominante propio: Índigo óptico (#241459) + Turquesa (#5fe0d0) + Ámbar (#f4c430).

export const PuntoCiegoExterior: React.FC<{
  modoOjo: number; // 0 = prueba en vivo, 1 = ojo anatómico gigante
  pintado: number; // 0..1 el cerebro rellena el hueco negro
  fase: number;
}> = ({modoOjo, pintado, fase}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920">
    <defs>
      <radialGradient id="bg022ext" cx="50%" cy="36%" r="68%">
        <stop offset="0%" stopColor="#281766" />
        <stop offset="100%" stopColor="#09061a" />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#bg022ext)" />

    {/* ESCENA 1: Prueba real en pantalla (fijar la vista a la izquierda en Ajo → el punto dorado a la derecha desaparece) */}
    {modoOjo < 0.5 ? (
      <g opacity={1 - modoOjo * 2}>
        <rect x={54} y={370} width={972} height={470} rx={42} fill="#0e0a26" stroke="#5fe0d0" strokeWidth={6} />
        {/* Zona de fijación izquierda (encuadra a Ajo en vivo) */}
        <circle cx={225} cy={605} r={118} fill="#1b1245" stroke="#5fe0d0" strokeWidth={5} strokeDasharray="12 10" />
        <rect x={102} y={745} width={246} height={54} rx={16} fill="#5fe0d0" />
        <text x={225} y={781} textAnchor="middle" fill="#09061a" fontFamily="Fredoka" fontWeight={700} fontSize={28}>
          1. MIRA A AJO
        </text>

        {/* Línea guía punteada de distancia */}
        <line x1={375} y1={605} x2={745} y2={605} stroke="#a78bfa" strokeWidth={4} strokeDasharray="14 14" opacity={0.45} />
        <rect x={410} y={405} width={260} height={48} rx={14} fill="#1b1245" stroke="#a78bfa" strokeWidth={3} />
        <text x={540} y={437} textAnchor="middle" fill="#fff4d2" fontFamily="Nunito" fontWeight={900} fontSize={22}>
          ACERCA EL CELULAR ↔
        </text>

        {/* Punto dorado a la derecha (~645 px de Ajo: ángulo ~15° ideal para el punto ciego real en móvil) */}
        <g transform="translate(870, 605)">
          <circle r={66 + Math.sin(fase * 3) * 8} fill="#f4c430" opacity={0.22} />
          <circle r={42} fill="#f4c430" stroke="#fff4d2" strokeWidth={7} />
          <path d="M 0 -22 L 6 -6 L 22 0 L 6 6 L 0 22 L -6 6 L -22 0 L -6 -6 Z" fill="#fff4d2" />
        </g>
        <rect x={748} y={745} width={244} height={54} rx={16} fill="#f4c430" />
        <text x={870} y={781} textAnchor="middle" fill="#09061a" fontFamily="Fredoka" fontWeight={700} fontSize={26}>
          2. DESAPARECE
        </text>
      </g>
    ) : (
      /* ESCENA 2–3: Ojo gigante exterior y escena final de relleno cerebral */
      <g opacity={(modoOjo - 0.5) * 2} transform="translate(540, 650)">
        {/* Nervio óptico saliendo por la derecha */}
        <path d="M 210 -42 C 310 -34, 380 -10, 460 18 L 460 94 C 375 66, 305 42, 210 38 Z" fill="#eab308" stroke="#09061a" strokeWidth={10} />
        {/* Globo ocular */}
        <circle cx={0} cy={0} r={245} fill="#f8fafc" stroke="#09061a" strokeWidth={12} />
        {/* Iris turquesa y pupila mirando hacia la izquierda */}
        <ellipse cx={-188} cy={0} rx={52} ry={108} fill="#2a9d8f" stroke="#09061a" strokeWidth={8} />
        <ellipse cx={-196} cy={0} rx={24} ry={58} fill="#09061a" />
        <circle cx={-205} cy={-26} r={10} fill="#ffffff" opacity={0.8} />

        {/* Cartel final cuando el cerebro pinta el hueco (despejado de la lupa) */}
        {pintado > 0.2 ? (
          <g opacity={pintado} transform="translate(0, -400)">
            <rect x={-230} y={-32} width={460} height={62} rx={20} fill="#09061a" stroke="#5fe0d0" strokeWidth={4} />
            <text x={0} y={10} textAnchor="middle" fill="#5fe0d0" fontFamily="Fredoka" fontWeight={700} fontSize={32}>
              🎨 TU CEREBRO LO RELLENA
            </text>
          </g>
        ) : null}
      </g>
    )}
  </svg>
);

export const PuntoCiegoInteriorRayosX: React.FC<{pintado: number; fase: number}> = ({pintado, fase}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920">
    <rect width={1080} height={1920} fill="#081326" />
    <g transform="translate(540, 650)">
      {/* Corte interno de la retina */}
      <circle cx={0} cy={0} r={242} fill="#101f3d" stroke="#5fe0d0" strokeWidth={8} />
      {/* Rayo de luz entrando por la izquierda y pegando justo en el disco óptico */}
      <line x1={-250} y1={-40} x2={208} y2={20} stroke="#f4c430" strokeWidth={8} strokeDasharray="16 12" />
      <circle cx={-120 + (((fase / (Math.PI * 2)) * 3) % 1) * 320} cy={-22 + (((fase / (Math.PI * 2)) * 3) % 1) * 40} r={12} fill="#fff4d2" />

      {/* Arco de fotorreceptores (conos y bastones) a lo largo de la retina EXCEPTO en el hueco del disco óptico */}
      {Array.from({length: 14}, (_, i) => {
        const ang = -1.1 + i * 0.17;
        // Hueco del punto ciego alrededor de ang ≈ 0.08..0.28
        if (ang > -0.02 && ang < 0.34) return null;
        const rx = Math.cos(ang) * 212;
        const ry = Math.sin(ang) * 212;
        return <circle key={i} cx={rx} cy={ry} r={13} fill={i % 2 === 0 ? '#5fe0d0' : '#f4c430'} stroke="#081326" strokeWidth={3} />;
      })}

      {/* Salida del nervio óptico (el hueco sin células de luz!) */}
      <path d="M 196 -14 L 315 10 L 315 74 L 190 54 Z" fill="#f4c430" opacity={0.35} stroke="#f4c430" strokeWidth={5} />
      {/* Hueco negro del punto ciego que el cerebro pinta con pinceladas cuando pintado -> 1 */}
      <circle cx={206} cy={22} r={42} fill={pintado > 0.5 ? '#281766' : '#05070f'} stroke={pintado > 0.5 ? '#5fe0d0' : '#e63946'} strokeWidth={7} />
      {pintado > 0.15 ? (
        <g opacity={pintado}>
          <path d="M 178 14 Q 206 -2 232 16" fill="none" stroke="#5fe0d0" strokeWidth={10} strokeLinecap="round" />
          <path d="M 176 32 Q 206 18 234 34" fill="none" stroke="#7b61ff" strokeWidth={10} strokeLinecap="round" />
        </g>
      ) : null}

      {/* Etiqueta centrada dentro de la lupa */}
      <rect x={-188} y={-158} width={376} height={50} rx={15} fill="#081326" stroke={pintado > 0.5 ? '#5fe0d0' : '#e63946'} strokeWidth={4} />
      <text x={0} y={-125} textAnchor="middle" fill={pintado > 0.5 ? '#5fe0d0' : '#e63946'} fontFamily="Fredoka" fontWeight={700} fontSize={23}>
        {pintado > 0.5 ? '✓ HUECO PINTADO AL INSTANTE' : '✕ DISCO ÓPTICO · 0 CÉLULAS'}
      </text>
    </g>
  </svg>
);

// Accesorios activos de Ajo en su lienzo 360×520:
//   etapa 0: parche pirata cubriéndose el ojo izquierdo durante la prueba en vivo
//   etapa 2: boina de pintor + pincel pintando el punto ciego (como hace el cerebro!)
export const AccionAjo022: React.FC<{
  etapa: number;
  voltear: boolean;
  fase: number;
  style?: React.CSSProperties;
}> = ({etapa, voltear, fase, style}) => {
  if (etapa === 1 || etapa === 3) return null;
  const pincel = Math.sin(fase * 6);
  return (
    <svg width={360} height={520} viewBox="0 0 360 520" style={{position: 'absolute', overflow: 'visible', pointerEvents: 'none', ...style}}>
      <g transform={voltear ? 'translate(360 0) scale(-1 1)' : undefined}>
        {/* ETAPA 0: Parche de pirata sobre el ojo izquierdo de Ajo */}
        {etapa === 0 ? (
          <g>
            <line x1={82} y1={170} x2={278} y2={236} stroke="#0b0d17" strokeWidth={10} strokeLinecap="round" />
            <ellipse cx={120} cy={214} rx={34} ry={28} fill="#0b0d17" stroke="#f4c430" strokeWidth={5} />
            <circle cx={112} cy={206} r={5} fill="#ffffff" opacity={0.3} />
          </g>
        ) : null}

        {/* ETAPA 2: Boina de pintor + pincel pintando el fondo */}
        {etapa === 2 ? (
          <g>
            <ellipse cx={180} cy={138} rx={94} ry={38} fill="#7b61ff" stroke="#0b0d17" strokeWidth={6} />
            <path d="M 180 100 L 188 82" stroke="#0b0d17" strokeWidth={8} strokeLinecap="round" />
            <rect x={110} y={162} width={140} height={18} rx={9} fill="#4c1d95" stroke="#0b0d17" strokeWidth={4} />
            {/* Pincel en la mano derecha dando pinceladas */}
            <g transform={`translate(285, ${(352 + pincel * 16).toFixed(1)}) rotate(${(-38 + pincel * 20).toFixed(1)})`}>
              <rect x={-9} y={-20} width={18} height={96} rx={8} fill="#c08457" stroke="#0b0d17" strokeWidth={5} />
              <rect x={-11} y={-38} width={22} height={22} rx={4} fill="#cbd5e1" stroke="#0b0d17" strokeWidth={4} />
              <path d="M -12 -38 Q 0 -86 12 -38 Z" fill="#5fe0d0" stroke="#0b0d17" strokeWidth={5} />
              <circle cx={0} cy={42} r={17} fill="#f6a5c0" stroke="#0b0d17" strokeWidth={4} />
            </g>
          </g>
        ) : null}
      </g>
    </svg>
  );
};
