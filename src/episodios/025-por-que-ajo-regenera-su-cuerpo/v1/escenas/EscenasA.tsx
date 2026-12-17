import {Audio} from '@remotion/media';
import type React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {AjoArticulado} from '../../../../comun/ajo/AjoArticulado';
import {ap, arcoSalto, avance, entra, fijo, TarjetaDato} from '../animar';
import {CamaraDinamica} from '../Camara';
import {Fondo025} from '../fondos';
import {AntebrazoCicatriz, HeliceAdn} from '../objetos';
import {ANTES, cueDe, vozEscena} from '../tiempos';

type Props = {style?: React.CSSProperties};

// Escena 1 · Gancho: AJO MISMO pierde su propia pata y los rayos X muestran hueso, músculo, nervios y piel
// creciendo en SU brazo, luego los rayos X bajan a SU corazón — con cámara dinámica acercándose a la acción.
export const Escena01: React.FC<Props> = () => {
  const f = useCurrentFrame();
  const c = cueDe(1);
  const cCicatriz = c('cicatriz');
  const cPata = c('pata');
  const cCorazon = c('corazon');
  const fase = f / 14;

  const progCicatriz = avance(f, cCicatriz - 10, cCicatriz + 28);
  // Cuando se menciona "pierde una pata", la pata de Ajo desaparece (0) y luego se reconstruye (0 -> 1)
  const perdida = f >= cPata - 10;
  const progPata = perdida ? avance(f, cPata + 8, cCorazon - 16) : undefined;
  const enCorazon = f >= cCorazon - 12;
  const progCorazon = avance(f, cCorazon - 4, cCorazon + 52);

  return (
    <AbsoluteFill>
      <Fondo025 tema="xochimilco" />
      <Audio src={vozEscena(1)} from={ANTES} />

      <CamaraDinamica
        planos={[
          {f: 0, zoom: 1.18, x: 250, y: 20},
          {f: cCicatriz + 18, zoom: 1.24, x: 280, y: 10},
          {f: cPata - 14, zoom: 1.0, x: 0, y: 0},
          {f: cPata + 12, zoom: 1.48, x: -240, y: -55},
          {f: cCorazon - 22, zoom: 1.54, x: -270, y: -60},
          {f: cCorazon + 10, zoom: 1.56, x: -120, y: -90},
          {f: cCorazon + 72, zoom: 1.02, x: 0, y: 0},
        ]}
      >
        {/* Izquierda: brazo humano con cicatriz */}
        <div style={{position: 'absolute', left: 105, top: 340, ...entra(f, 6)}}>
          <AntebrazoCicatriz progreso={progCicatriz} />
          <div style={{marginTop: -22, textAlign: 'center', opacity: ap(f, cCicatriz - 6)}}>
            <span
              style={{
                display: 'inline-block',
                padding: '8px 26px',
                borderRadius: 999,
                backgroundColor: 'rgba(244,196,48,0.2)',
                border: '2px solid #f4c430',
                color: '#f4c430',
                fontFamily: 'Fredoka',
                fontWeight: 700,
                fontSize: 34,
              }}
            >
              TÚ · CICATRIZ RÁPIDA
            </span>
          </div>
        </div>

        {/* AJO PROTAGONISTA: su propia pata derecha desaparece y se regenera con rayos X + luego rayos X en su corazón */}
        <AjoArticulado
          accion={enCorazon ? 'lupaPecho' : perdida ? 'examinarBrazo' : 'saludo'}
          expresion={enCorazon ? 'sorprendido' : (progPata ?? 1) < 0.25 ? 'asustado' : (progPata ?? 1) > 0.8 ? 'guino' : 'sorprendido'}
          pataDerRegen={enCorazon ? undefined : progPata}
          rayosX={enCorazon ? 'corazon' : perdida ? 'brazo' : 'ninguno'}
          rayosXProgreso={progCorazon}
          fase={fase}
          x={820}
          y={330 + Math.sin(fase) * 8}
          escala={1.14}
        />
      </CamaraDinamica>

      {/* Cabecera y rótulo de fase fuera de la cámara para que nunca se recorten al hacer zoom */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 38, display: 'flex', justifyContent: 'center', ...entra(f, 4)}}>
        <TarjetaDato titulo="¿POR QUÉ ÉL SÍ Y TÚ NO?" subtitulo="CICATRIZ VS. REGENERACIÓN EN VIVO" colorAcento="#f4c430" />
      </div>
      <div style={{position: 'absolute', right: 54, bottom: 52, opacity: ap(f, cPata - 6)}}>
        <TarjetaDato
          titulo={
            enCorazon
              ? 'CORAZÓN REPARADO'
              : (progPata ?? 0) < 0.2
                ? 'SIN PATA · BLASTEMA'
                : (progPata ?? 0) < 0.5
                  ? '1. HUESO NUEVO'
                  : (progPata ?? 0) < 0.8
                    ? '2. MÚSCULO + NERVIOS'
                    : '3. PIEL SIN CICATRIZ'
          }
          subtitulo={enCorazon ? 'RAYOS X EN EL PECHO DE AJO' : 'RAYOS X EN SU PROPIA PATA'}
          colorAcento={enCorazon ? '#e63946' : '#5fe0d0'}
          style={{padding: '12px 26px 14px'}}
        />
      </div>
    </AbsoluteFill>
  );
};

// Escena 2 · Los planos siguen en tu ADN: Ajo estudia los planos, ve dividirse la célula y JALA físicamente la caja fuerte!
export const Escena02: React.FC<Props> = () => {
  const f = useCurrentFrame();
  const c = cueDe(2);
  const cGenes = c('genes');
  const cInst = c('instrucciones');
  const cLlave = c('llave');
  const fase = f / 12;

  const cajaFuerte = avance(f, cLlave - 24, cLlave + 8);
  const tironeo = f >= cLlave - 8 ? Math.sin(f * 1.1) * 14 : 0;
  const division = avance(f, cInst - 8, cInst + 48);

  return (
    <AbsoluteFill>
      <Fondo025 tema="editorial" />
      <Audio src={vozEscena(2)} from={ANTES} />

      <CamaraDinamica
        planos={[
          {f: 0, zoom: 1.04, x: 40, y: 0},
          {f: cGenes + 20, zoom: 1.24, x: 160, y: -30},
          {f: cInst + 20, zoom: 1.32, x: 130, y: -120},
          {f: cLlave - 24, zoom: 1.02, x: 0, y: 0},
          {f: cLlave + 14, zoom: 1.28, x: -160, y: -40},
        ]}
      >
        {/* Mesa de planos arquitectónicos */}
        <div style={{position: 'absolute', left: 95, top: 248, opacity: ap(f, 8) * (1 - cajaFuerte * 0.85)}}>
          <svg width={1080} height={620} viewBox="0 0 1080 620">
            <rect x={24} y={24} width={1032} height={572} rx={28} fill="#144943" stroke="#0f766e" strokeWidth={6} />
            <rect x={44} y={44} width={992} height={532} rx={18} fill="none" stroke="rgba(95,224,208,0.4)" strokeWidth={2.5} strokeDasharray="10 8" />
            <text x={540} y={102} textAnchor="middle" fill="#fff4d2" fontFamily="Fredoka" fontWeight={700} fontSize={40}>
              PLANOS COMPARTIDOS DEL CUERPO
            </text>
            {/* Esqueletos comparados con pulsos recorriendo las conexiones */}
            <g transform="translate(150 180)" opacity={ap(f, cGenes - 12)}>
              <line x1={70} y1={240} x2={70} y2={120} stroke="#fff4d2" strokeWidth={18} strokeLinecap="round" />
              <line x1={70} y1={120} x2={22} y2={44} stroke="#fff4d2" strokeWidth={11} strokeLinecap="round" />
              <line x1={70} y1={120} x2={56} y2={16} stroke="#fff4d2" strokeWidth={11} strokeLinecap="round" />
              <line x1={70} y1={120} x2={92} y2={18} stroke="#fff4d2" strokeWidth={11} strokeLinecap="round" />
              <line x1={70} y1={120} x2={124} y2={52} stroke="#fff4d2" strokeWidth={11} strokeLinecap="round" />
              <text x={70} y={310} textAnchor="middle" fill="#f4c430" fontFamily="Nunito" fontWeight={800} fontSize={28}>
                HUMANO
              </text>
            </g>
            <g opacity={ap(f, cGenes)}>
              {[220, 290, 360].map((ly, i) => {
                const px = 320 + ((f * 5 + i * 110) % 370);
                return (
                  <g key={i}>
                    <line x1={320} y1={ly} x2={690} y2={ly} stroke="#5fe0d0" strokeWidth={4} strokeDasharray="12 10" />
                    <circle cx={px} cy={ly} r={11} fill="#f4c430" />
                  </g>
                );
              })}
              <text x={505} y={435} textAnchor="middle" fill="#5fe0d0" fontFamily="Fredoka" fontWeight={700} fontSize={32}>
                MISMOS GENES BASE
              </text>
            </g>
            <g transform="translate(740 190)" opacity={ap(f, cGenes - 12)}>
              <line x1={70} y1={230} x2={70} y2={120} stroke="#f6a5c0" strokeWidth={18} strokeLinecap="round" />
              <line x1={70} y1={120} x2={22} y2={52} stroke="#f6a5c0" strokeWidth={11} strokeLinecap="round" />
              <line x1={70} y1={120} x2={60} y2={24} stroke="#f6a5c0" strokeWidth={11} strokeLinecap="round" />
              <line x1={70} y1={120} x2={104} y2={28} stroke="#f6a5c0" strokeWidth={11} strokeLinecap="round" />
              <line x1={70} y1={120} x2={132} y2={66} stroke="#f6a5c0" strokeWidth={11} strokeLinecap="round" />
              <text x={70} y={300} textAnchor="middle" fill="#f6a5c0" fontFamily="Nunito" fontWeight={800} fontSize={28}>
                AJOLOTE
              </text>
            </g>
            {/* División celular animada 1 -> 2 -> 4 */}
            <g opacity={ap(f, cInst - 8)}>
              <circle cx={380 - division * 30} cy={508} r={22} fill="#f4c430" />
              <circle cx={380 + division * 30} cy={508} r={22} fill="#5fe0d0" opacity={division} />
              <text x={610} y={518} textAnchor="middle" fill="#fff4d2" fontFamily="Fredoka" fontWeight={700} fontSize={30}>
                1 CÉLULA → CUERPO ENTERO
              </text>
            </g>
          </svg>
        </div>

        {/* Caja fuerte gigante que vibra cuando Ajo tira físicamente de la manija */}
        <div
          style={{
            position: 'absolute',
            left: 550 + tironeo * 0.25,
            top: 280,
            opacity: cajaFuerte,
            transform: `scale(${0.86 + cajaFuerte * 0.14})`,
          }}
        >
          <svg width={520} height={540} viewBox="0 0 520 540">
            <rect x={40} y={40} width={440} height={460} rx={40} fill="#263238" stroke="#111827" strokeWidth={10} />
            <rect x={76} y={76} width={368} height={388} rx={26} fill="#37474f" stroke="#546e7a" strokeWidth={5} />
            {/* Manija metálica a la derecha que Ajo agarra */}
            <rect x={436} y={248} width={68} height={24} rx={10} fill="#f4c430" stroke="#7c5605" strokeWidth={4} />
            <circle cx={260} cy={250} r={96} fill="#1f2937" stroke="#f4c430" strokeWidth={10} />
            <path d="M 224 226 L 224 196 Q 224 162 260 162 Q 296 162 296 196 L 296 226" fill="none" stroke="#f4c430" strokeWidth={14} strokeLinecap="round" />
            <rect x={208} y={222} width={104} height={84} rx={16} fill="#f4c430" stroke="#7c5605" strokeWidth={5} />
            <text x={260} y={422} textAnchor="middle" fill="#fff4d2" fontFamily="Fredoka" fontWeight={700} fontSize={40}>
              ADN BLOQUEADO
            </text>
          </svg>
        </div>

        {/* Ajo primero señala los planos, luego corre y jala con TODO su cuerpo la manija de la caja fuerte */}
        <AjoArticulado
          accion={f >= cLlave - 14 ? 'tirar' : 'senalar'}
          expresion={f >= cLlave - 14 ? 'esfuerzo' : 'feliz'}
          voltear={f < cLlave - 14}
          fase={fase}
          x={interpolate(f, [0, cLlave - 24, cLlave - 6], [1260, 1260, 1020], fijo) + tironeo}
          y={340 + arcoSalto(f, cLlave - 24, cLlave - 6, 85)}
          escala={1.08}
        />
      </CamaraDinamica>

      <div style={{position: 'absolute', left: 0, right: 0, top: 42, display: 'flex', justifyContent: 'center', ...entra(f, 4)}}>
        <TarjetaDato claro titulo="LOS PLANOS SIGUEN EN TU ADN" subtitulo="NO TE FALTAN INSTRUCCIONES: ESTÁN BLOQUEADAS" colorAcento="#0f766e" />
      </div>
    </AbsoluteFill>
  );
};

// Escena 3 · Emergencia contra calma: cámara hace zoom al lado humano (Ajo bombero pegando cinta) y cruza al lado Ajo guía!
export const Escena03: React.FC<Props> = () => {
  const f = useCurrentFrame();
  const c = cueDe(3);
  const cAlarma = c('alarma');
  const cCinta = c('cinta');
  const cCalma = c('calma');
  const fase = f / 12;

  const pulsoSirena = f >= cAlarma && f < cCalma ? 0.5 + 0.5 * Math.sin(f / 4) : 0.15;
  const progCinta = avance(f, cCinta - 12, cCinta + 30);
  const progCalma = avance(f, cCalma - 10, cCalma + 40);

  return (
    <AbsoluteFill>
      <Fondo025 tema="dividido" />
      <Audio src={vozEscena(3)} from={ANTES} />

      <CamaraDinamica
        planos={[
          {f: 0, zoom: 1.0, x: 0, y: 0},
          {f: cAlarma + 12, zoom: 1.36, x: 350, y: -20},
          {f: cCalma - 24, zoom: 1.36, x: 340, y: -20},
          {f: cCalma + 12, zoom: 1.36, x: -350, y: -20},
          {f: cCalma + 140, zoom: 1.0, x: 0, y: 0},
        ]}
      >
        {/* Izquierda: TU CUERPO · ALARMA + Ajo bombero pegando cinta activamente */}
        <div style={{position: 'absolute', left: 70, top: 58, width: 820, display: 'flex', justifyContent: 'center'}}>
          <TarjetaDato titulo="TU CUERPO · ALARMA" subtitulo="MACRÓFAGOS + COLÁGENO" colorAcento="#f4c430" />
        </div>
        <div
          style={{
            position: 'absolute',
            left: 110,
            top: 222,
            width: 740,
            height: 16,
            borderRadius: 99,
            backgroundColor: '#e63946',
            opacity: pulsoSirena,
            boxShadow: '0 0 36px #e63946',
          }}
        />
        <div style={{position: 'absolute', left: 90, top: 280}}>
          <svg width={520} height={340} viewBox="0 0 520 340">
            <rect x={30} y={40} width={180} height={240} rx={24} fill="#8c2f39" stroke="#f3c6a5" strokeWidth={5} />
            <rect x={310} y={40} width={180} height={240} rx={24} fill="#8c2f39" stroke="#f3c6a5" strokeWidth={5} />
            {[0, 1, 2].map((i) => (
              <rect
                key={i}
                x={145}
                y={74 + i * 68}
                width={230 * progCinta}
                height={34}
                rx={8}
                fill="#f4c430"
                stroke="#7c5605"
                strokeWidth={4}
                transform={`rotate(${i === 1 ? -4 : 3} 260 ${90 + i * 68})`}
              />
            ))}
            <text x={260} y={322} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={32}>
              PARCHE RÍGIDO · COLÁGENO
            </text>
          </svg>
        </div>
        <AjoArticulado
          accion="pegarCinta"
          expresion={f >= cAlarma ? 'asustado' : 'pensativo'}
          vestuario="bombero"
          voltear
          fase={fase}
          x={495 + Math.sin(fase * 2) * 18}
          y={405}
          escala={0.96}
        />

        {/* Derecha: AJO · CALMA + Ajo guía moviendo varitas luminosas ordenando células */}
        <div style={{position: 'absolute', right: 70, top: 58, width: 820, display: 'flex', justifyContent: 'center', opacity: ap(f, cCalma - 18)}}>
          <TarjetaDato titulo="AJO · SEÑAL EN CALMA" subtitulo="PIEL LISA SIN CICATRIZ" colorAcento="#5fe0d0" />
        </div>
        <div style={{position: 'absolute', right: 90, top: 280, opacity: ap(f, cCalma - 14)}}>
          <svg width={520} height={340} viewBox="0 0 520 340">
            <rect x={30} y={40} width={180} height={240} rx={24} fill="#1f6f64" stroke="#5fe0d0" strokeWidth={5} />
            <rect x={310} y={40} width={180} height={240} rx={24} fill="#1f6f64" stroke="#5fe0d0" strokeWidth={5} />
            {/* Células rosadas deslizándose suavemente */}
            <rect x={210} y={46} width={100 * progCalma} height={228} rx={16} fill="#f6a5c0" stroke="#e05a8f" strokeWidth={4} />
            <text x={260} y={322} textAnchor="middle" fill="#5fe0d0" fontFamily="Fredoka" fontWeight={700} fontSize={32}>
              CUBIERTA LISA · SIN MARCA
            </text>
          </svg>
        </div>
        <div style={{opacity: ap(f, cCalma - 18)}}>
          <AjoArticulado
            accion="dirigir"
            expresion="feliz"
            vestuario="guia"
            fase={fase}
            x={980}
            y={405 + Math.sin(fase) * 8}
            escala={0.96}
          />
        </div>
      </CamaraDinamica>
    </AbsoluteFill>
  );
};

// Escena 4 · El blastema: Ajo rebobina el tiempo y los bloques vuelan a la cúpula de SU PROPIO brazo!
export const Escena04: React.FC<Props> = () => {
  const f = useCurrentFrame();
  const c = cueDe(4);
  const cReloj = c('reloj');
  const cBlastema = c('blastema');
  const cBloques = c('bloques');
  const fase = f / 12;

  const progDomo = avance(f, cBlastema - 14, cBlastema + 36);
  const progBloques = avance(f, cBloques - 10, cBloques + 40);

  return (
    <AbsoluteFill>
      <Fondo025 tema="biolab" />
      <Audio src={vozEscena(4)} from={ANTES} />

      <CamaraDinamica
        planos={[
          {f: 0, zoom: 1.04, x: 80, y: 0},
          {f: cReloj + 20, zoom: 1.24, x: -160, y: -20},
          {f: cBlastema + 24, zoom: 1.32, x: 40, y: -30},
          {f: cBloques + 36, zoom: 1.05, x: 0, y: 0},
        ]}
      >
        <div style={{position: 'absolute', left: 110, top: 260}}>
          <svg width={1160} height={620} viewBox="0 0 1160 620">
            {[
              {y: 90, label: 'MÚSCULO', color: '#e63946'},
              {y: 230, label: 'PIEL', color: '#f6a5c0'},
              {y: 370, label: 'TEJIDO', color: '#2a9d8f'},
            ].map((b, i) => {
              const dx = progDomo * 270;
              const dy = Math.sin(fase * 2 + i) * 10;
              return (
                <g key={b.label} transform={`translate(${50 + dx} ${b.y + dy}) rotate(${progDomo * (i - 1) * 8})`}>
                  <rect x={0} y={0} width={220} height={86} rx={18} fill={b.color} stroke="#fff4d2" strokeWidth={4} />
                  <rect x={28} y={-14} width={44} height={16} rx={5} fill={b.color} stroke="#fff4d2" strokeWidth={3} />
                  <rect x={144} y={-14} width={44} height={16} rx={5} fill={b.color} stroke="#fff4d2" strokeWidth={3} />
                  <text x={110} y={54} textAnchor="middle" fill="#fff4d2" fontFamily="Fredoka" fontWeight={700} fontSize={30}>
                    {b.label}
                  </text>
                </g>
              );
            })}

            {/* Espiral de rebobinado girando en tiempo real */}
            <g transform={`translate(470 270) rotate(${(-f * 4) % 360})`} opacity={ap(f, cReloj - 8)}>
              <circle cx={0} cy={0} r={54} fill="none" stroke="#f4c430" strokeWidth={8} strokeDasharray="70 30" />
              <polygon points="48,-24 68,6 34,8" fill="#f4c430" />
            </g>

            {/* Cúpula luminosa del blastema con piezas doradas brotando */}
            <g transform="translate(630 110)" opacity={ap(f, cBlastema - 12)}>
              <path
                d="M 40 360 Q 40 40 240 40 Q 440 40 440 360 Z"
                fill="rgba(95,224,208,0.22)"
                stroke="#5fe0d0"
                strokeWidth={7}
              />
              {[0, 1, 2, 3, 4, 5].map((k) => {
                const bx = 110 + (k % 3) * 95 + Math.sin(fase * 2 + k) * 8;
                const by = 225 + Math.floor(k / 3) * 66 - progBloques * 34;
                return (
                  <rect
                    key={k}
                    x={bx}
                    y={by}
                    width={68}
                    height={44}
                    rx={10}
                    fill="#f4c430"
                    stroke="#fff4d2"
                    strokeWidth={3.5}
                  />
                );
              })}
              <text x={240} y={422} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={40}>
                BLASTEMA · PIEZAS NUEVAS
              </text>
            </g>
          </svg>
        </div>

        <AjoArticulado
          accion="rebobinar"
          expresion="sorprendido"
          vestuario="tiempo"
          voltear
          fase={fase}
          x={1320}
          y={360 + Math.sin(fase) * 10}
          escala={1.08}
        />
      </CamaraDinamica>

      <div style={{position: 'absolute', left: 0, right: 0, top: 42, display: 'flex', justifyContent: 'center', ...entra(f, 4)}}>
        <TarjetaDato titulo="EL BLASTEMA" subtitulo="CÉLULAS ADULTAS QUE REBOBINAN SU RELOJ" colorAcento="#5fe0d0" />
      </div>
    </AbsoluteFill>
  );
};

// Escena 5 · GPS químico 2025: el gradiente 100 % -> 50 % -> 5 % y las enzimas CYP26B1 corren DIRECTAMENTE sobre el brazo de Ajo!
export const Escena05: React.FC<Props> = () => {
  const f = useCurrentFrame();
  const c = cueDe(5);
  const cGps = c('gps');
  const cEnzima = c('enzima');
  const fase = f / 12;

  const progGps = avance(f, Math.max(12, cGps - 140), Math.max(48, cGps - 60));
  const progScan = avance(f, Math.max(24, cGps - 90), cEnzima + 54);
  const scanX = interpolate(progScan, [0, 1], [820, 1080], fijo);

  return (
    <AbsoluteFill>
      <Fondo025 tema="biolab" />
      <Audio src={vozEscena(5)} from={ANTES} />

      <CamaraDinamica
        planos={[
          {f: 0, zoom: 1.04, x: 0, y: 0},
          {f: cGps + 10, zoom: 1.44, x: -40, y: -40},
          {f: cEnzima + 30, zoom: 1.54, x: -160, y: -60},
          {f: cEnzima + 120, zoom: 1.08, x: 0, y: 0},
        ]}
      >
        {/* Ajo explorador en grande extendiendo SU PROPIO brazo iluminado con el GPS químico */}
        <AjoArticulado
          accion="escanearBrazo"
          expresion="guino"
          vestuario="explorador"
          pataDerRegen={0.96}
          gpsQuimico={progGps}
          rayosX="brazo"
          fase={fase}
          x={430}
          y={270}
          escala={1.26}
        />

        {/* Línea de escáner vertical + lectura de porcentaje sobre el brazo real de Ajo (sin tapar su cara) */}
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
          <g opacity={progGps}>
            <line x1={scanX} y1={520} x2={scanX} y2={820} stroke="#fff4d2" strokeWidth={5} strokeDasharray="10 8" />
            <text x={965} y={485} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={32}>
              100 % HOMBRO → 5 % MANO
            </text>
            <text x={965} y={845} textAnchor="middle" fill="#ff9f68" fontFamily="Fredoka" fontWeight={700} fontSize={32}>
              50 % · CODO
            </text>
          </g>
        </svg>

        {/* Tarjetas de enzima y gen a la derecha */}
        <div style={{position: 'absolute', right: 110, top: 340, width: 520, display: 'flex', flexDirection: 'column', gap: 26, opacity: ap(f, cEnzima - 12)}}>
          <TarjetaDato titulo="ENZIMA CYP26B1" subtitulo="BORRA EL ÁCIDO RETINOICO HACIA LA PUNTA" colorAcento="#5fe0d0" />
          <TarjetaDato titulo="GEN SHOX" subtitulo="CÓDIGO POSTAL EXACTO DE LA PIEZA" colorAcento="#f4c430" />
        </div>
      </CamaraDinamica>

      <div style={{position: 'absolute', left: 0, right: 0, top: 42, display: 'flex', justifyContent: 'center', ...entra(f, 4)}}>
        <TarjetaDato titulo="EL GPS QUÍMICO (2025)" subtitulo="ÁCIDO RETINOICO + CYP26B1 · NATURE COMMUNICATIONS" colorAcento="#f4c430" />
      </div>
    </AbsoluteFill>
  );
};

// Escena 6 · Genoma 10× más grande: Ajo escalador TREPA físicamente con brazos y piernas la torre gigante de ADN!
export const Escena06: React.FC<Props> = () => {
  const f = useCurrentFrame();
  const c = cueDe(6);
  const cTreinta = c('treinta');
  const cDiez = c('diez');
  const cSetenta = c('setenta');
  const fase = f / 10;

  const sube = avance(f, cTreinta - 20, cSetenta + 20);
  const ajoY = interpolate(sube, [0, 1], [520, 180], fijo);

  return (
    <AbsoluteFill>
      <Fondo025 tema="biolab" />
      <Audio src={vozEscena(6)} from={ANTES} />

      <CamaraDinamica
        planos={[
          {f: 0, zoom: 1.24, x: 240, y: -120},
          {f: cTreinta + 40, zoom: 1.26, x: 240, y: 80},
          {f: cDiez + 10, zoom: 1.0, x: 0, y: 0},
          {f: cSetenta + 40, zoom: 1.12, x: -40, y: 20},
        ]}
      >
        {/* Hélice gigante de 32.000 millones que Ajo escala físicamente */}
        <div style={{position: 'absolute', left: 260, top: 185}}>
          <HeliceAdn alto={800} colorA="#f6a5c0" colorB="#5fe0d0" fase={fase * 0.7} />
        </div>

        {/* Ajo escalador agarrado y trepando peldaño a peldaño */}
        <AjoArticulado
          accion="escalar"
          expresion="sorprendido"
          vestuario="escalador"
          fase={fase}
          x={220}
          y={ajoY}
          escala={0.88}
        />

        <div style={{position: 'absolute', left: 660, top: 250, opacity: ap(f, cTreinta - 10)}}>
          <TarjetaDato titulo="32.000 MILLONES" subtitulo="PARES DE BASES · AJOLOTE" colorAcento="#f6a5c0" />
        </div>

        {/* Banquito pequeño de ADN humano a la derecha */}
        <div style={{position: 'absolute', left: 1360, top: 720, opacity: ap(f, cDiez - 8)}}>
          <HeliceAdn alto={220} colorA="#f4c430" colorB="#e63946" fase={fase} />
        </div>
        <div style={{position: 'absolute', left: 1180, top: 530, opacity: ap(f, cDiez - 4)}}>
          <TarjetaDato titulo="3.000 MILLONES" subtitulo="GENOMA HUMANO (10× MENOS)" colorAcento="#f4c430" />
        </div>

        <div style={{position: 'absolute', left: 660, top: 470, opacity: ap(f, cSetenta - 6)}}>
          <TarjetaDato titulo="~70 % REGULADOR · PAX7" subtitulo="ENCIENDE Y APAGA LAS INSTRUCCIONES" colorAcento="#5fe0d0" />
        </div>
      </CamaraDinamica>

      <div style={{position: 'absolute', left: 0, right: 0, top: 42, display: 'flex', justifyContent: 'center', ...entra(f, 4)}}>
        <TarjetaDato titulo="UN MANUAL 10 VECES MÁS GRANDE" subtitulo="NATURE (2018) · SECUENCIACIÓN DEL GENOMA" colorAcento="#5fe0d0" />
      </div>
    </AbsoluteFill>
  );
};

// Escena 7 · Corazón, médula y cerebro + neotenia: Ajo NADA de verdad por el canal mientras los rayos X recorren SU cuerpo!
export const Escena07: React.FC<Props> = () => {
  const f = useCurrentFrame();
  const c = cueDe(7);
  const cCor = c('corazon');
  const cMed = c('medula');
  const cCer = c('cerebro');
  const cNeo = c('neotenia');
  const fase = f / 10;

  const etapa = f >= cNeo - 8 ? 3 : f >= cCer - 10 ? 2 : f >= cMed - 10 ? 1 : 0;
  const ajoX = interpolate(f, [0, cMed, cCer, cNeo + 40], [240, 620, 960, 720], fijo);
  const ajoY = 310 + Math.sin(fase * 1.4) * 28;
  const modoRx = etapa === 0 ? 'corazon' : etapa === 1 ? 'medula' : etapa === 2 ? 'cerebro' : 'ninguno';

  return (
    <AbsoluteFill>
      <Fondo025 tema="xochimilco" />
      <Audio src={vozEscena(7)} from={ANTES} />

      <CamaraDinamica
        planos={[
          {f: 0, zoom: 1.06, x: 180, y: 0},
          {f: cCor + 20, zoom: 1.48, x: 260, y: -40},
          {f: cMed + 20, zoom: 1.44, x: 40, y: -40},
          {f: cCer + 20, zoom: 1.52, x: -200, y: 40},
          {f: cNeo + 14, zoom: 1.04, x: 0, y: 0},
        ]}
      >
        {/* Estela dinámica de burbujas detrás de Ajo nadando */}
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <circle
              key={k}
              cx={ajoX + 60 - k * 54}
              cy={ajoY + 340 + Math.sin(fase * 2 + k) * 18}
              r={14 - k * 1.6}
              fill="rgba(190,250,240,0.22)"
              stroke="#5fe0d0"
              strokeWidth={2.5}
            />
          ))}
        </svg>

        {/* Ajo nadando con brazadas y pataleo reales + rayos X en SU propio corazón -> médula -> cerebro */}
        <AjoArticulado
          accion={etapa === 3 ? 'saludo' : 'nadar'}
          expresion={etapa === 3 ? 'guino' : 'feliz'}
          rayosX={modoRx}
          rayosXProgreso={avance(f, cCor, cCor + 50)}
          fase={fase}
          x={ajoX}
          y={ajoY - 35}
          rotacion={etapa === 3 ? 0 : 12 + Math.sin(fase) * 4}
          escala={1.12}
        />
      </CamaraDinamica>

      {/* Cartel dinámico del órgano activo anclado fuera de la cámara (cero recorte al hacer zoom) */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 38, display: 'flex', justifyContent: 'center', gap: 26}}>
        <TarjetaDato
          titulo="1. CORAZÓN"
          subtitulo="SIN TEJIDO RÍGIDO"
          colorAcento={etapa === 0 ? '#e63946' : '#2a9d8f'}
          style={{opacity: etapa === 0 ? 1 : 0.45, transform: `scale(${etapa === 0 ? 1.06 : 0.94})`}}
        />
        <TarjetaDato
          titulo="2. MÉDULA ESPINAL"
          subtitulo="RECONECTA NERVIOS"
          colorAcento={etapa === 1 ? '#5fe0d0' : '#2a9d8f'}
          style={{opacity: etapa === 1 ? 1 : 0.45, transform: `scale(${etapa === 1 ? 1.06 : 0.94})`}}
        />
        <TarjetaDato
          titulo="3. CEREBRO"
          subtitulo="NEURONAS NUEVAS"
          colorAcento={etapa === 2 ? '#f4c430' : '#2a9d8f'}
          style={{opacity: etapa === 2 ? 1 : 0.45, transform: `scale(${etapa === 2 ? 1.06 : 0.94})`}}
        />
      </div>

      <div style={{position: 'absolute', left: 0, right: 0, top: 42, display: 'flex', justifyContent: 'center', ...entra(f, 4)}}>
        <TarjetaDato
          titulo={etapa === 3 ? 'NEOTENIA · SIEMPRE JUVENIL' : 'RAYOS X EN VIVO: ÓRGANOS VITALES'}
          subtitulo="CORAZÓN · MÉDULA · CEREBRO · BRANQUIAS"
          colorAcento="#5fe0d0"
        />
      </div>
    </AbsoluteFill>
  );
};

// Escena 8 · El giro evolutivo: Ajo bombero SALTA físicamente en el aire hacia el plato del escudo contra bacterias!
export const Escena08: React.FC<Props> = () => {
  const f = useCurrentFrame();
  const c = cueDe(8);
  const cCic = c('cicatriz');
  const cBac = c('bacterias');
  const cHor = c('horas');
  const fase = f / 12;

  const saltoT = avance(f, cHor - 20, cHor + 14);
  const enAire = f >= cHor - 18 && f <= cHor + 12;
  const inclinacion = interpolate(avance(f, cHor - 6, cHor + 20), [0, 1], [-10, 16], fijo);
  const ajoX = interpolate(saltoT, [0, 1], [60, 1380], fijo);
  const ajoY = 395 + arcoSalto(f, cHor - 20, cHor + 14, 210);

  return (
    <AbsoluteFill>
      <Fondo025 tema="editorial" />
      <Audio src={vozEscena(8)} from={ANTES} />

      <CamaraDinamica
        planos={[
          {f: 0, zoom: 1.05, x: 100, y: 0},
          {f: cBac + 10, zoom: 1.22, x: -160, y: -20},
          {f: cHor + 14, zoom: 1.26, x: -190, y: -30},
          {f: cHor + 80, zoom: 1.02, x: 0, y: 0},
        ]}
      >
        <div style={{position: 'absolute', left: 430, top: 240}}>
          <svg width={1040} height={660} viewBox="0 0 1040 660">
            <rect x={494} y={140} width={52} height={430} rx={18} fill="#7c5605" />
            <rect x={360} y={550} width={320} height={46} rx={18} fill="#9e6d08" />
            <g transform={`rotate(${inclinacion.toFixed(1)} 520 170)`}>
              <rect x={140} y={156} width={760} height={28} rx={14} fill="#f4c430" stroke="#7c5605" strokeWidth={5} />
              <line x1={210} y1={184} x2={210} y2={340} stroke="#7c5605" strokeWidth={6} />
              <rect x={80} y={336} width={260} height={116} rx={24} fill="#144943" stroke="#0f766e" strokeWidth={5} />
              <text x={210} y={388} textAnchor="middle" fill="#5fe0d0" fontFamily="Fredoka" fontWeight={700} fontSize={36}>
                SEMANAS
              </text>
              <text x={210} y={426} textAnchor="middle" fill="#fff4d2" fontFamily="Nunito" fontWeight={800} fontSize={22}>
                HERIDA ABIERTA
              </text>
              <line x1={830} y1={184} x2={830} y2={340} stroke="#7c5605" strokeWidth={6} />
              <rect x={700} y={336} width={260} height={116} rx={24} fill="#b91c1c" stroke="#f4c430" strokeWidth={6} />
              <text x={830} y={388} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={36}>
                HORAS
              </text>
              <text x={830} y={426} textAnchor="middle" fill="#fff4d2" fontFamily="Nunito" fontWeight={800} fontSize={22}>
                CIERRE Y ESCUDO
              </text>
            </g>
            {/* Bacterias rebotando fuera del escudo */}
            {[0, 1, 2, 3, 4].map((k) => {
              const bx = 910 + Math.abs(Math.sin(fase * 2.2 + k)) * 90;
              const by = 260 + k * 52;
              return (
                <circle key={k} cx={bx} cy={by} r={15} fill="#374151" stroke="#e63946" strokeWidth={4} opacity={ap(f, cBac - 8)} />
              );
            })}
          </svg>
        </div>

        <AjoArticulado
          accion={enAire ? 'saltar' : f >= cHor ? 'pegarCinta' : 'senalar'}
          expresion={f >= cCic ? 'sorprendido' : 'pensativo'}
          vestuario="bombero"
          voltear={f >= cHor}
          fase={fase}
          x={ajoX}
          y={ajoY}
          escala={1.0}
        />
      </CamaraDinamica>

      <div style={{position: 'absolute', left: 0, right: 0, top: 42, display: 'flex', justifyContent: 'center', ...entra(f, 4)}}>
        <TarjetaDato claro titulo="NO FUE UN DEFECTO: FUE SUPERVIVENCIA" subtitulo="VELOCIDAD CONTRA PERFECCIÓN" colorAcento="#b91c1c" />
      </div>
    </AbsoluteFill>
  );
};
