import type React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import s1Ind from '../../../../public/025-por-que-ajo-regenera-su-cuerpo/voz-short01-v1/narracion.json';
import s1v1 from '../../../../public/025-por-que-ajo-regenera-su-cuerpo/voz-short01-v1/escena-01.json';
import s1v2 from '../../../../public/025-por-que-ajo-regenera-su-cuerpo/voz-short01-v1/escena-02.json';
import s1v3 from '../../../../public/025-por-que-ajo-regenera-su-cuerpo/voz-short01-v1/escena-03.json';
import s2Ind from '../../../../public/025-por-que-ajo-regenera-su-cuerpo/voz-short02-v1/narracion.json';
import s2v1 from '../../../../public/025-por-que-ajo-regenera-su-cuerpo/voz-short02-v1/escena-01.json';
import s2v2 from '../../../../public/025-por-que-ajo-regenera-su-cuerpo/voz-short02-v1/escena-02.json';
import s2v3 from '../../../../public/025-por-que-ajo-regenera-su-cuerpo/voz-short02-v1/escena-03.json';
import s3Ind from '../../../../public/025-por-que-ajo-regenera-su-cuerpo/voz-short03-v1/narracion.json';
import s3v1 from '../../../../public/025-por-que-ajo-regenera-su-cuerpo/voz-short03-v1/escena-01.json';
import s3v2 from '../../../../public/025-por-que-ajo-regenera-su-cuerpo/voz-short03-v1/escena-02.json';
import s3v3 from '../../../../public/025-por-que-ajo-regenera-su-cuerpo/voz-short03-v1/escena-03.json';
import {AjoArticulado} from '../../../comun/ajo/AjoArticulado';
import {faseBucle} from '../../../comun/shorts/bucle';
import {LupaRayosX} from '../../../comun/shorts/LupaRayosX';
import {MusicaShort, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {RotuloPorDentro} from '../../../comun/shorts/seriePorDentro';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import {arcoSalto, fijo, TarjetaDato} from './animar';
import {CamaraDinamica} from './Camara';
import {Fondo025} from './fondos';
import {AntebrazoCicatriz, DedoInfantilHuella} from './objetos';

const SLUG = '025-por-que-ajo-regenera-su-cuerpo';

export const T025_S01 = armarTiempos(s1Ind, [s1v1, s1v2, s1v3], {despues: 24});
export const T025_S02 = armarTiempos(s2Ind, [s2v1, s2v2, s2v3], {despues: 24});
export const T025_S03 = armarTiempos(s3Ind, [s3v1, s3v2, s3v3], {despues: 24});

const GanchoShort: React.FC<{texto: string; opacidad: number; acento: string; claro?: boolean}> = ({
  texto,
  opacidad,
  acento,
  claro = false,
}) => (
  <div
    style={{
      position: 'absolute',
      left: 70,
      right: 70,
      top: 178,
      display: 'flex',
      justifyContent: 'center',
      opacity: opacidad,
    }}
  >
    <TarjetaDato titulo={texto} claro={claro} colorAcento={acento} style={{padding: '14px 36px 16px'}} />
  </div>
);

// --- SHORT 01 · "Por qué tu cuerpo elige dejar cicatriz" (terracota cálido, Ajo pierde/regenera SU pata + freno cáncer) ---
export const Short025_01: React.FC = () => {
  const f = useCurrentFrame();
  const FIN = T025_S01.total;
  const fase = faseBucle(f, 16, FIN);
  const cPata = T025_S01.cue(2, 'pata');
  const cCancer = T025_S01.cue(2, 'cancer');
  const cParche = T025_S01.cue(3, 'parche');

  const opGancho = interpolate(f, [0, 56, 70, FIN - 12, FIN - 1], [1, 1, 0, 0, 1], fijo);
  const etapa = f >= FIN - 14 ? 0 : f >= cParche - 8 ? 3 : f >= cCancer - 8 ? 2 : f >= cPata - 8 ? 1 : 0;
  const progPata = interpolate(f, [cPata - 6, cCancer - 16], [0, 1], fijo);

  return (
    <AbsoluteFill>
      <Fondo025 tema="cuerpo" vertical />

      <CamaraDinamica
        planos={[
          {f: 0, zoom: 1.0, x: 0, y: 0},
          {f: cPata - 10, zoom: 1.06, x: 0, y: 20},
          {f: cPata + 12, zoom: 1.24, x: -30, y: 40},
          {f: cCancer + 12, zoom: 1.12, x: 0, y: 0},
          {f: cParche + 12, zoom: 1.14, x: 0, y: -15},
          {f: FIN - 12, zoom: 1.0, x: 0, y: 0},
          {f: FIN - 1, zoom: 1.0, x: 0, y: 0},
        ]}
      >
        {/* Etapa 0: Lupa de rayos X sobre cicatriz humana */}
        {etapa === 0 ? (
          <LupaRayosX
            cx={520 + Math.sin(fase) * 14}
            cy={610}
            radio={265}
            opacidadLupa={1}
            colorAro="#f4c430"
            etiqueta="COLÁGENO"
            anguloMango={44}
            exterior={
              <div style={{position: 'absolute', left: 120, top: 350, transform: 'scale(1.65)', transformOrigin: '0 0'}}>
                <AntebrazoCicatriz progreso={1} />
              </div>
            }
            interior={
              <div style={{position: 'absolute', left: 120, top: 350, transform: 'scale(1.65)', transformOrigin: '0 0'}}>
                <svg width={500} height={360} viewBox="0 0 500 360">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <line key={i} x1={120 + i * 50} y1={160} x2={220 + i * 35} y2={290} stroke="#f4c430" strokeWidth={12} strokeLinecap="round" />
                  ))}
                  {[0, 1, 2, 3].map((i) => (
                    <line key={`b${i}`} x1={140} y1={180 + i * 28} x2={370} y2={180 + i * 28} stroke="#fff4d2" strokeWidth={7} opacity={0.75} />
                  ))}
                </svg>
              </div>
            }
          />
        ) : null}

        {/* Etapa 1: AJO MISMO EN PRIMER PLANO perdiendo y regenerando SU PROPIA PATA con rayos X! */}
        {etapa === 1 ? (
          <>
            <div style={{position: 'absolute', left: 110, right: 110, top: 315, display: 'flex', justifyContent: 'center'}}>
              <TarjetaDato
                titulo={progPata < 0.25 ? 'SIN PATA · BLASTEMA' : progPata < 0.7 ? 'HUESO + MÚSCULO' : 'PATA ENTERA NUEVA'}
                subtitulo="RAYOS X EN EL BRAZO DE AJO"
                colorAcento="#5fe0d0"
              />
            </div>
            <AjoArticulado
              accion="examinarBrazo"
              expresion={progPata < 0.3 ? 'asustado' : progPata > 0.75 ? 'guino' : 'sorprendido'}
              vestuario="tiempo"
              pataDerRegen={progPata}
              rayosX="brazo"
              fase={fase}
              x={190}
              y={520}
              escala={1.24}
            />
          </>
        ) : null}

        {/* Etapa 2: Células descontroladas + Ajo jalando la palanca de freno */}
        {etapa === 2 ? (
          <>
            <div style={{position: 'absolute', left: 90, top: 340}}>
              <svg width={900} height={440} viewBox="0 0 900 440">
                <rect x={40} y={190} width={820} height={70} rx={34} fill="#18080c" stroke="#f4c430" strokeWidth={5} />
                {[0, 1, 2, 3, 4].map((k) => (
                  <circle key={k} cx={150 + k * 145} cy={135 + Math.sin(fase * 3 + k) * 10} r={42} fill="#e63946" stroke="#fff4d2" strokeWidth={5} />
                ))}
                <rect x={210} y={300} width={480} height={86} rx={22} fill="rgba(42,157,143,0.28)" stroke="#5fe0d0" strokeWidth={5} />
                <text x={450} y={356} textAnchor="middle" fill="#5fe0d0" fontFamily="Fredoka" fontWeight={700} fontSize={40}>
                  FRENO ANTICÁNCER
                </text>
              </svg>
            </div>
            <AjoArticulado accion="palanca" expresion="esfuerzo" vestuario="transito" fase={fase} x={490} y={760} escala={0.9} />
          </>
        ) : null}

        {/* Etapa 3: Ajo bombero sellando herida con cinta ámbar */}
        {etapa === 3 ? (
          <>
            <div style={{position: 'absolute', left: 100, top: 340}}>
              <svg width={880} height={450} viewBox="0 0 880 450">
                <rect x={120} y={70} width={220} height={260} rx={24} fill="#8c2f39" stroke="#f3c6a5" strokeWidth={5} />
                <rect x={540} y={70} width={220} height={260} rx={24} fill="#8c2f39" stroke="#f3c6a5" strokeWidth={5} />
                {[0, 1, 2].map((i) => (
                  <rect key={i} x={270} y={110 + i * 74} width={340} height={38} rx={10} fill="#f4c430" stroke="#7c5605" strokeWidth={5} />
                ))}
                <text x={440} y={395} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={42}>
                  CIERRE EN HORAS · ESCUDO
                </text>
              </svg>
            </div>
            <AjoArticulado accion="pegarCinta" expresion="guino" vestuario="bombero" fase={fase} x={110} y={770} escala={0.9} />
          </>
        ) : null}

        {/* En etapa 0 Ajo está abajo a la derecha examinando la cicatriz (cuadro 0 === FIN - 1) */}
        {etapa === 0 ? (
          <AjoArticulado accion="medico" expresion="guino" voltear fase={fase} x={560} y={780 + Math.sin(fase * 2) * 8} escala={0.86} />
        ) : null}
      </CamaraDinamica>

      <RotuloPorDentro />
      <GanchoShort texto="FRENO ANTICÁNCER" opacidad={opGancho} acento="#f4c430" />
      <SubtitulosShort tiempos={T025_S01} top={1315} />
      <VozShort slug={SLUG} version="short01-v1" tiempos={T025_S01} />
      <MusicaShort src="comun/musica/musica-shorts-v1.mp3" desdeSegundos={0} volumen={0.18} tiempos={T025_S01} />
    </AbsoluteFill>
  );
};

// --- SHORT 02 · "El superpoder que perdiste al crecer" (crema editorial, zoom dinámico a huella + Ajo aplaudiendo) ---
export const Short025_02: React.FC = () => {
  const f = useCurrentFrame();
  const FIN = T025_S02.total;
  const fase = faseBucle(f, 16, FIN);
  const cUna = T025_S02.cue(2, 'una');
  const cHuella = T025_S02.cue(2, 'huella');
  const cCrecer = T025_S02.cue(3, 'crecer');

  const opGancho = interpolate(f, [0, 56, 70, FIN - 12, FIN - 1], [1, 1, 0, 0, 1], fijo);
  const progDedo = interpolate(f, [0, cUna - 8, cHuella + 20, FIN - 16, FIN - 4], [0.1, 0.1, 1, 1, 0.1], fijo);
  const dormido = f >= cCrecer - 6 && f < FIN - 14;

  const ajoX = interpolate(f, [0, cCrecer - 12, cCrecer + 12, FIN - 16, FIN - 4], [550, 550, 80, 80, 550], fijo);
  const ajoY = 785 + arcoSalto(f, cCrecer - 12, cCrecer + 12, 110) + Math.sin(fase * 2) * 7;

  return (
    <AbsoluteFill>
      <Fondo025 tema="editorial" vertical />

      <CamaraDinamica
        planos={[
          {f: 0, zoom: 1.0, x: 0, y: 0},
          {f: cUna + 15, zoom: 1.24, x: 60, y: 90},
          {f: cHuella + 20, zoom: 1.14, x: 0, y: 20},
          {f: cCrecer + 12, zoom: 1.1, x: 0, y: 0},
          {f: FIN - 14, zoom: 1.0, x: 0, y: 0},
          {f: FIN - 1, zoom: 1.0, x: 0, y: 0},
        ]}
      >
        <div style={{position: 'absolute', left: 170, top: 270, transform: 'scale(1.52)', transformOrigin: '0 0', opacity: dormido ? 0.22 : 1}}>
          <DedoInfantilHuella progreso={progDedo} claro />
        </div>

        {dormido ? (
          <div style={{position: 'absolute', left: 160, top: 430, width: 760}}>
            <div
              style={{
                padding: '44px 40px',
                borderRadius: 36,
                backgroundColor: '#1f2937',
                border: '6px solid #f4c430',
                textAlign: 'center',
                boxShadow: '0 18px 42px rgba(24,36,33,0.28)',
              }}
            >
              <div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 66, color: '#fff4d2'}}>MODO DORMIDO</div>
              <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 34, color: '#f4c430', marginTop: 12}}>
                LOS PLANOS SIGUEN EN TU ADN
              </div>
            </div>
          </div>
        ) : null}

        <AjoArticulado
          accion={dormido ? 'palanca' : f >= cHuella ? 'aplaudir' : 'medico'}
          expresion={dormido ? 'pensativo' : f >= cHuella ? 'sorprendido' : 'guino'}
          voltear={!dormido}
          fase={fase}
          x={ajoX}
          y={ajoY}
          escala={0.86}
        />
      </CamaraDinamica>

      <div style={{position: 'absolute', left: 0, right: 0, top: 100, display: 'flex', justifyContent: 'center'}}>
        <span
          style={{
            display: 'inline-block',
            padding: '6px 24px 8px',
            borderRadius: 999,
            backgroundColor: '#144943',
            border: '2px solid #0f766e',
            color: '#fff4d2',
            fontFamily: 'Nunito',
            fontWeight: 800,
            fontSize: 32,
            letterSpacing: 6,
          }}
        >
          POR DENTRO
        </span>
      </div>
      <GanchoShort texto="DEDO REGENERADO" opacidad={opGancho} acento="#0f766e" claro />
      <SubtitulosShort tiempos={T025_S02} top={1315} />
      <VozShort slug={SLUG} version="short02-v1" tiempos={T025_S02} />
      <MusicaShort src="comun/musica/musica-shorts-v1.mp3" desdeSegundos={14} volumen={0.18} tiempos={T025_S02} />
    </AbsoluteFill>
  );
};

// --- SHORT 03 · "El GPS químico que reconstruye una pata" (biolab, GPS iluminando DIRECTAMENTE el propio brazo de Ajo!) ---
export const Short025_03: React.FC = () => {
  const f = useCurrentFrame();
  const FIN = T025_S03.total;
  const fase = faseBucle(f, 16, FIN);
  const cGps = T025_S03.cue(2, 'gps');
  const cEnzima = T025_S03.cue(2, 'enzima');
  const cPieza = T025_S03.cue(3, 'pieza');

  const opGancho = interpolate(f, [0, 56, 70, FIN - 12, FIN - 1], [1, 1, 0, 0, 1], fijo);
  const gps = interpolate(f, [0, cGps - 8, cGps + 18, FIN - 16, FIN - 4], [0.25, 0.25, 1, 1, 0.25], fijo);
  const regen = interpolate(f, [0, cEnzima - 10, cPieza + 22, FIN - 16, FIN - 4], [0.45, 0.45, 1, 1, 0.45], fijo);
  const listo = f >= cPieza - 6 && f < FIN - 14;

  return (
    <AbsoluteFill>
      <Fondo025 tema="biolab" vertical />

      <CamaraDinamica
        planos={[
          {f: 0, zoom: 1.0, x: 0, y: 0},
          {f: cGps + 12, zoom: 1.32, x: -110, y: 50},
          {f: cEnzima + 30, zoom: 1.38, x: -140, y: 50},
          {f: cPieza + 16, zoom: 1.06, x: 0, y: 0},
          {f: FIN - 12, zoom: 1.0, x: 0, y: 0},
          {f: FIN - 1, zoom: 1.0, x: 0, y: 0},
        ]}
      >
        {/* Ajo explorador en primer plano con el GPS químico y rayos X brillando en SU PROPIO brazo */}
        <AjoArticulado
          accion={listo ? 'saludo' : 'escanearBrazo'}
          expresion={listo ? 'feliz' : 'sorprendido'}
          vestuario="explorador"
          pataDerRegen={regen}
          gpsQuimico={gps}
          rayosX="brazo"
          fase={fase}
          x={145}
          y={445 + Math.sin(fase * 2) * 8}
          escala={1.32}
        />

        {/* Lecturas claras sobre el brazo de Ajo */}
        <div
          style={{
            position: 'absolute',
            left: 500,
            top: 660,
            fontFamily: 'Fredoka',
            fontWeight: 700,
            fontSize: 36,
            color: '#f4c430',
            textShadow: '0 4px 0 #081717',
          }}
        >
          100 % → 50 % → 5 %
        </div>

        {/* Tarjeta limpia debajo del brazo sin tapar a Ajo */}
        <div style={{position: 'absolute', left: 100, right: 100, top: 1095, display: 'flex', justifyContent: 'center'}}>
          <TarjetaDato
            titulo={listo ? 'MANO · 5 % EXACTO' : 'CYP26B1 · GPS QUÍMICO'}
            subtitulo={listo ? 'SIN PASARSE NI UN MILÍMETRO' : 'NATURE COMMUNICATIONS · 2025'}
            colorAcento={listo ? '#5fe0d0' : '#f4c430'}
            style={{padding: '12px 28px 14px'}}
          />
        </div>
      </CamaraDinamica>

      <RotuloPorDentro />
      <GanchoShort texto="CÓDIGO POSTAL CELULAR" opacidad={opGancho} acento="#5fe0d0" />
      <SubtitulosShort tiempos={T025_S03} top={1315} />
      <VozShort slug={SLUG} version="short03-v1" tiempos={T025_S03} />
      <MusicaShort src="comun/musica/musica-shorts-v1.mp3" desdeSegundos={28} volumen={0.18} tiempos={T025_S03} />
    </AbsoluteFill>
  );
};
