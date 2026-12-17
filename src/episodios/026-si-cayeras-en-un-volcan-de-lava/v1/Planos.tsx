import type React from 'react';
import {AbsoluteFill, Easing, interpolate, spring} from 'remotion';
import {AjoArticulado} from '../../../comun/ajo/AjoArticulado';

const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Envoltorio cinético para mover, rotar y aplicar squash & stretch a AjoArticulado desde sus pies/centro
const AjoCinetico: React.FC<{
  x: number;
  y: number;
  rot?: number;
  sx?: number;
  sy?: number;
  escala?: number;
  accion: Parameters<typeof AjoArticulado>[0]['accion'];
  expresion: Parameters<typeof AjoArticulado>[0]['expresion'];
  vestuario?: Parameters<typeof AjoArticulado>[0]['vestuario'];
  voltear?: boolean;
  fase: number;
}> = ({x, y, rot = 0, sx = 1, sy = 1, escala = 1, accion, expresion, vestuario = 'escalador', voltear = false, fase}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: 480 * escala,
      height: 600 * escala,
      transform: `rotate(${rot.toFixed(1)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`,
      transformOrigin: '50% 85%',
    }}
  >
    <AjoArticulado
      accion={accion}
      expresion={expresion}
      vestuario={vestuario}
      voltear={voltear}
      fase={fase}
      x={0}
      y={0}
      escala={escala}
    />
  </div>
);

// =================================================================================================
// PLANO 1 · "EN LAS PELÍCULAS" — Acantilado del volcán, caída parabólica, hundimiento lento y sello FALSO
// =================================================================================================
export const Plano1Pelicula: React.FC<{
  f: number;
  fase: number;
  cCae: number;
  cHunde: number;
  cImposible: number;
}> = ({f, fase, cCae, cHunde, cImposible}) => {
  // Caída desde el borde del acantilado izquierdo (x=40, y=330) en arco parabólico hacia el lago de lava (x=380, y=820)
  const pCaida = interpolate(f, [cCae - 4, cHunde - 2], [0, 1], {...fijo, easing: Easing.in(Easing.quad)});
  // Hundimiento lento de película (y sigue bajando detrás de la ola delantera de lava)
  const pHunde = interpolate(f, [cHunde, cImposible - 6], [0, 1], fijo);

  const ajoX = interpolate(pCaida, [0, 1], [35, 365], fijo);
  const ajoY =
    pCaida < 1
      ? 330 - Math.sin(pCaida * Math.PI) * 190 + pCaida * 460
      : interpolate(pHunde, [0, 1], [790, 1185], fijo);
  const ajoRot =
    pCaida > 0 && pCaida < 1
      ? interpolate(pCaida, [0, 1], [12, 235], fijo)
      : pCaida >= 1
        ? interpolate(pHunde, [0, 0.25, 1], [18, 0, -6], fijo)
        : Math.sin(fase * 2) * 8;

  // Sello rojo gigante "FALSO ✕" que golpea en cImposible - 12
  const sello = spring({frame: Math.max(0, f - (cImposible - 14)), fps: 30, config: {damping: 11, stiffness: 260}});
  const muestraSello = f >= cImposible - 14;
  const ola = Math.sin(fase * 2) * 16;

  // Manito de despedida parodia de película saliendo de la lava mientras se hunde
  const opManito = interpolate(pHunde, [0.45, 0.65, 1], [0, 1, 1], fijo);

  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #1b0908 0%, #3d110a 52%, #7a210c 100%)'}}>
      {/* Paredes rocosas del cráter volcánico en perspectiva + humo cálido */}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        {/* Silueta trasera del cráter */}
        <path d="M 0 560 L 210 470 L 420 620 L 670 500 L 920 430 L 1080 540 L 1080 1200 L 0 1200 Z" fill="#2a0d08" />
        {/* Acantilado izquierdo donde Ajo pierde el equilibrio en cuadro 0 */}
        <path d="M -20 680 L 340 705 L 405 790 L 320 940 L 270 1180 L -20 1180 Z" fill="#3a1912" stroke="#1b0908" strokeWidth={8} />
        <path d="M -20 680 L 340 705 L 300 740 L -20 725 Z" fill="#59281d" />
        {/* Acantilado derecho en segundo plano */}
        <path d="M 880 610 L 1100 560 L 1100 1220 L 820 1220 L 855 830 Z" fill="#2f120d" />
        {/* Capa trasera del lago de lava */}
        <path d={`M -20 ${1060 + ola} Q 340 ${1025 - ola} 640 ${1065 + ola} T 1100 ${1045} L 1100 1920 L -20 1920 Z`} fill="#ff7b1c" />
        {/* Líneas de velocidad durante la caída */}
        {pCaida > 0.05 && pCaida < 0.95 ? (
          <g stroke="#ffd166" strokeWidth={6} strokeLinecap="round" opacity={0.75}>
            <line x1={ajoX + 60} y1={ajoY - 90} x2={ajoX - 30} y2={ajoY - 190} />
            <line x1={ajoX + 180} y1={ajoY - 60} x2={ajoX + 90} y2={ajoY - 170} />
            <line x1={ajoX + 280} y1={ajoY - 10} x2={ajoX + 200} y2={ajoY - 120} />
          </g>
        ) : null}
      </svg>

      {/* Ajo cayendo y luego hundiéndose detrás de la capa delantera de lava */}
      <AjoCinetico
        x={ajoX}
        y={ajoY}
        rot={ajoRot}
        escala={0.86}
        accion={pCaida > 0.05 && pCaida < 1 ? 'saltar' : pCaida >= 1 ? 'nadar' : 'escalar'}
        expresion={pCaida > 0.05 ? 'asustado' : 'sorprendido'}
        fase={fase}
      />

      {/* Capa delantera de lava que tapa a Ajo al hundirse + burbujas + manito rosa despidiéndose */}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
        <path d={`M -20 ${1115 - ola} Q 300 ${1075 + ola} 590 ${1120 - ola} T 1100 ${1105} L 1100 1920 L -20 1920 Z`} fill="#e63b14" />
        <path d={`M -20 ${1185 + ola * 0.6} Q 360 ${1145 - ola} 740 ${1195 + ola} T 1100 ${1175} L 1100 1920 L -20 1920 Z`} fill="#bd270d" />
        {/* Burbujas donde se hundió */}
        {pHunde > 0.05 ? (
          <g fill="#ffd166" opacity={0.85}>
            <circle cx={530} cy={1085 - pHunde * 55} r={14} />
            <circle cx={605} cy={1095 - pHunde * 80} r={10} />
            <circle cx={475} cy={1070 - pHunde * 40} r={8} />
          </g>
        ) : null}
        {/* Manito parodia de película saliendo por encima de la lava */}
        {opManito > 0.02 ? (
          <g transform={`translate(565, ${1085 + pHunde * 22})`} opacity={opManito}>
            <rect x={-16} y={-20} width={32} height={60} rx={14} fill="#f6a5c0" stroke="#8c3a5a" strokeWidth={4} />
            <circle cx={0} cy={-26} r={24} fill="#f6a5c0" stroke="#8c3a5a" strokeWidth={4} />
            <rect x={-34} y={-44} width={22} height={16} rx={8} fill="#f6a5c0" stroke="#8c3a5a" strokeWidth={4} />
          </g>
        ) : null}
      </svg>

      {/* Marco sutil de cámara de cine ("REC ● PELÍCULA") centrado con margen seguro para el zoom */}
      {f >= 58 ? (
        <div
          style={{
            position: 'absolute',
            left: 110,
            top: 155,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '10px 24px',
            borderRadius: 14,
            backgroundColor: 'rgba(0,0,0,0.72)',
            border: '3px solid rgba(255,255,255,0.4)',
          }}
        >
          <div style={{width: 18, height: 18, borderRadius: '50%', backgroundColor: f % 20 < 10 ? '#ef4444' : '#7f1d1d'}} />
          <span style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 30, color: '#fff4d2', letterSpacing: 2}}>
            ESCENA DE PELÍCULA
          </span>
        </div>
      ) : null}

      {/* Sello gigante diagonal "FALSO" que rompe la fantasía de película */}
      {muestraSello ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              transform: `rotate(-14deg) scale(${interpolate(sello, [0, 1], [2.4, 1], fijo)})`,
              padding: '24px 66px',
              borderRadius: 28,
              border: '12px solid #ff3b30',
              backgroundColor: 'rgba(20,5,5,0.88)',
              fontFamily: 'Fredoka',
              fontWeight: 700,
              fontSize: 128,
              color: '#ff3b30',
              letterSpacing: 6,
              boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
            }}
          >
            ✕ FALSO
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// =================================================================================================
// PLANO 2 · "EN LA VIDA REAL: REBOTE DE CEMENTO" — Caída vertical rápida, squash & stretch, salpicadura y 2 rebotes
// =================================================================================================
export const Plano2Rebote: React.FC<{
  f: number;
  inicio: number;
  cRebot: number;
  cCemento: number;
  fase: number;
}> = ({f, inicio, cRebot, cCemento, fase}) => {
  const dt = f - inicio;
  const tImpacto1 = cRebot - inicio; // primer golpazo contra la lava espesa
  const tImpacto2 = Math.max(tImpacto1 + 36, cCemento - inicio); // segundo bote más chico

  let x = 230;
  let y = -320;
  let sx = 1;
  let sy = 1;
  let rot = 0;
  let hundimientoLava = 0;

  if (dt < tImpacto1) {
    // Caída en picada desde arriba (estirado verticalmente con líneas de velocidad)
    const p = interpolate(dt, [0, tImpacto1], [0, 1], {...fijo, easing: Easing.in(Easing.cubic)});
    x = interpolate(p, [0, 1], [150, 220], fijo);
    y = interpolate(p, [0, 1], [-340, 620], fijo);
    sx = 0.82;
    sy = 1.24;
    rot = interpolate(p, [0, 1], [-18, 8], fijo);
  } else if (dt < tImpacto1 + 8) {
    // SQUASH brutal al chocar contra la superficie espesa
    const p = (dt - tImpacto1) / 8;
    const aplast = Math.sin(p * Math.PI);
    x = 220;
    y = 635 + aplast * 52;
    sx = 1 + aplast * 0.44;
    sy = 1 - aplast * 0.36;
    hundimientoLava = aplast * 75;
  } else if (dt < tImpacto2) {
    // PRIMER GRAN REBOTE en arco de izquierda a derecha dando vuelta carnero
    const p = interpolate(dt, [tImpacto1 + 8, tImpacto2], [0, 1], fijo);
    x = interpolate(p, [0, 1], [220, 440], fijo);
    y = 630 - Math.sin(p * Math.PI) * 420;
    sx = 0.92;
    sy = 1.12;
    rot = interpolate(p, [0, 1], [0, 360], fijo);
  } else if (dt < tImpacto2 + 7) {
    // Segundo squash más chico
    const p = (dt - tImpacto2) / 7;
    const aplast = Math.sin(p * Math.PI);
    x = 440;
    y = 640 + aplast * 34;
    sx = 1 + aplast * 0.28;
    sy = 1 - aplast * 0.24;
    hundimientoLava = aplast * 40;
  } else {
    // Segundo bote corto aterrizando firme sobre la costra como cemento espeso
    const p = interpolate(dt, [tImpacto2 + 7, tImpacto2 + 28], [0, 1], fijo);
    x = interpolate(p, [0, 1], [440, 370], fijo);
    y = 635 - Math.sin(p * Math.PI) * 140;
    rot = interpolate(p, [0, 1], [14, 0], fijo);
  }

  // Salpicadura radial de gotas incandescentes tras impacto 1
  const pSplash = interpolate(dt, [tImpacto1, tImpacto1 + 26], [0, 1], fijo);
  const popBoing = spring({frame: Math.max(0, dt - tImpacto1 - 2), fps: 30, config: {damping: 10, stiffness: 220}});

  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 75%, #7a260a 0%, #2b0c06 60%, #120403 100%)'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        {/* Líneas cinéticas diagonales en el cielo volcánico */}
        {[120, 260, 430, 680, 840, 960].map((lx, i) => (
          <line
            key={lx}
            x1={lx}
            y1={((dt * 24 + i * 190) % 1050) - 120}
            x2={lx}
            y2={((dt * 24 + i * 190) % 1050) + 45}
            stroke="#ff9e2c"
            strokeWidth={5}
            strokeLinecap="round"
            opacity={dt < tImpacto1 ? 0.55 : 0.18}
          />
        ))}

        {/* Superficie de lava que SE HUNDE ELÁSTICAMENTE como cama elástica en el punto de impacto */}
        <path
          d={`M -40 1120 Q ${x + 220} ${1120 + hundimientoLava * 2.1} 1120 1110 L 1120 1920 L -40 1920 Z`}
          fill="#ff6a1a"
        />
        <path
          d={`M -40 1170 Q ${x + 220} ${1170 + hundimientoLava * 1.4} 1120 1160 L 1120 1920 L -40 1920 Z`}
          fill="#d6320f"
        />
        {/* Grietas incandescentes de "cemento espeso" donde rebota */}
        {dt >= tImpacto1 ? (
          <g stroke="#fff2a6" strokeWidth={6} strokeLinecap="round" opacity={interpolate(dt, [tImpacto1, tImpacto1 + 40], [1, 0.45], fijo)}>
            <path d={`M ${x + 120} 1140 L ${x + 220} 1162 L ${x + 330} 1138`} fill="none" />
            <path d={`M ${x + 220} 1162 L ${x + 250} 1225`} fill="none" />
            <path d={`M ${x + 185} 1152 L ${x + 140} 1210`} fill="none" />
          </g>
        ) : null}

        {/* Gotas de magma saliendo disparadas en arco al impactar */}
        {pSplash > 0 && pSplash < 1
          ? [-240, -150, -70, 80, 165, 250].map((dx, i) => {
              const gx = 440 + dx * pSplash;
              const gy = 1115 - Math.sin(pSplash * Math.PI) * (170 + (i % 3) * 65);
              return <circle key={dx} cx={gx} cy={gy} r={(1 - pSplash) * 24 + 6} fill={i % 2 === 0 ? '#ffd166' : '#ff5a1f'} />;
            })
          : null}
      </svg>

      {/* Ajo con squash & stretch y acrobacia de rebote */}
      <AjoCinetico
        x={x}
        y={y}
        rot={rot}
        sx={sx}
        sy={sy}
        escala={0.94}
        accion={dt >= tImpacto2 + 24 ? 'reposo' : 'saltar'}
        expresion={dt < tImpacto1 ? 'asustado' : dt >= tImpacto2 + 24 ? 'sorprendido' : 'esfuerzo'}
        fase={fase}
      />

      {/* Texto cinético integrado al rebote (sin caja rectangular aburrida) */}
      {dt >= tImpacto1 + 2 ? (
        <div
          style={{
            position: 'absolute',
            left: 60,
            right: 60,
            top: 175,
            textAlign: 'center',
            transform: `scale(${popBoing.toFixed(3)}) rotate(-4deg)`,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontFamily: 'Fredoka',
              fontWeight: 700,
              fontSize: 96,
              color: '#ffd166',
              textShadow: '0 8px 0 #7a1b08, 0 14px 28px rgba(0,0,0,0.65)',
              lineHeight: 0.96,
            }}
          >
            {dt >= tImpacto2 ? 'COMO CEMENTO' : '¡REBOTAS!'}
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// =================================================================================================
// PLANO 3 · "3× MÁS DENSA" — Balanza física gigante: 3 bloques de magma aplastan la izquierda y catapultan a Ajo
// =================================================================================================
export const Plano3Balanza: React.FC<{
  f: number;
  inicio: number;
  cTres: number;
  fase: number;
}> = ({f, inicio, cTres, fase}) => {
  const dt = f - inicio;
  const tB1 = Math.max(6, cTres - inicio - 8);
  const tB2 = tB1 + 14;
  const tB3 = tB1 + 28;

  // Cada bloque de roca fundida cae desde arriba con golpe seco
  const b1 = spring({frame: Math.max(0, dt - tB1), fps: 30, config: {damping: 12, stiffness: 210}});
  const b2 = spring({frame: Math.max(0, dt - tB2), fps: 30, config: {damping: 12, stiffness: 210}});
  const b3 = spring({frame: Math.max(0, dt - tB3), fps: 30, config: {damping: 12, stiffness: 210}});

  // Inclinación progresiva de la viga de balanza hacia la izquierda (-22°)
  const ang =
    -(dt >= tB1 ? b1 * 7 : 0) -
    (dt >= tB2 ? b2 * 7.5 : 0) -
    (dt >= tB3 ? b3 * 8.5 : 0);

  // Cuando cae el 3er bloque, Ajo sale catapultado por los aires en el lado derecho
  const pVuelo = interpolate(dt, [tB3 + 4, tB3 + 42], [0, 1], fijo);
  const ajoX = interpolate(pVuelo, [0, 1], [590, 560], fijo);
  const ajoY =
    dt < tB3 + 4
      ? 550 + ang * 7.2
      : 550 + ang * 7.2 - Math.sin(Math.min(1, pVuelo) * Math.PI * 0.85) * 330;
  const ajoRot = dt >= tB3 + 4 ? interpolate(pVuelo, [0, 1], [0, 28], fijo) : ang * 0.4;

  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 42%, #3a2314 0%, #1c120b 65%, #0e0906 100%)'}}>
      {/* Cuadrícula de laboratorio físico sutil */}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        {[240, 480, 720, 960, 1200].map((gy) => (
          <line key={gy} x1={0} y1={gy} x2={1080} y2={gy} stroke="rgba(255,209,102,0.06)" strokeWidth={3} />
        ))}
        {/* Base triangular gigante (fulcro de la balanza) */}
        <polygon points="540,985 455,1175 625,1175" fill="#475569" stroke="#cbd5e1" strokeWidth={6} />
        <rect x={160} y={1175} width={760} height={24} rx={12} fill="#334155" />

        {/* Viga basculante + los 3 bloques incandescentes de lava apilándose a la izquierda */}
        <g transform={`translate(540, 985) rotate(${ang.toFixed(2)})`}>
          <rect x={-420} y={-22} width={840} height={44} rx={16} fill="#f4c430" stroke="#78350f" strokeWidth={6} />
          <circle cx={0} cy={0} r={22} fill="#1e293b" stroke="#fff4d2" strokeWidth={5} />

          {/* Bloque 1 · 1× */}
          {dt >= tB1 ? (
            <g transform={`translate(-365, ${interpolate(b1, [0, 1], [-580, -142], fijo)})`}>
              <rect x={0} y={0} width={220} height={118} rx={22} fill="#e63b14" stroke="#ffd166" strokeWidth={6} />
              <text x={110} y={76} textAnchor="middle" fill="#fff4d2" fontFamily="Fredoka" fontWeight={700} fontSize={48}>
                1,0
              </text>
            </g>
          ) : null}
          {/* Bloque 2 · 2× */}
          {dt >= tB2 ? (
            <g transform={`translate(-365, ${interpolate(b2, [0, 1], [-680, -264], fijo)})`}>
              <rect x={0} y={0} width={220} height={118} rx={22} fill="#f95716" stroke="#ffd166" strokeWidth={6} />
              <text x={110} y={76} textAnchor="middle" fill="#fff4d2" fontFamily="Fredoka" fontWeight={700} fontSize={48}>
                2,0
              </text>
            </g>
          ) : null}
          {/* Bloque 3 · 3× */}
          {dt >= tB3 ? (
            <g transform={`translate(-365, ${interpolate(b3, [0, 1], [-760, -386], fijo)})`}>
              <rect x={0} y={0} width={220} height={118} rx={22} fill="#ff7b1c" stroke="#fff2a6" strokeWidth={7} />
              <text x={110} y={76} textAnchor="middle" fill="#1a0905" fontFamily="Fredoka" fontWeight={700} fontSize={52}>
                3,0×
              </text>
            </g>
          ) : null}
        </g>
      </svg>

      {/* Ajo en el plato derecho siendo catapultado al cielo */}
      <AjoCinetico
        x={ajoX}
        y={ajoY}
        rot={ajoRot}
        escala={0.84}
        accion={dt >= tB3 + 4 ? 'saltar' : 'reposo'}
        expresion={dt >= tB2 ? 'asustado' : 'sorprendido'}
        fase={fase}
      />

      {/* Titular cinético grande arriba */}
      <div style={{position: 'absolute', left: 56, right: 56, top: 145, textAlign: 'center', pointerEvents: 'none'}}>
        <div
          style={{
            fontFamily: 'Fredoka',
            fontWeight: 700,
            fontSize: 78,
            color: '#ff8c00',
            textShadow: '0 6px 0 #1c0804',
            lineHeight: 1.0,
          }}
        >
          LAVA = 3× MÁS DENSA
        </div>
        <div style={{marginTop: 8, fontFamily: 'Nunito', fontWeight: 800, fontSize: 32, color: '#5fe0d0', letterSpacing: 1.5}}>
          ROCA FUNDIDA (3,0) VS. TU CUERPO (1,0)
        </div>
      </div>
    </AbsoluteFill>
  );
};

// =================================================================================================
// PLANO 4 · "SPLIT-SCREEN 50/50: AGUA vs. LAVA" — Izquierda Ajo se hunde; derecha Ajo flota relajado arriba
// =================================================================================================
export const Plano4Tanques: React.FC<{
  f: number;
  inicio: number;
  cFlotarias: number;
  fase: number;
}> = ({f, inicio, cFlotarias, fase}) => {
  const dt = f - inicio;
  // Izquierda (Agua): Ajo cae rápido y se hunde hasta el fondo del tanque
  const yAgua = interpolate(dt, [0, 22, 105], [160, 480, 880], {...fijo, easing: Easing.out(Easing.quad)});
  // Derecha (Lava 100.000×): Ajo cae sobre la superficie y rebota quedándose arriba flotando cómodo
  const yLava =
    dt < 18
      ? interpolate(dt, [0, 18], [160, 465], {...fijo, easing: Easing.in(Easing.quad)})
      : 455 + Math.sin(fase * 2) * 14;

  const popFlotas = spring({frame: Math.max(0, f - (cFlotarias - 6)), fps: 30, config: {damping: 11, stiffness: 220}});

  return (
    <AbsoluteFill>
      {/* Mitad izquierda: TANQUE DE AGUA */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 540,
          height: 1920,
          overflow: 'hidden',
          background: 'linear-gradient(180deg, #0b2239 0%, #0e4a73 45%, #08304d 100%)',
        }}
      >
        {/* Nivel del agua + burbujas subiendo */}
        <svg width={540} height={1920} viewBox="0 0 540 1920" style={{position: 'absolute', inset: 0}}>
          <rect x={0} y={560} width={540} height={1360} fill="rgba(56,189,248,0.28)" />
          <path d={`M 0 560 Q 135 ${540 + Math.sin(fase * 2) * 16} 270 560 T 540 560`} fill="none" stroke="#7dd3fc" strokeWidth={8} />
          {[120, 250, 380].map((bx, i) => (
            <circle key={bx} cx={bx} cy={Math.max(580, yAgua + 100 - ((dt * 5 + i * 70) % 280))} r={10 + i * 3} fill="rgba(224,242,254,0.65)" />
          ))}
        </svg>
        {/* Mini-Ajo buceando/hundiéndose hasta el fondo */}
        <AjoCinetico
          x={96}
          y={yAgua}
          rot={dt > 18 ? Math.sin(fase * 2) * 10 : 8}
          escala={0.72}
          accion="bucear"
          expresion="sorprendido"
          vestuario="buceo"
          fase={fase}
        />
        <div
          style={{
            position: 'absolute',
            left: 28,
            right: 28,
            top: 155,
            textAlign: 'center',
            fontFamily: 'Fredoka',
            fontWeight: 700,
            fontSize: 54,
            color: '#7dd3fc',
            textShadow: '0 4px 0 #071929',
          }}
        >
          AGUA
          <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 28, color: '#e0f2fe'}}>TE HUNDES</div>
        </div>
      </div>

      {/* Mitad derecha: TANQUE DE LAVA 100.000× ESPESA */}
      <div
        style={{
          position: 'absolute',
          left: 540,
          top: 0,
          width: 540,
          height: 1920,
          overflow: 'hidden',
          background: 'linear-gradient(180deg, #2b0b05 0%, #5c190a 45%, #8a230b 100%)',
        }}
      >
        <svg width={540} height={1920} viewBox="0 0 540 1920" style={{position: 'absolute', inset: 0}}>
          <path d={`M 0 760 Q 135 ${748 - Math.sin(fase * 2) * 10} 270 760 T 540 755 L 540 1920 L 0 1920 Z`} fill="#ff5a1f" />
          <path d={`M 0 820 Q 150 ${808 + Math.sin(fase * 2) * 10} 320 825 T 540 818 L 540 1920 L 0 1920 Z`} fill="#d6320f" />
        </svg>
        {/* Mini-Ajo flotando tranquilo encima de la lava espesa */}
        <AjoCinetico
          x={96}
          y={yLava}
          rot={dt >= 18 ? Math.sin(fase * 2) * 6 : -10}
          escala={0.72}
          accion={f >= cFlotarias - 6 ? 'aplaudir' : 'saludo'}
          expresion={f >= cFlotarias - 6 ? 'guino' : 'feliz'}
          vestuario="escalador"
          fase={fase}
        />
        <div
          style={{
            position: 'absolute',
            left: 20,
            right: 20,
            top: 155,
            textAlign: 'center',
            fontFamily: 'Fredoka',
            fontWeight: 700,
            fontSize: 54,
            color: '#ffd166',
            textShadow: '0 4px 0 #3b0d04',
          }}
        >
          LAVA
          <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 28, color: '#fff4d2'}}>100.000× ESPESA</div>
        </div>
        {f >= cFlotarias - 6 ? (
          <div
            style={{
              position: 'absolute',
              left: 40,
              right: 40,
              top: 905,
              textAlign: 'center',
              transform: `scale(${popFlotas.toFixed(3)}) rotate(-5deg)`,
              fontFamily: 'Fredoka',
              fontWeight: 700,
              fontSize: 74,
              color: '#fff4d2',
              textShadow: '0 6px 0 #7a1b08',
            }}
          >
            ¡FLOTAS!
          </div>
        ) : null}
      </div>

      {/* Línea divisoria vertical luminosa entre los dos mundos */}
      <div style={{position: 'absolute', left: 536, top: 0, width: 8, height: 1920, backgroundColor: '#fff4d2', boxShadow: '0 0 24px rgba(255,244,210,0.8)'}} />
    </AbsoluteFill>
  );
};

// =================================================================================================
// PLANO 5 · "GÉISER DE VAPOR 1.100 °C" — Termómetro gigante + explosión de vapor que lanza a Ajo hacia la cámara
// =================================================================================================
export const Plano5Geiser: React.FC<{
  f: number;
  inicio: number;
  cMil: number;
  cVapor: number;
  cEmpujaria: number;
  FIN: number;
  fase: number;
}> = ({f, inicio, cMil, cVapor, cEmpujaria, FIN, fase}) => {
  const temp = Math.round(interpolate(f, [inicio, cMil + 28], [37, 1100], fijo));
  const nivelTermo = interpolate(f, [inicio, cMil + 28], [0.12, 1], {...fijo, easing: Easing.out(Easing.cubic)});

  // Explosión de vapor desde abajo en cVapor y lanzamiento de Ajo hacia arriba y hacia cámara
  const pVapor = interpolate(f, [cVapor - 6, cVapor + 18], [0, 1], fijo);
  const pCohete = interpolate(f, [cEmpujaria - 4, FIN - 24], [0, 1], {...fijo, easing: Easing.in(Easing.quad)});

  const ajoY =
    f < cEmpujaria - 4
      ? 685 - Math.abs(Math.sin(fase * 5)) * 38 // brincando porque quema los pies!
      : interpolate(pCohete, [0, 1], [670, -420], fijo);
  const ajoEscala =
    f < cEmpujaria - 4 ? 0.96 : interpolate(pCohete, [0, 0.7, 1], [0.96, 1.55, 1.85], fijo);
  const ajoRot = f < cEmpujaria - 4 ? Math.sin(fase * 6) * 8 : interpolate(pCohete, [0, 1], [0, 320], fijo);

  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 82%, #b91c1c 0%, #450a0a 56%, #140404 100%)'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        {/* Lago incandescente hirviendo abajo */}
        <rect x={0} y={1140} width={1080} height={780} fill="#ff4500" />
        <ellipse cx={500} cy={1155} rx={380} ry={48} fill="#ffd166" opacity={0.65} />

        {/* Líneas de calor y velocidad hacia arriba cuando estalla el vapor */}
        {pVapor > 0.05
          ? [160, 290, 440, 620, 760].map((vx, i) => {
              const vy = 1120 - (((f * 28 + i * 190) % 1080));
              return <line key={vx} x1={vx} y1={vy} x2={vx} y2={vy + 110} stroke="#ffffff" strokeWidth={8} strokeLinecap="round" opacity={pVapor * 0.65} />;
            })
          : null}

        {/* Columna de termómetro gigante integrada al lado derecho del encuadre */}
        <g transform="translate(885, 290)">
          <rect x={0} y={0} width={68} height={640} rx={34} fill="rgba(15,6,6,0.85)" stroke="#ffd166" strokeWidth={6} />
          <rect
            x={12}
            y={14 + (1 - nivelTermo) * 570}
            width={44}
            height={Math.max(40, nivelTermo * 570 + 42)}
            rx={22}
            fill={temp > 800 ? '#ff3b30' : '#ff8c00'}
          />
          <circle cx={34} cy={650} r={54} fill="#ff3b30" stroke="#ffd166" strokeWidth={6} />
        </g>

        {/* Géiser explosivo de nubes blancas de vapor naciendo desde la superficie de la lava (y=1150) */}
        {pVapor > 0.02 ? (
          <g opacity={pVapor * 0.94}>
            <rect
              x={380}
              y={Math.min(1080, Math.max(120, ajoY + 340))}
              width={240}
              height={Math.max(40, 1150 - Math.min(1080, Math.max(120, ajoY + 340)))}
              rx={110}
              fill="#ffffff"
              opacity={0.85}
            />
            <circle cx={380} cy={1105} r={115 * pVapor} fill="#fff8eb" />
            <circle cx={505} cy={1065} r={145 * pVapor} fill="#ffffff" />
            <circle cx={630} cy={1110} r={110 * pVapor} fill="#fff8eb" />
            <circle cx={500} cy={Math.min(1060, Math.max(220, ajoY + 420))} r={115 * pVapor} fill="#ffffff" />
          </g>
        ) : null}
      </svg>

      {/* Temperatura gigante centrada con margen seguro para el zoom */}
      <div style={{position: 'absolute', left: 110, right: 210, top: 165, pointerEvents: 'none'}}>
        <div
          style={{
            fontFamily: 'Fredoka',
            fontWeight: 700,
            fontSize: 102,
            color: '#ffd166',
            textShadow: '0 8px 0 #7f1d1d',
            lineHeight: 0.95,
          }}
        >
          {temp >= 1000 ? `${Math.floor(temp / 1000)}.${String(temp % 1000).padStart(3, '0')}` : temp} °C
        </div>
        <div style={{marginTop: 8, fontFamily: 'Nunito', fontWeight: 800, fontSize: 32, color: '#ffffff', letterSpacing: 1.5}}>
          {pVapor > 0.2 ? '¡EXPLOSIÓN DE VAPOR!' : 'ROCA INCANDESCENTE'}
        </div>
      </div>

      {/* Ajo saliendo disparado hacia arriba y acercándose a cámara */}
      <AjoCinetico
        x={260 - (ajoEscala - 0.96) * 200}
        y={ajoY}
        rot={ajoRot}
        escala={ajoEscala}
        accion="saltar"
        expresion="asustado"
        fase={fase}
      />
    </AbsoluteFill>
  );
};
