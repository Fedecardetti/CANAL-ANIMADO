import type React from 'react';
import {AbsoluteFill, Easing, Interactive, interpolate, interpolateColors, Sequence, useCurrentFrame} from 'remotion';
import indice from '../../../../public/008-repartir-todos-los-regalos/voz-v1/narracion.json';
import voz1 from '../../../../public/008-repartir-todos-los-regalos/voz-v1/escena-01.json';
import voz2 from '../../../../public/008-repartir-todos-los-regalos/voz-v1/escena-02.json';
import voz3 from '../../../../public/008-repartir-todos-los-regalos/voz-v1/escena-03.json';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Estrellas} from '../../../comun/espacio/Estrellas';
import {Tierra} from '../../../comun/espacio/Tierra';
import {formatearNumero} from '../../../comun/fuentes';
import {Fondo} from '../../../comun/graficos/Fondo';
import {Texto} from '../../../comun/graficos/Texto';
import {GorroNavidad} from '../../../comun/objetos/Accesorios';
import {ap, avance, entra, lineal} from '../../../comun/shorts/animar';
import {MusicaShort, PreguntaCierre, RotuloSerie, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import {Bolsa, COLORES, CUMBRERA, Casa, CuadriculaCasas, Franja, HUSOS, Lista, Pueblo, Regalo, Sonda, Techo} from './objetos';

// Short 008 v2 · "¿Y si repartieras tú todos los regalos de Navidad?" (1080 × 1920; guion y voz v1 aprobados).
// Copia de la v1 aprobada con una sola diferencia: la música v2, solo instrumental (la v1 traía una voz que "decía" las
// descripciones del plan), más fuerte que la v1 por 2,3 dB menos de nivel propio (volumen 0,26 en vez de 0,2).
// Ajo, con gorrito, hace el reto: el pueblo y la bolsa (escena 1), la lista que no se termina, la noche que avanza
// huso por huso y las 9.700 casas de cada segundo (escena 2), los 100 m entre casas, los 970 km/s, la carrera con
// la sonda Parker y la estrella fugaz que pierde el gorrito (escena 3). El gorrito vuelve a caer en la cabeza de Ajo
// y el último cuadro es igual al primero, para que el loop empalme. Cada imagen sale del momento en que la voz
// dice su palabra (`cue`). El final dura 96 fotogramas para la pregunta del cierre.
export const T008 = armarTiempos(indice, [voz1, voz2, voz3], {despues: 96});
const FIN = T008.total;
const cue = T008.cue;

const C = {
  treinta: cue(1, 'treinta'),
  horas1: cue(1, 'horas'),
  mil: cue(1, 'mil'),
  casas: cue(1, 'casas'),
  llegas: cue(1, 'Llegas'),
  navidad: cue(1, 'Navidad'),
  repartes: cue(1, 'repartes'),
  escena2: T008.inicios[1],
  regalo: cue(2, 'regalo'),
  unos: cue(2, 'unos'),
  millones: cue(2, 'millones'),
  dos: cue(2, 'dos', 2),
  casa: cue(2, 'casa'),
  noche: cue(2, 'noche'),
  avanza: cue(2, 'avanza'),
  treinta2: cue(2, 'treinta'),
  horas: cue(2, 'horas'),
  tocan: cue(2, 'tocan'),
  diez: cue(2, 'diez'),
  escena3: T008.inicios[2],
  cien: cue(3, 'cien'),
  casa3: cue(3, 'casa'),
  casa3b: cue(3, 'casa', 2),
  irias: cue(3, 'irías'),
  segundo3: cue(3, 'segundo'),
  cinco: cue(3, 'Cinco'),
  rapido: cue(3, 'rápido'),
  parker: cue(3, 'Parker'),
  nave: cue(3, 'nave'),
  aire: cue(3, 'aire'),
  brillar: cue(3, 'brillar'),
  estrella: cue(3, 'estrella'),
  adios: cue(3, 'adiós'),
};
// Ajo vuelve al techo cuando termina la voz, y el gorrito le cae en la cabeza antes del último segundo.
const LLEGA = T008.fin(3) - 2;
const ATERRIZA_GORRO = FIN - 34;

type Expresion = 'feliz' | 'sorprendido' | 'pensativo' | 'asustado' | 'guino' | 'dudoso';
type Pose = 'reposo' | 'lupa' | 'saludo' | 'brazosArriba' | 'hombros' | 'taza';
const sombraTexto = '0 6px 0 #0b0d17';

// Ajo con el gorro: los dos con el mismo `style`, como pide src/comun/objetos/Accesorios.tsx.
const AjoConGorro: React.FC<{
  nombre: string;
  expresion: Expresion;
  pose: Pose;
  estilo: React.CSSProperties;
  viento?: number;
  gorro?: boolean;
  colorPiel?: string;
  colorBranquias?: string;
}> = ({nombre, expresion, pose, estilo, viento = 0, gorro = true, colorPiel = '#f6a5c0', colorBranquias = '#e05a8f'}) => (
  <>
    <Ajo name={nombre} expresion={expresion} pose={pose} colorPiel={colorPiel} colorBranquias={colorBranquias} voltear={false} animado style={estilo} />
    {gorro ? <GorroNavidad name={`Gorro · ${nombre}`} color={COLORES.coral} voltear={false} animado viento={viento} style={estilo} /> : null}
  </>
);

// Reloj propio de Ajo y del gorro en el final. Respiración, vaivén, cola, saludo, parpadeo y bamboleo del gorro se
// repiten justo cada 2400 cuadros (75, 50, 60, 18,75, 96 y 60 cuadros). Con este desfase el último cuadro cae en el
// mismo punto de todos esos ciclos que el primero y el loop del Short no salta. Se usa desde que Ajo vuelve al techo
// (aparece de golpe) y en el gorro que vuela, así el gorro no salta al posarse.
const CICLO_AJO = 2400;
const RelojDelFinal: React.FC<{children: React.ReactNode}> = ({children}) => (
  <Sequence name="Reloj del final" from={FIN - 1 - CICLO_AJO} layout="none">
    {children}
  </Sequence>
);

// Ajo parado en la cumbrera del techo (escala 1,15: los pies quedan en y = CUMBRERA).
const ESCALA_TECHO = 1.15;
const AJO_TECHO = {left: 263, top: CUMBRERA - 500 * ESCALA_TECHO};
// Mismo lugar, pero con el giro alrededor del punto (180, 120) del gorro: así se puede hacer volar el gorro y que
// termine exactamente donde lo dibuja AjoConGorro (left/top corregidos por la escala).
const PIVOTE_GORRO = {x: 180, y: 120};
const GORRO_FINAL = {
  x: AJO_TECHO.left + PIVOTE_GORRO.x * ESCALA_TECHO,
  y: AJO_TECHO.top + PIVOTE_GORRO.y * ESCALA_TECHO,
};
const estiloGorro = (x: number, y: number, escala: number, grados: number): React.CSSProperties => ({
  left: x - PIVOTE_GORRO.x,
  top: y - PIVOTE_GORRO.y,
  scale: String(escala),
  rotate: `${grados}deg`,
  transformOrigin: `${PIVOTE_GORRO.x}px ${PIVOTE_GORRO.y}px`,
});

// Bolsa: base al centro en (735, CUMBRERA). Con "repartes tú" da un salto hacia la cámara y vuelve.
const transformBolsa = (frame: number) => {
  const salto = Math.sin(Math.PI * lineal(frame, C.repartes - 2, C.escena2 + 14));
  const escala = 0.9 + 0.38 * salto;
  const x = 735 - 50 * salto;
  const y = CUMBRERA + 70 * salto;
  return `translate(${x - 150 * escala} ${y - 340 * escala}) scale(${escala})`;
};

// Reloj de las 33 horas: baja rápido (37 s de reloj por fotograma) para que se note la urgencia.
const dos = (n: number) => String(n).padStart(2, '0');
const reloj = (frame: number) => {
  const quedan = Math.max(0, 33 * 3600 - Math.max(0, frame - C.treinta) * 37);
  return `${dos(Math.floor(quedan / 3600))}:${dos(Math.floor(quedan / 60) % 60)}:${dos(quedan % 60)}`;
};

// Estrella fugaz: Ajo cruza el cielo por una curva (Bézier cuadrática) mientras dura la frase.
const P0 = {x: -170, y: 440};
const P1 = {x: 470, y: 260};
const P2 = {x: 1290, y: 660};
const curva = (u: number) => ({
  x: (1 - u) ** 2 * P0.x + 2 * u * (1 - u) * P1.x + u ** 2 * P2.x,
  y: (1 - u) ** 2 * P0.y + 2 * u * (1 - u) * P1.y + u ** 2 * P2.y,
});
const rumbo = (u: number) => {
  const dx = 2 * (1 - u) * (P1.x - P0.x) + 2 * u * (P2.x - P1.x);
  const dy = 2 * (1 - u) * (P1.y - P0.y) + 2 * u * (P2.y - P1.y);
  return (Math.atan2(dy, dx) * 180) / Math.PI + 90;
};
const ESCALA_METEORO = 0.42;
const ORIGEN_METEORO = {x: 180, y: 260};
// Hasta "adiós" cruza el cielo; ahí suelta el gorrito (a mitad de pantalla) y se va acelerando, antes de que Ajo
// vuelva a aparecer en el techo.
const avanceMeteoro = (frame: number) =>
  frame < C.adios ? 0.65 * lineal(frame, C.aire - 8, C.adios) : 0.65 + 0.35 * Easing.in(Easing.quad)(lineal(frame, C.adios, C.adios + 20));
// Dónde queda el pivote del gorro cuando Ajo va como meteoro (centro + giro del punto (180, 120)).
const gorroEnMeteoro = (u: number) => {
  const c = curva(u);
  const a = (rumbo(u) * Math.PI) / 180;
  const dx = (PIVOTE_GORRO.x - ORIGEN_METEORO.x) * ESCALA_METEORO;
  const dy = (PIVOTE_GORRO.y - ORIGEN_METEORO.y) * ESCALA_METEORO;
  return {x: c.x + dx * Math.cos(a) - dy * Math.sin(a), y: c.y + dx * Math.sin(a) + dy * Math.cos(a)};
};

// Vuelo del gorro desde que se suelta ("adiós") hasta que cae en la cabeza de Ajo.
const vueloGorro = (frame: number) => {
  const inicio = gorroEnMeteoro(avanceMeteoro(C.adios));
  const giroInicial = rumbo(avanceMeteoro(C.adios));
  const t = interpolate(frame, [C.adios, ATERRIZA_GORRO], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)});
  const b = (p0: number, p1: number, p2: number, p3: number) => (1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3 * p3;
  const f = frame - C.adios;
  const balanceo = Math.sin(f * 0.15);
  const x = b(inicio.x, inicio.x - 60, GORRO_FINAL.x + 330, GORRO_FINAL.x) + 46 * balanceo * 4 * t * (1 - t);
  const y = b(inicio.y, inicio.y - 230, GORRO_FINAL.y - 560, GORRO_FINAL.y);
  // Gira dos vueltas hacia atrás y termina derecho; después se mece como una hoja hasta posarse.
  const vueltas = -(giroInicial + 720) * (1 - Math.exp(-f / 12));
  const giro = giroInicial + vueltas + 26 * balanceo * (1 - t) * Math.min(1, f / 30);
  const escala = ESCALA_METEORO + (ESCALA_TECHO - ESCALA_METEORO) * t;
  return {estilo: estiloGorro(x, y, escala, giro), viento: 55 * (1 - t)};
};

const Short008Inner: React.FC = () => {
  const frame = useCurrentFrame();
  // Titileo de las guirnaldas: 37 vueltas justas en todo el Short, así el último cuadro empalma con el primero.
  const titileo = (2 * Math.PI * 37 * frame) / FIN;

  // ---------- Pueblo (escenas 1, 2 y el final): sube la cámara al espacio con "La noche…" y vuelve con "El aire…"
  const paneo = frame < 1000 ? avance(frame, C.noche - 6, C.noche + 22) : 0;
  const opacidadPueblo = frame < 1000 ? (paneo >= 1 ? 0 : 1) : ap(frame, C.aire - 12, undefined, 12);
  const ajoEnElTecho = frame < C.noche + 24 || frame >= LLEGA;
  // Llegada al final: cae desde arriba, rebota un poco y queda igual que en el primer cuadro.
  const caida = frame < LLEGA + 12 ? -1100 * (1 - Easing.in(Easing.quad)(lineal(frame, LLEGA, LLEGA + 12))) : -30 * Math.sin(Math.PI * lineal(frame, LLEGA + 12, LLEGA + 22));
  const estiloAjoTecho = {...AJO_TECHO, top: AJO_TECHO.top + (frame >= LLEGA ? caida : 0), scale: String(ESCALA_TECHO), transformOrigin: '0 0'};
  const expresionTecho: Expresion =
    frame >= LLEGA
      ? frame < LLEGA + 12
        ? 'sorprendido'
        : frame < ATERRIZA_GORRO - 16
          ? 'dudoso'
          : 'feliz'
      : frame < C.llegas
        ? 'feliz'
        : frame < C.navidad
          ? 'sorprendido'
          : frame < C.repartes
            ? 'feliz'
            : frame < C.escena2
              ? 'guino'
              : frame < C.unos
                ? 'pensativo'
                : frame < C.dos
                  ? 'sorprendido'
                  : 'dudoso';
  const poseTecho: Pose = frame >= LLEGA ? (frame < LLEGA + 12 ? 'brazosArriba' : 'reposo') : frame < C.escena2 ? 'reposo' : 'lupa';
  const gorroPuesto = frame < C.noche + 24 || frame >= ATERRIZA_GORRO;

  // Regalo que se escapa de la bolsa con "¿Llegas?": sale en arco hacia la derecha y se cae del techo.
  const fRegalo = frame - C.llegas;
  const regaloVolando = fRegalo >= 0 && fRegalo < 50 ? {x: 735 + 8 * fRegalo, y: 990 - 24 * fRegalo + 0.8 * fRegalo ** 2, giro: 11 * fRegalo} : null;

  // Cuenta de la escena 2: 2.300 millones de niños → ÷ 2 → 1.150 millones de casas.
  // Con "casa" la cifra da media vuelta (como una ficha) y del otro lado ya dice 1.150 millones de casas.
  const vueltaCuenta = lineal(frame, C.casa - 4, C.casa + 8);
  const cuentaCasas = vueltaCuenta >= 0.5;
  const millones = cuentaCasas ? 1150 : 2300 * avance(frame, C.unos, C.millones + 6);
  const escalaCuenta = `1 ${Math.max(0.02, Math.abs(Math.cos(Math.PI * vueltaCuenta)))}`;
  const casasContador = Math.round(1150000000 * avance(frame, C.mil - 4, C.casas + 6));

  // ---------- Espacio (escena 2): la noche recorre los husos en 33 horas
  const horas = 33 * lineal(frame, C.avanza, C.horas);
  const desdeNoche = Math.max(0, horas - 7.5);
  const hastaNoche = Math.min(HUSOS, horas + 0.5);
  const FRANJA = {x: 70, y: 1060, ancho: 870, alto: 70};
  const xNoche = FRANJA.x + ((desdeNoche + hastaNoche) / 2) * (FRANJA.ancho / HUSOS);
  const opacidadEspacio = paneo <= 0 ? 0 : 1 - lineal(frame, C.tocan - 6, C.tocan + 4);

  // ---------- 9.700 casas por segundo: la cuadrícula se enciende entera cada 30 fotogramas
  const ciclo = frame - C.tocan;
  const encendidas = ciclo < 0 ? 0 : Math.round((9700 * ((ciclo % 30) + 1)) / 30);
  const vuelta = ciclo < 0 ? 0 : (ciclo % 30) / 30;

  // ---------- 100 m entre casa y casa: Ajo salta de un techo al otro
  const salto = avance(frame, C.casa3 - 2, C.casa3b + 4);
  const estiloAjoSalto = {left: 41 + 680 * salto, top: 761 - 1200 * salto * (1 - salto), scale: '0.55', transformOrigin: '0 0'};

  // ---------- 970 km/s: líneas de velocidad que aceleran
  const fVel = Math.max(0, frame - C.irias + 6);
  const recorrido = fVel < 40 ? fVel ** 2 / 80 : fVel - 20;
  const kms = Math.round(970 * interpolate(frame, [C.irias, C.segundo3 + 4], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}));

  // ---------- Carrera con la sonda Parker (Ajo va 5 veces más lejos en el mismo tiempo)
  const carrera = avance(frame, C.cinco - 2, C.parker + 16);
  const xAjoCarrera = 100 + 760 * carrera;
  const xParker = 100 + (760 * carrera) / 5;

  // ---------- Estrella fugaz y gorrito
  const u = avanceMeteoro(frame);
  const meteoro = curva(u);
  const brillo = interpolate(frame, [C.aire - 8, C.brillar + 10, C.estrella], [0.25, 0.8, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const pielMeteoro = interpolateColors(brillo, [0.25, 1], ['#f6a5c0', '#ffe7a3']);
  const branquiasMeteoro = interpolateColors(brillo, [0.25, 1], ['#e05a8f', '#ffb347']);
  const estiloMeteoro: React.CSSProperties = {
    left: meteoro.x - ORIGEN_METEORO.x,
    top: meteoro.y - ORIGEN_METEORO.y,
    scale: String(ESCALA_METEORO),
    rotate: `${rumbo(u)}deg`,
    transformOrigin: `${ORIGEN_METEORO.x}px ${ORIGEN_METEORO.y}px`,
  };
  const meteoroVisible = frame >= C.aire - 8 && u < 1;
  const gorroVolando = frame >= C.adios && frame < ATERRIZA_GORRO ? vueloGorro(frame) : null;

  // El gancho se ve en la escena 1 y vuelve al final para que el loop empalme.
  const gancho = Math.max(ap(frame, -8, T008.fin(1) + 4), ap(frame, FIN - 14));

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Fondo name="Cielo de noche" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={200} semilla={8} />

      {/* ===== Espacio: la Tierra gira bajo la noche y la noche recorre los husos horarios ===== */}
      {opacidadEspacio > 0 ? (
        <Interactive.Div name="Espacio: la noche avanza" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, translate: `0 ${-1920 * (1 - paneo)}px`, opacity: opacidadEspacio}}>
          <Texto name="Horas de noche" style={{left: 0, right: 0, top: 170, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 132, color: COLORES.ambar, textShadow: sombraTexto, scale: String(1 + 0.14 * Math.exp(-Math.abs(frame - C.horas) / 5))}}>
            {`${Math.floor(horas)} h`}
          </Texto>
          <Texto name="De noche, huso por huso" style={{left: 0, right: 0, top: 334, textAlign: 'center', fontSize: 46, textShadow: '0 3px 0 #0b0d17'}}>
            de noche, huso por huso
          </Texto>
          <Tierra name="Tierra" longitud={20 - 0.8 * (frame - C.noche)} inclinacion={15} colorOceano="#3159b8" colorTierra="#45b07a" ecuador={false} sombra style={{left: 340, top: 460, transformOrigin: '200px 200px', scale: '1.1'}} />
          <Interactive.Svg name="Noche sobre la Tierra" width={400} height={400} viewBox="0 0 400 400" style={{position: 'absolute', left: 340, top: 460, transformOrigin: '200px 200px', scale: '1.1', overflow: 'visible'}}>
            <defs>
              <linearGradient id="noche-008" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0.48" stopColor="#050818" stopOpacity={0} />
                <stop offset="0.6" stopColor="#050818" stopOpacity={0.74} />
                <stop offset="1" stopColor="#050818" stopOpacity={0.82} />
              </linearGradient>
              <clipPath id="disco-008">
                <circle cx={200} cy={200} r={190} />
              </clipPath>
            </defs>
            <rect x={0} y={0} width={400} height={400} fill="url(#noche-008)" clipPath="url(#disco-008)" />
          </Interactive.Svg>
          <Interactive.Svg name="Franja de husos horarios" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
            <Franja x={FRANJA.x} y={FRANJA.y} ancho={FRANJA.ancho} alto={FRANJA.alto} horas={horas} />
          </Interactive.Svg>
          <Texto name="Primer huso" style={{left: FRANJA.x, top: 1146, fontSize: 32, color: '#a796ff'}}>
            Kiribati · UTC+14
          </Texto>
          <Texto name="Último huso" style={{left: FRANJA.x, width: FRANJA.ancho, top: 1146, textAlign: 'right', fontSize: 32, color: '#a796ff'}}>
            Samoa Americana · UTC−11
          </Texto>
          <Texto name="25 h + 8 h = 33 h" style={{left: 0, right: 0, top: 1204, textAlign: 'center', fontSize: 40, ...entra(frame, C.treinta2 - 4)}}>
            25 h de husos + 8 h de noche = 33 h
          </Texto>
          {frame >= C.avanza - 4 ? (
            <AjoConGorro
              nombre="Ajo sobre la noche"
              expresion="feliz"
              pose="brazosArriba"
              viento={30}
              estilo={{left: xNoche - 54, top: FRANJA.y - 6 - 150, scale: '0.3', transformOrigin: '0 0', opacity: ap(frame, C.avanza - 4)}}
            />
          ) : null}
        </Interactive.Div>
      ) : null}

      {/* ===== 9.700 casas por segundo ===== */}
      {frame >= C.tocan - 6 && frame < C.escena3 + 2 ? (
        <Interactive.Div name="Casas por segundo" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: ap(frame, C.tocan - 6, C.escena3 + 2)}}>
          <Texto name="9.700 casas" style={{left: 0, right: 0, top: 170, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 112, color: COLORES.ambar, textShadow: sombraTexto, ...entra(frame, C.diez - 6)}}>
            ≈ 9.700 casas
          </Texto>
          <Texto name="Cada segundo" style={{left: 0, right: 0, top: 316, textAlign: 'center', fontSize: 52, ...entra(frame, C.diez - 2)}}>
            cada segundo
          </Texto>
          <Interactive.Svg name="Cuadrícula de casas" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
            <CuadriculaCasas x={140} y={420} celda={8} encendidas={encendidas} id="008" />
            <circle cx={870} cy={354} r={44} fill="none" stroke="#2b3160" strokeWidth={12} />
            <circle cx={870} cy={354} r={44} fill="none" stroke={COLORES.ambar} strokeWidth={12} strokeDasharray={`${2 * Math.PI * 44 * vuelta} 999`} transform="rotate(-90 870 354)" />
            <text x={870} y={368} textAnchor="middle" fontFamily="Fredoka" fontWeight={600} fontSize={38} fill={COLORES.crema}>
              1 s
            </text>
          </Interactive.Svg>
          <AjoConGorro nombre="Ajo mareado" expresion="asustado" pose="hombros" estilo={{left: -10, top: 1000, scale: '0.5', transformOrigin: '0 0'}} />
        </Interactive.Div>
      ) : null}

      {/* ===== 100 m entre casa y casa ===== */}
      {frame >= C.escena3 - 4 && frame < C.irias + 4 ? (
        <Interactive.Div name="Cien metros" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: ap(frame, C.escena3 - 4, C.irias + 4)}}>
          <Interactive.Svg name="Dos casas" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={0} y={1250} width={1080} height={670} fill="#161b38" />
            <Casa x={20} y={1010} escala={1.2} pared="#33407a" techo="#7a2f45" luz={1} guirnalda fase={titileo} semilla={3} />
            <Casa x={700} y={1010} escala={1.2} pared="#2b3160" techo="#5b3a7a" luz={1} guirnalda fase={titileo} semilla={6} />
            <g opacity={ap(frame, C.cien - 4)}>
              <line x1={290} y1={1160} x2={670} y2={1160} stroke={COLORES.crema} strokeWidth={8} strokeLinecap="round" strokeDasharray="2 18" />
              <path d="M 300 1140 L 270 1160 L 300 1180" stroke={COLORES.crema} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <path d="M 660 1140 L 690 1160 L 660 1180" stroke={COLORES.crema} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </g>
            {frame >= C.casa3 - 2 ? (
              <g transform={`translate(140 1222) scale(${interpolate(frame, [C.casa3 - 2, C.casa3 + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(2))})})`}>
                <Regalo lado={46} color={COLORES.coral} cinta={COLORES.crema} />
              </g>
            ) : null}
            {frame >= C.casa3b + 4 ? (
              <g transform={`translate(820 1222) scale(${interpolate(frame, [C.casa3b + 4, C.casa3b + 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(2))})})`}>
                <Regalo lado={46} color={COLORES.ambar} cinta={COLORES.coral} />
              </g>
            ) : null}
          </Interactive.Svg>
          <Texto name="100 m" style={{left: 0, width: 960, top: 1046, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 84, color: COLORES.ambar, textShadow: sombraTexto, ...entra(frame, C.cien - 4)}}>
            100 m
          </Texto>
          <AjoConGorro nombre="Ajo saltando" expresion="feliz" pose={salto > 0.02 && salto < 0.98 ? 'brazosArriba' : 'reposo'} viento={40 * Math.sin(Math.PI * salto)} estilo={estiloAjoSalto} />
        </Interactive.Div>
      ) : null}

      {/* ===== 970 km/s ===== */}
      {frame >= C.irias - 2 && frame < C.cinco + 4 ? (
        <Interactive.Div name="Casi mil km por segundo" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: ap(frame, C.irias - 2, C.cinco + 4)}}>
          <Interactive.Svg name="Líneas de velocidad" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
            {new Array(30).fill(0).map((_, i) => {
              const largo = 160 + ((i * 97) % 320);
              const vel = 40 + ((i * 53) % 50);
              const y = 380 + ((i * 331) % 880);
              const vueltaLinea = 1080 + largo + 200;
              const x = 1080 + 100 - ((recorrido * vel + i * 613) % vueltaLinea);
              return <line key={`vel-${i}`} x1={x} y1={y} x2={x + largo} y2={y} stroke={COLORES.crema} strokeOpacity={0.18 + ((i * 7) % 10) / 22} strokeWidth={4 + (i % 4) * 2} strokeLinecap="round" />;
            })}
            {new Array(14).fill(0).map((_, i) => {
              const largo = 120 + ((i * 71) % 220);
              const y = 1170 + ((i * 37) % 90);
              const x = 1080 + 100 - ((recorrido * 95 + i * 211) % (1080 + largo + 200));
              return <line key={`luz-${i}`} x1={x} y1={y} x2={x + largo} y2={y} stroke={i % 3 ? COLORES.ambar : COLORES.coral} strokeOpacity={0.6} strokeWidth={10} strokeLinecap="round" />;
            })}
          </Interactive.Svg>
          <Texto name="Kilómetros por segundo" style={{left: 0, right: 0, top: 168, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 130, color: COLORES.ambar, textShadow: sombraTexto}}>
            {kms >= 970 ? '≈ 970 km/s' : `${kms} km/s`}
          </Texto>
          <Texto name="En km/h" style={{left: 0, right: 0, top: 334, textAlign: 'center', fontSize: 46, ...entra(frame, C.segundo3 + 2)}}>
            ≈ 3,5 millones de km/h
          </Texto>
          <AjoConGorro
            nombre="Ajo a toda velocidad"
            expresion="sorprendido"
            pose="brazosArriba"
            viento={65}
            estilo={{left: 360 + 3 * Math.sin(frame * 2.1), top: 520 + 3 * Math.cos(frame * 1.7), scale: '0.8', rotate: '16deg', transformOrigin: '180px 300px'}}
          />
        </Interactive.Div>
      ) : null}

      {/* ===== Carrera con la sonda Parker ===== */}
      {frame >= C.cinco - 4 && frame < C.aire - 4 ? (
        <Interactive.Div name="Carrera con la sonda Parker" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: ap(frame, C.cinco - 4, C.aire - 4)}}>
          <Texto name="Sonda Parker" style={{left: 100, top: 410, fontSize: 54}}>
            Sonda Parker · <span style={{fontFamily: 'Fredoka', fontWeight: 600, color: '#5fe0d0'}}>192 km/s</span>
          </Texto>
          <Texto name="Tú" style={{left: 100, top: 780, fontSize: 54}}>
            Tú · <span style={{fontFamily: 'Fredoka', fontWeight: 600, color: COLORES.ambar}}>≈ 970 km/s</span>
          </Texto>
          <Interactive.Svg name="Carriles" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={100} y1={560} x2={940} y2={560} stroke={COLORES.crema} strokeOpacity={0.18} strokeWidth={4} strokeDasharray="4 16" />
            <line x1={100} y1={930} x2={940} y2={930} stroke={COLORES.crema} strokeOpacity={0.18} strokeWidth={4} strokeDasharray="4 16" />
            <rect x={100} y={538} width={Math.max(0, xParker - 100)} height={44} rx={22} fill={COLORES.turquesa} />
            <rect x={100} y={908} width={Math.max(0, xAjoCarrera - 100)} height={44} rx={22} fill={COLORES.ambar} />
            <g transform={`translate(${xParker + 80} 560) scale(0.9)`}>
              <Sonda />
            </g>
          </Interactive.Svg>
          <Interactive.Div
            name="Récord de la Parker"
            style={{position: 'absolute', left: 100, top: 664, padding: '6px 26px 10px', borderRadius: 26, backgroundColor: COLORES.violeta, fontFamily: 'Nunito', fontWeight: 800, fontSize: 42, color: COLORES.crema, ...entra(frame, C.nave - 4)}}
          >
            récord: 24 de diciembre de 2024
          </Interactive.Div>
          <AjoConGorro
            nombre="Ajo en la carrera"
            expresion="feliz"
            pose="brazosArriba"
            viento={60}
            estilo={{left: xAjoCarrera + 30 - 180, top: 930 - 260, scale: '0.42', rotate: '75deg', transformOrigin: '180px 260px'}}
          />
          <Texto name="× 5" style={{left: 0, right: 0, top: 1040, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 190, color: COLORES.coral, textShadow: sombraTexto, ...entra(frame, C.rapido - 2)}}>
            × 5
          </Texto>
        </Interactive.Div>
      ) : null}

      {/* ===== Pueblo: el reto (escena 1), la lista (escena 2) y el final ===== */}
      {opacidadPueblo > 0 ? (
        <Interactive.Div name="Pueblo" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, translate: `0 ${1920 * paneo}px`, opacity: opacidadPueblo}}>
          <Interactive.Svg name="Pueblo y techo" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
            <Pueblo fase={titileo} luz={1} />
            <Techo fase={titileo} />
            <g transform={transformBolsa(frame)}>
              <Bolsa />
            </g>
            {frame >= C.regalo - 4 && frame < C.noche + 24 ? <Lista x0={760} y0={1040} yTope={1040 - 1110 * avance(frame, C.regalo - 4, C.regalo + 40)} frame={frame} /> : null}
            {regaloVolando ? (
              <g transform={`translate(${regaloVolando.x} ${regaloVolando.y}) rotate(${regaloVolando.giro})`}>
                <Regalo lado={60} color={COLORES.coral} cinta={COLORES.crema} />
              </g>
            ) : null}
          </Interactive.Svg>
          {ajoEnElTecho && frame < LLEGA ? <AjoConGorro nombre="Ajo en el techo" expresion={expresionTecho} pose={poseTecho} gorro={gorroPuesto} estilo={estiloAjoTecho} /> : null}
          {frame >= LLEGA ? (
            <RelojDelFinal>
              <AjoConGorro nombre="Ajo en el techo" expresion={expresionTecho} pose={poseTecho} gorro={gorroPuesto} estilo={estiloAjoTecho} />
            </RelojDelFinal>
          ) : null}

          {/* Escena 1: reloj de 33 horas y contador de casas */}
          {frame < C.escena2 + 10 ? (
            <>
              <Interactive.Div
                name="Reloj de 33 horas"
                style={{
                  position: 'absolute',
                  left: 270,
                  width: 540,
                  top: 362,
                  textAlign: 'center',
                  padding: '4px 0 10px',
                  borderRadius: 30,
                  backgroundColor: '#151937',
                  border: `4px solid ${COLORES.crema}`,
                  fontFamily: 'Fredoka',
                  fontWeight: 600,
                  fontSize: 92,
                  color: COLORES.crema,
                  fontVariantNumeric: 'tabular-nums',
                  opacity: ap(frame, C.treinta - 4, C.escena2 + 10),
                  scale: String(1 + 0.1 * Math.exp(-Math.abs(frame - C.horas1) / 5)),
                }}
              >
                {reloj(frame)}
              </Interactive.Div>
              <Texto name="Casas" style={{left: 0, right: 0, top: 512, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 86, color: COLORES.ambar, textShadow: sombraTexto, fontVariantNumeric: 'tabular-nums', opacity: ap(frame, C.mil - 4, C.escena2 + 10)}}>
                {formatearNumero(casasContador)} <span style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 50, color: COLORES.crema}}>casas</span>
              </Texto>
            </>
          ) : null}

          {/* Escena 2: la cuenta de niños y casas */}
          {frame >= C.regalo - 6 && frame < C.noche + 24 ? (
            <Interactive.Div name="Cuenta: niños y casas" style={{position: 'absolute', left: 50, top: 372, width: 620, opacity: ap(frame, C.regalo - 6, C.noche + 24)}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily: 'Nunito', fontWeight: 800, fontSize: 44, color: COLORES.crema, textShadow: '0 3px 0 #0b0d17'}}>
                <svg width={66} height={74} viewBox="-37 -44 74 82">
                  <Regalo lado={56} color={COLORES.coral} cinta={COLORES.crema} />
                </svg>
                1 regalo por niño
              </div>
              <div style={{marginTop: 14, opacity: ap(frame, C.unos - 4), scale: escalaCuenta, transformOrigin: 'left center'}}>
                <div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 94, lineHeight: 1, color: COLORES.ambar, textShadow: sombraTexto}}>{formatearNumero(Math.round(millones / 10) * 10)} millones</div>
                <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 48, color: COLORES.crema, textShadow: '0 3px 0 #0b0d17'}}>{cuentaCasas ? 'de casas' : 'de niños'}</div>
              </div>
              <div style={{display: 'inline-block', marginTop: 12, padding: '4px 24px 8px', borderRadius: 24, backgroundColor: COLORES.coral, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 44, color: COLORES.crema, ...entra(frame, C.dos - 2)}}>
                ÷ 2 · dos por casa
              </div>
            </Interactive.Div>
          ) : null}
        </Interactive.Div>
      ) : null}

      {/* ===== Estrella fugaz y gorrito que vuela ===== */}
      {meteoroVisible ? (
        <>
          <Interactive.Svg name="Estela y brillo" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
            <defs>
              <radialGradient id="brillo-008">
                <stop offset="0%" stopColor="#ffffff" stopOpacity={0.95} />
                <stop offset="35%" stopColor={COLORES.ambar} stopOpacity={0.55} />
                <stop offset="100%" stopColor={COLORES.ambar} stopOpacity={0} />
              </radialGradient>
            </defs>
            {new Array(28).fill(0).map((_, k) => {
              const uk = u - (k + 1) * 0.011;
              if (uk <= 0) return null;
              const p = curva(uk);
              const resto = 1 - k / 28;
              return <circle key={`estela-${k}`} cx={p.x} cy={p.y} r={4 + 50 * resto * brillo} fill={interpolateColors(resto, [0, 0.5, 1], [COLORES.coral, COLORES.ambar, COLORES.crema])} opacity={0.75 * resto * brillo} />;
            })}
            <circle cx={meteoro.x} cy={meteoro.y} r={80 + 120 * brillo} fill="url(#brillo-008)" opacity={brillo} />
          </Interactive.Svg>
          <AjoConGorro
            nombre="Ajo estrella fugaz"
            expresion={frame < C.adios ? 'sorprendido' : 'asustado'}
            pose="brazosArriba"
            viento={65}
            gorro={frame < C.adios}
            colorPiel={pielMeteoro}
            colorBranquias={branquiasMeteoro}
            estilo={estiloMeteoro}
          />
        </>
      ) : null}
      {gorroVolando ? (
        <RelojDelFinal>
          <GorroNavidad name="Gorro volando" color={COLORES.coral} voltear={false} animado viento={gorroVolando.viento} style={gorroVolando.estilo} />
        </RelojDelFinal>
      ) : null}

      <Texto name="Gancho: Hoy repartes tú" style={{left: 0, right: 0, top: 160, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 116, color: COLORES.ambar, textShadow: sombraTexto, opacity: gancho}}>
        Hoy repartes tú
      </Texto>
      <RotuloSerie />
      <SubtitulosShort tiempos={T008} />
      {/* Espacios que no se cortan: así "en tu casa?" baja junto al renglón de abajo y no queda "casa?" sola */}
      <PreguntaCierre pregunta={'¿Quién trae los regalos en\u00a0tu\u00a0casa?'} tiempos={T008} />
      <VozShort slug="008-repartir-todos-los-regalos" version="v1" tiempos={T008} />
      <MusicaShort src="008-repartir-todos-los-regalos/musica/musica-v2.mp3" desdeSegundos={0} volumen={0.26} tiempos={T008} />
    </AbsoluteFill>
  );
};

export const Short008v2 = Interactive.create({
  Component: Short008Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
