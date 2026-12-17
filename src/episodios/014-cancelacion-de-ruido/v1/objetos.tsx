import type React from 'react';
import {Interactive} from 'remotion';

// Dibujos dinámicos del Short 014: avión con ondas de ruido en escena 1, corte del auricular con chip DSP
// invirtiendo la onda 180° en vivo, colisión de ondas con destello dorado y comparativa motor vs espuma con voces.

function caminoSeno({
  xInicio,
  ancho,
  yCentro,
  amplitud,
  ciclos,
  fase,
  pasos = 90,
}: {
  xInicio: number;
  ancho: number;
  yCentro: number;
  amplitud: number;
  ciclos: number;
  fase: number;
  pasos?: number;
}): string {
  const puntos: string[] = [];
  for (let i = 0; i <= pasos; i++) {
    const u = i / pasos;
    const x = xInicio + u * ancho;
    const y = yCentro - Math.sin(u * ciclos * Math.PI * 2 - fase) * amplitud;
    puntos.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return puntos.join(' ');
}

export const FondoSonido: React.FC<{fase: number}> = ({fase}) => (
  <Interactive.Div name="Fondo sonido" style={{position: 'absolute', inset: 0}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <radialGradient id="bg014d" cx="50%" cy="38%" r="68%">
          <stop offset="0%" stopColor="#212554" />
          <stop offset="100%" stopColor="#0b0d17" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#bg014d)" />
      {[190, 330, 470, 610].map((r, i) => (
        <circle
          key={r}
          cx={540}
          cy={650}
          r={r + Math.sin(fase + i) * 14}
          fill="none"
          stroke="#7b61ff"
          strokeWidth={2.5}
          opacity={0.14}
        />
      ))}
    </svg>
  </Interactive.Div>
);

// Escena 1: avión vibrando en el cielo nocturno disparando ondas de presión hacia un auricular gigante.
export const EscenaAvionRuido: React.FC<{opacidad: number; fase: number; mostrarMasSonido: number}> = ({
  opacidad,
  fase,
  mostrarMasSonido,
}) => {
  if (opacidad <= 0.01) return null;
  const vibY = Math.sin(fase * 3) * 6;
  return (
    <Interactive.Div name="Avión y ondas de ruido" style={{position: 'absolute', inset: 0, opacity: opacidad}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        {/* Nubes moviéndose en bucle */}
        {[0, 1, 2].map((i) => {
          const cx = ((1220 - ((fase / (Math.PI * 2)) * 2 * 1300 + i * 440)) % 1300 + 1300) % 1300 - 110;
          const cy = 390 + i * 160;
          return (
            <g key={`nub-${i}`} transform={`translate(${cx}, ${cy})`} opacity={0.18}>
              <rect x={-90} y={-22} width={180} height={44} rx={22} fill="#fff4d2" />
              <circle cx={-35} cy={-20} r={28} fill="#fff4d2" />
              <circle cx={25} cy={-26} r={34} fill="#fff4d2" />
            </g>
          );
        })}

        {/* Avión a la izquierda */}
        <g transform={`translate(275, ${595 + vibY})`}>
          {/* Fuselaje */}
          <path d="M -165 0 C -150 -36, 95 -40, 165 0 C 95 36, -150 36, -165 0 Z" fill="#fff4d2" stroke="#0b0d17" strokeWidth={6} />
          {/* Cola */}
          <path d="M -150 -8 L -185 -74 L -120 -74 L -95 -14 Z" fill="#e63946" stroke="#0b0d17" strokeWidth={6} />
          {/* Ala y turbina */}
          <path d="M -35 12 L -95 92 L -20 92 L 45 14 Z" fill="#c7d0ec" stroke="#0b0d17" strokeWidth={6} />
          <rect x={-25} y={32} width={68} height={32} rx={12} fill="#2b3160" stroke="#e63946" strokeWidth={5} />
          {/* Ventanillas */}
          {[-70, -30, 10, 50, 90].map((vx) => (
            <circle key={vx} cx={vx} cy={-4} r={7} fill="#2b3160" />
          ))}
        </g>

        {/* Anillos de ruido saliendo del motor */}
        {[0, 1, 2, 3].map((k) => {
          const t = ((fase / (Math.PI * 2)) * 2 + k * 0.25) % 1;
          return (
            <path
              key={`arc-${k}`}
              d={`M ${345 + t * 320} ${520 - t * 90} Q ${410 + t * 340} 620 ${345 + t * 320} ${720 + t * 90}`}
              fill="none"
              stroke="#e63946"
              strokeWidth={10 * (1 - t * 0.5)}
              strokeLinecap="round"
              opacity={(1 - t) * 0.95}
            />
          );
        })}

        {/* Auricular grande recibiendo las ondas a la derecha */}
        <g transform="translate(825, 620)">
          <path d="M -95 -20 C -95 -155, 95 -155, 95 -20" fill="none" stroke="#5fe0d0" strokeWidth={22} strokeLinecap="round" />
          <rect x={-120} y={-32} width={54} height={130} rx={24} fill="#2b3160" stroke="#5fe0d0" strokeWidth={7} />
          <rect x={66} y={-32} width={54} height={130} rx={24} fill="#2b3160" stroke="#5fe0d0" strokeWidth={7} />
          {mostrarMasSonido > 0.1 ? (
            <g opacity={mostrarMasSonido} transform="translate(0, 160)">
              <rect x={-150} y={-34} width={300} height={68} rx={20} fill="#0b0d17" stroke="#f4c430" strokeWidth={4} />
              <text x={0} y={11} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={32}>
                + MÁS SONIDO
              </text>
            </g>
          ) : null}
        </g>
      </svg>
    </Interactive.Div>
  );
};

// Escena 2 y 3a: interior del auricular con onda roja, inversión animada 0° -> 180°, flechas +1/-1 y choque dorado a cero.
export const EscenarioOndas: React.FC<{
  opacidad: number;
  fase: number;
  opInversa: number;
  giro180: number; // 0 = igual al ruido, 1 = invertida 180°
  fusion: number; // 0 = separadas, 1 = anuladas en línea recta
  opMicro: number;
  opChip: number;
}> = ({opacidad, fase, opInversa, giro180, fusion, opMicro, opChip}) => {
  if (opacidad <= 0.01) return null;
  const yCentro = 660;
  const separacion = 135 * (1 - fusion);
  const yRuido = yCentro - separacion;
  const yAnti = yCentro + separacion;
  const amp = 82 * (1 - fusion * 0.45);
  const ampSuma = 82 * (1 - fusion);
  const faseAnti = fase + giro180 * Math.PI;

  const dRuido = caminoSeno({xInicio: 95, ancho: 890, yCentro: yRuido, amplitud: amp, ciclos: 3, fase});
  const dAnti = caminoSeno({xInicio: 95, ancho: 890, yCentro: yAnti, amplitud: amp, ciclos: 3, fase: faseAnti});
  const dSuma = caminoSeno({xInicio: 95, ancho: 890, yCentro: yCentro, amplitud: ampSuma, ciclos: 3, fase});

  // Pulso viajando del MIC al CHIP
  const pulsoX = 270 + ((fase / (Math.PI * 2)) * 3 % 1) * 510;

  return (
    <Interactive.Div name="Ondas ANC" style={{position: 'absolute', inset: 0, opacity: opacidad}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <rect x={58} y={340} width={964} height={630} rx={42} fill="#11162c" stroke="#34407a" strokeWidth={5} />
        <line x1={95} y1={yCentro} x2={985} y2={yCentro} stroke="#fff4d2" strokeWidth={2} strokeDasharray="10 10" opacity={0.22} />

        {/* Cable animado MIC -> CHIP */}
        {opMicro > 0.2 && opChip > 0.2 ? (
          <g opacity={Math.min(opMicro, opChip)}>
            <line x1={265} y1={398} x2={780} y2={398} stroke="#2b3160" strokeWidth={6} />
            <circle cx={pulsoX} cy={398} r={9} fill="#f4c430" />
          </g>
        ) : null}

        {/* Onda de ruido */}
        <path d={dRuido} fill="none" stroke="#e63946" strokeWidth={11} strokeLinecap="round" opacity={1 - fusion * 0.6} />
        <text x={320} y={yRuido - 96} fill="#e63946" fontFamily="Nunito" fontWeight={900} fontSize={28} opacity={1 - fusion * 0.85}>
          RUIDO (+1)
        </text>

        {/* Onda invertida 180° */}
        {opInversa > 0.01 ? (
          <g opacity={opInversa * (1 - fusion * 0.6)}>
            <path d={dAnti} fill="none" stroke="#5fe0d0" strokeWidth={11} strokeLinecap="round" />
            <text x={110} y={yAnti + 124} fill="#5fe0d0" fontFamily="Nunito" fontWeight={900} fontSize={28} opacity={1 - fusion * 0.85}>
              ANTI-RUIDO (−1 · {Math.round(giro180 * 180)}°)
            </text>
          </g>
        ) : null}

        {/* Anillo de destello al chocar y anularse */}
        {fusion > 0.55 && fusion < 0.98 ? (
          <circle cx={540} cy={yCentro} r={(fusion - 0.55) * 600} fill="none" stroke="#f4c430" strokeWidth={8} opacity={(1 - fusion) * 2.2} />
        ) : null}

        {/* Línea plana resultante = 0 */}
        {fusion > 0.25 ? (
          <g opacity={Math.min(1, (fusion - 0.25) / 0.55)}>
            <path d={dSuma} fill="none" stroke="#f4c430" strokeWidth={12} strokeLinecap="round" />
            <rect x={225} y={yCentro - 125} width={630} height={74} rx={22} fill="#0b0d17" stroke="#f4c430" strokeWidth={4} />
            <text x={540} y={yCentro - 76} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={38}>
              +1 + (−1) = 0 · SILENCIO
            </text>
          </g>
        ) : null}

        {opMicro > 0.01 ? (
          <g opacity={opMicro} transform="translate(175, 398)">
            <rect x={-90} y={-28} width={180} height={56} rx={18} fill="#1b2449" stroke="#e63946" strokeWidth={4} />
            <circle cx={-52} cy={0} r={11 + Math.sin(fase * 3) * 3} fill="#e63946" />
            <text x={16} y={9} textAnchor="middle" fill="#fff4d2" fontFamily="Nunito" fontWeight={900} fontSize={26}>
              MIC
            </text>
          </g>
        ) : null}

        {opChip > 0.01 ? (
          <g opacity={opChip} transform="translate(885, 398)">
            <rect x={-105} y={-28} width={210} height={56} rx={18} fill="#1b2449" stroke="#5fe0d0" strokeWidth={4} />
            <text x={0} y={9} textAnchor="middle" fill="#5fe0d0" fontFamily="Fredoka" fontWeight={700} fontSize={28}>
              CHIP 180°
            </text>
          </g>
        ) : null}
      </svg>
    </Interactive.Div>
  );
};

// Escena 3b: comparativa animada (turbina girando -> onda aplanada vs globos de voz rebotando contra espuma).
export const ComparativaANC: React.FC<{opacidad: number; progreso: number; fase: number}> = ({opacidad, progreso, fase}) => {
  if (opacidad <= 0.01) return null;
  const despl = (1 - progreso) * 140;
  const dGrave = caminoSeno({xInicio: 120, ancho: 360, yCentro: 615, amplitud: 26 * (1 - Math.min(1, progreso) * 0.7), ciclos: 2, fase});
  const dAguda = caminoSeno({xInicio: 600, ancho: 360, yCentro: 615, amplitud: 38, ciclos: 9, fase: fase * 2});
  const rebote = Math.abs(Math.sin(fase * 2)) * 18;

  return (
    <Interactive.Div name="Comparativa grave vs rápido" style={{position: 'absolute', inset: 0, opacity: opacidad}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        {/* Izquierda: Motor grave */}
        <g transform={`translate(${-despl}, 0)`}>
          <rect x={75} y={370} width={445} height={420} rx={34} fill="#131c36" stroke="#2a9d8f" strokeWidth={5} />
          <text x={297} y={438} textAnchor="middle" fill="#5fe0d0" fontFamily="Fredoka" fontWeight={700} fontSize={38}>
            GRAVE Y PAREJO
          </text>
          {/* Hélice/turbina girando */}
          <g transform={`translate(297, 515) rotate(${(fase * 180) / Math.PI})`}>
            <circle r={42} fill="#1b264e" stroke="#5fe0d0" strokeWidth={4} />
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <line key={a} x1={0} y1={0} x2={Math.cos((a * Math.PI) / 180) * 34} y2={Math.sin((a * Math.PI) / 180) * 34} stroke="#fff4d2" strokeWidth={6} strokeLinecap="round" />
            ))}
            <circle r={10} fill="#f4c430" />
          </g>
          <path d={dGrave} fill="none" stroke="#5fe0d0" strokeWidth={8} strokeLinecap="round" />
          <rect x={140} y={688} width={314} height={64} rx={18} fill="#2a9d8f" />
          <text x={297} y={732} textAnchor="middle" fill="#fff4d2" fontFamily="Nunito" fontWeight={900} fontSize={32}>
            ✓ ANC LO BORRA
          </text>
        </g>

        {/* Derecha: Voces rápidas + espuma */}
        <g transform={`translate(${despl}, 0)`}>
          <rect x={560} y={370} width={445} height={420} rx={34} fill="#131c36" stroke="#f4c430" strokeWidth={5} />
          <text x={782} y={438} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={38}>
            VOCES RÁPIDAS
          </text>
          {/* Globos de diálogo rebotando */}
          <g transform={`translate(715, ${510 - rebote})`}>
            <rect x={-64} y={-26} width={128} height={48} rx={16} fill="#e63946" />
            <text x={0} y={8} textAnchor="middle" fill="#fff4d2" fontFamily="Fredoka" fontWeight={700} fontSize={26}>
              ¡HOLA!
            </text>
          </g>
          <g transform={`translate(865, ${520 - (18 - rebote)})`}>
            <rect x={-52} y={-24} width={104} height={44} rx={14} fill="#7b61ff" />
            <text x={0} y={7} textAnchor="middle" fill="#fff4d2" fontFamily="Fredoka" fontWeight={700} fontSize={24}>
              ¡EY!
            </text>
          </g>
          <path d={dAguda} fill="none" stroke="#e63946" strokeWidth={7} strokeLinecap="round" />
          <rect x={615} y={688} width={334} height={64} rx={18} fill="#2b3160" stroke="#f4c430" strokeWidth={3} />
          <text x={782} y={732} textAnchor="middle" fill="#f4c430" fontFamily="Nunito" fontWeight={900} fontSize={30}>
            ESPUMA PASIVA
          </text>
        </g>
      </svg>
    </Interactive.Div>
  );
};
