import type React from 'react';
import {Interactive} from 'remotion';

// Dibujos dinámicos del Short 016: papelera animada con rayos X en escena 1, biblioteca/índice con sello golpeando
// en escena 2, y comparativa disco duro girando vs chip SSD con escáner láser TRIM en escena 3.

export const FondoMemoria: React.FC<{fase: number}> = ({fase}) => (
  <Interactive.Div name="Fondo memoria" style={{position: 'absolute', inset: 0}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <radialGradient id="bg016d" cx="50%" cy="38%" r="68%">
          <stop offset="0%" stopColor="#1e2452" />
          <stop offset="100%" stopColor="#0b0d17" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#bg016d)" />
      {Array.from({length: 6}, (_, r) =>
        Array.from({length: 6}, (_, c) => (
          <text
            key={`${r}-${c}`}
            x={100 + c * 175}
            y={220 + r * 260 + Math.sin(fase + r + c) * 14}
            fill="#7b61ff"
            fontFamily="Nunito"
            fontWeight={800}
            fontSize={28}
            opacity={0.09 + 0.05 * Math.sin(fase + r + c)}
          >
            {(r + c) % 2 === 0 ? '01' : '10'}
          </text>
        )),
      )}
    </svg>
  </Interactive.Div>
);

// Escena 1: papelera que se abre, traga FOTO.JPG, vibra al vaciar y revela con rayos X que sigue intacta atrás.
export const EscenaPapeleraRayosX: React.FC<{
  opacidad: number;
  caidaFoto: number; // 0..1
  rayosX: number; // 0..1
  fase: number;
}> = ({opacidad, caidaFoto, rayosX, fase}) => {
  if (opacidad <= 0.01) return null;
  const angTapa = caidaFoto < 0.7 ? -Math.sin(caidaFoto * Math.PI) * 38 : 0;
  const yFoto = 420 + caidaFoto * 210;
  const opFotoCae = caidaFoto < 0.78 ? 1 : Math.max(0, 1 - (caidaFoto - 0.78) / 0.18);

  return (
    <Interactive.Div name="Papelera rayos X" style={{position: 'absolute', inset: 0, opacity: opacidad}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        {/* Foto cayendo hacia la papelera */}
        {opFotoCae > 0.01 ? (
          <g transform={`translate(350, ${yFoto}) rotate(${caidaFoto * 18}) scale(${1 - caidaFoto * 0.25})`} opacity={opFotoCae}>
            <rect x={-95} y={-68} width={190} height={136} rx={18} fill="#2a9d8f" stroke="#fff4d2" strokeWidth={6} />
            <circle cx={-38} cy={-24} r={18} fill="#f4c430" />
            <path d="M -82 54 L -20 -6 L 24 32 L 50 10 L 84 54 Z" fill="#1b2449" />
            <text x={0} y={-82} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={30}>
              FOTO.JPG
            </text>
          </g>
        ) : null}

        {/* Papelera a la izquierda */}
        <g transform="translate(350, 695)">
          <g transform={`translate(-105, -108) rotate(${angTapa})`}>
            <rect x={0} y={-22} width={210} height={28} rx={12} fill="#e63946" stroke="#0b0d17" strokeWidth={6} />
            <rect x={72} y={-44} width={66} height={24} rx={8} fill="#e63946" stroke="#0b0d17" strokeWidth={6} />
          </g>
          <path d="M -92 -94 L 92 -94 L 74 128 L -74 128 Z" fill="#2b3160" stroke="#e63946" strokeWidth={7} />
          {[-38, 0, 38].map((lx) => (
            <line key={lx} x1={lx} y1={-60} x2={lx * 0.85} y2={96} stroke="#5fe0d0" strokeWidth={6} strokeLinecap="round" opacity={0.45} />
          ))}
          <text x={0} y={175} textAnchor="middle" fill="#e63946" fontFamily="Fredoka" fontWeight={700} fontSize={32}>
            PAPELERA VACÍA
          </text>
        </g>

        {/* Bóveda de memoria detrás revelada con rayos X */}
        <g transform="translate(760, 680)" opacity={0.35 + rayosX * 0.65}>
          <rect x={-165} y={-155} width={330} height={310} rx={34} fill="#121833" stroke="#f4c430" strokeWidth={6} strokeDasharray="14 10" />
          <text x={0} y={-105} textAnchor="middle" fill="#5fe0d0" fontFamily="Nunito" fontWeight={900} fontSize={26}>
            EN TU MEMORIA:
          </text>
          {/* Foto intacta brillando */}
          <g transform={`scale(${0.92 + 0.06 * Math.sin(fase * 2)})`}>
            <rect x={-95} y={-68} width={190} height={136} rx={18} fill="#2a9d8f" stroke="#f4c430" strokeWidth={6} />
            <circle cx={-38} cy={-24} r={18} fill="#f4c430" />
            <path d="M -82 54 L -20 -6 L 24 32 L 50 10 L 84 54 Z" fill="#1b2449" />
          </g>
          <rect x={-120} y={92} width={240} height={50} rx={14} fill="#f4c430" />
          <text x={0} y={126} textAnchor="middle" fill="#0b0d17" fontFamily="Fredoka" fontWeight={700} fontSize={28}>
            ¡DATOS INTACTOS!
          </text>
        </g>

        {/* Flecha de rayos X */}
        <path d="M 480 680 L 575 680" stroke="#5fe0d0" strokeWidth={8} strokeDasharray="12 10" opacity={0.4 + rayosX * 0.6} />
      </svg>
    </Interactive.Div>
  );
};

// Escena 2: Biblioteca con índice + sello rojo LIBRE golpeando y bloque B3 iluminado.
export const BibliotecaMemoria: React.FC<{
  opacidad: number;
  tachado: number;
  sello: number; // 0..1 golpe de sello LIBRE
  fase: number;
}> = ({opacidad, tachado, sello, fase}) => {
  if (opacidad <= 0.01) return null;
  const b3Libre = tachado > 0.5;
  return (
    <Interactive.Div name="Biblioteca de memoria" style={{position: 'absolute', inset: 0, opacity: opacidad}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        {/* Panel izquierdo: ÍNDICE */}
        <rect x={64} y={355} width={430} height={555} rx={34} fill="#121833" stroke="#3c4785" strokeWidth={5} />
        <rect x={124} y={326} width={310} height={54} rx={16} fill="#2b3160" stroke="#f4c430" strokeWidth={3} />
        <text x={279} y={364} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={32}>
          ÍNDICE
        </text>

        {[
          {y: 450, txt: 'NOTAS.TXT', pos: 'B1', esFoto: false},
          {y: 550, txt: 'MUSICA.MP3', pos: 'B2', esFoto: false},
          {y: 650, txt: 'FOTO.JPG', pos: 'B3', esFoto: true},
          {y: 750, txt: 'VIDEO.MP4', pos: 'B4', esFoto: false},
        ].map((f) => (
          <g key={f.pos}>
            <rect
              x={92}
              y={f.y - 34}
              width={374}
              height={70}
              rx={16}
              fill={f.esFoto ? 'rgba(244,196,48,0.14)' : 'rgba(43,49,96,0.4)'}
              stroke={f.esFoto ? (tachado > 0.4 ? '#e63946' : '#f4c430') : '#2b3160'}
              strokeWidth={3}
            />
            <text x={112} y={f.y + 10} fill="#fff4d2" fontFamily="Nunito" fontWeight={800} fontSize={26} opacity={f.esFoto ? 1 - tachado * 0.55 : 0.9}>
              {f.txt}
            </text>
            <text x={442} y={f.y + 10} textAnchor="end" fill={f.esFoto && tachado > 0.6 ? '#e63946' : '#5fe0d0'} fontFamily="Fredoka" fontWeight={700} fontSize={28}>
              {f.esFoto && tachado > 0.6 ? 'LIBRE' : f.pos}
            </text>
            {f.esFoto && tachado > 0.01 ? (
              <line x1={106} y1={f.y + 2} x2={106 + 220 * tachado} y2={f.y + 2} stroke="#e63946" strokeWidth={7} strokeLinecap="round" />
            ) : null}
          </g>
        ))}

        {/* Sello rojo que cae sobre el índice */}
        {sello > 0.05 ? (
          <g transform={`translate(279, 855) scale(${1.5 - sello * 0.5}) rotate(-6)`} opacity={sello}>
            <rect x={-165} y={-32} width={330} height={64} rx={16} fill="#e63946" stroke="#fff4d2" strokeWidth={4} />
            <text x={0} y={11} textAnchor="middle" fill="#fff4d2" fontFamily="Fredoka" fontWeight={700} fontSize={30}>
              MARCADO "LIBRE"
            </text>
          </g>
        ) : null}

        {/* Panel derecho: ESTANTES */}
        <rect x={530} y={355} width={486} height={555} rx={34} fill="#121833" stroke="#3c4785" strokeWidth={5} />
        <rect x={595} y={326} width={356} height={54} rx={16} fill="#2b3160" stroke="#5fe0d0" strokeWidth={3} />
        <text x={773} y={364} textAnchor="middle" fill="#5fe0d0" fontFamily="Fredoka" fontWeight={700} fontSize={32}>
          ESTANTES (DATOS)
        </text>

        {[
          {x: 562, y: 416, id: 'B1', sub: 'NOTAS'},
          {x: 786, y: 416, id: 'B2', sub: 'MUSICA'},
          {x: 786, y: 646, id: 'B4', sub: 'VIDEO'},
        ].map((b) => (
          <g key={b.id} transform={`translate(${b.x}, ${b.y})`}>
            <rect width={198} height={198} rx={24} fill="#1b2449" stroke="#3c4785" strokeWidth={4} />
            <text x={99} y={76} textAnchor="middle" fill="#9aa8d6" fontFamily="Fredoka" fontWeight={700} fontSize={38}>
              {b.id}
            </text>
            <text x={99} y={128} textAnchor="middle" fill="#fff4d2" fontFamily="Nunito" fontWeight={800} fontSize={24} opacity={0.8}>
              {b.sub}
            </text>
          </g>
        ))}

        {/* Bloque B3 con foco dorado */}
        <g transform="translate(562, 646)">
          <rect
            width={198}
            height={198}
            rx={24}
            fill="#28224a"
            stroke="#f4c430"
            strokeWidth={6}
            strokeDasharray={b3Libre ? '12 8' : undefined}
          />
          <text x={99} y={48} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={32}>
            B3
          </text>
          <rect x={38} y={64} width={122} height={84} rx={12} fill="#2a9d8f" stroke="#fff4d2" strokeWidth={3} />
          <circle cx={72} cy={94} r={12} fill="#f4c430" />
          <path d="M 44 142 L 84 104 L 112 128 L 130 114 L 154 142 Z" fill="#1b2449" />
          <text x={99} y={180} textAnchor="middle" fill="#f4c430" fontFamily="Nunito" fontWeight={900} fontSize={20}>
            {b3Libre ? '¡SIGUE AHÍ!' : 'FOTO.JPG'}
          </text>
        </g>

        <path d="M 472 650 L 552 738" fill="none" stroke={tachado > 0.5 ? '#e63946' : '#f4c430'} strokeWidth={6} strokeDasharray="10 10" opacity={0.7 + 0.25 * Math.sin(fase)} />
      </svg>
    </Interactive.Div>
  );
};

// Escena 3: Duelo visual Disco Clásico girando (sobrescrito) vs Chip SSD moderno con escáner láser TRIM.
export const HardwareDiscoVsTrim: React.FC<{
  opacidad: number;
  sobrescrito: number; // 0..1
  barridoTrim: number; // 0..1
  focoTrim: number; // 0 = foco en HDD, 1 = foco en SSD TRIM
  fase: number;
}> = ({opacidad, sobrescrito, barridoTrim, focoTrim, fase}) => {
  if (opacidad <= 0.01) return null;
  const limpio = barridoTrim > 0.65;
  return (
    <Interactive.Div name="HDD vs SSD TRIM" style={{position: 'absolute', inset: 0, opacity: opacidad}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        {/* Izquierda: DISCO CLÁSICO (plato girando + bloque cayendo encima) */}
        <g opacity={1 - focoTrim * 0.45}>
          <rect x={68} y={365} width={452} height={530} rx={36} fill="#131a34" stroke={focoTrim < 0.5 ? '#7b61ff' : '#2b3160'} strokeWidth={5} />
          <text x={294} y={428} textAnchor="middle" fill="#fff4d2" fontFamily="Fredoka" fontWeight={700} fontSize={36}>
            DISCO CLÁSICO
          </text>
          {/* Plato metálico giratorio */}
          <g transform={`translate(294, 625) rotate(${(fase * 180) / Math.PI})`}>
            <circle r={135} fill="#1f2950" stroke="#7b61ff" strokeWidth={7} />
            <circle r={96} fill="none" stroke="#5fe0d0" strokeWidth={3} strokeDasharray="24 18" opacity={0.5} />
            <circle r={34} fill="#0b0d17" stroke="#fff4d2" strokeWidth={5} />
          </g>
          {/* Brazo mecánico lector */}
          <line x1={140} y1={760} x2={275} y2={645} stroke="#f4c430" strokeWidth={12} strokeLinecap="round" />
          <circle cx={140} cy={760} r={16} fill="#f4c430" />
          {/* Bloque APP.DAT cayendo encima de FOTO */}
          <g transform={`translate(294, ${550 + sobrescrito * 75})`} opacity={0.3 + sobrescrito * 0.7}>
            <rect x={-90} y={-40} width={180} height={80} rx={16} fill={sobrescrito > 0.5 ? '#7b61ff' : '#2a9d8f'} stroke="#fff4d2" strokeWidth={4} />
            <text x={0} y={8} textAnchor="middle" fill="#fff4d2" fontFamily="Fredoka" fontWeight={700} fontSize={28}>
              {sobrescrito > 0.5 ? 'APP.DAT' : 'FOTO.JPG'}
            </text>
          </g>
          <rect x={124} y={806} width={340} height={58} rx={16} fill="#2b3160" stroke="#7b61ff" strokeWidth={3} />
          <text x={294} y={845} textAnchor="middle" fill="#fff4d2" fontFamily="Nunito" fontWeight={900} fontSize={26}>
            {sobrescrito > 0.5 ? 'TAPADO POR OTRO' : 'INTACTO HASTA TAPAR'}
          </text>
        </g>

        {/* Derecha: CELULAR / SSD MODERNO con láser TRIM */}
        <g opacity={0.55 + focoTrim * 0.45}>
          <rect x={560} y={365} width={452} height={530} rx={36} fill="#131a34" stroke={focoTrim >= 0.5 ? '#5fe0d0' : '#2b3160'} strokeWidth={5} />
          <text x={786} y={428} textAnchor="middle" fill="#5fe0d0" fontFamily="Fredoka" fontWeight={700} fontSize={36}>
            SSD / CELULAR
          </text>

          {/* Chip NAND con pines */}
          <g transform="translate(656, 488)">
            <rect width={260} height={260} rx={26} fill="#0e162e" stroke="#5fe0d0" strokeWidth={6} />
            {[40, 95, 150, 205].map((p) => (
              <g key={`pin-${p}`}>
                <rect x={-22} y={p} width={22} height={14} rx={4} fill="#f4c430" />
                <rect x={260} y={p} width={22} height={14} rx={4} fill="#f4c430" />
              </g>
            ))}
            {/* Celdas del chip */}
            {[0, 1].map((r) =>
              [0, 1].map((c) => {
                const esB3 = r === 1 && c === 0;
                return (
                  <g key={`cel-${r}-${c}`} transform={`translate(${24 + c * 112}, ${24 + r * 112})`}>
                    <rect width={96} height={96} rx={14} fill={esB3 && limpio ? '#0b1c26' : '#1d2750'} stroke={esB3 ? '#5fe0d0' : '#3c4785'} strokeWidth={3} />
                    <text x={48} y={56} textAnchor="middle" fill={esB3 && limpio ? '#5fe0d0' : '#fff4d2'} fontFamily="Fredoka" fontWeight={700} fontSize={26}>
                      {esB3 ? (limpio ? '0000' : 'FOTO') : '1011'}
                    </text>
                  </g>
                );
              }),
            )}
            {/* Escáner láser TRIM */}
            {barridoTrim > 0.02 && barridoTrim < 0.96 ? (
              <rect x={8} y={10 + barridoTrim * 224} width={244} height={22} rx={11} fill="#5fe0d0" opacity={0.9} />
            ) : null}
          </g>

          <rect x={616} y={806} width={340} height={58} rx={16} fill={limpio ? '#2a9d8f' : '#1b2449'} stroke="#5fe0d0" strokeWidth={3} />
          <text x={786} y={845} textAnchor="middle" fill="#fff4d2" fontFamily="Nunito" fontWeight={900} fontSize={26}>
            {limpio ? '✓ TRIM LO LIMPIA' : 'AVISO TRIM'}
          </text>
        </g>
      </svg>
    </Interactive.Div>
  );
};
