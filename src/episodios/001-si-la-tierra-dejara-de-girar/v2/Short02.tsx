import type React from 'react';
import {AbsoluteFill, Interactive, interpolate, useCurrentFrame} from 'remotion';
import voz11 from '../../../../public/001-si-la-tierra-dejara-de-girar/voz-v1/escena-11.json';
import voz12 from '../../../../public/001-si-la-tierra-dejara-de-girar/voz-v1/escena-12.json';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Estrellas} from '../../../comun/espacio/Estrellas';
import {Tierra} from '../../../comun/espacio/Tierra';
import {Fondo} from '../../../comun/graficos/Fondo';
import {Texto} from '../../../comun/graficos/Texto';
import {GorroChef} from '../../../comun/objetos/Accesorios';
import {ap, avance, entra} from '../../../comun/shorts/animar';
import {MusicaShort, RotuloSerie, SubtitulosShort} from '../../../comun/shorts/MarcoShort';
import {armarTramos, type Tramo, VozTramos} from '../../../comun/shorts/tramos';
import '../../../comun/fuentes';

// Short 02 v2 del 001 · "el mar se muda" (1080 × 1920). Reemplaza al Short 02 v1, que arrancaba a mitad
// de frase, repetía el título y mostraba la escena horizontal en una caja chica (ver canal/voz.md).
// Usa la narración aprobada del 001 en otro orden, para arrancar con el resultado:
//   1 · "Dos océanos enormes… a lo largo del ecuador." → el mundo sin giro, ya armado, desde el primer cuadro.
//   2 · "La Tierra no es una esfera perfecta… Y esos lugares son los polos." → la Tierra de hoy: se
//       ensancha (Ajo pizzero), 21 km de diferencia, deja de girar y el agua corre a los polos.
//   3 · "Curiosamente, el océano del sur sería el más grande de los dos." → vuelve el mundo sin giro.
// Cierra con una pregunta para comentar y el último cuadro repite el primero (loop).
// Ilustración propia basada en los resultados de W. Fraczek (Esri), igual que la escena 12 del 001.
const TRAMOS: Tramo[] = [
  {voz: voz12, desde: 4.46, hasta: 14.3},
  {voz: voz11, desde: 5.1, hasta: 27.93},
  {voz: voz12, desde: 14.3, hasta: 18.74},
];
export const T02 = armarTramos(TRAMOS, {antes: 4, entre: 12, despues: 90});

const C = {
  oceanos: T02.cue(1, 'océanos'),
  polo: T02.cue(1, 'polo'),
  medio: T02.cue(1, 'medio'),
  supercontinente: T02.cue(1, 'supercontinente'),
  rodea: T02.cue(1, 'rodea'),
  ecuador1: T02.cue(1, 'ecuador'),
  e2: T02.inicios[1],
  esfera: T02.cue(2, 'esfera'),
  ensancha: T02.cue(2, 'ensancha'),
  como: T02.cue(2, 'como'),
  hoy: T02.cue(2, 'hoy'),
  veintiun: T02.cue(2, 'veintiún'),
  centro: T02.cue(2, 'centro'),
  polos: T02.cue(2, 'polos'),
  sin: T02.cue(2, 'sin'),
  agua: T02.cue(2, 'agua'),
  esos: T02.cue(2, 'esos'),
  polos2: T02.cue(2, 'polos', 2),
  e3: T02.inicios[2],
  sur: T02.cue(3, 'sur'),
  grande: T02.cue(3, 'grande'),
  finVoz: T02.fin(3),
};
const FIN = T02.total;

const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const CREMA = '#fff4d2';
const AMBAR = '#f4c430';
const NOCHE = '#0b0d17';
const OCEANO = '#3159b8';
const AGUA = '#7fc8ff';
const TIERRA = '#45b07a';
const OCEANO_NUEVO = '#2f66da';
const TIERRA_NUEVA = '#3c9a69';

// Centro de los dos globos (el mundo sin giro y la Tierra de hoy).
const CX = 540;
const CY = 780;
// Mundo sin giro: radio y bordes del supercontinente (latitud según la longitud, en grados).
const R = 340;
const RAD = Math.PI / 180;
const latNorte = (lon: number) => 50 + 6 * Math.sin(3 * lon * RAD + 0.4) + 3 * Math.sin(7 * lon * RAD + 1);
const latSur = (lon: number) => -31 + 5 * Math.sin(4 * lon * RAD + 1.7) + 2.5 * Math.sin(9 * lon * RAD + 0.3);
// Proyección ortográfica mirando al ecuador: los paralelos quedan horizontales.
const punto = (lat: number, lon: number) => ({x: R * Math.cos(lat * RAD) * Math.sin(lon * RAD), y: -R * Math.sin(lat * RAD)});
const pasos = (desde: number, hasta: number, n: number) => new Array(n + 1).fill(0).map((_, i) => desde + ((hasta - desde) * i) / n);
const linea = (pts: {x: number; y: number}[]) => pts.map((p, i) => `${i ? 'L' : 'M'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');

const BORDE_NORTE = pasos(-90, 90, 60).map((lon) => punto(latNorte(lon), lon));
const BORDE_SUR = pasos(-90, 90, 60).map((lon) => punto(latSur(lon), lon));
// Supercontinente: borde norte, baja por el limbo derecho, borde sur al revés y sube por el limbo izquierdo.
const CONTINENTE = `${linea([
  ...BORDE_NORTE,
  ...pasos(latNorte(90), latSur(90), 12).map((lat) => punto(lat, 90)),
  ...[...BORDE_SUR].reverse(),
  ...pasos(latSur(-90), latNorte(-90), 12).map((lat) => punto(lat, -90)),
])} Z`;
const izqSur = punto(latSur(-90), -90);
const OCEANO_SUR = `${linea(BORDE_SUR)} A ${R} ${R} 0 0 1 ${izqSur.x.toFixed(1)} ${izqSur.y.toFixed(1)} Z`;
const derNorte = punto(latNorte(90), 90);
const OCEANO_NORTE = `${linea([...BORDE_NORTE].reverse())} A ${R} ${R} 0 0 1 ${derNorte.x.toFixed(1)} ${derNorte.y.toFixed(1)} Z`;
// Relieve (manchas más oscuras dentro del supercontinente): [latitud, longitud, radio x, radio y].
const RELIEVE: [number, number, number, number][] = [
  [18, -48, 46, 20],
  [-8, -10, 60, 22],
  [28, 22, 38, 16],
  [4, 52, 52, 24],
  [-18, 34, 30, 12],
];

// Un golpe de luz que sube y baja alrededor de un fotograma.
const pulso = (frame: number, t: number) => interpolate(frame, [t - 2, t + 6, t + 26], [0, 1, 0], fijo);

const MundoSinGiro: React.FC<{frame: number; crece: number; brilloOceanos: number; brilloContinente: number; ecuador: number; resaltaSur: number}> = ({
  frame,
  crece,
  brilloOceanos,
  brilloContinente,
  ecuador,
  resaltaSur,
}) => {
  const ola = (frame * 0.6) % 40;
  return (
    <svg width={2 * R + 40} height={2 * R + 40} viewBox={`${-R - 20} ${-R - 20} ${2 * R + 40} ${2 * R + 40}`} style={{position: 'absolute', overflow: 'visible'}}>
      <defs>
        <clipPath id="globo-sin-giro">
          <circle cx={0} cy={0} r={R} />
        </clipPath>
        <radialGradient id="luz-sin-giro" cx="34%" cy="28%" r="78%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.22} />
          <stop offset="45%" stopColor="#ffffff" stopOpacity={0} />
          <stop offset="100%" stopColor="#050818" stopOpacity={0.6} />
        </radialGradient>
      </defs>
      <circle cx={0} cy={0} r={R + 10} fill="none" stroke="#8fd3ff" strokeOpacity={0.12} strokeWidth={18} />
      <g clipPath="url(#globo-sin-giro)">
        <circle cx={0} cy={0} r={R} fill={OCEANO_NUEVO} />
        <path d={OCEANO_NORTE} fill="#ffffff" opacity={0.16 * brilloOceanos} />
        <path d={OCEANO_SUR} fill={AGUA} opacity={0.16 * brilloOceanos + 0.45 * resaltaSur} />
        {/* Olas que se mueven cerca de las costas */}
        <path d={linea(BORDE_NORTE.map((p) => ({x: p.x, y: p.y - 16})))} stroke="#ffffff" strokeOpacity={0.28} strokeWidth={4} fill="none" strokeDasharray="18 22" strokeDashoffset={-ola} strokeLinecap="round" />
        <path d={linea(BORDE_SUR.map((p) => ({x: p.x, y: p.y + 18})))} stroke="#ffffff" strokeOpacity={0.28} strokeWidth={4} fill="none" strokeDasharray="18 22" strokeDashoffset={ola} strokeLinecap="round" />
        <path d={linea(BORDE_SUR.map((p) => ({x: p.x * 0.96, y: p.y + 70})))} stroke="#ffffff" strokeOpacity={0.16} strokeWidth={4} fill="none" strokeDasharray="14 30" strokeDashoffset={ola * 0.7} strokeLinecap="round" />
        <g transform={`scale(1 ${Math.max(0.001, crece)})`}>
          <path d={CONTINENTE} fill={TIERRA_NUEVA} stroke="#2e7d55" strokeWidth={4} strokeLinejoin="round" />
          {RELIEVE.map(([lat, lon, rx, ry]) => {
            const p = punto(lat, lon);
            return <ellipse key={`relieve-${lat}-${lon}`} cx={p.x} cy={p.y} rx={rx * Math.cos(lon * RAD)} ry={ry} fill="#2e7d55" opacity={0.75} />;
          })}
          <path d={CONTINENTE} fill="#ffffff" opacity={0.18 * brilloContinente} />
        </g>
        {/* Ecuador que se dibuja de izquierda a derecha */}
        <line x1={-R} y1={0} x2={-R + 2 * R * ecuador} y2={0} stroke={AMBAR} strokeWidth={5} strokeDasharray="16 12" opacity={ecuador > 0 ? 0.9 : 0} />
        <path d={OCEANO_SUR} fill="none" stroke={AGUA} strokeWidth={8} opacity={resaltaSur} />
        <circle cx={0} cy={0} r={R} fill="url(#luz-sin-giro)" />
      </g>
    </svg>
  );
};

// Masa de pizza que gira (copia de la escena 11 del 001, que no se toca).
const MasaPizza: React.FC<{frame: number; abre: number}> = ({frame, abre}) => (
  <svg width={400} height={200} viewBox="0 0 400 200" style={{position: 'absolute', overflow: 'visible'}}>
    <ellipse cx={200} cy={100} rx={70 + 60 * abre} ry={26} fill="#f3d9a4" />
    <ellipse cx={200} cy={96} rx={56 + 54 * abre} ry={18} fill="#e63946" opacity={0.85} />
    {[0, 1, 2].map((k) => {
      const a = frame / 4 + (k * 2 * Math.PI) / 3;
      return <circle key={`queso-${k}`} cx={200 + (50 + 20 * abre) * Math.cos(a)} cy={96 + 10 * Math.sin(a)} r={9} fill={CREMA} />;
    })}
    <path d="M 60 60 Q 200 10 340 60" stroke={CREMA} strokeOpacity={0.45} strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M 80 150 Q 200 190 320 150" stroke={CREMA} strokeOpacity={0.45} strokeWidth={5} fill="none" strokeLinecap="round" />
  </svg>
);

// La masa va sobre las manos de Ajo (Ajo en 378, 760 a escala 0,9).
const MasaPizzaEnSitio: React.FC<{frame: number; abre: number}> = ({frame, abre}) => (
  <div style={{position: 'absolute', left: 340, top: 626, width: 400, height: 200, translate: `0px ${-8 * Math.sin(frame / 6)}px`}}>
    <MasaPizza frame={frame} abre={abre} />
  </div>
);

// Ícono de pausa dibujado (las tipografías del canal no traen el símbolo).
const Pausa: React.FC = () => (
  <span style={{display: 'inline-flex', gap: 8, marginRight: 16, verticalAlign: '-2px'}}>
    <span style={{width: 10, height: 32, borderRadius: 3, backgroundColor: AMBAR}} />
    <span style={{width: 10, height: 32, borderRadius: 3, backgroundColor: AMBAR}} />
  </span>
);

const Pastilla: React.FC<{nombre: string; texto: React.ReactNode; color?: string; top: number; estilo?: React.CSSProperties}> = ({nombre, texto, color = CREMA, top, estilo}) => (
  <Texto
    name={nombre}
    style={{left: 0, right: 0, marginLeft: 'auto', marginRight: 'auto', width: 'fit-content', top, padding: '10px 30px 14px', borderRadius: 40, backgroundColor: 'rgba(11,13,23,0.72)', fontSize: 44, color, whiteSpace: 'nowrap', ...estilo}}
  >
    {texto}
  </Texto>
);

export const Short02v2: React.FC = () => {
  const frame = useCurrentFrame();

  // Qué mundo se ve: el sin giro al principio y al final, la Tierra de hoy en el medio.
  const hoyVisible = avance(frame, C.e2 - 8, C.e2 + 8) * (1 - avance(frame, C.e3 - 22, C.e3 - 2));
  const sinGiroVisible = 1 - hoyVisible;
  // Loop: el Short empieza y termina con la Tierra de hoy, que se transforma en el mundo sin giro.
  const tierraBorde = Math.max(1 - avance(frame, 4, 30), avance(frame, FIN - 30, FIN - 4));
  const crece = avance(frame, 6, 34) * (1 - avance(frame, FIN - 34, FIN - 8));

  // La Tierra de hoy gira hasta "Sin el giro" y frena; al girar se ensancha (exagerado).
  const vuelta = 0.25 * (C.sin - C.e2);
  const longitud = interpolate(frame, [C.e2 - 8, C.sin, C.sin + 24], [-70, -70 - vuelta, -73 - vuelta], fijo);
  const ensanche = avance(frame, C.ensancha - 6, C.ensancha + 30);
  // Durante la pizza, la Tierra sube y se achica para que entre Ajo.
  const pizza = avance(frame, C.como - 12, C.como + 8) * (1 - avance(frame, C.hoy - 16, C.hoy + 4));
  const S = 1.5 * (1 - 0.4 * pizza);
  const sx = S * (1 + 0.2 * ensanche);
  const sy = S * (1 - 0.16 * ensanche);
  const subida = -300 * pizza;
  const ax = 190 * 1.5 * 1.2; // medio ancho de la Tierra ensanchada (sin pizza)
  const ay = 190 * 1.5 * 0.84; // medio alto

  // Circulo de una esfera perfecta, para comparar.
  const esfera = Math.max(ap(frame, C.esfera - 4, C.como - 4), ap(frame, C.hoy - 2, C.sin + 6));
  const flechasAfuera = ap(frame, C.ensancha - 4, C.como - 4);
  const medidas = ap(frame, C.centro - 6, C.sin + 6);
  const flujo = ap(frame, C.agua - 8, C.e3 - 8);
  const casquetes = avance(frame, C.esos - 10, C.polos2 + 12) * (1 - avance(frame, C.e3 - 22, C.e3 - 2));
  const corre = (frame - C.agua) * 3;

  // Rótulos del mundo sin giro.
  const etiquetasInicio = (desde: number) => ap(frame, desde, C.e2 - 2);
  const gancho = Math.max(ap(frame, -8, C.e2 - 4), ap(frame, C.finVoz - 6));
  const sur = ap(frame, C.sur - 4, FIN - 16);
  const pregunta = ap(frame, C.finVoz + 16, FIN - 8, 10);

  return (
    <AbsoluteFill style={{backgroundColor: NOCHE, overflow: 'hidden'}}>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde={NOCHE} />
      <Estrellas name="Estrellas" cantidad={170} semilla={21} />

      {/* Mundo sin giro: dos océanos y un supercontinente en el ecuador */}
      <Interactive.Div name="Mundo sin giro" style={{position: 'absolute', left: CX - R - 20, top: CY - R - 20, width: 2 * R + 40, height: 2 * R + 40, opacity: sinGiroVisible}}>
        <MundoSinGiro
          frame={frame}
          crece={crece}
          brilloOceanos={Math.max(pulso(frame, C.oceanos), pulso(frame, C.polo))}
          brilloContinente={pulso(frame, C.supercontinente)}
          ecuador={avance(frame, C.rodea - 4, C.ecuador1 + 10) * (1 - avance(frame, C.e2 - 10, C.e2))}
          resaltaSur={sur * (0.75 + 0.25 * Math.sin(frame / 5))}
        />
      </Interactive.Div>
      <Tierra
        name="Tierra de hoy (primer y último cuadro)"
        longitud={-70}
        inclinacion={0}
        colorOceano={OCEANO}
        colorTierra={TIERRA}
        ecuador={false}
        sombra
        style={{left: CX - 200, top: CY - 200, scale: String(R / 190), opacity: tierraBorde * sinGiroVisible}}
      />
      <Pastilla nombre="Océano norte" texto="Océano norte" color={AGUA} top={376} estilo={{opacity: etiquetasInicio(C.oceanos)}} />
      <Pastilla nombre="Supercontinente" texto="Un solo continente" top={712} estilo={{opacity: etiquetasInicio(C.supercontinente), backgroundColor: 'rgba(11,13,23,0.55)'}} />
      <Pastilla nombre="Océano sur (inicio)" texto="Océano sur" color={AGUA} top={1134} estilo={{opacity: etiquetasInicio(C.polo)}} />
      <Pastilla
        nombre="Océano sur (final)"
        texto="Océano sur"
        color={AGUA}
        top={1134}
        estilo={{opacity: ap(frame, C.sur - 4, C.grande + 2, 6), scale: String(interpolate(frame, [C.sur - 4, C.sur + 6, C.sur + 16], [0.85, 1.08, 1], fijo))}}
      />
      <Pastilla
        nombre="Océano sur, el más grande"
        texto={
          <>
            Océano sur <span style={{color: AMBAR}}>· el más grande</span>
          </>
        }
        color={AGUA}
        top={1134}
        estilo={{opacity: ap(frame, C.grande - 4, FIN - 16, 6)}}
      />
      <Texto name="Crédito del análisis" style={{left: 0, right: 0, top: 1206, textAlign: 'center', fontSize: 22, fontWeight: 700, opacity: 0.6 * sinGiroVisible * (1 - tierraBorde)}}>
        Ilustración basada en el análisis de W. Fraczek (Esri)
      </Texto>

      {/* La Tierra de hoy: gira, se ensancha, se frena y el agua corre a los polos */}
      <Interactive.Div name="Tierra de hoy" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: hoyVisible}}>
        <Tierra
          name="Tierra"
          longitud={longitud}
          inclinacion={0}
          colorOceano={OCEANO}
          colorTierra={TIERRA}
          ecuador
          sombra
          style={{left: CX - 200, top: CY - 200, scale: `${sx} ${sy}`, translate: `0px ${subida}px`}}
        />
        <Interactive.Svg name="Esfera perfecta y medidas" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <circle cx={CX} cy={CY} r={285} fill="none" stroke={CREMA} strokeWidth={4} strokeDasharray="12 12" opacity={esfera * 0.85} />
          {/* Se ensancha: flechas hacia afuera en el ecuador */}
          <g opacity={flechasAfuera} stroke={AMBAR} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d={`M ${CX + ax + 18} ${CY} l 60 0 m -22 -20 l 22 20 l -22 20`} />
            <path d={`M ${CX - ax - 18} ${CY} l -60 0 m 22 -20 l -22 20 l 22 20`} />
          </g>
          {/* Del centro al ecuador (más lejos) y del centro al polo */}
          <g opacity={medidas}>
            <line x1={CX} y1={CY} x2={CX + ax} y2={CY} stroke={AMBAR} strokeWidth={8} strokeLinecap="round" />
            <line x1={CX} y1={CY} x2={CX} y2={CY - ay} stroke={CREMA} strokeWidth={6} strokeLinecap="round" />
            <circle cx={CX} cy={CY} r={12} fill={CREMA} />
            <circle cx={CX + ax} cy={CY} r={11} fill={AMBAR} />
            <circle cx={CX} cy={CY - ay} r={10} fill={CREMA} />
          </g>
          {/* El agua corre del ecuador a los polos */}
          <g opacity={flujo} stroke={AGUA} strokeWidth={16} strokeLinecap="round" fill="none">
            {[1, -1].flatMap((lado) =>
              [1, -1].map((vert) => (
                <g key={`flujo-${lado}-${vert}`}>
                  <path
                    d={`M ${CX + lado * 230} ${CY - vert * 18} Q ${CX + lado * 230} ${CY - vert * (ay - 70)} ${CX + lado * 70} ${CY - vert * (ay - 62)}`}
                    strokeDasharray="30 22"
                    strokeDashoffset={-corre}
                  />
                  <path d={`M ${CX + lado * 96} ${CY - vert * (ay - 34)} L ${CX + lado * 62} ${CY - vert * (ay - 62)} L ${CX + lado * 100} ${CY - vert * (ay - 88)}`} strokeLinejoin="round" />
                </g>
              )),
            )}
          </g>
          <ellipse cx={CX} cy={CY - ay + 28} rx={200 * casquetes} ry={44 * casquetes} fill={AGUA} opacity={0.92} />
          <ellipse cx={CX} cy={CY + ay - 28} rx={230 * casquetes} ry={50 * casquetes} fill={AGUA} opacity={0.92} />
        </Interactive.Svg>
        <Pastilla nombre="La Tierra de hoy" texto="La Tierra de hoy" top={380} estilo={{opacity: ap(frame, C.e2 + 4, C.sin - 2) * (1 - pizza)}} />
        <Pastilla nombre="Sin giro" texto={<><Pausa />Sin giro</>} color={AMBAR} top={380} estilo={{opacity: ap(frame, C.sin - 2, C.e3 - 10)}} />
        <Texto
          name="+21 km"
          style={{left: 610, top: 600, padding: '6px 24px 10px', borderRadius: 30, backgroundColor: 'rgba(11,13,23,0.78)', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 64, color: AMBAR, ...entra(frame, C.veintiun - 4, C.sin + 6)}}
        >
          +21 km
        </Texto>
        <Texto name="Forma exagerada" style={{left: 0, right: 0, top: 1062, textAlign: 'center', fontSize: 30, opacity: 0.7 * Math.max(ap(frame, C.ensancha + 10, C.como - 4), ap(frame, C.hoy + 6, C.sin + 6))}}>
          (forma exagerada para que se note)
        </Texto>
        <Texto name="Los polos" style={{left: 0, right: 0, top: 1090, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 84, color: AGUA, textShadow: `0 4px 0 ${NOCHE}`, ...entra(frame, C.polos2 - 4, C.e3 - 10)}}>
          ¡A los polos!
        </Texto>
      </Interactive.Div>

      {/* Ajo pizzero: "como una masa de pizza que haces girar en el aire" */}
      <Interactive.Div name="Ajo pizzero" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: ap(frame, C.como - 8, C.hoy - 6)}}>
        <MasaPizzaEnSitio frame={frame} abre={avance(frame, C.como, C.hoy - 20)} />
        <Ajo name="Ajo" expresion="feliz" pose="brazosArriba" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: 378, top: 760, scale: 0.9, transformOrigin: '0 0'}} />
        <GorroChef name="Gorro de pizzero" color="#fff9ee" voltear={false} style={{left: 378, top: 760, scale: 0.9, transformOrigin: '0 0'}} />
      </Interactive.Div>

      {/* Ajo sorprendido cuando el agua se va */}
      <Ajo
        name="Ajo sorprendido"
        expresion="sorprendido"
        pose="reposo"
        colorPiel="#f6a5c0"
        colorBranquias="#e05a8f"
        voltear={false}
        animado
        style={{left: 70, top: 1010, transformOrigin: '0 0', ...entra(frame, C.agua - 6, C.e3 - 12, 0.42)}}
      />

      <RotuloSerie />
      <Texto
        name="Gancho: la Tierra dejara de girar"
        style={{left: 70, right: 70, top: 162, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 84, lineHeight: 1.04, color: AMBAR, textShadow: `0 6px 0 ${NOCHE}`, opacity: gancho}}
      >
        …la Tierra dejara de girar?
      </Texto>

      <SubtitulosShort tiempos={T02} />

      {/* Cierre: pregunta para comentar (va donde estaban los subtítulos) */}
      <Interactive.Div name="Pregunta del cierre" style={{position: 'absolute', left: 60, width: 960, top: 1270, opacity: pregunta}}>
        <div style={{padding: '18px 36px 24px', borderRadius: 36, backgroundColor: 'rgba(11,13,23,0.8)', textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 60, lineHeight: 1.1, color: CREMA}}>
          ¿Tu país quedaría en tierra firme o bajo el mar?
          <div style={{marginTop: 10, fontFamily: 'Nunito', fontWeight: 800, fontSize: 36, color: '#5fe0d0'}}>Cuéntaselo a Ajo en los comentarios</div>
        </div>
      </Interactive.Div>

      <VozTramos carpeta="001-si-la-tierra-dejara-de-girar/voz-v1" tramos={TRAMOS} tiempos={T02} />
      <MusicaShort src="001-si-la-tierra-dejara-de-girar/musica/musica-v1.mp3" desdeSegundos={150} volumen={0.16} tiempos={T02} />
    </AbsoluteFill>
  );
};
