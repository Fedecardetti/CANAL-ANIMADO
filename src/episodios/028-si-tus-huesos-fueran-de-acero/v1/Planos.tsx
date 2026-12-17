import type React from 'react';
import {AbsoluteFill, Easing, interpolate, spring} from 'remotion';
import {AjoCinetico} from '../../../comun/shorts/AjoCinetico';

const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// =================================================================================================
// PLANO 1 · "INVENCIBLE... HASTA EL PRIMER PASO" — Auto rojo sobre la cabeza → da un paso y agrieta el concreto
// =================================================================================================
export const Plano1AutoYPaso: React.FC<{
  f: number;
  fase: number;
  cInvencible: number;
  cPaso: number;
}> = ({f, fase, cInvencible, cPaso}) => {
  // En cuadro 0..cInvencible Ajo levanta el auto rojo; luego lo suelta hacia arriba y da un pisotón que agrieta el concreto!
  const pAutoSale = interpolate(f, [cInvencible + 4, cPaso - 8], [0, 1], {...fijo, easing: Easing.in(Easing.cubic)});
  const pPaso = interpolate(f, [cPaso - 6, cPaso + 4], [0, 1], {...fijo, easing: Easing.in(Easing.quad)});
  const pasoDado = f >= cPaso - 2;

  const autoY = 305 + Math.sin(fase * 2) * 10 - pAutoSale * 580;
  const ajoX = interpolate(pPaso, [0, 1], [285, 365], fijo);
  const ajoY = pasoDado ? 685 : 595;
  const sx = f >= cPaso - 2 && f < cPaso + 8 ? 1.24 : 1;
  const sy = f >= cPaso - 2 && f < cPaso + 8 ? 0.82 : 1;

  const popCrack = spring({frame: Math.max(0, f - (cPaso - 2)), fps: 30, config: {damping: 10, stiffness: 240}});

  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 34%, #374151 0%, #1d2228 58%, #0f1216 100%)'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        {/* Líneas cepilladas metálicas + chispas */}
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={-60} y1={240 + i * 260} x2={1140} y2={130 + i * 260} stroke="rgba(255,255,255,0.045)" strokeWidth={18} />
        ))}
        {/* Piso de concreto industrial */}
        <rect x={0} y={1175} width={1080} height={745} fill="#262c36" />
        <line x1={0} y1={1175} x2={1080} y2={1175} stroke="#64748b" strokeWidth={8} />

        {/* Cráter y grietas radiales cuando Ajo apoya el pie de acero */}
        {pasoDado ? (
          <g stroke="#f4c430" strokeWidth={7} strokeLinecap="round" fill="none">
            <ellipse cx={600} cy={1210} rx={190 * popCrack} ry={34 * popCrack} fill="#111827" stroke="#94a3b8" strokeWidth={5} />
            <path d="M 415 1205 L 280 1260 L 210 1235" />
            <path d="M 785 1205 L 920 1255 L 990 1230" />
            <path d="M 595 1244 L 560 1335" />
            {/* Escombros volando */}
            <rect x={360 - popCrack * 80} y={1120 - Math.sin(Math.min(1, (f - cPaso + 2) / 14) * Math.PI) * 140} width={28} height={22} rx={4} fill="#94a3b8" />
            <rect x={760 + popCrack * 90} y={1115 - Math.sin(Math.min(1, (f - cPaso + 2) / 14) * Math.PI) * 165} width={24} height={24} rx={4} fill="#64748b" />
          </g>
        ) : null}
      </svg>

      {/* Auto rojo estilizado que Ajo levanta en cuadro 0 === FIN - 1 */}
      <div style={{position: 'absolute', left: 190, top: autoY, opacity: 1 - pAutoSale}}>
        <svg width={700} height={310} viewBox="0 0 700 310">
          <path d="M 120 195 L 185 110 Q 210 92 250 92 L 455 92 Q 495 92 520 112 L 585 195 L 620 205 Q 640 212 640 236 L 640 256 L 60 256 L 60 236 Q 60 212 84 205 Z" fill="#e63946" stroke="#fff4d2" strokeWidth={6} />
          <path d="M 212 186 L 248 118 L 448 118 L 492 186 Z" fill="#bfe6ff" />
          <circle cx={190} cy={258} r={44} fill="#111827" stroke="#cbd5e1" strokeWidth={8} />
          <circle cx={510} cy={258} r={44} fill="#111827" stroke="#cbd5e1" strokeWidth={8} />
        </svg>
      </div>

      {/* Ajo levantando el auto y luego hundiendo el piso de un pisotón */}
      <AjoCinetico
        x={ajoX}
        y={ajoY}
        sx={sx}
        sy={sy}
        escala={1.04}
        accion={pasoDado ? 'tirar' : 'saltar'}
        expresion={pasoDado ? 'asustado' : 'guino'}
        fase={fase}
      />

      {pasoDado ? (
        <div
          style={{
            position: 'absolute',
            left: 80,
            right: 80,
            top: 225,
            textAlign: 'center',
            transform: `scale(${popCrack.toFixed(3)}) rotate(-5deg)`,
            fontFamily: 'Fredoka',
            fontWeight: 700,
            fontSize: 98,
            color: '#f4c430',
            textShadow: '0 8px 0 #111827',
          }}
        >
          ¡CRACK!
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// =================================================================================================
// PLANO 2 · "PANTALLA PARTIDA 50/50: HUESO REAL (1×) vs. ACERO (4×)" — 4 lingotes aplastan la báscula
// =================================================================================================
export const Plano2Peso4x: React.FC<{
  f: number;
  inicio: number;
  cCuatro: number;
  fase: number;
}> = ({f, inicio, cCuatro, fase}) => {
  const dt = f - inicio;
  const tLingotes = Math.max(4, cCuatro - inicio - 6);
  const pAplast = spring({frame: Math.max(0, dt - tLingotes), fps: 30, config: {damping: 10, stiffness: 220}});
  const kilos = Math.round(interpolate(dt, [0, tLingotes + 18], [11, 45], fijo));

  // Izquierda: mini-Ajo ligero dando un salto ágil con pirueta!
  const yLigero = 580 - Math.abs(Math.sin(fase * 2.5)) * 240;
  // Derecha: mini-Ajo aplastado por los 4 lingotes de acero
  const aplastado = dt >= tLingotes;

  return (
    <AbsoluteFill>
      {/* Mitad izquierda: HUESO REAL (1× · 11 KG) */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 540, height: 1920, overflow: 'hidden', background: 'linear-gradient(180deg, #132a2e 0%, #1d4945 55%, #0e2022 100%)'}}>
        <AjoCinetico
          x={96}
          y={yLigero}
          rot={Math.sin(fase * 2.5) * 14}
          escala={0.74}
          accion="saltar"
          expresion="feliz"
          fase={fase}
        />
        <div style={{position: 'absolute', left: 24, right: 24, top: 155, textAlign: 'center'}}>
          <div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 52, color: '#5fe0d0'}}>HUESO REAL</div>
          <div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 74, color: '#fff4d2', lineHeight: 1}}>11 KG</div>
          <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 28, color: '#a7f3d0'}}>LIGERO Y VIVO (1×)</div>
        </div>
      </div>

      {/* Mitad derecha: ACERO (4× · 45 KG) */}
      <div style={{position: 'absolute', left: 540, top: 0, width: 540, height: 1920, overflow: 'hidden', background: 'linear-gradient(180deg, #1f1215 0%, #3d181e 55%, #160a0d 100%)'}}>
        {/* 4 lingotes de acero cayendo en pila sobre Ajo */}
        <svg width={540} height={1920} viewBox="0 0 540 1920" style={{position: 'absolute', inset: 0}}>
          {aplastado
            ? [0, 1, 2, 3].map((k) => {
                const lingY = interpolate(pAplast, [0, 1], [-180 - k * 90, 740 - k * 64], fijo);
                return (
                  <g key={k} transform={`translate(115, ${lingY})`}>
                    <rect x={0} y={0} width={310} height={58} rx={12} fill="#64748b" stroke="#e2e8f0" strokeWidth={5} />
                    <text x={155} y={40} textAnchor="middle" fill="#f8fafc" fontFamily="Fredoka" fontWeight={700} fontSize={30}>
                      ACERO {k + 1}×
                    </text>
                  </g>
                );
              })
            : null}
          {/* Báscula roja abajo vibrando */}
          <rect x={80} y={1080} width={380} height={105} rx={22} fill="#111827" stroke="#ff595e" strokeWidth={6} />
          <text x={270} y={1152} textAnchor="middle" fill="#ff595e" fontFamily="Fredoka" fontWeight={700} fontSize={62}>
            {kilos} KG
          </text>
        </svg>

        <AjoCinetico
          x={96}
          y={aplastado ? 730 : 660}
          sx={aplastado ? 1.28 : 1}
          sy={aplastado ? 0.72 : 1}
          escala={0.74}
          accion="tirar"
          expresion="esfuerzo"
          fase={fase}
        />

        <div style={{position: 'absolute', left: 20, right: 20, top: 155, textAlign: 'center'}}>
          <div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 52, color: '#ff595e'}}>ACERO 4×</div>
          <div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 74, color: '#f4c430', lineHeight: 1}}>{kilos} KG</div>
          <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 28, color: '#fecaca'}}>4 VECES MÁS PESADO</div>
        </div>
      </div>

      {/* Línea divisoria vertical */}
      <div style={{position: 'absolute', left: 536, top: 0, width: 8, height: 1920, backgroundColor: '#f4c430'}} />
    </AbsoluteFill>
  );
};

// =================================================================================================
// PLANO 3 · "CUESTA ARRIBA CON +30 KG EXTRA" — Rampa inclinada + mochila metálica gigante arrastrando a Ajo
// =================================================================================================
export const Plano3Mochila30kg: React.FC<{
  f: number;
  inicio: number;
  fase: number;
}> = ({f, inicio, fase}) => {
  const dt = f - inicio;
  // Ajo intenta subir la cuesta de izquierda a derecha pero avanza lento y resbala un poco al final
  const avance = interpolate(dt, [0, 85, 130, 180], [0, 0.72, 0.72, 0.56], {...fijo, easing: Easing.inOut(Easing.quad)});
  const baseX = interpolate(avance, [0, 1], [110, 510], fijo);
  const baseY = interpolate(avance, [0, 1], [770, 560], fijo);

  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #1b2028 0%, #2b323d 55%, #14181e 100%)'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        {/* Rampa industrial inclinada ocupando todo el ancho */}
        <polygon points="-40,1320 1120,860 1120,1920 -40,1920" fill="#334155" stroke="#94a3b8" strokeWidth={8} />
        {/* Franjas de peligro amarillo/negro en el borde de la rampa */}
        <line x1={-40} y1={1320} x2={1120} y2={860} stroke="#f4c430" strokeWidth={12} strokeDasharray="36 24" />
      </svg>

      {/* Grupo unido: mochila gigante de acero (+30 KG) atada a la espalda de Ajo */}
      <div style={{position: 'absolute', left: baseX - 105, top: baseY + 125, transform: 'rotate(-16deg)'}}>
        <svg width={260} height={270} viewBox="0 0 260 270">
          <rect x={24} y={24} width={210} height={220} rx={36} fill="#475569" stroke="#e2e8f0" strokeWidth={8} />
          <circle cx={60} cy={60} r={10} fill="#cbd5e1" />
          <circle cx={198} cy={60} r={10} fill="#cbd5e1" />
          <circle cx={60} cy={208} r={10} fill="#cbd5e1" />
          <circle cx={198} cy={208} r={10} fill="#cbd5e1" />
          <text x={129} y={135} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={54}>
            +30 KG
          </text>
          <text x={129} y={180} textAnchor="middle" fill="#fff4d2" fontFamily="Nunito" fontWeight={800} fontSize={26}>
            PESO EXTRA
          </text>
        </svg>
      </div>

      <AjoCinetico
        x={baseX}
        y={baseY}
        rot={14 + Math.sin(fase * 4) * 4}
        escala={0.9}
        accion="tirar"
        expresion="esfuerzo"
        fase={fase}
      />

      <div style={{position: 'absolute', left: 56, right: 56, top: 155, textAlign: 'center', pointerEvents: 'none'}}>
        <div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 92, color: '#f4c430', textShadow: '0 7px 0 #0f172a', lineHeight: 0.96}}>
          +30 KG EXTRA
        </div>
        <div style={{marginTop: 8, fontFamily: 'Nunito', fontWeight: 800, fontSize: 34, color: '#fff4d2'}}>
          SIN GANAR NI UN GRAMO DE MÚSCULO
        </div>
      </div>
    </AbsoluteFill>
  );
};

// =================================================================================================
// PLANO 4 · "TÚNEL INTERIOR DEL HUESO VIVO" — Ajo navega en balsa por el río de médula (2.000.000 glóbulos/s)
// =================================================================================================
export const Plano4TunelMedula: React.FC<{
  f: number;
  inicio: number;
  cDos: number;
  fase: number;
}> = ({f, inicio, cDos, fase}) => {
  const dt = f - inicio;
  // Ajo cruza remando de izquierda a derecha sobre el río rojo de la médula ósea!
  const ajoX = interpolate(dt, [0, 320], [-40, 560], fijo);
  const ajoY = 605 + Math.sin(fase * 2.5) * 28;
  const ritmo = f >= cDos - 8 ? 16 : 9;

  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #f6ead4 0%, #e7d5b5 18%, #7a1626 22%, #a61c31 52%, #6e1221 78%, #e7d5b5 82%, #f6ead4 100%)'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        {/* Paredes esponjosas de hueso vivo arriba y abajo (túnel a pantalla completa) */}
        <path d="M 0 0 L 1080 0 L 1080 390 Q 810 440 540 385 T 0 405 Z" fill="#f3e5c8" stroke="#d4bc94" strokeWidth={10} />
        <path d="M 0 1230 Q 270 1185 540 1235 T 1080 1210 L 1080 1920 L 0 1920 Z" fill="#f3e5c8" stroke="#d4bc94" strokeWidth={10} />
        {/* Poros óseos decorativos */}
        {[120, 340, 620, 880].map((px, i) => (
          <ellipse key={px} cx={px} cy={315 + (i % 2) * 24} rx={44} ry={18} fill="#d8c09a" opacity={0.7} />
        ))}

        {/* Río rápido de glóbulos rojos saliendo disparados de la médula */}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => {
          const gx = ((dt * ritmo + k * 125) % 1240) - 80;
          const gy = 520 + ((k * 73) % 580) + Math.sin(fase * 2 + k) * 24;
          return (
            <g key={k} transform={`translate(${gx}, ${gy})`}>
              <ellipse cx={0} cy={0} rx={36} ry={26} fill="#ff4d5a" stroke="#ffd6da" strokeWidth={5} />
              <ellipse cx={0} cy={0} rx={16} ry={10} fill="#b91c1c" opacity={0.7} />
            </g>
          );
        })}

        {/* Balsa turquesa debajo de Ajo navegando por la médula */}
        <path
          d={`M ${ajoX + 60} ${ajoY + 465} L ${ajoX + 350} ${ajoY + 465} L ${ajoX + 310} ${ajoY + 515} L ${ajoX + 100} ${ajoY + 515} Z`}
          fill="#2a9d8f"
          stroke="#fff4d2"
          strokeWidth={6}
        />
      </svg>

      {/* Ajo remando dentro del túnel óseo */}
      <AjoCinetico
        x={ajoX}
        y={ajoY}
        rot={Math.sin(fase * 2.5) * 6}
        escala={0.82}
        accion="remar"
        expresion="sorprendido"
        vestuario="laboratorio"
        fase={fase}
      />

      {/* Titular gigante sobre el borde superior del hueso */}
      <div style={{position: 'absolute', left: 56, right: 56, top: 120, textAlign: 'center', pointerEvents: 'none'}}>
        <div
          style={{
            fontFamily: 'Fredoka',
            fontWeight: 700,
            fontSize: f >= cDos - 8 ? 72 : 76,
            color: '#7a1626',
            lineHeight: 0.98,
          }}
        >
          {f >= cDos - 8 ? '2.000.000 / SEG' : 'MÉDULA ÓSEA VIVA'}
        </div>
        <div style={{marginTop: 6, fontFamily: 'Nunito', fontWeight: 800, fontSize: 30, color: '#1f2937'}}>
          {f >= cDos - 8 ? 'FÁBRICA DE GLÓBULOS ROJOS' : 'TUS HUESOS NO SON MACIZOS'}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// =================================================================================================
// PLANO 5 · "COMPUERTA DE ACERO SELLA LA FÁBRICA" — Guillotina metálica aplasta la sangre → SIN SANGRE
// =================================================================================================
export const Plano5AceroSella: React.FC<{
  f: number;
  inicio: number;
  cSangre: number;
  fase: number;
}> = ({f, inicio, cSangre, fase}) => {
  // Compuerta gigante de acero remachado bajando de golpe sobre el túnel rojo
  const cierre = interpolate(f, [inicio + 2, cSangre + 6], [0, 1], {...fijo, easing: Easing.in(Easing.cubic)});
  const muroY = interpolate(cierre, [0, 1], [-1250, 0], fijo);
  const alerta = f >= cSangre - 4;

  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #7a1626 0%, #450a14 100%)'}}>
      {/* Ajo intentando frenar la compuerta gigante de acero */}
      <AjoCinetico
        x={300}
        y={685 + cierre * 120}
        sx={1 + cierre * 0.25}
        sy={1 - cierre * 0.2}
        escala={0.96}
        accion="saltar"
        expresion="asustado"
        vestuario="laboratorio"
        fase={fase}
      />

      {/* Compuerta masiva de acero sólido con remaches bajando sobre el encuadre */}
      <div style={{position: 'absolute', left: 0, right: 0, top: muroY, height: 1280}}>
        <svg width={1080} height={1280} viewBox="0 0 1080 1280">
          <rect x={0} y={0} width={1080} height={1250} fill="#475569" stroke="#cbd5e1" strokeWidth={12} />
          {[140, 380, 700, 940].map((rx) => (
            <g key={rx}>
              <circle cx={rx} cy={220} r={18} fill="#94a3b8" stroke="#1e293b" strokeWidth={5} />
              <circle cx={rx} cy={1130} r={18} fill="#94a3b8" stroke="#1e293b" strokeWidth={5} />
            </g>
          ))}
          {/* Franja de peligro inferior */}
          <rect x={0} y={1185} width={1080} height={65} fill="#f4c430" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <polygon key={i} points={`${i * 140},1185 ${i * 140 + 60},1185 ${i * 140 + 20},1250 ${i * 140 - 40},1250`} fill="#111827" />
          ))}
        </svg>
      </div>

      {/* Sello gigante rojo sobre la puerta de acero */}
      {alerta ? (
        <div style={{position: 'absolute', left: 56, right: 56, top: 430, textAlign: 'center', pointerEvents: 'none'}}>
          <div
            style={{
              display: 'inline-block',
              padding: '26px 46px',
              borderRadius: 28,
              backgroundColor: 'rgba(20,8,10,0.9)',
              border: '8px solid #ff595e',
              transform: 'rotate(-4deg)',
            }}
          >
            <div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 94, color: '#ff595e', lineHeight: 0.96}}>
              SIN SANGRE
            </div>
            <div style={{marginTop: 8, fontFamily: 'Nunito', fontWeight: 800, fontSize: 32, color: '#fff4d2'}}>
              0 MÉDULA · 0 GLÓBULOS ROJOS
            </div>
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
