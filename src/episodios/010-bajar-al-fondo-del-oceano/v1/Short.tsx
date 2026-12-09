import type React from 'react';
import {AbsoluteFill, Easing, Interactive, interpolate, interpolateColors, random, useCurrentFrame} from 'remotion';
import indice from '../../../../public/010-bajar-al-fondo-del-oceano/voz-v1/narracion.json';
import voz1 from '../../../../public/010-bajar-al-fondo-del-oceano/voz-v1/escena-01.json';
import voz2 from '../../../../public/010-bajar-al-fondo-del-oceano/voz-v1/escena-02.json';
import voz3 from '../../../../public/010-bajar-al-fondo-del-oceano/voz-v1/escena-03.json';
import {Ajo} from '../../../comun/ajo/Ajo';
import {formatearNumero} from '../../../comun/fuentes';
import {Texto} from '../../../comun/graficos/Texto';
import {ap, avance, entra, lineal} from '../../../comun/shorts/animar';
import {faseBucle, RelojDelFinal} from '../../../comun/shorts/bucle';
import {MusicaShort, PreguntaCierre, RotuloSerie, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import {Anfipodo, AutoDesdeArriba, Brillitos, CabinaAdelante, CabinaAtras, COLORES, Dedo, Fosa, MAR, Manometro, RADIO_VENTANA, Vaso, yProfundidad} from './objetos';

// Short 010 v1 · "¿Y si bajaras al fondo del océano?" (1080 × 1920; guion, música y voz v1 aprobados el 2026-12-08).
// Ajo baja en una cabina-esfera colgada de un cable, como en un ascensor: la regla de 11 km (escena 1); el agua que
// pasa de Turquesa a Índigo y a negro, los brillitos y el corte de la fosa con el Everest adentro (escena 2); el
// manómetro que salta cada 10 m, el vaso de espuma que se encoge, el auto sobre la uña, el grosor de la pared y los
// anfípodos del fondo (escena 3). En el final todo se rebobina hasta el primer cuadro, para que el loop empalme. Cada
// imagen sale del momento en que la voz dice su palabra (`cue`). El final dura 96 fotogramas para la pregunta.
export const T010 = armarTiempos(indice, [voz1, voz2, voz3], {despues: 96});
const FIN = T010.total;
const cue = T010.cue;

const C = {
  once: cue(1, 'once'),
  kilometros: cue(1, 'kilómetros'),
  por: cue(1, 'Por'),
  nadie: cue(1, 'nadie'),
  fondo1: cue(1, 'fondo'),
  escena2: T010.inicios[1],
  doscientos: cue(2, 'doscientos'),
  luz: cue(2, 'luz'),
  mil: cue(2, 'mil'),
  noche: cue(2, 'noche'),
  falta: cue(2, 'falta'),
  cabria: cue(2, 'cabría'),
  everest: cue(2, 'Everest'),
  dos: cue(2, 'dos'),
  escena3: T010.inicios[2],
  diez: cue(3, 'diez'),
  fondo: cue(3, 'fondo'),
  mil3: cue(3, 'mil'),
  eso: cue(3, 'eso'),
  mas2: cue(3, 'más', 2),
  tonelada: cue(3, 'tonelada'),
  centimetro: cue(3, 'centímetro'),
  auto: cue(3, 'auto'),
  una: cue(3, 'uña', 2),
  por3: cue(3, 'Por'),
  esfera: cue(3, 'esfera'),
  aun: cue(3, 'aun'),
  alla: cue(3, 'allá'),
  abajo: cue(3, 'abajo'),
  hay: cue(3, 'hay'),
  vida: cue(3, 'vida'),
};

// Vistas que tapan la de la cabina (cada una con su fondo): la fosa con el Everest y el dedo con el auto.
const FOSA = {desde: C.cabria - 14, hasta: C.escena3 + 4};
const DEDO = {desde: C.mas2 - 4, hasta: C.por3 - 2};
// Ajo pasa al reloj del final mientras el dedo tapa la cabina.
const RELOJ_FINAL = DEDO.desde + 130;
// El rebobinado del final: la cabina vuelve a la superficie y todo queda como en el primer cuadro.
const REBOBINA = T010.fin(3) + 10;
const VUELTA = REBOBINA + 66;

type Expresion = 'feliz' | 'sorprendido' | 'pensativo' | 'asustado' | 'guino' | 'dudoso';
type Pose = 'reposo' | 'lupa' | 'saludo' | 'brazosArriba' | 'hombros' | 'taza';
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sombraTexto = '0 6px 0 #0b0d17';

// La cabina: centro en (540, 800). Ajo se ve por la ventanilla (recortado a su círculo).
const CABINA = {x: 540, y: 800};
const AJO = {escala: 0.62, left: CABINA.x - 180 * 0.62, top: 640};

// Saltos del manómetro con "Cada diez metros…": diez saltos de 10 m (y de una atmósfera) cada medio segundo.
const SALTOS = new Array(10).fill(0).map((_, k) => C.diez + 4 + 15 * k);
const saltosHechos = (f: number) => SALTOS.reduce((n, s) => n + lineal(f, s, s + 5), 0);

// Profundidad en metros: 40 m al principio, 200 m y 1.000 m cuando la voz los dice, el fondo (10.935 m) con
// "allá abajo" y, en el final, vuelta a 40 m.
const profundidad = (f: number): number => {
  if (f < C.escena3 + 2) return interpolate(f, [0, C.doscientos + 10, C.mil, FOSA.desde, C.escena3 + 2], [40, 200, 1000, 2600, 6200], fijo);
  if (f < C.fondo - 5) return 6200 + 10 * saltosHechos(f);
  if (f < REBOBINA) return interpolate(f, [C.fondo - 5, C.abajo], [6300, MAR.metros], {...fijo, easing: Easing.inOut(Easing.quad)});
  return MAR.metros + (40 - MAR.metros) * avance(f, REBOBINA, VUELTA);
};

const actuacion = (f: number): [Expresion, Pose] => {
  if (f < C.once) return ['feliz', 'reposo'];
  if (f < C.por) return ['sorprendido', 'reposo'];
  if (f < C.fondo1) return ['dudoso', 'saludo'];
  if (f < C.escena2) return ['pensativo', 'lupa'];
  if (f < C.mil) return ['feliz', 'lupa'];
  if (f < C.falta) return ['asustado', 'reposo'];
  if (f < C.escena3) return ['sorprendido', 'lupa'];
  if (f < C.fondo) return ['pensativo', 'reposo'];
  if (f < RELOJ_FINAL) return ['asustado', 'brazosArriba'];
  if (f < C.aun) return ['feliz', 'taza'];
  if (f < C.vida) return ['sorprendido', 'reposo'];
  if (f < REBOBINA + 30) return ['feliz', 'saludo'];
  return ['feliz', 'reposo'];
};

const AjoEnLaCabina: React.FC<{expresion: Expresion; pose: Pose}> = ({expresion, pose}) => (
  <Ajo
    name="Ajo en la cabina"
    expresion={expresion}
    pose={pose}
    colorPiel="#f6a5c0"
    colorBranquias="#e05a8f"
    voltear={false}
    animado
    style={{left: AJO.left, top: AJO.top, scale: String(AJO.escala), transformOrigin: '0 0'}}
  />
);

// Regla de profundidad (escala de raíz cuadrada, para que entren 200 m, 1.000 m y 10.935 m).
const REGLA = {x: 110, arriba: 450, abajo: 1240};
const yRegla = (m: number) => REGLA.arriba + (REGLA.abajo - REGLA.arriba) * Math.sqrt(m / MAR.metros);

// Anfípodos que nadan alrededor de la cabina en el fondo.
const ANFIPODOS = new Array(12).fill(0).map((_, i) => ({
  rx: 260 + random(`arx-${i}`) * 200,
  ry: 90 + random(`ary-${i}`) * 140,
  cy: 700 + random(`acy-${i}`) * 140,
  fase: random(`af-${i}`) * 6.28,
  vel: (0.025 + random(`av-${i}`) * 0.025) * (i % 2 ? 1 : -1),
  escala: 0.9 + random(`ae-${i}`) * 0.6,
}));

// Burbujas que suben: cada una da un número entero de vueltas en todo el Short.
const BURBUJAS = new Array(18).fill(0).map((_, i) => ({
  x: 80 + random(`bux-${i}`) * 920,
  fase: random(`buf-${i}`),
  vueltas: 3 + Math.floor(random(`buv-${i}`) * 4),
  r: 5 + random(`bur-${i}`) * 12,
}));

const Short010Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const [expresion, pose] = actuacion(frame);
  const prof = profundidad(frame);

  // ---------- Agua: el color sale de la profundidad
  const aguaArriba = interpolateColors(prof, [40, 200, 1000, MAR.metros], ['#48c2b2', '#3a4280', '#070912', '#020306']);
  const aguaAbajo = interpolateColors(prof, [40, 200, 1000, MAR.metros], ['#1f7a70', '#1d2250', '#03040a', '#010203']);
  const rayosSol = interpolate(prof, [40, 220], [0.3, 0], fijo);
  const brillitos = interpolate(prof, [700, 1300], [0, 1], fijo);
  const toque = ap(frame, C.abajo - 4, REBOBINA + 20, 12);
  const luces = Math.min(1, interpolate(prof, [150, 700], [0, 0.8], fijo) + 0.2 * toque);

  // ---------- Cabina: flota con el cable, se aleja con la fosa y se posa en el fondo
  const zoom = frame < FOSA.hasta - 20 ? avance(frame, FOSA.desde - 2, FOSA.desde + 18) : 1 - avance(frame, C.escena3 - 8, C.escena3 + 10);
  const puntoFosa = {x: 820, y: yProfundidad(prof)};
  const suelo = frame < REBOBINA ? interpolate(frame, [C.alla - 30, C.abajo], [1960, 1012], {...fijo, easing: Easing.out(Easing.quad)}) : interpolate(frame, [REBOBINA, REBOBINA + 30], [1012, 1960], {...fijo, easing: Easing.in(Easing.quad)});
  const rebote = -14 * Math.sin(Math.PI * lineal(frame, C.abajo, C.abajo + 14));
  const meneo = (1 - toque) * 6 * Math.sin(faseBucle(frame, 13, FIN));
  const giroCabina = (1 - toque) * 1.5 * Math.sin(faseBucle(frame, 9, FIN));
  const vaivenVaso = 5 * Math.sin(faseBucle(frame, 11, FIN));
  const encogido = frame < REBOBINA ? avance(frame, C.mil3 - 2, C.eso + 6) : 1 - avance(frame, REBOBINA + 10, REBOBINA + 50);
  const corte = ap(frame, C.esfera - 6, C.aun + 10, 10);

  // ---------- Regla
  const estirada = frame < REBOBINA ? avance(frame, C.once - 2, C.kilometros + 14) : 1 - avance(frame, REBOBINA + 20, VUELTA - 6);
  const finRegla = yRegla(300) + (REGLA.abajo - yRegla(300)) * estirada;
  const etiquetasRegla = frame < REBOBINA ? 1 : 1 - lineal(frame, REBOBINA, REBOBINA + 16);

  // ---------- Manómetro
  const aguja = frame < C.fondo ? 0.08 + 0.035 * saltosHechos(frame) : 0.43 + 0.53 * avance(frame, C.fondo, C.mil3 + 4) + 0.012 * Math.sin(frame * 0.9) * lineal(frame, C.mil3, C.mil3 + 6);

  // ---------- Auto sobre la uña (visto desde arriba): baja hacia la uña, se apoya con un rebote y se queda
  const escalaAuto = interpolate(frame, [C.auto - 8, C.auto + 4], [2.8, 1], {...fijo, easing: Easing.in(Easing.quad)}) * (1 - 0.07 * Math.sin(Math.PI * lineal(frame, C.auto + 4, C.auto + 12)));
  const aplasteUna = frame >= C.auto + 4 ? 1 - 0.5 * Math.exp(-(frame - C.auto - 4) / 6) : 0;

  // El gancho (el tablero del ascensor) se ve en la escena 1 y vuelve al final para que el loop empalme.
  const gancho = Math.max(ap(frame, -8, T010.fin(1) + 4), ap(frame, FIN - 14));
  const flecha = 0.55 + 0.45 * Math.cos(faseBucle(frame, 30, FIN));

  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: COLORES.noche}}>
      {/* ===== El agua y lo que flota en ella ===== */}
      <Interactive.Svg name="Agua" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id="agua-010" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={aguaArriba} />
            <stop offset="100%" stopColor={aguaAbajo} />
          </linearGradient>
          <linearGradient id="rayo-sol-010" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity={0.9} />
            <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1080} height={1920} fill="url(#agua-010)" />
        {rayosSol > 0.005 ? (
          <g opacity={rayosSol}>
            {[120, 380, 640, 900].map((x, i) => {
              const s = 40 * Math.sin(faseBucle(frame, 3 + i, FIN) + i);
              return <path key={`rayo-${x}`} d={`M ${x - 40 + s} -20 L ${x + 50 + s} -20 L ${x + 240} 1500 L ${x + 60} 1500 Z`} fill="url(#rayo-sol-010)" />;
            })}
          </g>
        ) : null}
        {brillitos > 0.01 ? <Brillitos cantidad={34} t={frame} opacidad={brillitos} /> : null}
        {BURBUJAS.map((b, i) => {
          const u = (b.fase + (b.vueltas * frame) / (FIN - 1)) % 1;
          const y = 1980 - 2100 * u;
          const x = b.x + 14 * Math.sin(faseBucle(frame, 2 * b.vueltas, FIN) + i);
          return (
            <g key={`burbuja-${i}`} opacity={0.55}>
              <circle cx={x} cy={y} r={b.r} fill="none" stroke="#d9fbff" strokeWidth={3} />
              <circle cx={x - b.r * 0.35} cy={y - b.r * 0.35} r={b.r * 0.25} fill="#ffffff" />
            </g>
          );
        })}
      </Interactive.Svg>

      {/* ===== Fondo del mar (escena 3) ===== */}
      {suelo < 1950 ? (
        <Interactive.Svg name="Fondo del mar" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
          <ellipse cx={540} cy={suelo + 30} rx={460} ry={60} fill="#fff2b8" opacity={0.18 * toque} />
          <path d={`M -20 ${suelo + 14} Q 160 ${suelo - 16} 320 ${suelo + 6} Q 540 ${suelo + 22} 760 ${suelo + 2} Q 930 ${suelo - 14} 1100 ${suelo + 10} L 1100 1940 L -20 1940 Z`} fill="#3b3550" />
          <path d={`M -20 ${suelo + 14} Q 160 ${suelo - 16} 320 ${suelo + 6} Q 540 ${suelo + 22} 760 ${suelo + 2} Q 930 ${suelo - 14} 1100 ${suelo + 10}`} stroke="#6b6390" strokeWidth={8} fill="none" opacity={0.5 + 0.5 * toque} />
          {frame >= C.abajo && frame < C.abajo + 34
            ? [-1, 1].flatMap((lado) =>
                [0, 1, 2].map((k) => {
                  const u = lineal(frame, C.abajo, C.abajo + 34);
                  return <circle key={`polvo-${lado}-${k}`} cx={540 + lado * (140 + 70 * k + 120 * u)} cy={suelo - 10 - 30 * u - 10 * k} r={26 + 30 * u} fill="#9a93b8" opacity={0.5 * (1 - u)} />;
                }),
              )
            : null}
        </Interactive.Svg>
      ) : null}

      {/* ===== La cabina con Ajo y el vaso atado afuera ===== */}
      <Interactive.Div
        name="Cabina con Ajo"
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 1080,
          height: 1920,
          translate: `${zoom * (puntoFosa.x - CABINA.x)}px ${zoom * (puntoFosa.y - CABINA.y) + meneo + rebote}px`,
          rotate: `${giroCabina}deg`,
          scale: String(1 - 0.94 * zoom),
          transformOrigin: `${CABINA.x}px ${CABINA.y}px`,
          opacity: 1 - lineal(zoom, 0.55, 0.9),
        }}
      >
        <Interactive.Svg name="Cabina: cuerpo" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <g transform={`translate(${CABINA.x} ${CABINA.y})`}>
            <CabinaAtras luces={luces} id="010" />
          </g>
        </Interactive.Svg>
        <Interactive.Div name="Ventanilla" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, clipPath: `circle(${RADIO_VENTANA}px at ${CABINA.x}px ${CABINA.y}px)`}}>
          {frame < RELOJ_FINAL ? (
            <AjoEnLaCabina expresion={expresion} pose={pose} />
          ) : (
            <RelojDelFinal fin={FIN}>
              <AjoEnLaCabina expresion={expresion} pose={pose} />
            </RelojDelFinal>
          )}
        </Interactive.Div>
        <Interactive.Svg name="Cabina: ventanilla y vaso" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <g transform={`translate(${CABINA.x} ${CABINA.y})`}>
            <CabinaAdelante corte={corte} />
            <g transform={`rotate(${vaivenVaso} 208 -29)`}>
              <circle cx={208} cy={-29} r={9} fill="none" stroke="#2a3050" strokeWidth={6} />
              <line x1={208} y1={-22} x2={268} y2={36} stroke="#e8e0cc" strokeWidth={3} />
              <g transform="translate(268 40)">
                <Vaso encogido={encogido} />
              </g>
            </g>
          </g>
        </Interactive.Svg>
        {/* "Toc, toc" con el nudillo en la pared */}
        {[C.por, C.nadie].map((desde, i) =>
          frame >= desde - 2 && frame < desde + 18 ? (
            <Texto
              key={`toc-${desde}`}
              name={`Toc ${i + 1}`}
              style={{left: 300 + 60 * i, top: 600 - 50 * i, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 54, color: COLORES.crema, textShadow: '0 4px 0 #0b0d17', rotate: `${-14 + 10 * i}deg`, ...entra(frame, desde - 2, desde + 18)}}
            >
              toc
            </Texto>
          ) : null,
        )}
      </Interactive.Div>

      {/* ===== Anfípodos del fondo ===== */}
      {frame >= C.hay - 6 && frame < REBOBINA + 24 ? (
        <Interactive.Svg name="Anfípodos" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, C.hay - 6, REBOBINA + 24, 10)}}>
          {ANFIPODOS.map((a, i) => {
            const t = frame - C.hay;
            const th = a.fase + a.vel * t;
            const x = 540 + a.rx * Math.cos(th);
            const y = a.cy + a.ry * Math.sin(th);
            const dx = -a.rx * Math.sin(th) * a.vel;
            const dy = a.ry * Math.cos(th) * a.vel;
            const giro = (Math.atan2(dy, Math.abs(dx)) * 180) / Math.PI;
            return (
              <g key={`anfipodo-${i}`} transform={`translate(${x} ${y}) scale(${(dx < 0 ? -1 : 1) * a.escala} ${a.escala}) rotate(${giro})`}>
                <Anfipodo patas={frame * 0.6 + i} />
              </g>
            );
          })}
        </Interactive.Svg>
      ) : null}

      {/* ===== Regla de profundidad y lectura ===== */}
      <Interactive.Svg name="Regla de profundidad" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id="regla-010" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={REGLA.arriba} y2={REGLA.abajo}>
            <stop offset="0.5" stopColor={COLORES.crema} stopOpacity={1} />
            <stop offset="1" stopColor={COLORES.crema} stopOpacity={0.12} />
          </linearGradient>
        </defs>
        <line x1={REGLA.x} y1={REGLA.arriba} x2={REGLA.x} y2={finRegla} stroke="url(#regla-010)" strokeWidth={6} strokeLinecap="round" />
        {[100, 200, 500, 1000, 2000, 4000, 6000, 8000, 10000].map((m) =>
          yRegla(m) < finRegla ? <line key={`marca-${m}`} x1={REGLA.x - 14} y1={yRegla(m)} x2={REGLA.x + 14} y2={yRegla(m)} stroke="url(#regla-010)" strokeWidth={5} strokeLinecap="round" /> : null,
        )}
        {[
          {m: 200, texto: '200 m', desde: C.doscientos - 4},
          {m: 1000, texto: '1.000 m', desde: C.mil - 4},
          {m: MAR.metros, texto: '10.935 m', desde: C.kilometros + 8},
        ].map((e) => (
          <text key={e.texto} x={REGLA.x + 28} y={yRegla(e.m) + 12} fontFamily="Fredoka" fontWeight={600} fontSize={36} fill={COLORES.crema} opacity={ap(frame, e.desde) * etiquetasRegla}>
            {e.texto}
          </text>
        ))}
        <path d={`M ${REGLA.x - 34} ${yRegla(prof) - 16} L ${REGLA.x - 6} ${yRegla(prof)} L ${REGLA.x - 34} ${yRegla(prof) + 16} Z`} fill={COLORES.ambar} />
      </Interactive.Svg>
      <Interactive.Div
        name="Profundidad"
        style={{
          position: 'absolute',
          left: 46,
          top: 348,
          padding: '2px 26px 8px',
          borderRadius: 26,
          backgroundColor: 'rgba(11,13,23,0.72)',
          fontFamily: 'Fredoka',
          fontWeight: 600,
          fontSize: 54,
          color: COLORES.crema,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {formatearNumero(-Math.round(prof))} m
      </Interactive.Div>

      {/* ===== Escena 3: manómetro ===== */}
      {frame >= C.escena3 - 4 && frame < DEDO.desde + 8 ? (
        <>
          <Interactive.Svg name="Manómetro" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, C.escena3 - 4, DEDO.desde + 8)}}>
            <g transform="translate(850 470)">
              <Manometro aguja={aguja} />
            </g>
            {SALTOS.map((s) => {
              const u = lineal(frame, s, s + 20);
              return u > 0 && u < 1 ? (
                <text key={`salto-${s}`} x={850} y={326 - 50 * u} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={44} fill={COLORES.aguaClara} opacity={1 - u}>
                  +1 atmósfera
                </text>
              ) : null;
            })}
          </Interactive.Svg>
          <Texto name="Cada 10 m" style={{left: 700, width: 300, top: 600, textAlign: 'center', fontSize: 36, textShadow: '0 3px 0 #0b0d17', opacity: ap(frame, C.diez - 2) * (1 - lineal(frame, C.fondo - 4, C.fondo + 4))}}>
            +1 atmósfera{'\n'}cada 10 m
          </Texto>
          <Texto name="× 1.000" style={{left: 700, width: 300, top: 600, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 84, color: COLORES.coral, textShadow: sombraTexto, ...entra(frame, C.mil3 - 2)}}>
            × 1.000
          </Texto>
        </>
      ) : null}

      {/* ===== Escena 3: el grosor de la pared ===== */}
      {corte > 0 ? (
        <>
          <Interactive.Svg name="Raya a la pared" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, opacity: corte}}>
            <circle cx={CABINA.x + 197 * Math.cos((-52 * Math.PI) / 180)} cy={CABINA.y + 197 * Math.sin((-52 * Math.PI) / 180)} r={9} fill={COLORES.crema} />
            <path d={`M ${CABINA.x + 197 * Math.cos((-52 * Math.PI) / 180)} ${CABINA.y + 197 * Math.sin((-52 * Math.PI) / 180)} L 760 556`} stroke={COLORES.crema} strokeWidth={5} />
          </Interactive.Svg>
          <Texto name="13 cm de acero" style={{left: 720, width: 320, top: 410, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 80, lineHeight: 1, color: COLORES.ambar, textShadow: sombraTexto, ...entra(frame, C.esfera - 6, C.aun + 10)}}>
            13 cm{'\n'}
            <span style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 44, color: COLORES.crema}}>de acero</span>
          </Texto>
        </>
      ) : null}

      {/* ===== Final: se rebobina hasta el primer cuadro ===== */}
      {frame >= REBOBINA && frame < VUELTA + 6 ? (
        <Interactive.Svg name="Rebobinar" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, REBOBINA, VUELTA + 6, 6)}}>
          <g transform="translate(860 450)">
            <circle r={74} fill="rgba(11,13,23,0.6)" stroke={COLORES.crema} strokeWidth={6} />
            <path d="M -6 -32 L -46 0 L -6 32 Z M 40 -32 L 0 0 L 40 32 Z" fill={COLORES.crema} />
          </g>
        </Interactive.Svg>
      ) : null}

      {/* ===== Escena 2: la fosa de las Marianas con el Everest adentro ===== */}
      {frame >= FOSA.desde && frame < FOSA.hasta ? (
        <Interactive.Div name="Fosa con el Everest" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, backgroundColor: COLORES.noche, opacity: ap(frame, FOSA.desde, FOSA.hasta, 14)}}>
          <Interactive.Svg name="Corte de la fosa" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={0} y={0} width={1080} height={MAR.superficie} fill="#1d2240" />
            <Fosa everest={avance(frame, C.everest - 8, C.everest + 22)} />
            <g opacity={ap(frame, C.dos - 4)}>
              <rect x={0} y={MAR.superficie} width={1080} height={yProfundidad(10935 - 8849) - MAR.superficie} fill={COLORES.aguaClara} opacity={0.16} />
              <path d={`M 600 ${MAR.superficie + 6} L 620 ${MAR.superficie + 6} L 620 ${yProfundidad(2086) - 6} L 600 ${yProfundidad(2086) - 6}`} stroke={COLORES.crema} strokeWidth={6} fill="none" strokeLinejoin="round" />
            </g>
            <line x1={puntoFosa.x} y1={MAR.superficie} x2={puntoFosa.x} y2={puntoFosa.y - 14} stroke={COLORES.crema} strokeWidth={3} opacity={0.7} />
            <circle cx={puntoFosa.x} cy={puntoFosa.y} r={15} fill="#9aa3c7" stroke={COLORES.crema} strokeWidth={4} />
            <circle cx={puntoFosa.x} cy={puntoFosa.y} r={6} fill="#f6a5c0" />
            <path d={`M 360 ${MAR.fondo} L 300 ${MAR.fondo}`} stroke={COLORES.crema} strokeWidth={4} strokeDasharray="6 8" />
          </Interactive.Svg>
          <Texto name="Everest 8.849 m" style={{left: 150, width: 360, top: 640, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 64, lineHeight: 1.05, color: COLORES.crema, textShadow: '0 4px 0 #0b0d17', ...entra(frame, C.everest + 6)}}>
            Everest{'\n'}8.849 m
          </Texto>
          <Texto name="2 km de agua" style={{left: 640, width: 400, top: 430, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 64, lineHeight: 1.05, color: COLORES.ambar, textShadow: '0 4px 0 #0b0d17', ...entra(frame, C.dos - 2)}}>
            2 km{'\n'}
            <span style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 40, color: COLORES.crema}}>de agua encima</span>
          </Texto>
          <Texto name="Fondo 10.935 m" style={{left: 40, width: 260, top: 1180, textAlign: 'right', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 40, color: COLORES.crema, textShadow: '0 3px 0 #0b0d17'}}>
            10.935 m
          </Texto>
        </Interactive.Div>
      ) : null}

      {/* ===== Escena 3: un auto parado sobre tu uña ===== */}
      {frame >= DEDO.desde && frame < DEDO.hasta ? (
        <Interactive.Div name="Auto sobre la uña" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, backgroundColor: '#0d1030', opacity: ap(frame, DEDO.desde, DEDO.hasta)}}>
          <Interactive.Svg name="Dedo y auto" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
            <Dedo aplaste={aplasteUna} />
            <g opacity={ap(frame, C.centimetro - 4)} transform={`translate(0 ${10 * aplasteUna})`}>
              <rect x={480} y={870} width={120} height={120} fill="none" stroke={COLORES.indigo} strokeWidth={5} strokeDasharray="12 10" />
              <path d="M 476 930 L 360 930" stroke={COLORES.crema} strokeWidth={4} />
            </g>
            {frame >= C.auto - 8 ? (
              <g opacity={ap(frame, C.auto - 8, undefined, 5)}>
                <ellipse cx={548} cy={928 + 10 * aplasteUna} rx={62} ry={90} fill="#000000" opacity={0.25 * lineal(frame, C.auto - 8, C.auto + 4)} />
                <g transform={`translate(540 ${915 + 10 * aplasteUna}) scale(${escalaAuto})`}>
                  <AutoDesdeArriba />
                </g>
              </g>
            ) : null}
          </Interactive.Svg>
          <Texto name="Más de una tonelada" style={{left: 0, right: 0, top: 350, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 150, lineHeight: 1, color: COLORES.coral, textShadow: sombraTexto, ...entra(frame, C.tonelada - 4)}}>
            {'> 1 t'}
          </Texto>
          <Texto name="Por cm²" style={{left: 0, right: 0, top: 510, textAlign: 'center', fontSize: 64, textShadow: '0 4px 0 #0b0d17', ...entra(frame, C.centimetro - 2)}}>
            por cm²
          </Texto>
          <Texto name="1 cm²" style={{left: 150, width: 200, top: 900, textAlign: 'right', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 50, color: COLORES.crema, textShadow: '0 3px 0 #0b0d17', opacity: ap(frame, C.centimetro - 4)}}>
            1 cm²
          </Texto>
          <Texto name="Auto de una tonelada" style={{left: 708, width: 340, top: 880, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 50, color: COLORES.ambar, textShadow: '0 3px 0 #0b0d17', ...entra(frame, C.auto + 12)}}>
            auto ≈ 1 t
          </Texto>
        </Interactive.Div>
      ) : null}

      {/* Tablero del ascensor: el piso al que vamos */}
      <Interactive.Div name="Gancho: piso −10.935" style={{position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center', opacity: gancho}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '2px 34px 8px', borderRadius: 28, backgroundColor: '#151937', border: `5px solid ${COLORES.crema}`, boxShadow: '0 8px 0 #0b0d17'}}>
          <svg width={52} height={52} viewBox="0 0 52 52">
            <path d="M 4 10 L 48 10 L 26 46 Z" fill={COLORES.coral} opacity={flecha} />
          </svg>
          <span style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 46, letterSpacing: 4, color: COLORES.aguaClara}}>PISO</span>
          <span style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 104, color: COLORES.ambar, fontVariantNumeric: 'tabular-nums'}}>−10.935</span>
        </div>
      </Interactive.Div>
      <RotuloSerie />
      <SubtitulosShort tiempos={T010} />
      <PreguntaCierre pregunta={'¿Hasta qué profundidad bajarías tú?'} tiempos={T010} />
      <VozShort slug="010-bajar-al-fondo-del-oceano" version="v1" tiempos={T010} />
      <MusicaShort src="comun/musica/musica-shorts-v1.mp3" desdeSegundos={0} volumen={0.18} tiempos={T010} />
    </AbsoluteFill>
  );
};

export const Short010 = Interactive.create({
  Component: Short010Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
