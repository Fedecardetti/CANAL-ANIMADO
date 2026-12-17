import type React from 'react';

// Dibujos a pantalla completa del Short 017: Araña hidráulica (exterior violeta + interior rayos X con hemolinfa y pistones)
// + Excavadora amarilla interactiva con cabina abierta para que Ajo se suba a manejarla.
// Color dominante propio: Violeta profundo (#2a1756) + Ámbar neón (#f4c430).

const PATAS_BASE = [
  {lado: -1, yOff: -65, ang: -42},
  {lado: -1, yOff: -22, ang: -16},
  {lado: -1, yOff: 22, ang: 14},
  {lado: -1, yOff: 65, ang: 40},
  {lado: 1, yOff: -65, ang: -42},
  {lado: 1, yOff: -22, ang: -16},
  {lado: 1, yOff: 22, ang: 14},
  {lado: 1, yOff: 65, ang: 40},
];

function geometriaPata(lado: number, yOff: number, angBase: number, encogida: number, fase: number, idx: number) {
  const cx = 540 + lado * 66;
  const cy = 640 + yOff;
  const rad = (angBase * Math.PI) / 180;
  const vib = Math.sin(fase * 2 + idx) * (1 - encogida) * 8;
  const l1 = 175 - encogida * 52;
  const kx = cx + lado * Math.cos(rad) * l1;
  const ky = cy + Math.sin(rad) * l1 - 65 * (1 - encogida * 0.45) + vib;
  const l2 = 195 - encogida * 70;
  const tx = kx + lado * (1 - encogida * 1.48) * l2;
  const ty = ky + 95 + encogida * 45 + vib * 0.6;
  return {cx, cy, kx, ky, tx, ty};
}

export const AranaExterior: React.FC<{encogida: number; fase: number}> = ({encogida, fase}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920">
    <defs>
      <radialGradient id="bg017ext" cx="50%" cy="38%" r="68%">
        <stop offset="0%" stopColor="#351b6b" />
        <stop offset="100%" stopColor="#0d081d" />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#bg017ext)" />
    {/* Telaraña geométrica sutil a pantalla completa */}
    <g stroke="#a78bfa" strokeWidth={2} opacity={0.16} fill="none">
      {[160, 290, 430, 580].map((r) => (
        <circle key={r} cx={540} cy={640} r={r} />
      ))}
      {Array.from({length: 12}, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={540} y1={640} x2={540 + Math.cos(a) * 680} y2={640 + Math.sin(a) * 680} />;
      })}
    </g>

    {/* 8 patas exteriores articuladas */}
    {PATAS_BASE.map((p, i) => {
      const g = geometriaPata(p.lado, p.yOff, p.ang, encogida, fase, i);
      return (
        <g key={`pe-${i}`} strokeLinecap="round" strokeLinejoin="round">
          <path d={`M ${g.cx} ${g.cy} L ${g.kx} ${g.ky} L ${g.tx} ${g.ty}`} fill="none" stroke="#090514" strokeWidth={34} />
          <path d={`M ${g.cx} ${g.cy} L ${g.kx} ${g.ky} L ${g.tx} ${g.ty}`} fill="none" stroke="#4c2c8a" strokeWidth={22} />
          <circle cx={g.kx} cy={g.ky} r={14} fill="#7b61ff" stroke="#090514" strokeWidth={4} />
        </g>
      );
    })}

    {/* Cuerpo de la araña */}
    <ellipse cx={540} cy={810} rx={118} ry={142} fill="#3c1f70" stroke="#090514" strokeWidth={10} />
    <ellipse cx={540} cy={795} rx={52} ry={76} fill="#7b61ff" opacity={0.35} />
    <circle cx={540} cy={630} r={84} fill="#4f2b91" stroke="#090514" strokeWidth={10} />
    <circle cx={512} cy={587} r={15} fill="#090514" />
    <circle cx={568} cy={587} r={15} fill="#090514" />
    <circle cx={507} cy={582} r={5} fill="#fff4d2" />
    <circle cx={563} cy={582} r={5} fill="#fff4d2" />
    <circle cx={484} cy={599} r={9} fill="#090514" />
    <circle cx={596} cy={599} r={9} fill="#090514" />
  </svg>
);

export const AranaInteriorRayosX: React.FC<{encogida: number; presion: number; fase: number}> = ({encogida, presion, fase}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920">
    <rect width={1080} height={1920} fill="#071826" />
    <g stroke="#5fe0d0" strokeWidth={1.5} opacity={0.18}>
      {Array.from({length: 14}, (_, i) => (
        <line key={`v-${i}`} x1={i * 80} y1={0} x2={i * 80} y2={1920} />
      ))}
      {Array.from({length: 24}, (_, j) => (
        <line key={`h-${j}`} x1={0} y1={j * 80} x2={1080} y2={j * 80} />
      ))}
    </g>

    {PATAS_BASE.map((p, i) => {
      const g = geometriaPata(p.lado, p.yOff, p.ang, encogida, fase, i);
      const t = ((fase / (Math.PI * 2)) * 2 + i * 0.2) % 1;
      const gx = g.cx + (g.kx - g.cx) * t;
      const gy = g.cy + (g.ky - g.cy) * t;
      return (
        <g key={`px-${i}`} strokeLinecap="round" strokeLinejoin="round">
          <path d={`M ${g.cx} ${g.cy} L ${g.kx} ${g.ky} L ${g.tx} ${g.ty}`} fill="none" stroke="#5fe0d0" strokeWidth={34} opacity={0.22} />
          <path
            d={`M ${g.cx} ${g.cy} L ${g.kx} ${g.ky} L ${g.tx} ${g.ty}`}
            fill="none"
            stroke="#f4c430"
            strokeWidth={6 + presion * 12}
            opacity={0.25 + presion * 0.75}
          />
          {presion > 0.2 ? <circle cx={gx} cy={gy} r={10} fill="#fff4d2" opacity={presion} /> : null}
          <path
            d={`M ${g.cx} ${g.cy + 14} Q ${(g.cx + g.tx) / 2} ${g.ky + 34} ${g.tx} ${g.ty}`}
            fill="none"
            stroke="#e63946"
            strokeWidth={4 + encogida * 8}
            strokeDasharray="10 8"
            opacity={0.45 + encogida * 0.55}
          />
          <circle cx={g.kx} cy={g.ky} r={16} fill="#071826" stroke="#f4c430" strokeWidth={5} />
        </g>
      );
    })}

    <ellipse cx={540} cy={810} rx={118} ry={142} fill="#0a2436" stroke="#5fe0d0" strokeWidth={6} strokeDasharray="14 10" />
    <circle cx={540} cy={630} r={84} fill="#0e2f44" stroke="#f4c430" strokeWidth={7} />
    <circle cx={540} cy={630} r={34 + presion * 22 + Math.sin(fase * 3) * 6 * presion} fill="#f4c430" opacity={0.4 + presion * 0.5} />
    <text x={540} y={638} textAnchor="middle" fill="#0b0d17" fontFamily="Fredoka" fontWeight={700} fontSize={26}>
      {presion > 0.3 ? 'BOMBA' : '0 PSI'}
    </text>

    <g transform="translate(540, 495)">
      <rect x={-172} y={-26} width={344} height={52} rx={16} fill="#071826" stroke={presion > 0.3 ? '#f4c430' : '#e63946'} strokeWidth={4} />
      <text x={0} y={8} textAnchor="middle" fill={presion > 0.3 ? '#f4c430' : '#e63946'} fontFamily="Fredoka" fontWeight={700} fontSize={24}>
        {presion > 0.3 ? '⚡ HEMOLINFA A PRESIÓN' : '✕ SIN PRESIÓN → FLEXOR'}
      </text>
    </g>
  </svg>
);

// Excavadora amarilla dividida en fondo (detrás de Ajo) y frente (puerta + palancas delante de Ajo) para que Ajo se siente adentro!
export const ExcavadoraFondo: React.FC<{x: number; y: number; fase: number; opacidad: number}> = ({x, y, fase, opacidad}) => {
  if (opacidad < 0.02) return null;
  const bombeo = Math.sin(fase * 3) * 24;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: opacidad}}>
      <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`}>
        {/* Brazo excavador hidráulico articulado hacia la izquierda */}
        <path
          d={`M -75 20 L -195 ${-105 + bombeo * 0.6} L -290 ${-10 + bombeo}`}
          fill="none"
          stroke="#0b0d17"
          strokeWidth={34}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={`M -75 20 L -195 ${-105 + bombeo * 0.6} L -290 ${-10 + bombeo}`}
          fill="none"
          stroke="#f4c430"
          strokeWidth={22}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Pistón hidráulico turquesa brillando al bombear */}
        <line x1={-95} y1={-4} x2={-168} y2={-78 + bombeo * 0.5} stroke="#5fe0d0" strokeWidth={12} strokeLinecap="round" />
        <line x1={-210} y1={-88 + bombeo * 0.6} x2={-262} y2={-35 + bombeo * 0.9} stroke="#5fe0d0" strokeWidth={10} strokeLinecap="round" />
        <circle cx={-195} cy={-105 + bombeo * 0.6} r={14} fill="#0b0d17" stroke="#fff4d2" strokeWidth={4} />
        {/* Pala / cucharón */}
        <path
          d={`M -290 ${-15 + bombeo} L -350 ${22 + bombeo} Q -330 ${68 + bombeo} -268 ${45 + bombeo} Z`}
          fill="#f4c430"
          stroke="#0b0d17"
          strokeWidth={8}
          strokeLinejoin="round"
        />
        {/* Interior oscuro de la cabina abierta (detrás de Ajo) */}
        <path d="M -85 45 L -65 -130 L 95 -130 L 115 45 Z" fill="#181d33" stroke="#0b0d17" strokeWidth={8} />
        {/* Techo de la cabina */}
        <rect x={-76} y={-144} width={182} height={24} rx={10} fill="#f4c430" stroke="#0b0d17" strokeWidth={7} />
        {/* Contrapeso trasero */}
        <rect x={95} y={-25} width={78} height={85} rx={20} fill="#eab308" stroke="#0b0d17" strokeWidth={8} />
      </g>
    </svg>
  );
};

export const ExcavadoraFrente: React.FC<{x: number; y: number; fase: number; opacidad: number}> = ({x, y, fase, opacidad}) => {
  if (opacidad < 0.02) return null;
  const palanca = Math.sin(fase * 3) * 16;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: opacidad}}>
      <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`}>
        {/* Parantes frontales de la cabina (marco abierto para que Ajo se vea nítido adentro) */}
        <line x1={-65} y1={-124} x2={-82} y2={22} stroke="#f4c430" strokeWidth={12} strokeLinecap="round" />
        <line x1={95} y1={-124} x2={108} y2={22} stroke="#f4c430" strokeWidth={12} strokeLinecap="round" />
        {/* Palancas de control hidráulico que Ajo mueve */}
        <line x1={-48} y1={28} x2={-58 + palanca * 0.5} y2={-22} stroke="#0b0d17" strokeWidth={8} strokeLinecap="round" />
        <circle cx={-58 + palanca * 0.5} cy={-24} r={10} fill="#e63946" stroke="#0b0d17" strokeWidth={3} />
        <line x1={-24} y1={28} x2={-30 - palanca * 0.4} y2={-18} stroke="#0b0d17" strokeWidth={8} strokeLinecap="round" />
        <circle cx={-30 - palanca * 0.4} cy={-20} r={10} fill="#5fe0d0" stroke="#0b0d17" strokeWidth={3} />
        {/* Chasis amarillo inferior (tapa la cintura de Ajo para que parezca sentado) */}
        <rect x={-105} y={16} width={265} height={58} rx={18} fill="#f4c430" stroke="#0b0d17" strokeWidth={8} />
        <rect x={-72} y={32} width={156} height={26} rx={8} fill="#0b0d17" />
        <text x={6} y={51} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={18}>
          HIDRÁULICA
        </text>
        {/* Orugas negras con ruedas amarillas */}
        <rect x={-122} y={70} width={286} height={52} rx={26} fill="#1f2937" stroke="#0b0d17" strokeWidth={8} />
        {[-88, -32, 24, 80, 130].map((wx) => (
          <circle key={wx} cx={wx} cy={96} r={14} fill="#f4c430" stroke="#0b0d17" strokeWidth={4} />
        ))}
      </g>
    </svg>
  );
};
