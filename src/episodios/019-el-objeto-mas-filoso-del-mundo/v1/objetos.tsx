import type React from 'react';

// Dibujos a pantalla completa del Short 019: Escalera de filos (cuchillo -> afeitar -> obsidiana 3 nm -> 1 átomo de tungsteno)
// + Accesorios y acciones de Ajo para CADA etapa:
//   0: Gorro de chef + cuchillo picando tomate en tabla de madera
//   1: Espuma de afeitar en las mejillas + cuchilla de afeitar afeitándose
//   2: Gorro quirúrgico con espejo frontal + bisturí de obsidiana volcánica
//   3: Gafas de laboratorio + pinzas sosteniendo la aguja de tungsteno brillante
// Color dominante propio: Turquesa profundo (#0c2f36) + Menta neón (#5fe0d0).

export const FilosExterior: React.FC<{etapa: number; zoomTexto: string; fase: number}> = ({etapa, zoomTexto, fase}) => {
  const colorHoja = etapa === 2 ? '#5b21b6' : etapa === 3 ? '#f4c430' : '#cbd5e1';
  const bordeHoja = etapa === 2 ? '#c4b5fd' : etapa === 3 ? '#fff4d2' : '#ffffff';
  const tituloObjeto =
    etapa === 0 ? 'CUCHILLO DE COCINA' : etapa === 1 ? 'HOJA DE AFEITAR' : etapa === 2 ? 'OBSIDIANA · 3 nm' : 'AGUJA DE TUNGSTENO';

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <radialGradient id="bg019ext" cx="50%" cy="38%" r="68%">
          <stop offset="0%" stopColor="#12454e" />
          <stop offset="100%" stopColor="#071318" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#bg019ext)" />

      {/* Regla de zoom continuo arriba del objeto */}
      <g transform="translate(540, 268)">
        <rect x={-340} y={-32} width={680} height={62} rx={20} fill="#071318" stroke="#5fe0d0" strokeWidth={4} />
        <text x={0} y={10} textAnchor="middle" fill="#5fe0d0" fontFamily="Fredoka" fontWeight={700} fontSize={30}>
          {tituloObjeto} · {zoomTexto}
        </text>
      </g>

      {/* Silueta gigante del filo ocupando la pantalla */}
      <g transform={`translate(540, 680) rotate(${Math.sin(fase) * 2})`}>
        {etapa < 3 ? (
          <>
            <path d="M -430 -85 L 280 -85 C 390 -85 450 20 450 85 L -430 85 Z" fill={colorHoja} stroke="#0b0d17" strokeWidth={10} />
            <line x1={-420} y1={72} x2={435} y2={72} stroke={bordeHoja} strokeWidth={10} opacity={0.9} />
            <rect x={-520} y={-95} width={130} height={190} rx={22} fill="#1e293b" stroke="#0b0d17" strokeWidth={8} />
          </>
        ) : (
          <>
            <polygon points="-440,-145 250,-8 250,8 -440,145" fill="#94a3b8" stroke="#0b0d17" strokeWidth={8} />
            <circle cx={256} cy={0} r={22 + Math.sin(fase * 3) * 6} fill="#f4c430" opacity={0.35} />
            <circle cx={256} cy={0} r={10} fill="#f4c430" />
          </>
        )}
      </g>
    </svg>
  );
};

export const FilosInteriorMicroscopio: React.FC<{etapa: number; fase: number}> = ({etapa, fase}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920">
    <rect width={1080} height={1920} fill="#06121b" />
    <g stroke="#5fe0d0" strokeWidth={1.5} opacity={0.2}>
      {Array.from({length: 14}, (_, i) => (
        <line key={`v-${i}`} x1={i * 80} y1={0} x2={i * 80} y2={1920} />
      ))}
      {Array.from({length: 24}, (_, j) => (
        <line key={`h-${j}`} x1={0} y1={j * 80} x2={1080} y2={j * 80} />
      ))}
    </g>

    {etapa === 0 ? (
      <g transform="translate(540, 680)">
        <path
          d="M -300 -180 L 300 -180 L 300 40 L 245 10 L 195 75 L 140 18 L 85 95 L 30 12 L -25 88 L -85 15 L -145 82 L -200 20 L -255 72 L -300 35 Z"
          fill="#94a3b8"
          stroke="#e63946"
          strokeWidth={8}
        />
        <text x={0} y={148} textAnchor="middle" fill="#e63946" fontFamily="Fredoka" fontWeight={700} fontSize={36}>
          SIERRA MELLADA
        </text>
      </g>
    ) : null}

    {etapa === 1 ? (
      <g transform="translate(540, 680)">
        <path
          d="M -300 -180 L 300 -180 L 300 48 L 240 34 L 180 56 L 120 36 L 60 54 L 0 38 L -60 56 L -120 36 L -180 52 L -240 38 L -300 50 Z"
          fill="#cbd5e1"
          stroke="#f4c430"
          strokeWidth={6}
        />
        <text x={0} y={145} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={36}>
          ~300 NANÓMETROS
        </text>
      </g>
    ) : null}

    {etapa === 2 ? (
      <g transform="translate(540, 680)">
        <polygon points="-300,-180 300,-180 300,60 -300,60" fill="#4c1d95" stroke="#a78bfa" strokeWidth={6} />
        <line x1={-300} y1={60} x2={300} y2={60} stroke="#5fe0d0" strokeWidth={8} />
        <text x={0} y={145} textAnchor="middle" fill="#5fe0d0" fontFamily="Fredoka" fontWeight={700} fontSize={38}>
          3 nm · VIDRIO PURO
        </text>
      </g>
    ) : null}

    {etapa === 3 ? (
      <g transform="translate(540, 680)">
        {[
          {y: -140, n: 5},
          {y: -78, n: 4},
          {y: -16, n: 3},
          {y: 46, n: 2},
        ].map((fila) =>
          Array.from({length: fila.n}, (_, k) => {
            const x = (k - (fila.n - 1) / 2) * 68;
            return <circle key={`${fila.y}-${k}`} cx={x} cy={fila.y} r={30} fill="#334155" stroke="#5fe0d0" strokeWidth={5} />;
          }),
        )}
        <circle cx={0} cy={108} r={42 + Math.sin(fase * 3) * 8} fill="#f4c430" opacity={0.28} />
        <circle cx={0} cy={108} r={32} fill="#f4c430" stroke="#fff4d2" strokeWidth={6} />
        <text x={0} y={182} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={38}>
          ★ 1 SOLO ÁTOMO ★
        </text>
      </g>
    ) : null}
  </svg>
);

// Tabla de madera con tomate y cuchillo de cocina animado en la mano de Ajo (Etapa 0).
export const CocinaDeAjo: React.FC<{fase: number; opacidad: number}> = ({fase, opacidad}) => {
  if (opacidad < 0.02) return null;
  const corte = Math.sin(fase * 7);
  const angCuchillo = -22 + corte * 20;
  const yCuchillo = corte * 10;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: opacidad}}>
      <g transform="translate(465, 1218)">
        <ellipse cx={0} cy={18} rx={165} ry={22} fill="#0b0d17" opacity={0.45} />
        <rect x={-158} y={-22} width={316} height={42} rx={16} fill="#c08457" stroke="#0b0d17" strokeWidth={7} />
        <rect x={-142} y={-12} width={284} height={14} rx={7} fill="#d9a06c" opacity={0.55} />
        <circle cx={-12} cy={-38} r={34} fill="#e63946" stroke="#0b0d17" strokeWidth={6} />
        <circle cx={-24} cy={-48} r={8} fill="#ffffff" opacity={0.35} />
        <path d="M -12 -72 L -20 -82 M -12 -72 L -2 -82 M -12 -72 L -12 -85" stroke="#2a9d8f" strokeWidth={5} strokeLinecap="round" />
        <ellipse cx={58 + (corte > 0.3 ? 6 : 0)} cy={-24 - Math.max(0, corte) * 8} rx={18} ry={10} fill="#e63946" stroke="#0b0d17" strokeWidth={5} />
        <ellipse cx={96} cy={-22} rx={16} ry={9} fill="#e63946" stroke="#0b0d17" strokeWidth={5} />
      </g>

      <g transform={`translate(292, ${(1158 + yCuchillo).toFixed(1)}) rotate(${angCuchillo.toFixed(1)})`}>
        <rect x={-48} y={-14} width={78} height={28} rx={10} fill="#1e293b" stroke="#0b0d17" strokeWidth={6} />
        <circle cx={-26} cy={0} r={4} fill="#cbd5e1" />
        <circle cx={0} cy={0} r={4} fill="#cbd5e1" />
        <circle cx={-10} cy={2} r={17} fill="#f6a5c0" stroke="#0b0d17" strokeWidth={4} />
        <path d="M 30 -16 L 195 -16 C 218 -16 235 6 232 24 L 30 24 Z" fill="#e2e8f0" stroke="#0b0d17" strokeWidth={6} strokeLinejoin="round" />
        <line x1={38} y1={16} x2={220} y2={16} stroke="#ffffff" strokeWidth={5} />
      </g>
    </svg>
  );
};

// Utilería y vestuario de Ajo en el lienzo 360×520 (mismo `style` y `voltear` que Ajo) para las etapas 1, 2 y 3:
//   etapa 1: afeitándose (espuma en mejillas + maquinilla de afeitar subiendo y bajando)
//   etapa 2: cirujano (gorro quirúrgico + espejo frontal + bisturí de obsidiana)
//   etapa 3: científico atómico (gafas de laboratorio + pinzas con aguja de tungsteno brillante)
export const AccionAjoFilos: React.FC<{
  etapa: number;
  enCierre: boolean;
  voltear: boolean;
  fase: number;
  style?: React.CSSProperties;
}> = ({etapa, enCierre, voltear, fase, style}) => {
  if (enCierre || etapa === 0) return null;
  const pasoAfeite = Math.sin(fase * 6);
  const brilloObs = 0.65 + 0.35 * Math.sin(fase * 4);
  return (
    <svg width={360} height={520} viewBox="0 0 360 520" style={{position: 'absolute', overflow: 'visible', pointerEvents: 'none', ...style}}>
      <g transform={voltear ? 'translate(360 0) scale(-1 1)' : undefined}>
        {/* ETAPA 1: Ajo afeitándose con espuma blanca y cuchilla de afeitar */}
        {etapa === 1 ? (
          <g>
            {/* Espuma blanca mullida en las mejillas y mentón */}
            <circle cx={116} cy={266} r={22} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={3} />
            <circle cx={142} cy={284} r={24} fill="#ffffff" stroke="#cbd5e1" strokeWidth={3} />
            <circle cx={180} cy={292} r={25} fill="#ffffff" stroke="#cbd5e1" strokeWidth={3} />
            <circle cx={218} cy={284} r={24} fill="#ffffff" stroke="#cbd5e1" strokeWidth={3} />
            <circle cx={244} cy={266} r={22} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={3} />
            {/* Burbujitas de jabón flotando */}
            <circle cx={275} cy={225 + pasoAfeite * 8} r={9} fill="#e0f2fe" stroke="#ffffff" strokeWidth={3} opacity={0.85} />
            <circle cx={298} cy={195 - pasoAfeite * 6} r={6} fill="#e0f2fe" stroke="#ffffff" strokeWidth={2} opacity={0.75} />
            {/* Brazo y maquinilla de afeitar deslizándose por la mejilla */}
            <g transform={`translate(244, ${(275 + pasoAfeite * 22).toFixed(1)}) rotate(${(-18 + pasoAfeite * 12).toFixed(1)})`}>
              {/* Cabezal T metálico con cuchilla */}
              <rect x={-34} y={-22} width={68} height={22} rx={6} fill="#cbd5e1" stroke="#0b0d17" strokeWidth={5} />
              <line x1={-28} y1={-11} x2={28} y2={-11} stroke="#f4c430" strokeWidth={4} />
              {/* Mango de la maquinilla */}
              <rect x={-9} y={0} width={18} height={78} rx={9} fill="#2a9d8f" stroke="#0b0d17" strokeWidth={5} />
              {/* Mano rosada de Ajo sosteniendo el mango */}
              <circle cx={0} cy={52} r={17} fill="#f6a5c0" stroke="#0b0d17" strokeWidth={4} />
            </g>
          </g>
        ) : null}

        {/* ETAPA 2: Ajo cirujano con gorro quirúrgico, espejo frontal y bisturí de obsidiana */}
        {etapa === 2 ? (
          <g>
            {/* Gorro quirúrgico turquesa */}
            <path d="M 104 176 Q 112 96 180 92 Q 248 96 256 176 Z" fill="#2a9d8f" stroke="#0b0d17" strokeWidth={5} />
            <rect x={98} y={160} width={164} height={26} rx={12} fill="#1f7a6f" stroke="#0b0d17" strokeWidth={4} />
            {/* Espejo frontal de médico */}
            <circle cx={180} cy={166} r={22} fill="#e2e8f0" stroke="#0b0d17" strokeWidth={5} />
            <circle cx={180} cy={166} r={12} fill="#5fe0d0" opacity={0.85} />
            <circle cx={175} cy={161} r={4} fill="#ffffff" />
            {/* Bisturí quirúrgico de obsidiana volcánica en la mano derecha */}
            <g transform={`translate(285, ${(350 + Math.sin(fase * 4) * 10).toFixed(1)}) rotate(${(-32 + Math.sin(fase * 4) * 8).toFixed(1)})`}>
              <rect x={-10} y={-20} width={20} height={95} rx={8} fill="#cbd5e1" stroke="#0b0d17" strokeWidth={5} />
              {/* Hoja violeta volcánica brillante */}
              <path d="M -8 -20 L 8 -20 L 4 -95 L -14 -45 Z" fill="#6d28d9" stroke="#5fe0d0" strokeWidth={4} />
              <circle cx={-2} cy={-85} r={12} fill="#5fe0d0" opacity={brilloObs * 0.45} />
              <circle cx={0} cy={46} r={17} fill="#f6a5c0" stroke="#0b0d17" strokeWidth={4} />
            </g>
          </g>
        ) : null}

        {/* ETAPA 3: Ajo científico atómico con gafas de laboratorio sosteniendo la aguja de tungsteno */}
        {etapa === 3 ? (
          <g>
            {/* Gafas de laboratorio en la frente */}
            <rect x={100} y={142} width={160} height={18} rx={9} fill="#1e293b" />
            <circle cx={142} cy={152} r={28} fill="#38bdf8" fillOpacity={0.38} stroke="#f4c430" strokeWidth={7} />
            <circle cx={218} cy={152} r={28} fill="#38bdf8" fillOpacity={0.38} stroke="#f4c430" strokeWidth={7} />
            <line x1={170} y1={152} x2={190} y2={152} stroke="#f4c430" strokeWidth={7} />
            {/* Pinzas de precisión + aguja de tungsteno con punta dorada atómica */}
            <g transform={`translate(295, ${(320 + Math.sin(fase * 4) * 8).toFixed(1)}) rotate(-42)`}>
              <path d="M -6 55 L -12 -15 L -2 -85 M 6 55 L 12 -15 L 2 -85" fill="none" stroke="#94a3b8" strokeWidth={7} strokeLinecap="round" />
              <polygon points="-7,-75 7,-75 0,-138" fill="#f4c430" stroke="#0b0d17" strokeWidth={3} />
              <circle cx={0} cy={-140} r={18 + Math.sin(fase * 5) * 5} fill="#f4c430" opacity={0.42} />
              <circle cx={0} cy={-140} r={8} fill="#fff4d2" />
              <circle cx={0} cy={40} r={17} fill="#f6a5c0" stroke="#0b0d17" strokeWidth={4} />
            </g>
          </g>
        ) : null}
      </g>
    </svg>
  );
};
