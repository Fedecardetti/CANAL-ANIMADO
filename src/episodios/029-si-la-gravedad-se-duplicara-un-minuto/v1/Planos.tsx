import type React from 'react';
import {AbsoluteFill, Easing, interpolate, spring} from 'remotion';
import {AjoCinetico} from '../../../comun/shorts/AjoCinetico';

const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// =================================================================================================
// PLANO 1 · "SEGUNDO 1 EN 2G: CLON SOBRE TUS HOMBROS" — Clon cae con impacto aplastando a Ajo
// =================================================================================================
export const Plano1Clon2G: React.FC<{
  f: number;
  fase: number;
  cGolpe: number;
  cHombros: number;
}> = ({f, fase, cGolpe, cHombros}) => {
  // En cuadro 0 (y bucle) el clon ya está sobre sus hombros para impacto inmediato en portada;
  // al decir "de golpe" (cGolpe) hace un segundo aplastón elástico más fuerte que agrieta la plataforma!
  const golpe = spring({frame: Math.max(0, f - (cGolpe - 2)), fps: 30, config: {damping: 9, stiffness: 230}});
  const pAplast = f >= cGolpe - 2 && f < cHombros + 20 ? Math.sin(Math.min(1, (f - cGolpe + 2) / 14) * Math.PI) : 0;
  const sx = 1 + pAplast * 0.34;
  const sy = 1 - pAplast * 0.28;
  const clonY = f >= cGolpe - 2 ? interpolate(golpe, [0, 1], [180, 355], fijo) : 330 + Math.sin(fase * 2) * 8;

  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 34%, #563a17 0%, #2a1c0b 58%, #140d05 100%)'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        <circle cx={540} cy={820} r={470} fill="none" stroke="rgba(244,196,48,0.12)" strokeWidth={6} strokeDasharray="18 14" />
        <circle cx={540} cy={820} r={330} fill="none" stroke="rgba(244,196,48,0.16)" strokeWidth={4} />
        {/* Plataforma industrial agrietándose bajo 2G */}
        <ellipse cx={540} cy={1275} rx={360} ry={46} fill="rgba(0,0,0,0.48)" stroke="#f4c430" strokeWidth={5} />
        {f >= cGolpe ? (
          <g stroke="#ffd166" strokeWidth={6} strokeLinecap="round" fill="none">
            <path d="M 380 1272 L 260 1310" />
            <path d="M 700 1272 L 835 1305" />
            <path d="M 540 1295 L 515 1355" />
          </g>
        ) : null}
        {/* Flechas de gravedad 2G cayendo veloces */}
        {[140, 290, 790, 940].map((gx, idx) => {
          const gy = 260 + ((f * 11 + idx * 190) % 900);
          return (
            <g key={gx} transform={`translate(${gx}, ${gy})`} opacity={0.68}>
              <line x1={0} y1={0} x2={0} y2={68} stroke="#f4c430" strokeWidth={8} strokeLinecap="round" />
              <path d="M -18 48 L 0 74 L 18 48" fill="none" stroke="#f4c430" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        })}
      </svg>

      {/* Clon translúcido dorado encima de sus hombros */}
      <div style={{opacity: 0.78, filter: 'drop-shadow(0 0 24px rgba(244,196,48,0.65))'}}>
        <AjoCinetico x={335} y={clonY} escala={0.82} accion="reposo" expresion="guino" fase={fase} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 690,
          top: clonY + 95,
          padding: '10px 22px',
          borderRadius: 18,
          backgroundColor: 'rgba(20,13,5,0.9)',
          border: '3px solid #f4c430',
          fontFamily: 'Fredoka',
          fontWeight: 700,
          fontSize: 34,
          color: '#f4c430',
        }}
      >
        ×2 PESO
      </div>

      {/* Ajo abajo aguantando el golpe con squash & stretch */}
      <AjoCinetico
        x={280}
        y={705 + pAplast * 36}
        sx={sx}
        sy={sy}
        escala={1.06}
        accion="tirar"
        expresion="esfuerzo"
        fase={fase}
      />
    </AbsoluteFill>
  );
};

// =================================================================================================
// PLANO 2 · "HASTA LEVANTAR UN BRAZO TE CUESTA" — Primer plano con cadenas/flechas 2G jalando el brazo
// =================================================================================================
export const Plano2BrazoPesado: React.FC<{
  f: number;
  inicio: number;
  fase: number;
}> = ({f, inicio, fase}) => {
  const dt = f - inicio;
  // Temblor intenso intentando levantar el brazo contra una pesa de 2G
  const temblor = Math.sin(dt * 1.9) * 6;
  const levanta = Math.sin(interpolate(dt, [0, 55], [0, Math.PI], fijo)) * 45;

  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #4a2511 0%, #241108 60%, #100704 100%)'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        {/* Líneas de tensión hacia abajo */}
        {[220, 420, 660, 860].map((lx, i) => (
          <line key={lx} x1={lx} y1={240 + ((dt * 18 + i * 160) % 900)} x2={lx} y2={330 + ((dt * 18 + i * 160) % 900)} stroke="#ff595e" strokeWidth={6} strokeLinecap="round" opacity={0.45} />
        ))}
        {/* Pesa gigante 2G colgando del brazo izquierdo/derecho de Ajo */}
        <g transform={`translate(660, ${750 - levanta + temblor})`}>
          <line x1={65} y1={-95} x2={65} y2={20} stroke="#cbd5e1" strokeWidth={10} strokeDasharray="16 10" />
          <path d="M 10 20 L 120 20 L 145 145 L -15 145 Z" fill="#334155" stroke="#f4c430" strokeWidth={7} />
          <text x={65} y={102} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={48}>
            2G
          </text>
        </g>
      </svg>

      {/* Primer plano grande de Ajo luchando con su brazo */}
      <AjoCinetico
        x={195 + temblor * 0.5}
        y={560 - levanta * 0.3}
        rot={-6 + temblor * 0.5}
        escala={1.22}
        accion="examinarBrazo"
        expresion="esfuerzo"
        fase={fase}
      />

      <div style={{position: 'absolute', left: 56, right: 56, top: 235, textAlign: 'center', pointerEvents: 'none'}}>
        <div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 78, color: '#ffd166', textShadow: '0 6px 0 #140703', lineHeight: 0.96}}>
          BRAZO DE PLOMO
        </div>
        <div style={{marginTop: 8, fontFamily: 'Nunito', fontWeight: 800, fontSize: 32, color: '#fecaca'}}>
          CADA MOVIMIENTO CUESTA EL DOBLE
        </div>
      </div>
    </AbsoluteFill>
  );
};

// =================================================================================================
// PLANO 3 · "PANTALLA PARTIDA 50/50: SALTO 1G (100 %) vs. SALTO 2G (50 % CON CHOQUE EN BARRA ROJA)"
// =================================================================================================
export const Plano3SaltoSplit: React.FC<{
  f: number;
  inicio: number;
  cMitad: number;
  fase: number;
}> = ({f, inicio, cMitad, fase}) => {
  const dt = f - inicio;
  // Salto normal (1G): llega bien alto a la línea 100 %!
  const p1G = interpolate(dt, [8, 72], [0, 1], fijo);
  const y1G = 735 - Math.sin(p1G * Math.PI) * 355;

  // Salto 2G: sube rápido, CHOCA de cabeza contra la barra roja del 50 % y cae pesado!
  const tChoque = Math.max(22, cMitad - inicio - 4);
  const y2G =
    dt < tChoque
      ? interpolate(dt, [8, tChoque], [735, 575], {...fijo, easing: Easing.out(Easing.quad)})
      : interpolate(dt, [tChoque, tChoque + 22], [575, 755], {...fijo, easing: Easing.in(Easing.cubic)});
  const choque = dt >= tChoque && dt < tChoque + 10;

  return (
    <AbsoluteFill>
      {/* Mitad izquierda: 1G NORMAL (100 %) */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 540, height: 1920, overflow: 'hidden', background: 'linear-gradient(180deg, #0d2b30 0%, #154c52 55%, #091d20 100%)'}}>
        <svg width={540} height={1920} viewBox="0 0 540 1920" style={{position: 'absolute', inset: 0}}>
          <line x1={30} y1={390} x2={510} y2={390} stroke="#5fe0d0" strokeWidth={7} strokeDasharray="16 12" />
          <text x={270} y={365} textAnchor="middle" fill="#5fe0d0" fontFamily="Fredoka" fontWeight={700} fontSize={38}>
            100 % ALTURA
          </text>
          <rect x={0} y={1155} width={540} height={765} fill="#08181b" />
        </svg>
        <AjoCinetico
          x={96}
          y={y1G}
          rot={p1G > 0.1 && p1G < 0.9 ? -10 : 0}
          escala={0.72}
          accion="saltar"
          expresion="feliz"
          fase={fase}
        />
        <div style={{position: 'absolute', left: 20, right: 20, top: 225, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 52, color: '#5fe0d0'}}>
          1G NORMAL
        </div>
      </div>

      {/* Mitad derecha: 2G LÍMITE (50 % — CHOQUE DE CABEZA) */}
      <div style={{position: 'absolute', left: 540, top: 0, width: 540, height: 1920, overflow: 'hidden', background: 'linear-gradient(180deg, #2b150c 0%, #522411 55%, #1c0c06 100%)'}}>
        <svg width={540} height={1920} viewBox="0 0 540 1920" style={{position: 'absolute', inset: 0}}>
          {/* Barra sólida roja en el 50 % */}
          <rect x={24} y={548} width={492} height={24} rx={12} fill="#ff595e" stroke="#fff4d2" strokeWidth={4} />
          <text x={270} y={525} textAnchor="middle" fill="#ff9ca0" fontFamily="Fredoka" fontWeight={700} fontSize={38}>
            50 % · TOPE 2G
          </text>
          {/* Estrellitas de golpe al chocar con el techo 50 % */}
          {dt >= tChoque && dt < tChoque + 22 ? (
            <g fill="#ffd166">
              <circle cx={210} cy={595} r={14} />
              <circle cx={335} cy={590} r={12} />
              <circle cx={270} cy={565} r={10} />
            </g>
          ) : null}
          <rect x={0} y={1155} width={540} height={765} fill="#160a05" />
        </svg>
        <AjoCinetico
          x={96}
          y={y2G}
          sx={choque ? 1.32 : 1}
          sy={choque ? 0.72 : 1}
          escala={0.72}
          accion="saltar"
          expresion={dt >= tChoque ? 'asustado' : 'esfuerzo'}
          fase={fase}
        />
        <div style={{position: 'absolute', left: 20, right: 20, top: 225, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 52, color: '#ff595e'}}>
          2G DOBLE
        </div>
      </div>

      {/* Línea divisoria vertical */}
      <div style={{position: 'absolute', left: 536, top: 0, width: 8, height: 1920, backgroundColor: '#f4c430'}} />
    </AbsoluteFill>
  );
};

// =================================================================================================
// PLANO 4 · "SEGUNDO 20: SALA DE MÁQUINAS DEL CORAZÓN" — Ajo bombea palanca 2× empujando sangre hacia el cerebro
// =================================================================================================
export const Plano4BombaCorazon: React.FC<{
  f: number;
  inicio: number;
  cCorazon: number;
  cDesmayarte: number;
  fase: number;
}> = ({f, inicio, cCorazon, cDesmayarte, fase}) => {
  const dt = f - inicio;
  // Latido doble rápido cuando dice "corazón debe bombear el doble de fuerte"
  const velLatido = f >= cCorazon - 6 ? 5.5 : 3.2;
  const pulso = Math.abs(Math.sin((dt / 30) * velLatido * Math.PI));
  const escalaCorazon = 1 + pulso * 0.16;

  // En "desmayarte", la columna de sangre baja hacia los pies y sube el efecto túnel G-LOC
  const nivelSangre = interpolate(f, [inicio, cCorazon + 20, cDesmayarte - 4, cDesmayarte + 40], [0.78, 0.65, 0.56, 0.28], fijo);

  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #4a1219 0%, #24080d 58%, #0f0306 100%)'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        {/* Arteria vertical gigante a la izquierda subiendo del corazón hacia el CEREBRO arriba */}
        <rect x={115} y={320} width={115} height={880} rx={58} fill="#2d0910" stroke="#ff595e" strokeWidth={8} />
        {/* Nivel de sangre luchando por subir al cerebro */}
        <rect
          x={127}
          y={332 + (1 - nivelSangre) * 856}
          width={91}
          height={Math.max(40, nivelSangre * 856)}
          rx={44}
          fill="#e63946"
        />
        {/* Glóbulos pesados arrastrados hacia abajo por 2G */}
        {[0, 1, 2, 3].map((k) => {
          const gy = 380 + ((dt * 8 + k * 210) % 740);
          return <circle key={k} cx={172} cy={gy} r={22} fill="#ff7582" stroke="#ffd6da" strokeWidth={4} opacity={0.85} />;
        })}
        {/* Etiqueta CEREBRO en la cima de la arteria */}
        <rect x={60} y={248} width={225} height={58} rx={18} fill="#140509" stroke="#f4c430" strokeWidth={4} />
        <text x={172} y={288} textAnchor="middle" fill="#ffd166" fontFamily="Fredoka" fontWeight={700} fontSize={34}>
          CEREBRO
        </text>

        {/* Corazón mecánico gigante latiendo a la derecha conectado a la arteria */}
        <path d="M 230 980 L 540 980" stroke="#ff595e" strokeWidth={38} strokeLinecap="round" />
        <g transform={`translate(765, 815) scale(${(escalaCorazon * 0.86).toFixed(3)})`}>
          <path
            d="M 0 175 C -195 45, -245 -105, -120 -175 C -45 -215, 0 -135, 0 -95 C 0 -135, 45 -215, 120 -175 C 245 -105, 195 45, 0 175 Z"
            fill="#e63946"
            stroke="#ffd6da"
            strokeWidth={10}
          />
          <text x={0} y={10} textAnchor="middle" fill="#fff4d2" fontFamily="Fredoka" fontWeight={700} fontSize={72}>
            2×
          </text>
          <text x={0} y={58} textAnchor="middle" fill="#ffd166" fontFamily="Nunito" fontWeight={800} fontSize={28}>
            PRESIÓN
          </text>
        </g>
      </svg>

      {/* Ajo operador bombeando la palanca del corazón con todo el cuerpo */}
      <AjoCinetico
        x={235}
        y={690 - pulso * 35}
        rot={-8 + pulso * 16}
        escala={0.82}
        accion="palanca"
        expresion={f >= cDesmayarte - 6 ? 'asustado' : 'esfuerzo'}
        vestuario="bombero"
        fase={fase}
      />

      {/* Titular dramático arriba a la derecha */}
      <div style={{position: 'absolute', left: 320, right: 56, top: 245, textAlign: 'left', pointerEvents: 'none'}}>
        <div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 64, color: '#fff4d2', textShadow: '0 6px 0 #1f0509', lineHeight: 1.0}}>
          {f >= cDesmayarte - 6 ? 'RIESGO DE DESMAYO' : 'SANGRE 2× PESADA'}
        </div>
        <div style={{marginTop: 8, fontFamily: 'Nunito', fontWeight: 800, fontSize: 30, color: '#ff9ca0'}}>
          {f >= cCorazon - 6 ? 'CORAZÓN AL DOBLE DE POTENCIA' : 'BAJA HACIA TUS PIES (2G)'}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// =================================================================================================
// PLANO 5 · "01:00 · VUELVE 1G" — Ajo rebota liviano flotando feliz en el aire
// =================================================================================================
export const Plano5Alivio1G: React.FC<{
  f: number;
  inicio: number;
  fase: number;
}> = ({f, inicio, fase}) => {
  const dt = f - inicio;
  const pAlivio = spring({frame: Math.max(0, dt), fps: 30, config: {damping: 10, stiffness: 140}});
  // Ajo salta súper alto y ligero con una pirueta alegre al volver 1G!
  const ajoY = interpolate(pAlivio, [0, 1], [820, 460], fijo) + Math.sin(fase * 3) * 28;
  const ajoRot = interpolate(dt, [0, 42], [-25, 10], fijo);

  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 42%, #134e4a 0%, #0b2d2e 60%, #06181a 100%)'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        {/* Flechas turquesas livianas subiendo hacia arriba */}
        {[160, 340, 740, 920].map((ux, i) => {
          const uy = 1180 - ((dt * 14 + i * 210) % 920);
          return (
            <g key={ux} transform={`translate(${ux}, ${uy})`} opacity={0.55}>
              <line x1={0} y1={60} x2={0} y2={0} stroke="#5fe0d0" strokeWidth={8} strokeLinecap="round" />
              <path d="M -18 22 L 0 -4 L 18 22" fill="none" stroke="#5fe0d0" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        })}
        <ellipse cx={540} cy={1275} rx={340} ry={42} fill="rgba(0,0,0,0.35)" stroke="#5fe0d0" strokeWidth={5} />
      </svg>

      <AjoCinetico
        x={280}
        y={ajoY}
        rot={ajoRot}
        escala={1.04}
        accion="aplaudir"
        expresion="feliz"
        fase={fase}
      />

      <div style={{position: 'absolute', left: 56, right: 56, top: 245, textAlign: 'center', pointerEvents: 'none'}}>
        <div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 94, color: '#5fe0d0', textShadow: '0 7px 0 #04191b', lineHeight: 0.96}}>
          ¡POR FIN 1G!
        </div>
        <div style={{marginTop: 8, fontFamily: 'Nunito', fontWeight: 800, fontSize: 32, color: '#fff4d2'}}>
          ASÍ SE SIENTE TU PESO NORMAL
        </div>
      </div>
    </AbsoluteFill>
  );
};
