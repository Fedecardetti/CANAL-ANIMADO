import type React from 'react';
import {AbsoluteFill, Easing, Interactive, interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import indice from '../../../../public/011-medir-un-centimetro/voz-v1/narracion.json';
import voz1 from '../../../../public/011-medir-un-centimetro/voz-v1/escena-01.json';
import voz2 from '../../../../public/011-medir-un-centimetro/voz-v1/escena-02.json';
import voz3 from '../../../../public/011-medir-un-centimetro/voz-v1/escena-03.json';
import voz4 from '../../../../public/011-medir-un-centimetro/voz-v1/escena-04.json';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Texto} from '../../../comun/graficos/Texto';
import {ap, avance, entra, lineal} from '../../../comun/shorts/animar';
import {faseBucle, RelojDelFinal} from '../../../comun/shorts/bucle';
import {MusicaShort, PreguntaCierre, RotuloSerie, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import {COLORES, Edificio, FlechaAire, Gota, Hoja, Jardin, Miga, Mosca, Persona, PilaComida, Raton, ReglaCm, Semillas} from './objetos';

// Short 011 v1 · "¿Y si midieras 1 centímetro?" (1080 × 1920; guion, música y voz v1 aprobados el 2026-12-08).
// Ajo, de 1 cm, en una hoja enorme frente a una gota más grande que él: el recuadro de la caída suave (escena 1); el
// peso que baja más rápido que la superficie y la caída despacio junto a un edificio (escena 2); la piel de la gota,
// la mano pegada, la balanza de miligramos y el tirón (escena 3); el frío, el ratón y su 15 %, y los 10 kg por día
// (escena 4). En el final Ajo se come la miga y queda como en el primer cuadro, para que el loop empalme. Cada imagen
// sale del momento en que la voz dice su palabra (`cue`). El final dura 96 fotogramas para la pregunta.
export const T011 = armarTiempos(indice, [voz1, voz2, voz3, voz4], {despues: 96});
const FIN = T011.total;
const cue = T011.cue;

const C = {
  podrias: cue(1, 'podrías'),
  caerte: cue(1, 'caerte'),
  pero: cue(1, 'Pero'),
  gota: cue(1, 'gota'),
  por: cue(1, 'Por'),
  escena2: T011.inicios[1],
  encogerte: cue(2, 'encogerte'),
  peso: cue(2, 'peso'),
  mas: cue(2, 'más'),
  superficie: cue(2, 'superficie'),
  aire: cue(2, 'aire'),
  insecto: cue(2, 'insecto'),
  seguirias: cue(2, 'seguirías'),
  escena3: T011.inicios[2],
  tira: cue(3, 'tira'),
  piel: cue(3, 'piel'),
  tension: cue(3, 'tensión'),
  mojaras: cue(3, 'mojaras'),
  cargarias: cue(3, 'cargarías'),
  pesas: cue(3, 'pesas'),
  atrapado: cue(3, 'atrapado'),
  mosca: cue(3, 'mosca'),
  escena4: T011.inicios[3],
  hambre: cue(4, 'hambre'),
  pierden: cue(4, 'pierden'),
  raton: cue(4, 'ratón'),
  come: cue(4, 'come'),
  quince: cue(4, 'quince'),
  ciento: cue(4, 'ciento'),
  como: cue(4, 'como'),
  diez: cue(4, 'diez'),
};

// Vistas que tapan la de la hoja (cada una con su fondo): Ajo que se encoge, el edificio, el ratón y la persona.
const RECUADRO = {desde: C.caerte - 6, hasta: C.pero};
const ENCOGE = {desde: C.escena2 - 4, hasta: C.aire - 6};
const EDIFICIO = {desde: C.aire - 10, hasta: C.escena3 - 2};
const RATON = {desde: C.raton - 10, hasta: C.como + 2};
const PERSONA = {desde: C.como - 6, hasta: T011.fin(4) + 10};
const tapada = (f: number) => [ENCOGE, EDIFICIO, RATON, PERSONA].some((v) => f >= v.desde + 8 && f < v.hasta - 8);
// Ajo pasa al reloj del final mientras el ratón tapa la hoja.
const RELOJ_FINAL = RATON.desde + 64;
// Cierre: Ajo vuelve con la miga y se la come en tres mordiscos.
const CIERRE = PERSONA.hasta - 8;
const MORDISCOS = [CIERRE + 26, CIERRE + 40, CIERRE + 54];

type Expresion = 'feliz' | 'sorprendido' | 'pensativo' | 'asustado' | 'guino' | 'dudoso';
type Pose = 'reposo' | 'lupa' | 'saludo' | 'brazosArriba' | 'hombros' | 'taza';
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sombraTexto = '0 6px 0 #0b0d17';

// En la hoja: Ajo mide 1 cm = 270 px (escala 0,75), con los pies en y = 1090. La gota, a su derecha.
const PIES = 1090;
const ESCALA_AJO = 0.75;
const CM = 270;
const GOTA = {cx: 780, base: 1100, rx: 230, alto: 330};
const ZOOM_ORIGEN = {x: 600, y: 1060};

// Dónde está Ajo (x de su centro) en la hoja.
const ajoX = (f: number): number => {
  if (f < C.escena3) return 330 - 40 * avance(f, C.gota - 6, C.gota + 10);
  if (f < C.mosca) return 290 + 172 * avance(f, C.mojaras - 8, C.mojaras + 10) - 62 * avance(f, C.atrapado - 30, C.mosca);
  if (f < C.escena4) return interpolate(f, [C.mosca, C.mosca + 12], [400, 300], {...fijo, easing: Easing.out(Easing.quad)});
  return 300 + 30 * avance(f, C.escena4 + 4, C.escena4 + 24);
};
const pegado = (f: number) => f >= C.mojaras + 8 && f < C.mosca;
const sentado = (f: number) => lineal(f, C.mosca + 4, C.mosca + 10) * (1 - lineal(f, C.escena4, C.escena4 + 10));

const actuacion = (f: number): [Expresion, Pose] => {
  if (f >= MORDISCOS[2] + 14) return ['feliz', 'lupa'];
  if (f >= CIERRE) return ['feliz', 'reposo'];
  if (f < C.podrias) return ['feliz', 'lupa'];
  if (f < C.pero) return ['feliz', 'reposo'];
  if (f < C.por) return ['asustado', 'reposo'];
  if (f < C.escena3) return ['dudoso', 'hombros'];
  if (f < C.mojaras - 8) return ['pensativo', 'lupa'];
  if (f < C.atrapado - 30) return ['sorprendido', 'brazosArriba'];
  if (f < C.mosca) return ['asustado', 'brazosArriba'];
  if (f < C.mosca + 16) return ['sorprendido', 'reposo'];
  if (f < C.escena4) return ['dudoso', 'reposo'];
  if (f < C.pierden) return ['dudoso', 'hombros'];
  return ['asustado', 'reposo'];
};

// Ajo en la hoja, con su color de frío, su temblor y su inclinación cuando cae sentado.
const AjoEnLaHoja: React.FC<{expresion: Expresion; pose: Pose; x: number; frio: number; sienta: number; tirita: number}> = ({expresion, pose, x, frio, sienta, tirita}) => (
  <Ajo
    name="Ajo en la hoja"
    expresion={expresion}
    pose={pose}
    colorPiel={interpolateColors(frio, [0, 1], ['#f6a5c0', '#cdb6ee'])}
    colorBranquias={interpolateColors(frio, [0, 1], ['#e05a8f', '#a67ad6'])}
    voltear={false}
    animado
    style={{
      left: x - 180 * ESCALA_AJO + tirita,
      top: PIES - 500 * ESCALA_AJO + 26 * sienta,
      scale: String(ESCALA_AJO),
      rotate: `${-12 * sienta}deg`,
      transformOrigin: '0 0',
    }}
  />
);

// Puntos del borde de la gota (curva de la izquierda, t de 0 = base a 1 = cima), para las flechitas de la "piel".
const bordeGota = (t: number, lado: number) => {
  const p0 = {x: GOTA.cx - lado * GOTA.rx, y: GOTA.base};
  const p1 = {x: GOTA.cx - lado * (GOTA.rx + 24), y: GOTA.base - GOTA.alto * 0.6};
  const p2 = {x: GOTA.cx - lado * GOTA.rx * 0.55, y: GOTA.base - GOTA.alto};
  const p3 = {x: GOTA.cx, y: GOTA.base - GOTA.alto};
  const b = (a: number, c: number, d: number, e: number) => (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * c + 3 * (1 - t) * t ** 2 * d + t ** 3 * e;
  const db = (a: number, c: number, d: number, e: number) => 3 * (1 - t) ** 2 * (c - a) + 6 * (1 - t) * t * (d - c) + 3 * t ** 2 * (e - d);
  return {x: b(p0.x, p1.x, p2.x, p3.x), y: b(p0.y, p1.y, p2.y, p3.y), giro: (Math.atan2(db(p0.y, p1.y, p2.y, p3.y), db(p0.x, p1.x, p2.x, p3.x)) * 180) / Math.PI};
};

const Short011Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const [expresion, pose] = actuacion(frame);
  const fase = faseBucle(frame, 1, FIN);

  // ---------- La hoja: zoom hacia la gota desde "Pero esta gota…" hasta el cierre
  const zoom = frame < CIERRE ? 0.22 * avance(frame, C.pero + 6, C.pero + 36) : 0.22 * (1 - avance(frame, CIERRE, CIERRE + 28));
  const x = ajoX(frame);
  const frio = ap(frame, C.pierden - 6, RATON.desde + 10, 10);
  const tirita = frio * 4 * Math.sin(frame * 2.7);
  const sienta = sentado(frame);
  const mano = {x: x + (299 - 180) * ESCALA_AJO, y: PIES - (500 - 284) * ESCALA_AJO};
  const temblor = 0.6 * Math.sin(faseBucle(frame, 23, FIN)) + (frame >= C.mosca ? 3 * Math.exp(-(frame - C.mosca) / 10) * Math.sin((frame - C.mosca) * 0.8) : 0);
  const piel = ap(frame, C.tira - 4, C.mojaras + 6);
  const queda = frame < MORDISCOS[0] ? 1 : frame < MORDISCOS[1] ? 0.66 : frame < MORDISCOS[2] ? 0.33 : 0;
  const conMiga = frame >= CIERRE - 8 && queda > 0;

  // ---------- Escena 2: barras de peso y superficie, y la caída junto al edificio
  const encoge = 1.2 - 0.98 * avance(frame, C.encogerte, C.encogerte + 60);
  const barraPeso = 640 * (1 - 0.97 * avance(frame, C.peso, C.peso + 46));
  const barraSuperficie = 640 * (1 - 0.75 * avance(frame, C.peso, C.superficie + 26));
  const caida = lineal(frame, C.aire, C.insecto + 4);
  const aterrizo = frame >= C.insecto + 4;
  const camina = avance(frame, C.seguirias - 4, C.escena3 + 6);
  const xCaida = 720 + 260 * camina;
  const yCaida = 420 + (1180 - 420) * caida;

  // ---------- Escena 3: la balanza de miligramos
  const inclinacionBalanza = 12 * avance(frame, C.pesas - 6, C.pesas + 10);

  // El gancho se ve en la escena 1 y vuelve al final para que el loop empalme.
  const gancho = Math.max(ap(frame, -8, T011.fin(1) + 4), ap(frame, FIN - 14));

  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: COLORES.noche}}>
      {/* ===== La hoja, la gota y Ajo ===== */}
      {tapada(frame) ? null : (
        <Interactive.Div
          name="Hoja con la gota"
          style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, scale: String(1 + zoom), transformOrigin: `${ZOOM_ORIGEN.x}px ${ZOOM_ORIGEN.y}px`}}
        >
          <Interactive.Svg name="Jardín, hoja, regla y gota" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
            <defs>
              <linearGradient id="cielo-011" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor={COLORES.noche} />
                <stop offset="0.55" stopColor={COLORES.indigo} />
                <stop offset="1" stopColor="#3d4a7a" />
              </linearGradient>
            </defs>
            <rect x={0} y={0} width={1080} height={1920} fill="url(#cielo-011)" />
            <Jardin fase={fase} />
            <Hoja />
            <ReglaCm x={130} base={PIES} cm={CM} />
            <text x={130} y={PIES - CM - 80} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={52} fill={COLORES.ambar} stroke={COLORES.noche} strokeWidth={8} paintOrder="stroke" opacity={1 - zoom / 0.22}>
              1 cm
            </text>
          </Interactive.Svg>
          {frame < RELOJ_FINAL ? (
            <AjoEnLaHoja expresion={expresion} pose={pose} x={x} frio={frio} sienta={sienta} tirita={tirita} />
          ) : (
            <RelojDelFinal fin={FIN}>
              <AjoEnLaHoja expresion={expresion} pose={pose} x={x} frio={frio} sienta={sienta} tirita={tirita} />
            </RelojDelFinal>
          )}
          <Interactive.Svg name="Gota y miga" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            <Gota cx={GOTA.cx} base={GOTA.base} rx={GOTA.rx} alto={GOTA.alto} temblor={temblor} piel={piel} brillo={0.5 + 0.5 * Math.sin(faseBucle(frame, 7, FIN))} />
            {/* La piel de la gota tira hacia los costados */}
            {piel > 0.01
              ? [0.25, 0.55, 0.85].flatMap((t) =>
                  [1, -1].map((lado) => {
                    const p = bordeGota(t, lado);
                    return (
                      <g key={`piel-${t}-${lado}`} transform={`translate(${p.x} ${p.y}) rotate(${p.giro})`} opacity={piel}>
                        <path d="M -30 -16 L 30 -16 M -30 -16 L -18 -26 M -30 -16 L -18 -6 M 30 -16 L 18 -26 M 30 -16 L 18 -6" stroke={COLORES.crema} strokeWidth={5} strokeLinecap="round" fill="none" />
                      </g>
                    );
                  }),
                )
              : null}
            {/* Mano pegada: el agua que se le queda en la mano y el hilo de gelatina que la une a la gota */}
            {pegado(frame) ? (
              <g>
                <path
                  d={`M ${GOTA.cx - GOTA.rx + 4} ${mano.y - 40} Q ${(mano.x + GOTA.cx - GOTA.rx) / 2} ${mano.y - Math.max(8, 30 - 0.3 * (GOTA.cx - GOTA.rx - mano.x))} ${mano.x} ${mano.y - 24} L ${mano.x} ${mano.y + 24} Q ${(mano.x + GOTA.cx - GOTA.rx) / 2} ${mano.y + Math.max(8, 30 - 0.3 * (GOTA.cx - GOTA.rx - mano.x))} ${GOTA.cx - GOTA.rx + 4} ${mano.y + 40} Z`}
                  fill={COLORES.aguaClara}
                  opacity={0.42}
                />
                <circle cx={mano.x} cy={mano.y} r={38} fill={COLORES.aguaClara} opacity={0.45} stroke="#d9fbff" strokeWidth={4} />
                <circle cx={mano.x - 12} cy={mano.y - 14} r={7} fill="#ffffff" opacity={0.7} />
              </g>
            ) : null}
            {frame >= C.mosca - 4 && frame < C.escena4 + 4 ? (
              <g transform={`translate(${GOTA.cx + 30} ${GOTA.base - 120}) rotate(-20)`} opacity={ap(frame, C.mosca - 4, C.escena4 + 4, 6)}>
                <Mosca patas={frame * 0.9} />
              </g>
            ) : null}
            {conMiga ? (
              <g transform={`translate(${x} ${PIES - 130})`} opacity={ap(frame, CIERRE - 8, undefined, 6)}>
                <Miga queda={queda} />
              </g>
            ) : null}
            {/* Frío: flechitas de calor que se le escapan */}
            {frio > 0.01
              ? [-150, -110, -70, -30, 180, 0].map((g, i) => {
                  const a = (g * Math.PI) / 180;
                  const u = ((frame + i * 6) % 24) / 24;
                  const r = 150 + 50 * u;
                  return (
                    <g key={`calor-${g}`} transform={`translate(${x + r * Math.cos(a)} ${PIES - 150 + r * Math.sin(a)}) rotate(${g + 90})`} opacity={frio * (1 - u)}>
                      <path d="M 0 20 Q 10 6 0 -6 Q -10 -18 0 -30" stroke={COLORES.coral} strokeWidth={7} strokeLinecap="round" fill="none" />
                      <path d="M -10 -20 L 0 -32 L 10 -20" stroke={COLORES.coral} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    </g>
                  );
                })
              : null}
          </Interactive.Svg>
        </Interactive.Div>
      )}

      {/* "Ñam" de cada mordisco */}
      {MORDISCOS.map((m, i) =>
        frame >= m - 2 && frame < m + 16 ? (
          <Texto key={`nam-${m}`} name={`Ñam ${i + 1}`} style={{left: 360 + 50 * i, top: 700 - 40 * i, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 64, color: COLORES.ambar, textShadow: sombraTexto, rotate: `${-10 + 10 * i}deg`, ...entra(frame, m - 2, m + 16)}}>
            ñam
          </Texto>
        ) : null,
      )}

      {/* Escena 1: recuadro con la caída suave junto a un edificio */}
      {frame >= RECUADRO.desde && frame < RECUADRO.hasta ? (
        <Interactive.Div
          name="Recuadro: caída suave"
          style={{position: 'absolute', left: 300, top: 345, width: 480, height: 400, borderRadius: 30, border: `6px solid ${COLORES.crema}`, overflow: 'hidden', backgroundColor: '#1d2240', boxShadow: '0 10px 0 rgba(11,13,23,0.6)', ...entra(frame, RECUADRO.desde, RECUADRO.hasta)}}
        >
          <Interactive.Svg name="Edificio del recuadro" width={480} height={400} viewBox="0 0 480 400" style={{position: 'absolute', left: 0, top: 0}}>
            <Edificio x={0} y={0} ancho={290} alto={400} subida={(frame - RECUADRO.desde) * 5} id="recuadro" />
            {[-40, 0, 40].map((dx) => (
              <g key={`aire-r-${dx}`} transform={`translate(${380 + dx} ${300 + 6 * Math.sin(frame * 0.4 + dx)})`}>
                <FlechaAire largo={60} />
              </g>
            ))}
          </Interactive.Svg>
          <Ajo name="Ajo cayendo (recuadro)" expresion="feliz" pose="brazosArriba" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: 380 - 180 * 0.42, top: 30, scale: '0.42', transformOrigin: '0 0', rotate: `${5 * Math.sin(frame * 0.15)}deg`}} />
        </Interactive.Div>
      ) : null}

      {/* ===== Escena 2: al encogerte, el peso baja mucho más rápido que la superficie ===== */}
      {frame >= ENCOGE.desde && frame < ENCOGE.hasta ? (
        <Interactive.Div name="Peso y superficie" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, backgroundColor: '#1d2240', opacity: ap(frame, ENCOGE.desde, ENCOGE.hasta)}}>
          <Interactive.Svg name="Barras" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={0} y={1150} width={1080} height={770} fill={COLORES.indigo} />
            <rect x={610} y={1150 - barraPeso} width={120} height={barraPeso} rx={16} fill={COLORES.coral} />
            <rect x={820} y={1150 - barraSuperficie} width={120} height={barraSuperficie} rx={16} fill={COLORES.turquesa} />
            <text x={670} y={1206} textAnchor="middle" fontFamily="Nunito" fontWeight={800} fontSize={42} fill={COLORES.crema}>
              peso
            </text>
            <text x={880} y={1206} textAnchor="middle" fontFamily="Nunito" fontWeight={800} fontSize={42} fill={COLORES.crema}>
              superficie
            </text>
          </Interactive.Svg>
          <Ajo name="Ajo que se encoge" expresion="sorprendido" pose="reposo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: 290 - 180 * encoge, top: 1150 - 500 * encoge, scale: String(encoge), transformOrigin: '0 0'}} />
          <Texto name="Peso ÷ 4,9 millones" style={{left: 520, width: 300, top: 1150 - barraPeso - 140, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 52, lineHeight: 1.05, color: COLORES.coral, textShadow: '0 4px 0 #0b0d17', ...entra(frame, C.mas)}}>
            ÷ 4,9{'\n'}millones
          </Texto>
          <Texto name="Superficie ÷ 29.000" style={{left: 730, width: 300, top: 1150 - barraSuperficie - 80, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 52, color: COLORES.aguaClara, textShadow: '0 4px 0 #0b0d17', ...entra(frame, C.superficie)}}>
            ÷ 29.000
          </Texto>
        </Interactive.Div>
      ) : null}

      {/* ===== Escena 2: caída despacio junto a un edificio ===== */}
      {frame >= EDIFICIO.desde && frame < EDIFICIO.hasta ? (
        <Interactive.Div name="Caída junto al edificio" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, backgroundColor: '#1d2240', opacity: ap(frame, EDIFICIO.desde, EDIFICIO.hasta)}}>
          <Interactive.Svg name="Edificio y vereda" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
            <Edificio x={40} y={330} ancho={560} alto={850} subida={0} id="calle" />
            <rect x={20} y={300} width={600} height={40} rx={8} fill="#5d6888" />
            <rect x={0} y={1180} width={1080} height={60} fill="#5d6888" />
            <rect x={0} y={1240} width={1080} height={680} fill="#2b3160" />
            {!aterrizo
              ? [-46, 0, 46].map((dx) => (
                  <g key={`aire-${dx}`} transform={`translate(${xCaida + dx} ${yCaida + 70 + 8 * Math.sin(frame * 0.5 + dx)})`}>
                    <FlechaAire largo={70} />
                  </g>
                ))
              : null}
            {frame >= C.insecto + 4 && frame < C.insecto + 30
              ? [-1, 1].map((lado) => {
                  const u = lineal(frame, C.insecto + 4, C.insecto + 30);
                  return <circle key={`polvo-${lado}`} cx={xCaida + lado * (40 + 50 * u)} cy={1170 - 14 * u} r={14 + 16 * u} fill="#9aa3c7" opacity={0.6 * (1 - u)} />;
                })
              : null}
          </Interactive.Svg>
          <Ajo
            name="Ajo que cae despacio"
            expresion="feliz"
            pose={aterrizo ? 'reposo' : 'brazosArriba'}
            colorPiel="#f6a5c0"
            colorBranquias="#e05a8f"
            voltear={false}
            animado
            style={{left: xCaida - 180 * 0.32, top: yCaida - 500 * 0.32 - (camina > 0 && camina < 1 ? 8 * Math.abs(Math.sin(frame * 0.5)) : 0), scale: '0.32', transformOrigin: '0 0', rotate: `${aterrizo ? 0 : 6 * Math.sin(frame * 0.12)}deg`}}
          />
        </Interactive.Div>
      ) : null}

      {/* ===== Escena 3: tensión superficial ===== */}
      {frame >= C.piel - 6 && frame < C.cargarias - 2 ? (
        <>
          <Texto name="Piel elástica" style={{left: 470, width: 600, top: 470, textAlign: 'center', fontSize: 46, textShadow: '0 4px 0 #0b0d17', ...entra(frame, C.piel - 4, C.cargarias - 2)}}>
            como una piel elástica
          </Texto>
          <Texto name="Tensión superficial" style={{left: 470, width: 600, top: 530, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 62, color: COLORES.aguaClara, textShadow: sombraTexto, ...entra(frame, C.tension - 4, C.cargarias - 2)}}>
            tensión superficial
          </Texto>
        </>
      ) : null}

      {/* ===== Escena 3: balanza de miligramos ===== */}
      {frame >= C.cargarias - 4 && frame < C.escena4 + 4 ? (
        <Interactive.Div name="Balanza: tú y el agua" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: ap(frame, C.cargarias - 4, C.escena4 + 4)}}>
          <Interactive.Svg name="Balanza" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
            <path d="M 510 600 L 540 470 L 570 600 Z" fill={COLORES.violeta} />
            <g transform={`rotate(${inclinacionBalanza} 540 470)`}>
              <rect x={260} y={462} width={560} height={16} rx={8} fill={COLORES.crema} />
              <g transform={`translate(300 470) rotate(${-inclinacionBalanza})`}>
                <line x1={0} y1={0} x2={0} y2={40} stroke={COLORES.crema} strokeWidth={4} />
                <path d="M -70 40 L 70 40 Q 60 66 0 66 Q -60 66 -70 40 Z" fill="#c9cfe0" />
                <circle cx={0} cy={22} r={18} fill="#f6a5c0" />
              </g>
              <g transform={`translate(780 470) rotate(${-inclinacionBalanza})`}>
                <line x1={0} y1={0} x2={0} y2={40} stroke={COLORES.crema} strokeWidth={4} />
                <path d="M -70 40 L 70 40 Q 60 66 0 66 Q -60 66 -70 40 Z" fill="#c9cfe0" />
                <path d="M -36 40 Q -36 0 0 -6 Q 36 0 36 40 Z" fill={COLORES.aguaClara} opacity={0.7} />
              </g>
            </g>
          </Interactive.Svg>
          <Texto name="Tú 14 mg" style={{left: 150, width: 300, top: 360, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 50, color: COLORES.crema, textShadow: '0 4px 0 #0b0d17', ...entra(frame, C.cargarias - 2)}}>
            tú ≈ 14 mg
          </Texto>
          <Texto name="Agua pegada 30 mg" style={{left: 500, width: 560, top: 340 + inclinacionBalanza * 4, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 48, color: COLORES.aguaClara, textShadow: '0 4px 0 #0b0d17', ...entra(frame, C.pesas - 6)}}>
            agua pegada ≈ 30 mg
          </Texto>
        </Interactive.Div>
      ) : null}

      {/* ===== Escena 4: hambre (globo con una miga) ===== */}
      {frame >= C.hambre - 4 && frame < C.pierden ? (
        <Interactive.Svg name="Globo de hambre" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, C.hambre - 4, C.pierden)}}>
          <circle cx={270} cy={690} r={14} fill={COLORES.crema} />
          <circle cx={310} cy={630} r={22} fill={COLORES.crema} />
          <ellipse cx={420} cy={520} rx={150} ry={110} fill={COLORES.crema} />
          <g transform="translate(420 520) scale(0.75)">
            <Miga queda={1} />
          </g>
        </Interactive.Svg>
      ) : null}

      {/* ===== Escena 4: un ratón come cada día el 15 % de lo que pesa ===== */}
      {frame >= RATON.desde && frame < RATON.hasta ? (
        <Interactive.Div name="El ratón y su ración" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, backgroundColor: '#241d3a', opacity: ap(frame, RATON.desde, RATON.hasta)}}>
          <Interactive.Svg name="Ratón y semillas" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={0} y={1150} width={1080} height={770} fill="#3b2f4a" />
            <g transform="translate(420 1150) scale(1.3)">
              <Raton mordida={frame >= C.come ? Math.max(0, Math.sin((frame - C.come) * 0.5)) : 0} />
            </g>
            <g transform="translate(820 1150) scale(1.4)">
              <Semillas cantidad={Math.round(22 * avance(frame, C.come - 4, C.come + 20))} />
            </g>
          </Interactive.Svg>
          <Texto name="15 %" style={{left: 0, right: 0, top: 350, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 170, lineHeight: 1, color: COLORES.ambar, textShadow: sombraTexto, ...entra(frame, C.quince - 4)}}>
            15 %
          </Texto>
          <Texto name="De su peso, cada día" style={{left: 0, right: 0, top: 540, textAlign: 'center', fontSize: 50, textShadow: '0 4px 0 #0b0d17', ...entra(frame, C.ciento - 2)}}>
            de lo que pesa, cada día
          </Texto>
        </Interactive.Div>
      ) : null}

      {/* ===== Escena 4: como si tú comieras 10 kg ===== */}
      {frame >= PERSONA.desde && frame < PERSONA.hasta ? (
        <Interactive.Div name="La persona y su montaña de comida" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, backgroundColor: '#241d3a', opacity: ap(frame, PERSONA.desde, PERSONA.hasta)}}>
          <Interactive.Svg name="Persona y comida" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={0} y={1150} width={1080} height={770} fill="#3b2f4a" />
            <g transform="translate(300 1150)">
              <Persona />
            </g>
            <g transform="translate(770 1150) scale(1.05)">
              <PilaComida cuanta={avance(frame, C.como + 4, C.diez + 6)} />
            </g>
          </Interactive.Svg>
          <Texto name="70 kg" style={{left: 200, width: 200, top: 860, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 52, color: COLORES.noche, opacity: ap(frame, C.como)}}>
            70 kg
          </Texto>
          <Texto name="10 kg por día" style={{left: 0, right: 0, top: 360, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 130, lineHeight: 1, color: COLORES.ambar, textShadow: sombraTexto, ...entra(frame, C.diez - 4)}}>
            10 kg
          </Texto>
          <Texto name="Por día" style={{left: 0, right: 0, top: 500, textAlign: 'center', fontSize: 52, textShadow: '0 4px 0 #0b0d17', ...entra(frame, C.diez + 2)}}>
            por día
          </Texto>
        </Interactive.Div>
      ) : null}

      <Texto name="Gancho: Tamaño hormiga" style={{left: 0, right: 0, top: 160, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 96, color: COLORES.ambar, textShadow: sombraTexto, opacity: gancho}}>
        TAMAÑO HORMIGA
      </Texto>
      <RotuloSerie />
      <SubtitulosShort tiempos={T011} />
      <PreguntaCierre pregunta={'¿Qué harías primero si midieras un centímetro?'} tiempos={T011} />
      <VozShort slug="011-medir-un-centimetro" version="v1" tiempos={T011} />
      <MusicaShort src="comun/musica/musica-shorts-v1.mp3" desdeSegundos={0} volumen={0.18} tiempos={T011} />
    </AbsoluteFill>
  );
};

export const Short011 = Interactive.create({
  Component: Short011Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
