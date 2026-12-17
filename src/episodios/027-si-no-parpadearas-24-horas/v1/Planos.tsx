import type React from 'react';
import {AbsoluteFill, Easing, interpolate, spring} from 'remotion';
import {AjoCinetico} from '../../../comun/shorts/AjoCinetico';

const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// =================================================================================================
// PLANO 1 · "DUELO DE MIRADAS EN CONSULTA" — Carta Snellen + Ajo acercándose gigante a cámara
// =================================================================================================
export const Plano1Reto: React.FC<{
  f: number;
  fase: number;
  fin: number;
}> = ({f, fase, fin}) => {
  const p = interpolate(f, [0, Math.max(20, fin)], [0, 1], {...fijo, easing: Easing.out(Easing.cubic)});
  // En cuadro 0 Ajo está bien encuadrado desafiando; luego se inclina y se acerca a la lente!
  const escala = interpolate(p, [0, 1], [1.06, 1.38], fijo);
  const ajoX = interpolate(p, [0, 1], [285, 200], fijo);
  const ajoY = interpolate(p, [0, 1], [665, 560], fijo);
  const ajoRot = Math.sin(fase * 2) * 5;

  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 35%, #fcf9f2 0%, #efe4ce 64%, #dccba9 100%)'}}>
      {/* Carta oftalmológica Snellen grande con líneas de consultorio */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 305,
          textAlign: 'center',
          opacity: 0.36,
          fontFamily: 'Fredoka',
          fontWeight: 700,
          color: '#1e293b',
          lineHeight: 1.04,
        }}
      >
        <div style={{fontSize: 130}}>E</div>
        <div style={{fontSize: 88, letterSpacing: 28}}>F P</div>
        <div style={{fontSize: 64, letterSpacing: 22}}>T O Z</div>
        <div style={{fontSize: 46, letterSpacing: 18}}>L P E D</div>
      </div>

      {/* Destellos de "duelo de miradas" alrededor de los ojos */}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
        {p > 0.2 ? (
          <g stroke="#0f766e" strokeWidth={7} strokeLinecap="round" opacity={0.55}>
            <line x1={120} y1={520} x2={220} y2={600} />
            <line x1={960} y1={520} x2={860} y2={600} />
            <line x1={95} y1={790} x2={205} y2={760} />
            <line x1={985} y1={790} x2={875} y2={760} />
          </g>
        ) : null}
      </svg>

      <AjoCinetico
        x={ajoX}
        y={ajoY}
        rot={ajoRot}
        escala={escala}
        accion={p > 0.3 ? 'senalar' : 'reposo'}
        expresion="sorprendido"
        vestuario="medico"
        fase={fase}
      />
    </AbsoluteFill>
  );
};

// =================================================================================================
// PLANO 2 · "PRIMER PLANO EXTREMO DEL OJO (10 s)" — Globo ocular gigante + película de lágrimas agrietándose
// =================================================================================================
export const Plano2OjoGigante: React.FC<{
  f: number;
  inicio: number;
  cRomperse: number;
  fase: number;
}> = ({f, inicio, cRomperse, fase}) => {
  const dt = f - inicio;
  const pGrieta = interpolate(f, [cRomperse - 10, cRomperse + 38], [0, 1], {...fijo, easing: Easing.out(Easing.quad)});
  // Mini-Ajo corriendo en la base del ojo tratando de arrojar gotas de agua hacia arriba
  const ajoX = interpolate(dt, [0, 95], [40, 220], fijo);
  const gotaY = 920 - ((dt * 14) % 340);

  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #164e4a 0%, #0a2928 62%, #051616 100%)'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        {/* Ojo gigante ocupando 75% del encuadre */}
        <circle cx={560} cy={700} r={390} fill="#fffaf0" stroke="#1e293b" strokeWidth={14} />
        {/* Iris turquesa brillante */}
        <circle cx={590} cy={700} r={195} fill="#0d9488" stroke="#134e4a" strokeWidth={10} />
        <circle cx={590} cy={700} r={145} fill="#14b8a6" />
        {/* Pupila */}
        <circle cx={590} cy={700} r={86} fill="#0f172a" />
        {/* Brillo especular del ojo que se va apagando al secarse */}
        <ellipse cx={535} cy={635} rx={36} ry={24} fill="#ffffff" opacity={1 - pGrieta * 0.75} transform="rotate(-24 535 635)" />

        {/* Película celeste de lágrimas envolviendo el ojo y ROMPIÉNDOSE en parches */}
        <circle
          cx={560}
          cy={700}
          r={408}
          fill="none"
          stroke="#5fe0d0"
          strokeWidth={18}
          strokeDasharray={pGrieta > 0.1 ? `${Math.round(90 - pGrieta * 55)} ${Math.round(14 + pGrieta * 58)}` : 'none'}
          strokeLinecap="round"
          opacity={1 - pGrieta * 0.35}
        />

        {/* Grietas oscuras de sequedad expandiéndose sobre la superficie ocular */}
        {pGrieta > 0.05 ? (
          <g stroke="#b91c1c" strokeWidth={8} strokeLinecap="round" fill="none" opacity={pGrieta}>
            <path d={`M 330 560 L ${330 + 130 * pGrieta} ${560 + 85 * pGrieta} L ${330 + 210 * pGrieta} ${560 + 40 * pGrieta}`} />
            <path d={`M 790 540 L ${790 - 110 * pGrieta} ${540 + 95 * pGrieta} L ${790 - 150 * pGrieta} ${540 + 170 * pGrieta}`} />
            <path d={`M 420 920 L ${420 + 100 * pGrieta} ${920 - 80 * pGrieta} L ${420 + 190 * pGrieta} ${920 - 50 * pGrieta}`} />
          </g>
        ) : null}

        {/* Gotita de lágrima que lanza Ajo hacia arriba */}
        <path d={`M ${ajoX + 340} ${gotaY} Q ${ajoX + 364} ${gotaY + 38} ${ajoX + 340} ${gotaY + 54} Q ${ajoX + 316} ${gotaY + 38} ${ajoX + 340} ${gotaY} Z`} fill="#5fe0d0" />
      </svg>

      {/* Titular cinético grande despejado del cronómetro */}
      <div style={{position: 'absolute', left: 56, right: 56, top: 222, textAlign: 'center', pointerEvents: 'none'}}>
        <div
          style={{
            fontFamily: 'Fredoka',
            fontWeight: 700,
            fontSize: 74,
            color: pGrieta > 0.4 ? '#fca5a5' : '#5fe0d0',
            textShadow: '0 6px 0 #041515',
            lineHeight: 0.98,
          }}
        >
          {pGrieta > 0.35 ? 'LÁGRIMAS ROTAS' : '10 SEGUNDOS'}
        </div>
      </div>

      {/* Mini-Ajo corriendo abajo a la izquierda intentando hidratar el ojo */}
      <AjoCinetico
        x={ajoX}
        y={845}
        rot={Math.sin(fase * 3) * 8}
        escala={0.72}
        accion="saltar"
        expresion="esfuerzo"
        vestuario="medico"
        fase={fase}
      />
    </AbsoluteFill>
  );
};

// =================================================================================================
// PLANO 3 · "VIAJE DENTRO DE LA CÓRNEA" — Ajo buzo cruza nadando y atrapando burbujas de O2 sin vasos sanguíneos
// =================================================================================================
export const Plano3Cornea: React.FC<{
  f: number;
  inicio: number;
  cOxigeno: number;
  fase: number;
}> = ({f, inicio, cOxigeno, fase}) => {
  const dt = f - inicio;
  // Ajo buzo cruza nadando de izquierda a derecha por dentro del cristal transparente de la córnea!
  const ajoX = interpolate(dt, [0, 175], [-60, 560], fijo);
  const ajoY = 640 + Math.sin(fase * 2) * 58;
  const o2Brillo = interpolate(f, [cOxigeno - 8, cOxigeno + 12], [0.45, 1], fijo);

  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #063b47 0%, #0a5869 48%, #04252e 100%)'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        {/* Cúpula cristalina de la córnea (paredes celulares transparentes arriba y abajo) */}
        <path d="M -40 420 Q 540 270 1120 420 L 1120 0 L -40 0 Z" fill="rgba(95,224,208,0.22)" />
        <path d="M -40 420 Q 540 270 1120 420" fill="none" stroke="#5fe0d0" strokeWidth={12} />
        <path d="M -40 1200 Q 540 1090 1120 1200 L 1120 1920 L -40 1920 Z" fill="rgba(4,24,30,0.65)" />
        <path d="M -40 1200 Q 540 1090 1120 1200" fill="none" stroke="#2dd4bf" strokeWidth={8} strokeDasharray="24 18" />

        {/* Burbujas brillantes de O2 bajando desde la capa de lágrimas superior */}
        {[170, 340, 530, 720, 890].map((bx, i) => {
          const by = 380 + ((dt * (5 + i * 0.7) + i * 130) % 690);
          return (
            <g key={bx} transform={`translate(${bx + Math.sin(fase + i) * 24}, ${by})`} opacity={o2Brillo}>
              <circle cx={0} cy={0} r={42} fill="rgba(95,224,208,0.28)" stroke="#a5f3fc" strokeWidth={5} />
              <text x={0} y={13} textAnchor="middle" fill="#ffffff" fontFamily="Fredoka" fontWeight={700} fontSize={34}>
                O₂
              </text>
            </g>
          );
        })}

        {/* Vena roja tachada a la derecha ("0 VASOS SANGUÍNEOS") */}
        <g transform="translate(830, 490)">
          <path d="M 0 0 C 30 60, -25 110, 15 170" fill="none" stroke="#ef4444" strokeWidth={14} strokeLinecap="round" opacity={0.45} />
          <line x1={-36} y1={20} x2={56} y2={150} stroke="#ff4d5a" strokeWidth={12} strokeLinecap="round" />
          <line x1={56} y1={20} x2={-36} y2={150} stroke="#ff4d5a" strokeWidth={12} strokeLinecap="round" />
          <text x={10} y={208} textAnchor="middle" fill="#fca5a5" fontFamily="Fredoka" fontWeight={700} fontSize={30}>
            0 VASOS
          </text>
        </g>
      </svg>

      {/* Ajo buzo nadando horizontalmente cruzando toda la córnea */}
      <AjoCinetico
        x={ajoX}
        y={ajoY}
        rot={16 + Math.sin(fase * 2) * 7}
        escala={0.86}
        accion="bucear"
        expresion="feliz"
        vestuario="buceo"
        fase={fase}
      />

      {/* Titular cinético limpio arriba despejado del cronómetro */}
      <div style={{position: 'absolute', left: 56, right: 56, top: 222, textAlign: 'center', pointerEvents: 'none'}}>
        <div
          style={{
            fontFamily: 'Fredoka',
            fontWeight: 700,
            fontSize: 74,
            color: '#fff4d2',
            textShadow: '0 6px 0 #04252e',
            lineHeight: 0.98,
          }}
        >
          CÓRNEA RESPIRA O₂
        </div>
        <div style={{marginTop: 6, fontFamily: 'Nunito', fontWeight: 800, fontSize: 30, color: '#5fe0d0'}}>
          DISUELTO EN TUS LÁGRIMAS
        </div>
      </div>
    </AbsoluteFill>
  );
};

// =================================================================================================
// PLANO 4 · "PANTALLA PARTIDA ARRIBA / ABAJO: SEQUEDAD vs. VISIÓN BORROSA"
// =================================================================================================
export const Plano4Borroso: React.FC<{
  f: number;
  inicio: number;
  cBorroso: number;
  fase: number;
}> = ({f, inicio, cBorroso, fase}) => {
  const dt = f - inicio;
  const nivelO2 = Math.round(interpolate(dt, [0, 95], [88, 38], fijo));
  const desenfoque = interpolate(f, [cBorroso - 18, cBorroso + 16], [0.5, 9], fijo);
  const popBorroso = spring({frame: Math.max(0, f - (cBorroso - 6)), fps: 30, config: {damping: 11, stiffness: 220}});

  return (
    <AbsoluteFill>
      {/* MITAD SUPERIOR: Superficie evaporándose y O2 rebotando afuera */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 1080,
          height: 675,
          overflow: 'hidden',
          background: 'linear-gradient(180deg, #2b0f14 0%, #521822 100%)',
        }}
      >
        <svg width={1080} height={675} viewBox="0 0 1080 675">
          {/* Ondas de evaporación subiendo */}
          {[200, 420, 640, 860].map((ex, i) => {
            const ey = 560 - ((dt * 10 + i * 90) % 320);
            return (
              <path
                key={ex}
                d={`M ${ex} ${ey} Q ${ex + 24} ${ey - 40} ${ex} ${ey - 80}`}
                fill="none"
                stroke="#fca5a5"
                strokeWidth={7}
                strokeLinecap="round"
                opacity={0.65}
              />
            );
          })}
          {/* Barra grande de O2 cayendo en picada */}
          <rect x={140} y={470} width={800} height={58} rx={29} fill="#1f090d" stroke="#f4c430" strokeWidth={5} />
          <rect x={146} y={476} width={Math.max(40, (788 * nivelO2) / 100)} height={46} rx={23} fill="#ef4444" />
          <text x={540} y={395} textAnchor="middle" fill="#ffd166" fontFamily="Fredoka" fontWeight={700} fontSize={78}>
            OXÍGENO O₂: {nivelO2} %
          </text>
          <text x={540} y={592} textAnchor="middle" fill="#fecaca" fontFamily="Nunito" fontWeight={800} fontSize={32}>
            SIN LÁGRIMAS, EL O₂ NO ENTRA
          </text>
        </svg>
      </div>

      {/* MITAD INFERIOR: POV consulta desenfocándose brutalmente */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 675,
          width: 1080,
          height: 1245,
          overflow: 'hidden',
          background: 'radial-gradient(ellipse at 50% 35%, #faf4e6 0%, #e4d4b4 100%)',
        }}
      >
        <div style={{filter: `blur(${desenfoque.toFixed(1)}px)`}}>
          <div
            style={{
              position: 'absolute',
              left: 70,
              top: 60,
              fontFamily: 'Fredoka',
              fontWeight: 700,
              color: '#1e293b',
              lineHeight: 1.05,
            }}
          >
            <div style={{fontSize: 150}}>E</div>
            <div style={{fontSize: 96, letterSpacing: 24}}>F P</div>
            <div style={{fontSize: 72, letterSpacing: 18}}>T O Z</div>
          </div>
          <AjoCinetico
            x={470}
            y={45}
            rot={Math.sin(fase * 3) * 6}
            escala={0.86}
            accion="examinarBrazo"
            expresion="dudoso"
            vestuario="medico"
            fase={fase}
          />
        </div>

        {/* Sello nítido encima de lo borroso */}
        {f >= cBorroso - 6 ? (
          <div
            style={{
              position: 'absolute',
              left: 60,
              right: 60,
              top: 390,
              textAlign: 'center',
              transform: `scale(${popBorroso.toFixed(3)}) rotate(-3deg)`,
              fontFamily: 'Fredoka',
              fontWeight: 700,
              fontSize: 92,
              color: '#b91c1c',
              textShadow: '0 6px 0 #fff8eb',
            }}
          >
            ¡VES BORROSO!
          </div>
        ) : null}
      </div>

      {/* Línea divisoria horizontal */}
      <div style={{position: 'absolute', left: 0, top: 671, width: 1080, height: 8, backgroundColor: '#f4c430'}} />
    </AbsoluteFill>
  );
};

// =================================================================================================
// PLANO 5 · "SALA DE CONTROL CEREBRAL: 24H → AJO APLASTA EL BOTÓN DE PARPADEO FORZADO"
// =================================================================================================
export const Plano5Cerebro: React.FC<{
  f: number;
  inicio: number;
  cCerebro: number;
  cAuto: number;
  fase: number;
}> = ({f, inicio, cCerebro, cAuto, fase}) => {
  const dt = f - inicio;
  const horas = Math.min(24, Math.max(1, Math.round(interpolate(dt, [0, 42], [1, 24], fijo))));

  // Ajo salta en arco desde la izquierda y APLASTA el botón rojo gigante justo antes de cAuto!
  const pSalto = interpolate(f, [cCerebro - 4, cAuto - 6], [0, 1], {...fijo, easing: Easing.inOut(Easing.quad)});
  const botonHundido = f >= cAuto - 8 ? 34 : 0;

  const ajoX = interpolate(pSalto, [0, 1], [35, 310], fijo);
  const ajoY =
    f < cCerebro - 4
      ? 610 + Math.sin(fase * 4) * 14
      : 610 - Math.sin(pSalto * Math.PI) * 320 + botonHundido;
  const ajoRot = pSalto > 0.05 && pSalto < 0.95 ? interpolate(pSalto, [0, 1], [-18, 22], fijo) : 0;
  const sx = f >= cAuto - 8 && f < cAuto + 4 ? 1.32 : 1;
  const sy = f >= cAuto - 8 && f < cAuto + 4 ? 0.74 : 1;

  // Luz roja de alerta parpadeante antes del botón
  const pulso = f < cAuto - 6 ? 0.35 + Math.abs(Math.sin(fase * 4)) * 0.45 : 0;

  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #3b1330 0%, #1e0a1d 60%, #0d0510 100%)'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        {/* Destello rojo de alarma cerebral */}
        <circle cx={540} cy={520} r={480} fill="#ef4444" opacity={pulso * 0.25} />
        {/* Consola del cerebro con botón rojo gigante en el centro-abajo */}
        <path d="M 110 1160 L 970 1160 L 1030 1320 L 50 1320 Z" fill="#334155" stroke="#94a3b8" strokeWidth={6} />
        {/* Base metálica del botón */}
        <ellipse cx={540} cy={1185} rx={210} ry={48} fill="#1e293b" stroke="#f4c430" strokeWidth={6} />
        {/* Cúpula roja del botón que se hunde al caer Ajo encima */}
        <rect x={380} y={1080 + botonHundido} width={320} height={105 - botonHundido * 0.5} rx={48} fill="#ef4444" stroke="#fecaca" strokeWidth={7} />
        <text x={540} y={1145 + botonHundido * 0.7} textAnchor="middle" fill="#ffffff" fontFamily="Fredoka" fontWeight={700} fontSize={40}>
          PARPADEO
        </text>
      </svg>

      {/* Contador de alerta 24 HORAS despejado del cronómetro */}
      <div style={{position: 'absolute', left: 56, right: 56, top: 245, textAlign: 'center', pointerEvents: 'none'}}>
        <div
          style={{
            fontFamily: 'Fredoka',
            fontWeight: 700,
            fontSize: 96,
            color: f >= cAuto - 6 ? '#5fe0d0' : '#ff595e',
            textShadow: '0 7px 0 #140510',
            lineHeight: 0.95,
          }}
        >
          {f >= cAuto - 6 ? '¡REFLEJO ACTIVADO!' : `${horas} HORAS`}
        </div>
        <div style={{marginTop: 8, fontFamily: 'Nunito', fontWeight: 800, fontSize: 32, color: '#fff4d2'}}>
          {f >= cAuto - 6 ? 'TU CEREBRO TOMA EL CONTROL' : 'DAÑO EN LA CÓRNEA'}
        </div>
      </div>

      {/* Ajo saltando sobre el botón rojo gigante del reflejo automático */}
      <AjoCinetico
        x={ajoX}
        y={ajoY}
        rot={ajoRot}
        sx={sx}
        sy={sy}
        escala={0.86}
        accion={f >= cAuto - 6 ? 'aplaudir' : 'saltar'}
        expresion={f >= cAuto - 6 ? 'feliz' : 'esfuerzo'}
        vestuario="medico"
        fase={fase}
      />
    </AbsoluteFill>
  );
};
