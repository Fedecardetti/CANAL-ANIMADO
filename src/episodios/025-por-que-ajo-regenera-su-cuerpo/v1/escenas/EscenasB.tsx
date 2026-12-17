import {Audio} from '@remotion/media';
import type React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {AjoArticulado} from '../../../../comun/ajo/AjoArticulado';
import {ap, avance, entra, fijo, TarjetaDato} from '../animar';
import {CamaraDinamica} from '../Camara';
import {Fondo025} from '../fondos';
import {CorazonVector, DedoInfantilHuella, HigadoRegeneracion} from '../objetos';
import {ANTES, cueDe, vozEscena} from '../tiempos';

type Props = {style?: React.CSSProperties};

// Escena 9 · El freno contra el cáncer: Ajo agente de tránsito JALA físicamente la palanca roja de emergencia!
export const Escena09: React.FC<Props> = () => {
  const f = useCurrentFrame();
  const c = cueDe(9);
  const cCancer = c('cancer');
  const cFrenos = c('frenos');
  const fase = f / 12;

  const frenado = avance(f, cFrenos - 8, cFrenos + 18);
  const velocidad = 1 - frenado;
  const palancaAng = interpolate(frenado, [0, 1], [-32, 36], fijo);

  return (
    <AbsoluteFill>
      <Fondo025 tema="cuerpo" />
      <Audio src={vozEscena(9)} from={ANTES} />

      <CamaraDinamica
        planos={[
          {f: 0, zoom: 1.15, x: 180, y: 0},
          {f: cCancer + 15, zoom: 1.28, x: 220, y: -15},
          {f: cFrenos - 6, zoom: 1.38, x: -240, y: -60},
          {f: cFrenos + 55, zoom: 1.04, x: 0, y: 0},
        ]}
      >
        <div style={{position: 'absolute', left: 95, top: 300}}>
          <svg width={1180} height={540} viewBox="0 0 1180 540">
            <rect x={40} y={240} width={1080} height={74} rx={36} fill="#1f1116" stroke="#f4c430" strokeWidth={5} />
            {[0, 1, 2, 3, 4, 5, 6].map((k) => {
              const x = ((k * 150 + f * 9 * velocidad) % 980) + 70;
              const alerta = f >= cCancer - 8 && frenado < 0.7;
              return (
                <g key={k} transform={`translate(${x} 174)`}>
                  <circle
                    cx={0}
                    cy={0}
                    r={alerta ? 44 + Math.sin(f / 3 + k) * 8 : 36}
                    fill={frenado > 0.6 ? '#2a9d8f' : alerta ? '#e63946' : '#f4c430'}
                    stroke="#fff4d2"
                    strokeWidth={4}
                  />
                  <circle cx={0} cy={0} r={14} fill="rgba(255,244,210,0.45)" />
                </g>
              );
            })}
            {/* Palanca de emergencia que Ajo jala físicamente */}
            <g transform="translate(1060 390)">
              <rect x={-48} y={32} width={96} height={42} rx={12} fill="#374151" />
              <g transform={`rotate(${palancaAng.toFixed(1)} 0 32)`}>
                <line x1={0} y1={32} x2={0} y2={-96} stroke="#e5e7eb" strokeWidth={14} strokeLinecap="round" />
                <circle cx={0} cy={-106} r={26} fill="#e63946" stroke="#fff4d2" strokeWidth={5} />
              </g>
            </g>
            <g opacity={frenado} transform="translate(320 364)">
              <rect x={0} y={0} width={500} height={92} rx={24} fill="rgba(42,157,143,0.28)" stroke="#5fe0d0" strokeWidth={5} />
              <text x={250} y={58} textAnchor="middle" fill="#5fe0d0" fontFamily="Fredoka" fontWeight={700} fontSize={36}>
                FRENO ANTITUMORAL: ACTIVO
              </text>
            </g>
          </svg>
        </div>

        <AjoArticulado
          accion={f >= cFrenos - 12 ? 'palanca' : 'dirigir'}
          expresion={frenado > 0.7 ? 'feliz' : f >= cFrenos - 12 ? 'esfuerzo' : 'asustado'}
          vestuario="transito"
          fase={fase}
          x={1240 + frenado * 26}
          y={360}
          escala={1.08}
        />
      </CamaraDinamica>

      <div style={{position: 'absolute', left: 0, right: 0, top: 42, display: 'flex', justifyContent: 'center', ...entra(f, 4)}}>
        <TarjetaDato titulo="EL FRENO CONTRA EL CÁNCER" subtitulo="DIVISIÓN SIN CONTROL VS. SEGURIDAD CELULAR" colorAcento="#f4c430" />
      </div>
    </AbsoluteFill>
  );
};

// Escena 10 · Tu hígado sí lo hace: Ajo médico examina el torso y celebra al completarse el 100 %!
export const Escena10: React.FC<Props> = () => {
  const f = useCurrentFrame();
  const c = cueDe(10);
  const cHig = c('higado');
  const cSem = c('semanas');
  const fase = f / 12;

  const prog = avance(f, cSem - 14, cSem + 64);
  const semanas = Math.round(interpolate(prog, [0, 1], [1, 8], fijo));

  return (
    <AbsoluteFill>
      <Fondo025 tema="cuerpo" />
      <Audio src={vozEscena(10)} from={ANTES} />

      <CamaraDinamica
        planos={[
          {f: 0, zoom: 1.05, x: 0, y: 0},
          {f: cHig + 16, zoom: 1.32, x: 240, y: -30},
          {f: cSem + 40, zoom: 1.18, x: 0, y: -15},
          {f: cSem + 100, zoom: 1.02, x: 0, y: 0},
        ]}
      >
        <div style={{position: 'absolute', left: 190, top: 245, transform: 'scale(1.62)', transformOrigin: '0 0', opacity: ap(f, cHig - 14)}}>
          <HigadoRegeneracion progreso={prog} />
        </div>

        <div style={{position: 'absolute', left: 930, top: 315, opacity: ap(f, cSem - 18)}}>
          <div
            style={{
              width: 340,
              borderRadius: 28,
              overflow: 'hidden',
              backgroundColor: '#fff4d2',
              boxShadow: '0 14px 34px rgba(0,0,0,0.4)',
              textAlign: 'center',
            }}
          >
            <div style={{backgroundColor: '#e63946', padding: '14px 0', color: '#fff4d2', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 32}}>
              CALENDARIO
            </div>
            <div style={{padding: '26px 20px'}}>
              <div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 88, color: '#1f2937', lineHeight: 1}}>{semanas}</div>
              <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 28, color: '#9e6d08', marginTop: 6}}>SEMANAS</div>
            </div>
          </div>
          <div style={{marginTop: 28}}>
            <TarjetaDato titulo="100 % FUNCIÓN" subtitulo="OTRA FORMA, MISMO PODER" colorAcento="#5fe0d0" />
          </div>
        </div>

        <AjoArticulado
          accion={prog > 0.9 ? 'aplaudir' : 'medico'}
          expresion={prog > 0.9 ? 'guino' : 'feliz'}
          vestuario="medico"
          voltear
          fase={fase}
          x={1320}
          y={365}
          escala={1.08}
        />
      </CamaraDinamica>

      <div style={{position: 'absolute', left: 0, right: 0, top: 42, display: 'flex', justifyContent: 'center', ...entra(f, 4)}}>
        <TarjetaDato titulo="SORPRESA #1 · TU HÍGADO" subtitulo="RECUPERA HASTA EL 70 % DE SU MASA EN SEMANAS" colorAcento="#f4c430" />
      </div>
    </AbsoluteFill>
  );
};

// Escena 11 · Punta de dedo en bebés: zoom cercano a la huella digital apareciendo + Ajo aplaudiendo!
export const Escena11: React.FC<Props> = () => {
  const f = useCurrentFrame();
  const c = cueDe(11);
  const cUna = c('una');
  const cHuella = c('huella');
  const cCrecer = c('crecer');
  const fase = f / 12;

  const prog = avance(f, cUna - 10, cHuella + 26);
  const dormido = avance(f, cCrecer - 8, cCrecer + 22);

  return (
    <AbsoluteFill>
      <Fondo025 tema="editorial" />
      <Audio src={vozEscena(11)} from={ANTES} />

      <CamaraDinamica
        planos={[
          {f: 0, zoom: 1.06, x: 60, y: 0},
          {f: cUna + 15, zoom: 1.38, x: 260, y: 30},
          {f: cHuella + 20, zoom: 1.24, x: 40, y: 0},
          {f: cCrecer + 18, zoom: 1.26, x: -160, y: -20},
        ]}
      >
        <div style={{position: 'absolute', left: 170, top: 240, transform: 'scale(1.52)', transformOrigin: '0 0'}}>
          <DedoInfantilHuella progreso={prog} claro />
        </div>

        <div style={{position: 'absolute', left: 850, top: 320, width: 460, display: 'flex', flexDirection: 'column', gap: 26}}>
          <TarjetaDato claro titulo="ZONA DE LA UÑA" subtitulo="TEJIDO PARECIDO A UN BLASTEMA" colorAcento="#0f766e" />
          <div
            style={{
              padding: '22px 28px',
              borderRadius: 24,
              backgroundColor: dormido > 0.5 ? '#263238' : '#0f766e',
              border: '4px solid #f4c430',
              textAlign: 'center',
              opacity: ap(f, cCrecer - 16),
            }}
          >
            <div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 38, color: '#fff4d2'}}>
              {dormido > 0.5 ? 'MODO DORMIDO' : 'ACTIVO EN BEBÉS'}
            </div>
            <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 22, color: '#f4c430', marginTop: 4}}>
              EL MECANISMO SIGUE EN TU ADN
            </div>
          </div>
        </div>

        <AjoArticulado
          accion={f >= cCrecer ? 'senalar' : f >= cHuella ? 'aplaudir' : 'medico'}
          expresion={f >= cHuella ? 'sorprendido' : 'guino'}
          voltear
          fase={fase}
          x={1330}
          y={365}
          escala={1.08}
        />
      </CamaraDinamica>

      <div style={{position: 'absolute', left: 0, right: 0, top: 42, display: 'flex', justifyContent: 'center', ...entra(f, 4)}}>
        <TarjetaDato claro titulo="SORPRESA #2 · PUNTA DEL DEDO EN BEBÉS" subtitulo="PIEL, HUESO Y HUELLA DIGITAL NUEVA" colorAcento="#0f766e" />
      </div>
    </AbsoluteFill>
  );
};

// Escena 12 · Medicina futura: Ajo mezcla dos matraces luminosos enviando gotas brillantes hacia el corazón!
export const Escena12: React.FC<Props> = () => {
  const f = useCurrentFrame();
  const c = cueDe(12);
  const cInfarto = c('infarto');
  const cAcido = c('acido');
  const fase = f / 12;

  const reparado = avance(f, cInfarto - 6, cAcido + 50);

  return (
    <AbsoluteFill>
      <Fondo025 tema="biolab" />
      <Audio src={vozEscena(12)} from={ANTES} />

      <CamaraDinamica
        planos={[
          {f: 0, zoom: 1.06, x: -80, y: 0},
          {f: cInfarto + 16, zoom: 1.36, x: 250, y: -30},
          {f: cAcido + 20, zoom: 1.18, x: 0, y: -15},
          {f: cAcido + 90, zoom: 1.02, x: 0, y: 0},
        ]}
      >
        <div style={{position: 'absolute', left: 210, top: 270, transform: 'scale(1.68)', transformOrigin: '0 0'}}>
          <CorazonVector latido={fase} regenerado={reparado} modoCicatriz />
        </div>

        {/* Gotas luminosas viajando de los matraces de Ajo al holograma del corazón */}
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
          {[0, 1, 2, 3, 4].map((k) => {
            const p = ((f * 0.02 + k * 0.2) % 1);
            const gx = interpolate(p, [0, 1], [1360, 560]);
            const gy = 540 - Math.sin(p * Math.PI) * 180;
            return <circle key={k} cx={gx} cy={gy} r={11} fill={k % 2 === 0 ? '#5fe0d0' : '#f4c430'} opacity={Math.sin(p * Math.PI)} />;
          })}
        </svg>

        <div style={{position: 'absolute', left: 800, top: 300, width: 490, display: 'flex', flexDirection: 'column', gap: 22}}>
          <TarjetaDato titulo="SEÑAL EN CALMA" subtitulo="MENOS CICATRIZ RÍGIDA TRAS UN INFARTO" colorAcento="#5fe0d0" />
          <TarjetaDato titulo="GPS DE ÁCIDO RETINOICO" subtitulo="GUÍA PRECISA PARA NERVIOS Y TEJIDOS" colorAcento="#f4c430" />
          <TarjetaDato titulo="FRENO ANTICÁNCER: ACTIVO" subtitulo="SEGURIDAD CELULAR INTACTA" colorAcento="#2a9d8f" />
        </div>

        <AjoArticulado
          accion="mezclar"
          expresion="feliz"
          vestuario="laboratorio"
          voltear
          fase={fase}
          x={1325}
          y={360}
          escala={1.08}
        />
      </CamaraDinamica>

      <div style={{position: 'absolute', left: 0, right: 0, top: 42, display: 'flex', justifyContent: 'center', ...entra(f, 4)}}>
        <TarjetaDato titulo="MEDICINA REGENERATIVA ACTUAL" subtitulo="REPARAR SIN DESACTIVAR EL FRENO ANTITUMORAL" colorAcento="#5fe0d0" />
      </div>
    </AbsoluteFill>
  );
};

// Escena 13 · La paradoja de Xochimilco: Ajo REMA físicamente la trajinera mientras el contador se desploma 6.000 -> 36!
export const Escena13: React.FC<Props> = () => {
  const f = useCurrentFrame();
  const c = cueDe(13);
  const cSeis = c('seis');
  const cTreinta = c('treinta');
  const fase = f / 12;

  const caida = avance(f, cSeis + 10, cTreinta + 28);
  const poblacion = Math.round(interpolate(caida, [0, 1], [6000, 36], fijo));
  const anio = Math.round(interpolate(caida, [0, 1], [1998, 2014], fijo));
  const ajoX = interpolate(f, [0, 960], [180, 1260], fijo);

  return (
    <AbsoluteFill>
      <Fondo025 tema="xochimilcoTurbio" turbidez={0.35 + caida * 0.65} />
      <Audio src={vozEscena(13)} from={ANTES} />

      <CamaraDinamica
        planos={[
          {f: 0, zoom: 1.0, x: 0, y: 0},
          {f: cSeis, zoom: 1.16, x: 0, y: 20},
          {f: cTreinta + 24, zoom: 1.28, x: 0, y: 40},
        ]}
      >
        <div style={{position: 'absolute', left: 0, right: 0, top: 220, display: 'flex', justifyContent: 'center', opacity: ap(f, 18)}}>
          <div
            style={{
              padding: '26px 64px',
              borderRadius: 34,
              backgroundColor: 'rgba(18,21,15,0.84)',
              border: `4px solid ${caida > 0.6 ? '#e63946' : '#f4c430'}`,
              textAlign: 'center',
            }}
          >
            <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 32, color: '#f4c430', letterSpacing: 3}}>AÑO {anio}</div>
            <div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 126, color: caida > 0.6 ? '#e63946' : '#fff4d2', lineHeight: 1}}>
              {poblacion.toLocaleString('es-ES')}
            </div>
            <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 30, color: '#d6d3c4'}}>AJOLOTES POR KM² EN LIBERTAD</div>
          </div>
        </div>

        {/* Trajinera + Ajo remando activamente */}
        <div style={{position: 'absolute', left: ajoX - 40, top: 785 + Math.sin(fase * 1.4) * 9}}>
          <svg width={520} height={180} viewBox="0 0 520 180">
            <path d="M 30 60 L 490 60 L 444 136 L 76 136 Z" fill="#8d5b34" stroke="#f4c430" strokeWidth={5} />
            <rect x={110} y={76} width={300} height={18} rx={6} fill="#e63946" />
            <text x={260} y={120} textAnchor="middle" fill="#fff4d2" fontFamily="Fredoka" fontWeight={700} fontSize={28}>
              XOCHIMILCO
            </text>
          </svg>
        </div>
        <AjoArticulado
          accion="remar"
          expresion="pensativo"
          vestuario="trajinera"
          fase={fase}
          x={ajoX}
          y={400 + Math.sin(fase * 1.4) * 9}
          escala={0.82}
        />
      </CamaraDinamica>

      <div style={{position: 'absolute', left: 0, right: 0, top: 42, display: 'flex', justifyContent: 'center', ...entra(f, 4)}}>
        <TarjetaDato titulo="LA PARADOJA DE XOCHIMILCO" subtitulo="CENSOS DEL LABORATORIO DE RESTAURACIÓN ECOLÓGICA · UNAM" colorAcento="#f4c430" />
      </div>
    </AbsoluteFill>
  );
};

// Escena 14 · Lo que Ajo no puede regenerar: Ajo buzo nada protegiendo huevos frente a peces invasores!
export const Escena14: React.FC<Props> = () => {
  const f = useCurrentFrame();
  const c = cueDe(14);
  const cCarpa = c('carpa');
  const cCrit = c('critico');
  const fase = f / 10;

  const pezX = interpolate(f, [cCarpa - 24, cCarpa + 180], [1860, 740], fijo);

  return (
    <AbsoluteFill>
      <Fondo025 tema="xochimilcoTurbio" turbidez={0.92} />
      <Audio src={vozEscena(14)} from={ANTES} />

      <CamaraDinamica
        planos={[
          {f: 0, zoom: 1.08, x: 120, y: 0},
          {f: cCarpa + 24, zoom: 1.24, x: -60, y: -20},
          {f: cCrit + 20, zoom: 1.04, x: 0, y: 0},
        ]}
      >
        <div style={{position: 'absolute', left: 130, top: 560}}>
          <svg width={320} height={280} viewBox="0 0 320 280">
            {[
              [110, 140],
              [162, 120],
              [208, 152],
              [142, 178],
              [190, 198],
            ].map(([cx, cy], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r={28} fill="rgba(246,165,192,0.3)" stroke="#f6a5c0" strokeWidth={3} />
                <circle cx={cx} cy={cy} r={10} fill="#fff4d2" />
              </g>
            ))}
            <text x={160} y={258} textAnchor="middle" fill="#f6a5c0" fontFamily="Nunito" fontWeight={800} fontSize={26}>
              HUEVOS DE AJOLOTE
            </text>
          </svg>
        </div>

        <AjoArticulado
          accion="bucear"
          expresion="asustado"
          vestuario="buceo"
          fase={fase}
          x={400 + Math.sin(fase) * 40}
          y={360 + Math.cos(fase * 1.4) * 24}
          escala={1.04}
        />

        <div style={{position: 'absolute', left: pezX, top: 370 + Math.sin(fase * 1.6) * 24, opacity: ap(f, cCarpa - 24)}}>
          <svg width={620} height={320} viewBox="0 0 620 320">
            <path d="M 90 150 Q 250 60 440 130 L 570 76 L 540 156 L 570 236 L 440 182 Q 250 250 90 150 Z" fill="#182019" stroke="#e63946" strokeWidth={5} />
            <circle cx={170} cy={138} r={12} fill="#e63946" />
            <text x={310} y={272} textAnchor="middle" fill="#e63946" fontFamily="Fredoka" fontWeight={700} fontSize={36}>
              ESPECIES INVASORAS · CARPA Y TILAPIA
            </text>
          </svg>
        </div>
      </CamaraDinamica>

      <div style={{position: 'absolute', left: 0, right: 0, top: 42, display: 'flex', justifyContent: 'center', ...entra(f, 4)}}>
        <TarjetaDato
          titulo={f >= cCrit - 8 ? 'EN PELIGRO CRÍTICO · UICN' : 'TRES AMENAZAS HUMANAS'}
          subtitulo="CONTAMINACIÓN · PÉRDIDA DE HUMEDALES · CARPA Y TILAPIA"
          colorAcento="#e63946"
        />
      </div>
    </AbsoluteFill>
  );
};

// Escena 15 · Las chinampas: Ajo granjero planta juncos, el agua se vuelve cristalina y 3 ajolotitos nadan felices!
export const Escena15: React.FC<Props> = () => {
  const f = useCurrentFrame();
  const c = cueDe(15);
  const cLimpia = c('limpia');
  const cRepro = c('reproducirse');
  const fase = f / 12;

  const claridad = avance(f, cLimpia - 24, cLimpia + 44);
  const ajolotitos = avance(f, cRepro - 14, cRepro + 28);

  return (
    <AbsoluteFill>
      <Fondo025 tema="xochimilco" turbidez={1 - claridad} />
      <Audio src={vozEscena(15)} from={ANTES} />

      <CamaraDinamica
        planos={[
          {f: 0, zoom: 1.18, x: 160, y: -20},
          {f: cLimpia + 20, zoom: 1.04, x: 0, y: 0},
          {f: cRepro + 24, zoom: 1.18, x: -160, y: -40},
        ]}
      >
        <div style={{position: 'absolute', left: 100, top: 470}}>
          <svg width={1160} height={460} viewBox="0 0 1160 460">
            <path d="M 60 220 Q 520 150 960 220 L 920 350 Q 520 390 100 350 Z" fill="#5c4028" stroke="#2a9d8f" strokeWidth={6} />
            <path d="M 80 218 Q 520 154 940 218 Q 520 264 80 218 Z" fill="#2a9d8f" />
            {[180, 260, 350, 440, 680, 770, 840].map((jx, i) => (
              <path
                key={i}
                d={`M ${jx} 214 Q ${jx + Math.sin(fase + i) * 14} ${214 - (70 + claridad * 80)} ${jx + 8} ${214 - (110 + claridad * 100)}`}
                stroke="#5fe0d0"
                strokeWidth={12}
                strokeLinecap="round"
                fill="none"
              />
            ))}
            <text x={510} y={310} textAnchor="middle" fill="#fff4d2" fontFamily="Fredoka" fontWeight={700} fontSize={36}>
              CHINAMPA + BIOFILTRO NATURAL
            </text>
          </svg>
        </div>

        {/* Tres ajolotitos nadando felices fuera de las raíces */}
        {[0, 1, 2].map((k) => (
          <div
            key={k}
            style={{
              position: 'absolute',
              left: 1040 + k * 215 + Math.sin(fase + k) * 26,
              top: 560 + Math.cos(fase * 1.4 + k) * 22,
              opacity: ajolotitos,
            }}
          >
            <AjoArticulado accion="nadar" expresion="feliz" escala={0.46} x={0} y={0} rotacion={-10} fase={fase + k} />
          </div>
        ))}

        <AjoArticulado
          accion={f >= cRepro ? 'aplaudir' : 'plantar'}
          expresion="feliz"
          vestuario="granjero"
          fase={fase}
          x={380}
          y={205}
          escala={0.94}
        />
      </CamaraDinamica>

      <div style={{position: 'absolute', left: 0, right: 0, top: 42, display: 'flex', justifyContent: 'center', ...entra(f, 4)}}>
        <TarjetaDato titulo="REFUGIOS EN CHINAMPAS" subtitulo="BIOFILTROS NATURALES · AGUA LIMPIA Y SEGURA" colorAcento="#5fe0d0" />
      </div>
    </AbsoluteFill>
  );
};

// Escena 16 · Cierre con Ajo señalando el video recomendado
export const Escena16: React.FC<Props> = () => {
  const f = useCurrentFrame();
  const c = cueDe(16);
  const cManual = c('manual');
  const cVideo = c('video');
  const fase = f / 12;

  return (
    <AbsoluteFill>
      <Fondo025 tema="xochimilco" />
      <Audio src={vozEscena(16)} from={ANTES} />

      <CamaraDinamica
        planos={[
          {f: 0, zoom: 1.12, x: 120, y: 0},
          {f: cManual + 20, zoom: 1.04, x: 0, y: 0},
          {f: cVideo + 20, zoom: 1.0, x: 0, y: 0},
        ]}
      >
        <AjoArticulado
          accion={f >= cVideo - 10 ? 'senalar' : 'saludo'}
          expresion={f >= cVideo - 10 ? 'guino' : 'feliz'}
          fase={fase}
          x={180}
          y={325 + Math.sin(fase) * 10}
          escala={1.12}
        />

        <div
          style={{
            position: 'absolute',
            right: 130,
            top: 250,
            width: 780,
            height: 430,
            borderRadius: 30,
            border: '5px dashed #f4c430',
            backgroundColor: 'rgba(6,27,24,0.52)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: ap(f, cVideo - 18),
          }}
        >
          <div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 52, color: '#fff4d2'}}>MIRA OTRO VIDEO</div>
          <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 30, color: '#5fe0d0', marginTop: 10}}>
            ¿Qué pasa en tu cuerpo en un segundo?
          </div>
        </div>
      </CamaraDinamica>

      <div style={{position: 'absolute', left: 0, right: 0, top: 48, display: 'flex', justifyContent: 'center', ...entra(f, 4)}}>
        <TarjetaDato
          titulo={f >= cManual ? 'EL MANUAL PARA EMPEZAR DESDE CERO' : 'TU CICATRIZ ES UN ESCUDO EVOLUTIVO'}
          subtitulo="TÚ PREGUNTAS, AJO INVESTIGA"
          colorAcento="#f4c430"
        />
      </div>
    </AbsoluteFill>
  );
};

// Pantalla final 15 s (esmeralda luminoso)
export const PantallaFinal: React.FC<Props> = () => {
  const f = useCurrentFrame();
  const fase = f / 14;
  return (
    <AbsoluteFill>
      <Fondo025 tema="xochimilco" />
      <div
        style={{
          position: 'absolute',
          left: 110,
          top: 90,
          fontFamily: 'Fredoka',
          fontWeight: 700,
          fontSize: 78,
          color: '#f4c430',
          textShadow: '0 6px 0 rgba(6,27,24,0.75)',
        }}
      >
        ¡Gracias por mirar!
      </div>

      <AjoArticulado accion="senalar" expresion="feliz" fase={fase} x={170} y={310 + Math.sin(fase) * 14} escala={1.16} />

      <div
        style={{
          position: 'absolute',
          right: 120,
          top: 138,
          width: 790,
          height: 444,
          borderRadius: 28,
          border: '5px dashed rgba(255,244,210,0.85)',
          backgroundColor: 'rgba(6,27,24,0.45)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'Fredoka',
          fontWeight: 700,
          fontSize: 48,
          color: '#fff4d2',
        }}
      >
        Mira otro video
      </div>

      <div
        style={{
          position: 'absolute',
          right: 650,
          top: 660,
          width: 260,
          height: 260,
          borderRadius: 999,
          border: '6px dashed #f4c430',
          backgroundColor: 'rgba(6,27,24,0.38)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: 260,
          top: 752,
          fontFamily: 'Fredoka',
          fontWeight: 700,
          fontSize: 66,
          color: '#fff4d2',
        }}
      >
        Suscríbete
      </div>
    </AbsoluteFill>
  );
};
