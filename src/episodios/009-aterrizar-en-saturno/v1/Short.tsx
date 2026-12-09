import type React from 'react';
import {AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';
import indice from '../../../../public/009-aterrizar-en-saturno/voz-v1/narracion.json';
import voz1 from '../../../../public/009-aterrizar-en-saturno/voz-v1/escena-01.json';
import voz2 from '../../../../public/009-aterrizar-en-saturno/voz-v1/escena-02.json';
import voz3 from '../../../../public/009-aterrizar-en-saturno/voz-v1/escena-03.json';
import voz4 from '../../../../public/009-aterrizar-en-saturno/voz-v1/escena-04.json';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Texto} from '../../../comun/graficos/Texto';
import {ap, avance, entra, lineal} from '../../../comun/shorts/animar';
import {faseBucle, RelojDelFinal} from '../../../comun/shorts/bucle';
import {MusicaShort, PreguntaCierre, RotuloSerie, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import {
  AnillosEnElCielo,
  BalanzaTierras,
  Burbuja,
  COLORES,
  CorteSaturno,
  DiamanteDibujo,
  EstrellasBucle,
  EtiquetasCapas,
  Indicador,
  LluviaDiamantes,
  NaveAdelante,
  NaveAtras,
  Nubes,
  PERIODO_NUBES,
  Rayo,
  TierraYSaturno,
  Viento,
  VUELTAS_NUBES,
} from './objetos';

// Short 009 v1 · "¿Y si aterrizaras en Saturno?" (1080 × 1920; guion, música y voz v1 aprobados el 2026-12-08).
// Ajo llega en su nave a Saturno y no encuentra dónde posarse: la balanza de las 95 Tierras (escena 1); el hidrógeno
// y el helio, la bajada entre nubes cada vez más espesas y calientes, el corte del planeta y la nave que se aplasta y
// se derrite (escena 2); el peso casi igual que en la Tierra y el radio 9 veces mayor (escena 3); y la hipótesis de la
// lluvia de diamantes, con el chiste del paraguas (escena 4). Cada imagen sale del momento en que la voz dice su
// palabra (`cue`). El final dura 96 fotogramas para la pregunta del cierre y el último cuadro es igual al primero,
// para que el loop empalme.
export const T009 = armarTiempos(indice, [voz1, voz2, voz3, voz4], {despues: 96});
const FIN = T009.total;
const cue = T009.cue;

const C = {
  noventa: cue(1, 'noventa'),
  metro: cue(1, 'metro'),
  por: cue(1, 'Por'),
  escena2: T009.inicios[1],
  hidrogeno: cue(2, 'hidrógeno'),
  helio: cue(2, 'helio'),
  superficie: cue(2, 'superficie'),
  bajo: cue(2, 'bajo'),
  nubes: cue(2, 'nubes'),
  gas: cue(2, 'gas'),
  espeso: cue(2, 'espeso'),
  caliente: cue(2, 'caliente'),
  hasta: cue(2, 'hasta'),
  liquido: cue(2, 'líquido'),
  nave: cue(2, 'nave'),
  aplastaria: cue(2, 'aplastaría'),
  derretiria: cue(2, 'derretiría'),
  evaporaria: cue(2, 'evaporaría'),
  raro: cue(3, 'raro'),
  pesarias: cue(3, 'pesarías'),
  casi: cue(3, 'casi'),
  tierra: cue(3, 'Tierra'),
  centro: cue(3, 'centro'),
  nueve: cue(3, 'nueve'),
  falta: cue(3, 'falta'),
  gravedad: cue(3, 'gravedad'),
  es: cue(3, 'Es', 2),
  escena4: T009.inicios[3],
  discute: cue(4, 'discute'),
  algunos: cue(4, 'algunos'),
  adentro: cue(4, 'adentro'),
  llueven: cue(4, 'llueven'),
  rayos: cue(4, 'rayos'),
  tormentas: cue(4, 'tormentas'),
  dejarian: cue(4, 'dejarían'),
  hollin: cue(4, 'hollín'),
  presion: cue(4, 'presión'),
  diamante: cue(4, 'diamante'),
};

// Vistas que tapan la de la nave (cada una con su fondo propio): el corte del planeta (escenas 2 y 4) y la Tierra y
// Saturno a escala (escena 3). Entran y salen en 8 fotogramas.
const CORTE1 = {desde: C.hasta - 4, hasta: C.nave - 2};
const ESCALA = {desde: C.centro - 10, hasta: C.falta + 6};
const CORTE2 = {desde: C.adentro - 18, hasta: C.diamante + 12};
const tapada = (f: number) => [CORTE1, ESCALA, CORTE2].some((v) => f >= v.desde + 8 && f < v.hasta - 8);
// La nave vuelve a subir cuando termina "se evaporaría".
const SUBE = C.evaporaria + 9;
// Chiste del final: se abre un paraguas, rebotan diamantes y se cierra antes del último cuadro.
const PARAGUAS_ABRE = CORTE2.hasta + 1;
const PARAGUAS_CIERRA = FIN - 49;
// Ajo pasa al reloj del final mientras el corte lo tapa (así no se nota el salto de sus ciclos propios).
const RELOJ_FINAL = CORTE2.hasta - 12;

type Expresion = 'feliz' | 'sorprendido' | 'pensativo' | 'asustado' | 'guino' | 'dudoso';
type Pose = 'reposo' | 'lupa' | 'saludo' | 'brazosArriba' | 'hombros' | 'taza';
const sombraTexto = '0 6px 0 #0b0d17';
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// La nave: centro del casco en (540, 950), escala 1,4. Ajo va adentro de la cúpula, con los pies tapados por el casco.
const NAVE = {x: 540, y: 950, escala: 1.4};
const AJO = {escala: 0.44 * NAVE.escala, left: NAVE.x - 180 * 0.44 * NAVE.escala, top: NAVE.y - 190 * NAVE.escala};

// Flota arriba y abajo: 17 vueltas justas en todo el Short.
const flote = (f: number) => 8 * Math.sin(faseBucle(f, 17, FIN));

// Cuánto bajó la nave entre las nubes (0 = arriba de las nubes, 1 = en lo hondo).
const bajada = (f: number) => (f < SUBE ? avance(f, C.bajo, C.hasta + 10) : 1 - avance(f, SUBE, SUBE + 60));
// Calor de lo hondo: tiñe todo de rojo y hace sonar la alarma.
const calor = (f: number) => interpolate(f, [C.caliente - 10, CORTE1.hasta - 8, C.derretiria, SUBE, SUBE + 50], [0, 0.5, 1, 1, 0], fijo);
// Aplastada: se achata con "aplastaría" y vuelve a su forma (con la abolladura que salta) con "Lo raro".
const aplaste = (f: number) =>
  f < SUBE + 20 ? Easing.out(Easing.back(2))(lineal(f, C.aplastaria, C.aplastaria + 8)) : 1 - Easing.out(Easing.back(2.4))(lineal(f, C.raro - 2, C.raro + 10));

const actuacion = (f: number): [Expresion, Pose] => {
  if (f >= RELOJ_FINAL) {
    if (f < PARAGUAS_ABRE + 26) return ['sorprendido', 'brazosArriba'];
    if (f < PARAGUAS_CIERRA) return ['guino', 'saludo'];
    return ['pensativo', 'lupa'];
  }
  if (f < C.noventa) return ['pensativo', 'lupa'];
  if (f < C.metro - 8) return ['sorprendido', 'reposo'];
  if (f < C.por) return ['dudoso', 'reposo'];
  if (f < C.escena2) return ['dudoso', 'hombros'];
  if (f < C.superficie - 20) return ['feliz', 'lupa'];
  if (f < C.bajo) return ['sorprendido', 'reposo'];
  if (f < C.espeso) return ['sorprendido', 'reposo'];
  if (f < C.aplastaria) return ['asustado', 'reposo'];
  if (f < C.raro) return ['asustado', 'brazosArriba'];
  if (f < C.pesarias) return ['pensativo', 'lupa'];
  if (f < C.tierra) return ['sorprendido', 'reposo'];
  if (f < C.falta) return ['feliz', 'reposo'];
  if (f < C.es) return ['dudoso', 'hombros'];
  if (f < C.escena4) return ['guino', 'reposo'];
  if (f < C.algunos) return ['pensativo', 'lupa'];
  return ['sorprendido', 'lupa'];
};

const AjoEnLaNave: React.FC<{expresion: Expresion; pose: Pose}> = ({expresion, pose}) => (
  <Ajo
    name="Ajo en la nave"
    expresion={expresion}
    pose={pose}
    colorPiel="#f6a5c0"
    colorBranquias="#e05a8f"
    voltear={false}
    animado
    style={{left: AJO.left, top: AJO.top, scale: String(AJO.escala), transformOrigin: '0 0'}}
  />
);

// Diamantes de dibujo que caen sobre el paraguas y rebotan hacia los costados (se simula cuadro a cuadro).
const DIAMANTES = [
  {x: 470, sale: PARAGUAS_ABRE + 4},
  {x: 640, sale: PARAGUAS_ABRE + 12},
  {x: 395, sale: PARAGUAS_ABRE + 19},
  {x: 575, sale: PARAGUAS_ABRE + 26},
  {x: 700, sale: PARAGUAS_ABRE + 33},
];
// Superficie del paraguas abierto (en pantalla): media elipse sobre la antena (en la nave: 230 de ancho, de y = −306 a −482).
const RADIO_PARAGUAS = 230 * NAVE.escala;
const superficieParaguas = (x: number, f: number) => {
  const dx = (x - NAVE.x) / RADIO_PARAGUAS;
  const borde = NAVE.y + flote(f) - 306 * NAVE.escala;
  const tope = NAVE.y + flote(f) - 482 * NAVE.escala;
  return borde - (borde - tope) * Math.sqrt(Math.max(0, 1 - dx * dx));
};
const diamanteQueCae = (frame: number, d: {x: number; sale: number}) => {
  let x = d.x;
  let y = -70;
  let vx = 0;
  let vy = 4;
  let reboto = false;
  for (let f = d.sale; f < frame; f++) {
    vy += 1.5;
    x += vx;
    y += vy;
    if (!reboto && Math.abs(x - NAVE.x) < RADIO_PARAGUAS - 6 && y >= superficieParaguas(x, f) - 26) {
      y = superficieParaguas(x, f) - 26;
      reboto = true;
      vy = -11;
      vx = (x - NAVE.x) / 16 + (x < NAVE.x ? -4 : 4);
    }
  }
  return {x, y, giro: (frame - d.sale) * (reboto ? vx * 2 : 3)};
};

// Corte del planeta: mismo lugar en las escenas 2 y 4.
const CORTE = {x: 330, y: 830, R: 310};
const enCorte = (r: number, grados: number) => ({
  x: CORTE.x + CORTE.R * r * Math.cos((grados * Math.PI) / 180),
  y: CORTE.y + CORTE.R * r * Math.sin((grados * Math.PI) / 180),
});

const Short009Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const [expresion, pose] = actuacion(frame);
  const estrellas = faseBucle(frame, 1, FIN);
  const desplazamientos = VUELTAS_NUBES.map((v) => (PERIODO_NUBES * v * frame) / (FIN - 1));

  // ---------- Nave
  const b = bajada(frame);
  const cal = calor(frame);
  const ap1 = aplaste(frame);
  const temblor = ap(frame, C.aplastaria - 2, SUBE + 10, 6);
  const viento = ap(frame, C.nubes, CORTE1.desde + 8);
  const giroNave = 5 * viento * Math.sin(frame * 0.21) + 2 * temblor * Math.sin(frame * 1.3);
  const dxNave = 5 * temblor * Math.sin(frame * 2.3) + 10 * viento * Math.sin(frame * 0.13);
  const dyNave = flote(frame) + 4 * temblor * Math.sin(frame * 3.1);
  // Patas que se estiran buscando el suelo: con "ni un metro" y con "Es suelo".
  const patas = 1 + 0.85 * Math.sin(Math.PI * lineal(frame, C.metro - 6, C.metro + 54)) + 0.85 * Math.sin(Math.PI * lineal(frame, C.es - 4, C.es + 44));
  const luz = Math.sin(faseBucle(frame, 26, FIN)) > 0.3;
  const alarma = frame >= C.derretiria - 2 && frame < SUBE + 30 ? cal * (0.55 + 0.45 * Math.sin(frame * 0.55)) : 0;
  const paraguas = frame < PARAGUAS_CIERRA ? Easing.out(Easing.back(1.6))(lineal(frame, PARAGUAS_ABRE, PARAGUAS_ABRE + 12)) : 1 - avance(frame, PARAGUAS_CIERRA, PARAGUAS_CIERRA + 20);

  // ---------- Escena 1: balanza de las 95 Tierras y radar sin suelo
  const tierras = 95 * lineal(frame, C.noventa + 2, C.noventa + 36);
  const inclinacion = -12 * (1 - tierras / 95);
  const sinSuelo = frame >= C.superficie;

  // ---------- Escena 2: hidrógeno y helio, viento, presión y calor
  const presion = 0.12 + 0.82 * avance(frame, C.espeso - 8, C.hasta + 4);
  const temperatura = 0.12 + 0.82 * avance(frame, C.caliente - 8, C.hasta + 12);
  const marca = enCorte(1.2 - 0.52 * avance(frame, C.hasta, C.liquido + 4), -52);

  // ---------- Escena 4: rayos en lo alto de la cuña
  const rayo = (desde: number) => (frame >= desde ? Math.exp(-(frame - desde) / 5) : 0);
  const rayos = [rayo(C.rayos - 2), rayo(C.tormentas), rayo(C.dejarian + 4)];

  // El gancho se ve en la escena 1 y vuelve al final para que el loop empalme.
  const gancho = Math.max(ap(frame, -8, T009.fin(1) + 4), ap(frame, FIN - 14));

  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: COLORES.noche}}>
      {/* ===== La nave sobre (y entre) las nubes de Saturno ===== */}
      {tapada(frame) ? null : (
        <>
          <Interactive.Svg name="Cielo, anillos y estrellas" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
            <defs>
              <linearGradient id="cielo-009" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor={COLORES.noche} />
                <stop offset="0.45" stopColor="#1d2240" />
                <stop offset="0.62" stopColor={COLORES.indigo} />
                <stop offset="0.66" stopColor="#6b5a6e" />
              </linearGradient>
            </defs>
            <g transform={`translate(0 ${-1500 * b})`}>
              <rect x={0} y={0} width={1080} height={1920} fill="url(#cielo-009)" />
              <EstrellasBucle cantidad={90} semilla={9} fase={estrellas} alto={1100} />
              <AnillosEnElCielo />
            </g>
          </Interactive.Svg>
          <Interactive.Svg name="Nubes de Saturno" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
            <Nubes y0={1190 - 1540 * b} desplazamientos={desplazamientos} />
            <rect x={0} y={0} width={1080} height={1920} fill="#140a06" opacity={0.62 * b} />
            <rect x={0} y={0} width={1080} height={1920} fill="#8a2412" opacity={0.42 * cal} />
          </Interactive.Svg>

          {/* Escena 1: la balanza */}
          {frame >= C.noventa - 4 && frame < C.escena2 + 2 ? (
            <Interactive.Svg name="Balanza: 95 Tierras" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, C.noventa - 4, C.escena2 + 2)}}>
              <g transform="translate(540 400) scale(1.25)">
                <g transform={`rotate(${inclinacion} 0 87)`}>
                  <BalanzaTierras tierras={tierras} />
                </g>
              </g>
            </Interactive.Svg>
          ) : null}
          {frame >= C.noventa - 4 && frame < C.escena2 + 2 ? (
            <Texto name="95 Tierras" style={{left: 640, width: 300, top: 530, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 46, color: COLORES.crema, textShadow: '0 3px 0 #0b0d17', ...entra(frame, C.noventa + 30, C.escena2 + 2)}}>
              = 95 Tierras
            </Texto>
          ) : null}

          {/* Escena 2: hidrógeno y helio */}
          {frame >= C.hidrogeno - 6 && frame < C.bajo ? (
            <Interactive.Svg name="Hidrógeno y helio" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, C.hidrogeno - 6, C.bajo)}}>
              {[
                {simbolo: 'H', nombre: 'hidrógeno', x: 300, desde: C.hidrogeno - 4, color: COLORES.aguaClara},
                {simbolo: 'He', nombre: 'helio', x: 660, desde: C.helio - 4, color: COLORES.violetaClaro},
              ].map((g) => (
                <g key={g.simbolo} transform={`translate(${g.x} ${460 + 6 * Math.sin(frame * 0.09 + g.x)}) scale(${0.85 * interpolate(frame, [g.desde, g.desde + 12], [0, 1], {...fijo, easing: Easing.out(Easing.back(2))})})`}>
                  <Burbuja simbolo={g.simbolo} color={g.color} />
                  <text y={140} textAnchor="middle" fontFamily="Nunito" fontWeight={800} fontSize={40} fill={COLORES.crema}>
                    {g.nombre}
                  </text>
                </g>
              ))}
            </Interactive.Svg>
          ) : null}

          {/* La nave con Ajo adentro */}
          <Interactive.Div
            name="Nave con Ajo"
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 1080,
              height: 1920,
              translate: `${dxNave}px ${dyNave}px`,
              rotate: `${giroNave}deg`,
              scale: `${1 + 0.08 * ap1} ${1 - 0.16 * ap1}`,
              transformOrigin: `${NAVE.x}px ${NAVE.y + 120 * NAVE.escala}px`,
            }}
          >
            <Interactive.Svg name="Nave: patas, antena y paraguas" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
              <g transform={`translate(${NAVE.x} ${NAVE.y}) scale(${NAVE.escala})`}>
                <NaveAtras patas={patas} luz={luz} alarma={alarma} paraguas={paraguas} />
              </g>
            </Interactive.Svg>
            {frame < RELOJ_FINAL ? (
              <AjoEnLaNave expresion={expresion} pose={pose} />
            ) : (
              <RelojDelFinal fin={FIN}>
                <AjoEnLaNave expresion={expresion} pose={pose} />
              </RelojDelFinal>
            )}
            <Interactive.Svg name="Nave: casco y cúpula" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
              <g transform={`translate(${NAVE.x} ${NAVE.y}) scale(${NAVE.escala})`}>
                <NaveAdelante abolladura={Math.max(0, Math.min(1, ap1))} alarma={alarma} />
                {/* Gotas de metal derretido y vapor */}
                {frame >= C.derretiria && frame < SUBE + 6
                  ? [-100, -36, 30, 96].map((x, i) => {
                      const u = ((frame - C.derretiria + i * 7) % 22) / 22;
                      return <ellipse key={`gota-${x}`} cx={x} cy={100 + 120 * u * u} rx={9} ry={13} fill={i % 2 ? COLORES.ambar : COLORES.coral} opacity={1 - u} />;
                    })
                  : null}
                {frame >= C.evaporaria - 2 && frame < SUBE + 40
                  ? new Array(9).fill(0).map((_, i) => {
                      const u = ((frame - C.evaporaria + i * 5) % 30) / 30;
                      const x = -170 + i * 42;
                      return <circle key={`vapor-${i}`} cx={x + 20 * Math.sin(u * 5 + i)} cy={10 - 220 * u} r={18 + 36 * u} fill={COLORES.crema} opacity={0.45 * (1 - u) * ap(frame, C.evaporaria - 2, SUBE + 40, 10)} />;
                    })
                  : null}
              </g>
            </Interactive.Svg>
          </Interactive.Div>

          {/* Neblina delante de la nave mientras baja, y el viento */}
          <Interactive.Svg name="Neblina y viento" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={0} y={0} width={1080} height={1920} fill="#e6c793" opacity={0.26 * Math.sin(Math.PI * Math.min(1, b)) * (1 - cal)} />
            {viento > 0 ? <Viento recorrido={(frame - C.nubes) * 38} opacidad={viento} /> : null}
          </Interactive.Svg>
          {viento > 0 ? (
            <Texto name="Viento: 1.800 km/h" style={{left: 0, right: 0, top: 372, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 60, color: COLORES.ambar, textShadow: sombraTexto, ...entra(frame, C.nubes + 4, CORTE1.desde + 8)}}>
              viento: hasta 1.800 km/h
            </Texto>
          ) : null}

          {/* Presión y calor que suben */}
          {frame >= C.gas - 4 && frame < CORTE1.desde + 8 ? (
            <Interactive.Svg name="Presión y calor" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, C.gas - 4, CORTE1.desde + 8)}}>
              <g transform="translate(90 600) scale(0.85)">
                <Indicador nivel={presion} color={COLORES.violetaClaro} />
              </g>
              <g transform="translate(205 600) scale(0.85)">
                <Indicador nivel={temperatura} color={COLORES.coral} />
              </g>
              <text x={90} y={958} textAnchor="middle" fontFamily="Nunito" fontWeight={800} fontSize={34} fill={COLORES.crema}>
                presión
              </text>
              <text x={205} y={958} textAnchor="middle" fontFamily="Nunito" fontWeight={800} fontSize={34} fill={COLORES.crema}>
                calor
              </text>
            </Interactive.Svg>
          ) : null}

          {/* Radar: no hay suelo */}
          {frame >= C.metro - 4 && frame < C.espeso - 6 ? (
            <Interactive.Div
              name="Radar: suelo"
              style={{
                position: 'absolute',
                left: 776,
                top: 650,
                width: 250,
                padding: '8px 0 12px',
                borderRadius: 26,
                backgroundColor: '#151937',
                border: `4px solid ${COLORES.crema}`,
                textAlign: 'center',
                ...entra(frame, C.metro - 4, C.espeso - 6),
              }}
            >
              <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 30, letterSpacing: 4, color: COLORES.aguaClara}}>SUELO</div>
              <div
                style={{
                  fontFamily: 'Fredoka',
                  fontWeight: 700,
                  fontSize: sinSuelo ? 60 : 84,
                  lineHeight: sinSuelo ? 1.4 : 1,
                  color: sinSuelo ? COLORES.coral : COLORES.crema,
                  opacity: sinSuelo ? 1 : 0.4 + 0.6 * Math.abs(Math.sin(frame * 0.12)),
                  scale: String(sinSuelo ? interpolate(frame, [C.superficie, C.superficie + 10], [1.4, 1], {...fijo, easing: Easing.out(Easing.back(2))}) : 1),
                }}
              >
                {sinSuelo ? 'NO HAY' : '—'}
              </div>
            </Interactive.Div>
          ) : null}

          {/* Escena 3: el peso arriba de las nubes */}
          {frame >= C.pesarias - 4 && frame < ESCALA.desde + 8 ? (
            <Interactive.Div name="Tu peso" style={{position: 'absolute', left: 90, width: 900, top: 352, opacity: ap(frame, C.pesarias - 4, ESCALA.desde + 8)}}>
              <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 32, letterSpacing: 5, color: COLORES.aguaClara, textAlign: 'center', textShadow: '0 3px 0 #0b0d17'}}>TU PESO</div>
              {[
                {nombre: 'en la Tierra', parte: 1, color: COLORES.turquesa, valor: '100 %', llena: avance(frame, C.pesarias, C.pesarias + 24)},
                {nombre: 'en Saturno', parte: 0.91, color: COLORES.ambar, valor: '≈ 91 %', llena: avance(frame, C.casi, C.tierra + 6)},
              ].map((fila) => (
                <div key={fila.nombre} style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 14}}>
                  <div style={{width: 230, fontFamily: 'Nunito', fontWeight: 800, fontSize: 40, color: COLORES.crema, textShadow: '0 3px 0 #0b0d17'}}>{fila.nombre}</div>
                  <div style={{flex: 1, height: 46, borderRadius: 23, backgroundColor: 'rgba(11,13,23,0.75)', border: '3px solid rgba(255,244,210,0.45)', overflow: 'hidden'}}>
                    <div style={{width: `${100 * fila.parte * fila.llena}%`, height: '100%', borderRadius: 23, backgroundColor: fila.color}} />
                  </div>
                  <div style={{width: 160, textAlign: 'right', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 46, color: fila.color, textShadow: '0 3px 0 #0b0d17', opacity: fila.llena > 0.95 ? 1 : 0}}>{fila.valor}</div>
                </div>
              ))}
              <div style={{marginTop: 10, fontFamily: 'Nunito', fontWeight: 800, fontSize: 30, color: '#f3e2b6', textAlign: 'center', textShadow: '0 3px 0 #0b0d17'}}>en el ecuador, arriba de las nubes</div>
            </Interactive.Div>
          ) : null}

          {/* Escena 3: gravedad sí, suelo no */}
          {frame >= C.gravedad - 6 && frame < C.escena4 + 6 ? (
            <Interactive.Div name="Gravedad sí, suelo no" style={{position: 'absolute', left: 0, right: 0, top: 386, display: 'flex', justifyContent: 'center', gap: 30, opacity: ap(frame, C.gravedad - 6, C.escena4 + 6)}}>
              {[
                {texto: 'gravedad: sí', color: COLORES.turquesa, desde: C.gravedad - 4},
                {texto: 'suelo: no', color: COLORES.coral, desde: C.es - 2},
              ].map((chip) => (
                <div key={chip.texto} style={{padding: '6px 30px 12px', borderRadius: 30, backgroundColor: chip.color, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 56, color: COLORES.crema, textShadow: '0 3px 0 rgba(11,13,23,0.5)', ...entra(frame, chip.desde)}}>
                  {chip.texto}
                </div>
              ))}
            </Interactive.Div>
          ) : null}

          {/* Final: diamantes de dibujo que rebotan en el paraguas */}
          {frame >= PARAGUAS_ABRE ? (
            <Interactive.Svg name="Diamantes sobre el paraguas" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, PARAGUAS_ABRE, FIN - 4, 4)}}>
              {DIAMANTES.map((d) => {
                if (frame < d.sale) return null;
                const p = diamanteQueCae(frame, d);
                return (
                  <g key={`dd-${d.sale}`} transform={`translate(${p.x} ${p.y}) rotate(${p.giro})`}>
                    <DiamanteDibujo lado={30} />
                  </g>
                );
              })}
            </Interactive.Svg>
          ) : null}
        </>
      )}

      {/* ===== Corte del planeta (escena 2): las capas y la nave que baja hasta el hidrógeno líquido ===== */}
      {frame >= CORTE1.desde && frame < CORTE1.hasta ? (
        <Interactive.Div name="Corte de Saturno (escena 2)" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, backgroundColor: COLORES.noche, opacity: ap(frame, CORTE1.desde, CORTE1.hasta)}}>
          <Interactive.Svg name="Corte con capas" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
            <EstrellasBucle cantidad={70} semilla={4} fase={estrellas} alto={1920} />
            <g transform={`translate(${CORTE.x} ${CORTE.y})`}>
              <CorteSaturno R={CORTE.R} id="009a" />
              <EtiquetasCapas
                R={CORTE.R}
                xTexto={CORTE.R + 30}
                aparecen={[C.hasta, C.hasta + 9, C.liquido, C.liquido + 8, C.liquido + 16].map((desde) => ap(frame, desde - 4, undefined, 6))}
              />
            </g>
            <circle cx={marca.x} cy={marca.y} r={44 + 8 * Math.sin(frame * 0.4)} fill="none" stroke={COLORES.crema} strokeWidth={5} opacity={0.8} />
            <g transform={`translate(${marca.x + 2 * Math.sin(frame * 2.1)} ${marca.y}) scale(0.16)`}>
              <NaveAtras patas={1} luz alarma={0} paraguas={0} />
              <circle cx={0} cy={-50} r={70} fill="#f6a5c0" />
              <NaveAdelante abolladura={0} alarma={0} />
            </g>
          </Interactive.Svg>
        </Interactive.Div>
      ) : null}

      {/* ===== Escena 3: la Tierra y Saturno a escala ===== */}
      {frame >= ESCALA.desde && frame < ESCALA.hasta ? (
        <Interactive.Div name="Tierra y Saturno a escala" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, backgroundColor: COLORES.noche, opacity: ap(frame, ESCALA.desde, ESCALA.hasta)}}>
          <Interactive.Svg name="Planetas a escala" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
            <EstrellasBucle cantidad={80} semilla={6} fase={estrellas} alto={1920} />
            <TierraYSaturno radioSaturno={340} flechas={ap(frame, C.centro - 4)} xSaturno={270} xTierra={860} y={820} id="009" />
          </Interactive.Svg>
          <Texto name="Centro" style={{left: 170, width: 200, top: 836, textAlign: 'center', fontSize: 34, color: COLORES.noche, opacity: ap(frame, C.centro - 2)}}>
            centro
          </Texto>
          <Texto name="× 9" style={{left: 290, width: 300, top: 650, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 130, color: COLORES.coral, textShadow: '0 6px 0 #0b0d17', ...entra(frame, C.nueve - 4)}}>
            × 9
          </Texto>
          <Texto name="Saturno" style={{left: 70, width: 400, top: 1010, textAlign: 'center', fontSize: 52, color: COLORES.noche}}>
            Saturno
          </Texto>
          <Texto name="Tierra" style={{left: 760, width: 200, top: 890, textAlign: 'center', fontSize: 40, textShadow: '0 3px 0 #0b0d17'}}>
            Tierra
          </Texto>
        </Interactive.Div>
      ) : null}

      {/* ===== Corte del planeta (escena 4): la lluvia de diamantes, como hipótesis ===== */}
      {frame >= CORTE2.desde && frame < CORTE2.hasta ? (
        <Interactive.Div name="Corte de Saturno (escena 4)" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, backgroundColor: COLORES.noche, opacity: ap(frame, CORTE2.desde, CORTE2.hasta)}}>
          <Interactive.Svg name="Lluvia de diamantes" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
            <EstrellasBucle cantidad={70} semilla={4} fase={estrellas} alto={1920} />
            <g transform={`translate(${CORTE.x} ${CORTE.y})`}>
              <CorteSaturno R={CORTE.R} id="009b" />
              <EtiquetasCapas
                R={CORTE.R}
                xTexto={CORTE.R + 30}
                aparecen={[0, 1, 2, 3, 4].map((i) => ap(frame, CORTE2.desde + 4 + 5 * i, C.rayos - 6, 6))}
              />
              {frame >= C.llueven ? <LluviaDiamantes R={CORTE.R} t={frame - C.llueven} cantidad={26} /> : null}
              {[
                {x: 90, y: -292},
                {x: 200, y: -228},
                {x: 30, y: -302},
              ].map((p, i) => (
                <g key={`rayo-${p.x}`} transform={`translate(${p.x} ${p.y}) scale(0.8)`}>
                  <Rayo intensidad={Math.min(1, rayos[i])} />
                </g>
              ))}
            </g>
            {/* Etiquetas: hollín arriba, diamante más adentro */}
            <g opacity={ap(frame, C.hollin - 4)}>
              <circle cx={enCorte(0.86, -30).x} cy={enCorte(0.86, -30).y} r={9} fill={COLORES.crema} />
              <path d={`M ${enCorte(0.86, -30).x} ${enCorte(0.86, -30).y} L 690 636`} stroke={COLORES.crema} strokeWidth={4} />
              <circle cx={716} cy={626} r={13} fill="#1a1208" stroke={COLORES.crema} strokeWidth={3} />
              <text x={742} y={642} fontFamily="Fredoka" fontWeight={700} fontSize={54} fill={COLORES.crema}>
                hollín
              </text>
            </g>
            <g opacity={ap(frame, C.diamante - 4)}>
              <circle cx={enCorte(0.58, -14).x} cy={enCorte(0.58, -14).y} r={9} fill={COLORES.crema} />
              <path d={`M ${enCorte(0.58, -14).x} ${enCorte(0.58, -14).y} L 690 896`} stroke={COLORES.crema} strokeWidth={4} />
              <g transform="translate(716 884)">
                <DiamanteDibujo lado={22} />
              </g>
              <text x={746} y={904} fontFamily="Fredoka" fontWeight={700} fontSize={54} fill="#bff3ff">
                diamante
              </text>
            </g>
          </Interactive.Svg>
        </Interactive.Div>
      ) : null}

      {/* Sello de la escena 4: es una hipótesis, todavía se discute */}
      {frame >= C.discute - 2 && frame < CORTE2.hasta ? (
        <Interactive.Div
          name="Sello: hipótesis"
          style={{
            position: 'absolute',
            left: 60,
            top: 346,
            padding: '0 26px 6px',
            border: `8px solid ${COLORES.coral}`,
            borderRadius: 18,
            backgroundColor: 'rgba(11,13,23,0.6)',
            color: COLORES.coral,
            fontFamily: 'Fredoka',
            fontWeight: 700,
            fontSize: 72,
            letterSpacing: 6,
            rotate: '-8deg',
            scale: String(interpolate(frame, [C.discute - 2, C.discute + 6], [1.8, 1], {...fijo, easing: Easing.in(Easing.quad)})),
            opacity: ap(frame, C.discute - 2, CORTE2.hasta, 6),
          }}
        >
          HIPÓTESIS
        </Interactive.Div>
      ) : null}

      <Texto name="Gancho: Sin suelo" style={{left: 0, right: 0, top: 160, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 116, color: COLORES.ambar, textShadow: sombraTexto, opacity: gancho}}>
        SIN SUELO
      </Texto>
      <RotuloSerie />
      <SubtitulosShort tiempos={T009} />
      <PreguntaCierre pregunta={'¿Crees que en Saturno llueven diamantes?'} tiempos={T009} />
      <VozShort slug="009-aterrizar-en-saturno" version="v1" tiempos={T009} />
      <MusicaShort src="comun/musica/musica-shorts-v1.mp3" desdeSegundos={0} volumen={0.18} tiempos={T009} />
    </AbsoluteFill>
  );
};

export const Short009 = Interactive.create({
  Component: Short009Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
