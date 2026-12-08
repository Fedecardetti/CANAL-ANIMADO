import type React from 'react';
import {AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';
import indice from '../../../../public/006-tocar-una-nube/voz-v1/narracion.json';
import voz1 from '../../../../public/006-tocar-una-nube/voz-v1/escena-01.json';
import voz2 from '../../../../public/006-tocar-una-nube/voz-v1/escena-02.json';
import voz3 from '../../../../public/006-tocar-una-nube/voz-v1/escena-03.json';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Texto} from '../../../comun/graficos/Texto';
import {ap, avance, entra, lineal} from '../../../comun/shorts/animar';
import {MusicaShort, PreguntaCierre, RotuloSerie, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import '../../../comun/fuentes';

// Short 006 v1 · "¿Y si tocaras una nube?" (1080 × 1920).
// Cielo de día: Ajo en globo mete la mano en una nube con cara y sale mojado. La cámara baja a una
// calle con niebla ("la niebla es una nube a ras del suelo") y vuelve al cielo: la nube en un cubo de
// 1 km, la lupa de Ajo muestra las gotitas que flotan, se juntan en una gota de lluvia que cae sobre
// el paraguas de Ajo, y todo vuelve al primer cuadro para que el loop empalme.
// El final dura 96 fotogramas para que entre la pregunta del cierre antes de volver al primer cuadro.
export const T006 = armarTiempos(indice, [voz1, voz2, voz3], {despues: 96});

const C = {
  tocaras: T006.cue(1, 'tocaras'),
  quinientas: T006.cue(1, 'quinientas'),
  mojarias: T006.cue(1, 'mojarías'),
  por: T006.cue(1, 'por'),
  e2: T006.inicios[1],
  nube2: T006.cue(2, 'nube'),
  caminaste: T006.cue(2, 'caminaste'),
  tocaste: T006.cue(2, 'tocaste'),
  quinientas2: T006.cue(2, 'quinientas'),
  toneladas2: T006.cue(2, 'toneladas'),
  gotitas: T006.cue(2, 'gotitas'),
  caen: T006.cue(2, 'caen'),
  tres: T006.cue(2, 'tres'),
  aire: T006.cue(2, 'aire'),
  sube: T006.cue(2, 'sube'),
  sostiene: T006.cue(2, 'sostiene'),
  millon: T006.cue(3, 'millón'),
  juntan: T006.cue(3, 'juntan'),
  gota: T006.cue(3, 'gota'),
  ahi: T006.cue(3, 'ahí'),
  si: T006.cue(3, 'sí'),
  cae: T006.cue(3, 'cae'),
};
const FIN = T006.total;

const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const CREMA = '#fff4d2';
const AMBAR = '#f4c430';
const NOCHE = '#0b0d17';
const AGUA = '#3fb8c9';

// La nube grande: centro y forma (círculos relativos al centro, a escala 1).
const NUBE = {x: 360, y: 650};
const CIRCULOS: [number, number, number][] = [
  [-250, 90, 80],
  [-170, 30, 115],
  [-60, -50, 150],
  [80, -80, 160],
  [200, -10, 130],
  [250, 70, 90],
];
// Lupa (el "zoom" dentro de la nube) y adónde cae la gota (el paraguas de Ajo, ya en su lugar).
const LC = {x: 380, y: 680};
const LR = 250;
const LUPA_AJO = {x: 792, y: 1062};
const IMPACTO = {x: 667, y: 929};
// Globo: Ajo en la canasta, con el centro de su dibujo en (790, 812) cuando el globo está en reposo.
const AJO_GLOBO = {x: 790, y: 812, escala: 0.44};

// Gotitas de la lupa, repartidas como semillas de girasol (parejas y sin encimarse).
const GOTITAS = Array.from({length: 30}, (_, i) => {
  const a = i * 2.39996;
  const d = 212 * Math.sqrt((i + 0.6) / 30);
  return {x: Math.cos(a) * d, y: Math.sin(a) * d, r: 9 + ((i * 7) % 5), fase: i * 1.7};
});

const NubeForma: React.FC<{x: number; y: number; s: number; color: string; sombra: string}> = ({x, y, s, color, sombra}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g fill={sombra} transform="translate(0 16)">
      {CIRCULOS.map(([cx, cy, r]) => (
        <circle key={`s${cx}`} cx={cx} cy={cy} r={r} />
      ))}
      <ellipse cx={0} cy={95} rx={300} ry={70} />
    </g>
    <g fill={color}>
      {CIRCULOS.map(([cx, cy, r]) => (
        <circle key={`c${cx}`} cx={cx} cy={cy} r={r} />
      ))}
      <ellipse cx={0} cy={95} rx={300} ry={70} />
    </g>
  </g>
);

// Gota con punta (centro del cuerpo redondo en x, y; `s` es su radio).
const gotaPath = (x: number, y: number, s: number) =>
  `M ${x} ${y - 1.6 * s} C ${x + 0.5 * s} ${y - 0.9 * s}, ${x + s} ${y - 0.4 * s}, ${x + s} ${y + 0.15 * s} A ${s} ${s} 0 0 1 ${x - s} ${y + 0.15 * s} C ${x - s} ${y - 0.4 * s}, ${x - 0.5 * s} ${y - 0.9 * s}, ${x} ${y - 1.6 * s} Z`;

const miles = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

const Short006Inner: React.FC = () => {
  const frame = useCurrentFrame();

  // Cámara: baja a la calle con niebla al empezar la escena 2 y vuelve al cielo con "quinientas".
  const abajo = avance(frame, C.e2 - 4, C.e2 + 30) - avance(frame, C.quinientas2 - 26, C.quinientas2 + 4);

  // Globo: se acerca a la nube para tocarla, se corre abajo a la derecha (fuera de cuadro, mientras
  // vemos la calle) para dejar lugar a la lupa, y al final vuelve a su lugar.
  const toque = avance(frame, C.tocaras - 4, C.tocaras + 14) - avance(frame, C.mojarias - 6, C.mojarias + 10);
  const lejos = avance(frame, C.e2 + 60, C.e2 + 100) - avance(frame, FIN - 32, FIN - 6);
  const vaiven = 8 * Math.sin((2 * Math.PI * frame * 9) / FIN);
  const globo = {x: -110 * toque + 60 * lejos, y: -70 * toque + 260 * lejos + vaiven};
  const sacudida = frame > C.mojarias + 4 && frame < C.mojarias + 34 ? 11 * Math.sin((frame - C.mojarias) * 1.3) * (1 - (frame - C.mojarias - 4) / 30) : 0;
  const final = FIN - 32;
  const poseGlobo = frame < C.mojarias ? 'saludo' : frame < C.por ? 'brazosArriba' : frame < final ? 'lupa' : 'saludo';
  const caraGlobo =
    frame < C.tocaras
      ? 'feliz'
      : frame < C.mojarias
        ? 'sorprendido'
        : frame < C.por
          ? 'dudoso'
          : frame < C.e2
            ? 'pensativo'
            : frame < C.gotitas
              ? 'feliz'
              : frame < C.sube
                ? 'sorprendido'
                : frame < C.juntan
                  ? 'feliz'
                  : frame < C.ahi
                    ? 'sorprendido'
                    : frame < C.cae
                      ? 'asustado'
                      : frame < final
                        ? 'guino'
                        : 'feliz';

  // La nube: se hunde un poco con "quinientas" (¡pesa!), se ríe al mojar a Ajo y mira hacia abajo.
  const hundida = 18 * Math.sin(Math.PI * lineal(frame, C.quinientas, C.quinientas + 22));
  const risa = frame > C.mojarias && frame < C.mojarias + 30 ? 0.04 * Math.sin((frame - C.mojarias) * 0.9) * (1 - (frame - C.mojarias) / 30) : 0;
  const respira = 0.012 * Math.sin((2 * Math.PI * frame * 6) / FIN);
  const miraAbajo = (frame >= C.por && frame < C.e2 + 20) || (frame >= C.ahi && frame < final);

  // Lupa: gotitas que caen despacio, el aire que sube las frena y al final se juntan en una gota.
  const bajan = 30 * lineal(frame, C.caen, C.aire) - 30 * avance(frame, C.sube, C.sostiene + 24);
  const junta = avance(frame, C.juntan - 12, C.gota + 6);
  const conteo = Math.round(10 ** (6 * lineal(frame, C.millon, C.gota)));
  const crece = avance(frame, C.juntan, C.gota + 8) * (1 - 0.65 * avance(frame, C.ahi, C.ahi + 10));
  const cayendo = interpolate(frame, [C.ahi + 6, C.cae + 4], [0, 1], {...fijo, easing: Easing.in(Easing.quad)});
  const gota = {x: LC.x + (IMPACTO.x - LC.x) * cayendo, y: LC.y + (IMPACTO.y - LC.y) * cayendo};
  const salpica = lineal(frame, C.cae + 4, C.cae + 22);

  // Paraguas: se abre con "ahí sí" y se cierra antes del final.
  const abre = avance(frame, C.ahi, C.si + 6) - avance(frame, FIN - 34, FIN - 18);

  // Calle: Ajo camina entre la niebla hasta "tocaste" y levanta las manos.
  const camina = lineal(frame, C.e2 + 8, C.tocaste - 6);
  const caminando = camina > 0 && camina < 1;
  const xCalle = 120 + 340 * camina;
  const paso = caminando ? Math.abs(Math.sin((frame * Math.PI) / 8)) : 0;

  return (
    <AbsoluteFill style={{backgroundColor: '#2b3160'}}>
      {/* ───────── El cielo ───────── */}
      <Interactive.Div name="Cielo (la cámara baja a la calle y vuelve)" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${-1920 * abajo}px)`}}>
        <Interactive.Svg name="Cielo, sol y colinas" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
          <defs>
            <linearGradient id="ep006-cielo" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2b3160" />
              <stop offset="0.35" stopColor="#4b62a8" />
              <stop offset="0.62" stopColor="#7cc8c0" />
              <stop offset="1" stopColor="#7cc8c0" />
            </linearGradient>
            <radialGradient id="ep006-sol">
              <stop offset="0" stopColor={AMBAR} stopOpacity={0.6} />
              <stop offset="1" stopColor={AMBAR} stopOpacity={0} />
            </radialGradient>
          </defs>
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ep006-cielo)" />
          <circle cx={150} cy={380} r={210} fill="url(#ep006-sol)" />
          <circle cx={150} cy={380} r={58} fill={AMBAR} />
          {[
            {x: 880, y: 300, s: 0.26, f: 0},
            {x: 150, y: 1060, s: 0.2, f: 2},
            {x: 930, y: 1140, s: 0.28, f: 4},
          ].map((n) => (
            <g key={n.f} opacity={0.75}>
              <NubeForma x={n.x + 26 * Math.sin((2 * Math.PI * frame * 2) / FIN + n.f)} y={n.y} s={n.s} color={CREMA} sombra="#d8e2ee" />
            </g>
          ))}
          <path d="M 0 1240 Q 200 1170 420 1225 Q 640 1280 820 1200 Q 960 1150 1080 1210 L 1080 1920 L 0 1920 Z" fill="#2a9d8f" />
          {[300, 340, 690, 730].map((x, i) => (
            <g key={x}>
              <rect x={x} y={1218 - (i % 2) * 6} width={20} height={14} fill={CREMA} />
              <path d={`M ${x - 3} ${1219 - (i % 2) * 6} L ${x + 10} ${1208 - (i % 2) * 6} L ${x + 23} ${1219 - (i % 2) * 6} Z`} fill="#e63946" />
            </g>
          ))}
          <path d="M 0 1300 Q 260 1250 520 1290 Q 800 1330 1080 1270 L 1080 1920 L 0 1920 Z" fill="#1f7a70" />
          {[90, 140, 860, 910, 960].map((x) => (
            <circle key={x} cx={x} cy={1268 + (x % 3) * 6} r={16} fill="#17645c" />
          ))}
          {/* "¿Y por qué no se cae?": de la nube al suelo, lejos */}
          <g opacity={ap(frame, C.por, C.e2 + 20)}>
            <line x1={NUBE.x} y1={NUBE.y + 190} x2={NUBE.x} y2={1170} stroke={CREMA} strokeWidth={6} strokeDasharray="14 16" strokeLinecap="round" />
            <path d={`M ${NUBE.x - 22} 1146 L ${NUBE.x} 1176 L ${NUBE.x + 22} 1146`} stroke={CREMA} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </Interactive.Svg>

        <Interactive.Svg name="Nube con cara" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <g transform={`translate(${NUBE.x} ${NUBE.y + hundida + 150}) scale(${1 + respira - risa} ${1 + respira + risa}) translate(${-NUBE.x} ${-NUBE.y - 150})`}>
            <NubeForma x={NUBE.x} y={NUBE.y} s={1} color={CREMA} sombra="#d9d0e6" />
            <g transform={`translate(${NUBE.x + 10} ${NUBE.y + 24})`}>
              <circle cx={-92} cy={34} r={20} fill="#e63946" opacity={0.28} />
              <circle cx={92} cy={34} r={20} fill="#e63946" opacity={0.28} />
              {miraAbajo ? (
                <>
                  <circle cx={-52} cy={4} r={15} fill={NOCHE} />
                  <circle cx={52} cy={4} r={15} fill={NOCHE} />
                  <circle cx={-48} cy={-1} r={5} fill="#ffffff" />
                  <circle cx={56} cy={-1} r={5} fill="#ffffff" />
                  <ellipse cx={0} cy={50} rx={14} ry={17} fill="#8c3a5a" />
                </>
              ) : (
                <>
                  <path d="M -74 6 Q -52 -20 -30 6" stroke={NOCHE} strokeWidth={9} fill="none" strokeLinecap="round" />
                  <path d="M 30 6 Q 52 -20 74 6" stroke={NOCHE} strokeWidth={9} fill="none" strokeLinecap="round" />
                  <path d="M -34 36 Q 0 72 34 36" stroke="#8c3a5a" strokeWidth={9} fill="none" strokeLinecap="round" />
                </>
              )}
            </g>
          </g>
        </Interactive.Svg>

        {/* "Esas quinientas toneladas": la nube dentro de un cubo de 1 km */}
        <Interactive.Svg
          name="Cubo de 1 km"
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          style={{position: 'absolute', left: 0, top: 0, transformOrigin: `${NUBE.x}px ${NUBE.y}px`, ...entra(frame, C.quinientas2 - 2, C.gotitas + 6)}}
        >
          <g stroke={CREMA} strokeWidth={6} strokeDasharray="18 14" strokeLinecap="round" fill="none">
            <rect x={150} y={290} width={560} height={560} opacity={0.55} />
            <line x1={40} y1={380} x2={150} y2={290} />
            <line x1={600} y1={380} x2={710} y2={290} />
            <line x1={600} y1={940} x2={710} y2={850} />
            <line x1={40} y1={940} x2={150} y2={850} opacity={0.55} />
            <rect x={40} y={380} width={560} height={560} />
          </g>
          <text x={320} y={1000} textAnchor="middle" fill={CREMA} fontFamily="Fredoka" fontWeight={600} fontSize={52} stroke={NOCHE} strokeWidth={10} paintOrder="stroke">
            1 km por lado
          </text>
        </Interactive.Svg>

        {/* La lupa de Ajo: un cono que va de su lupa a la ampliación */}
        <Interactive.Svg name="Cono de la lupa" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, C.gotitas - 6, C.ahi + 12)}}>
          <path d={`M ${LUPA_AJO.x} ${LUPA_AJO.y} L 550 497 L 210 863 Z`} fill="rgba(244,196,48,0.16)" />
          <line x1={LUPA_AJO.x} y1={LUPA_AJO.y} x2={550} y2={497} stroke={AMBAR} strokeWidth={4} strokeDasharray="10 10" />
          <line x1={LUPA_AJO.x} y1={LUPA_AJO.y} x2={210} y2={863} stroke={AMBAR} strokeWidth={4} strokeDasharray="10 10" />
        </Interactive.Svg>
        <Interactive.Svg
          name="Lupa: gotitas de la nube"
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          style={{position: 'absolute', left: 0, top: 0, transformOrigin: `${LC.x}px ${LC.y}px`, ...entra(frame, C.gotitas - 6, C.ahi + 12)}}
        >
          <defs>
            <clipPath id="ep006-lente">
              <circle cx={LC.x} cy={LC.y} r={LR} />
            </clipPath>
            <radialGradient id="ep006-adentro">
              <stop offset="0" stopColor="#f6f8fc" />
              <stop offset="1" stopColor="#c9d4ea" />
            </radialGradient>
          </defs>
          <circle cx={LC.x} cy={LC.y} r={LR} fill="url(#ep006-adentro)" />
          <g clipPath="url(#ep006-lente)">
            {/* El aire que sube */}
            <g opacity={ap(frame, C.aire - 4, C.juntan)}>
              {[-150, -50, 50, 150].map((dx, i) =>
                [0, 1].map((j) => {
                  const y = LC.y + LR - (((frame - C.aire) * 5 + j * 250 + i * 70) % 500);
                  return <path key={`${dx}-${j}`} d={`M ${LC.x + dx - 26} ${y + 14} L ${LC.x + dx} ${y - 12} L ${LC.x + dx + 26} ${y + 14}`} stroke="#2a9d8f" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
                }),
              )}
            </g>
            {GOTITAS.map((g, i) => {
              const x = LC.x + g.x * (1 - junta) + 6 * Math.sin(frame / 23 + g.fase);
              const y = LC.y + g.y * (1 - junta) + 6 * Math.cos(frame / 29 + g.fase) + bajan * (1 - junta);
              const r = g.r * (1 - 0.7 * junta);
              return (
                <g key={i} opacity={1 - lineal(frame, C.gota - 4, C.gota + 8)}>
                  <circle cx={x} cy={y} r={r} fill={AGUA} />
                  <circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.3} fill="#ffffff" opacity={0.8} />
                </g>
              );
            })}
          </g>
          <circle cx={LC.x} cy={LC.y} r={LR} fill="none" stroke={AMBAR} strokeWidth={18} />
          <path d={`M ${LC.x - 170} ${LC.y - 120} Q ${LC.x - 120} ${LC.y - 190} ${LC.x - 40} ${LC.y - 205}`} stroke="#ffffff" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.6} />
        </Interactive.Svg>

        {/* La gota de lluvia: se forma en la lupa, cae rápido y salpica el paraguas */}
        <Interactive.Svg name="Gota de lluvia" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <g opacity={ap(frame, C.cae + 4, FIN - 14)}>
            {Array.from({length: 12}, (_, i) => {
              const x0 = 60 + i * 52;
              const y = NUBE.y + 150 + (((frame - C.cae) * 26 + i * 97) % 440);
              return <line key={i} x1={x0 + (y - NUBE.y) * 0.3} y1={y} x2={x0 + (y + 34 - NUBE.y) * 0.3} y2={y + 34} stroke={AGUA} strokeWidth={6} strokeLinecap="round" />;
            })}
          </g>
          {frame >= C.juntan && frame < C.cae + 4 ? (
            <g>
              {cayendo > 0
                ? [0, 1, 2].map((k) => (
                    <line key={k} x1={gota.x - 0.55 * 60 * (k + 1) - 14 + k * 14} y1={gota.y - 50 * (k + 1)} x2={gota.x - 0.55 * 60 * (k + 1) + 10 + k * 14} y2={gota.y - 50 * (k + 1) + 40} stroke={CREMA} strokeWidth={6} strokeLinecap="round" opacity={0.7 * cayendo} />
                  ))
                : null}
              <path d={gotaPath(gota.x, gota.y, 64 * crece)} fill={AGUA} stroke={CREMA} strokeWidth={4} transform={`rotate(${-28 * cayendo} ${gota.x} ${gota.y})`} />
              <circle cx={gota.x - 20 * crece} cy={gota.y - 14 * crece} r={14 * crece} fill="#ffffff" opacity={0.75} />
            </g>
          ) : null}
          {salpica > 0 && salpica < 1
            ? [-150, -110, -70, -30, 10].map((ang) => {
                const a = (ang * Math.PI) / 180;
                return <circle key={ang} cx={IMPACTO.x + Math.cos(a) * 90 * salpica} cy={IMPACTO.y + Math.sin(a) * 90 * salpica + 120 * salpica * salpica} r={10 * (1 - salpica) + 3} fill={AGUA} />;
              })
            : null}
        </Interactive.Svg>

        {/* Ajo en globo */}
        <Interactive.Div name="Globo con Ajo" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translate(${globo.x}px, ${globo.y}px)`}}>
          <Interactive.Svg name="Globo" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            <defs>
              <clipPath id="ep006-globo">
                <path d="M 752 700 L 650 600 A 155 155 0 1 1 930 600 L 828 700 Z" />
              </clipPath>
            </defs>
            <g stroke="#6b3d12" strokeWidth={4}>
              <line x1={722} y1={866} x2={754} y2={700} />
              <line x1={790} y1={866} x2={790} y2={700} />
              <line x1={858} y1={866} x2={826} y2={700} />
            </g>
            <path d="M 752 700 L 650 600 A 155 155 0 1 1 930 600 L 828 700 Z" fill="#e63946" />
            <g clipPath="url(#ep006-globo)">
              <ellipse cx={790} cy={540} rx={108} ry={210} fill={AMBAR} />
              <ellipse cx={790} cy={540} rx={50} ry={210} fill="#e63946" />
              <path d="M 676 500 Q 690 420 760 392" stroke="#ffffff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.35} />
            </g>
            <rect x={748} y={692} width={84} height={16} rx={6} fill="#6b3d12" />
          </Interactive.Svg>
          <Ajo
            name="Ajo en el globo"
            expresion={caraGlobo}
            pose={poseGlobo}
            colorPiel="#f6a5c0"
            colorBranquias="#e05a8f"
            voltear={frame >= C.por && frame < final}
            animado
            style={{left: AJO_GLOBO.x - 180, top: AJO_GLOBO.y - 300, scale: String(AJO_GLOBO.escala), transformOrigin: '180px 300px', rotate: `${sacudida}deg`}}
          />
          <Interactive.Svg name="Canasta, paraguas y gotas" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            <path d="M 712 860 L 868 860 L 856 936 Q 790 946 724 936 Z" fill="#a8641e" />
            <g stroke="#7a4512" strokeWidth={4} fill="none">
              <path d="M 716 884 Q 790 892 864 884" />
              <path d="M 720 910 Q 790 918 860 910" />
              <line x1={750} y1={862} x2={754} y2={940} />
              <line x1={790} y1={862} x2={790} y2={944} />
              <line x1={830} y1={862} x2={826} y2={940} />
            </g>
            <rect x={704} y={852} width={172} height={16} rx={8} fill="#6b3d12" />
            {/* Ajo mojado */}
            <g opacity={ap(frame, C.mojarias - 4, C.por + 10)} fill={AGUA}>
              {[
                [760, 736],
                [818, 752],
                [792, 714],
                [842, 790],
                [744, 800],
              ].map(([x, y]) => (
                <path key={`${x}-${y}`} d={gotaPath(x, y + 10 * lineal(frame, C.mojarias, C.por), 7)} />
              ))}
            </g>
            {/* El paraguas, inclinado hacia la nube */}
            <g opacity={Math.min(1, abre * 4)} transform={`translate(650 730) rotate(-35) scale(${0.15 + 0.85 * abre} 1)`}>
              <line x1={0} y1={-70} x2={0} y2={108} stroke="#6b3d12" strokeWidth={7} strokeLinecap="round" />
              <path d="M -88 0 Q -86 -70 0 -78 Q 86 -70 88 0 Q 66 -16 44 0 Q 22 -16 0 0 Q -22 -16 -44 0 Q -66 -16 -88 0 Z" fill="#e63946" />
              <path d="M -26 -76 Q -30 -40 -44 0 Q -22 -16 0 0 Q 22 -16 44 0 Q 30 -40 26 -76 Q 0 -80 -26 -76 Z" fill={CREMA} />
            </g>
          </Interactive.Svg>
        </Interactive.Div>

        {/* La mano de Ajo, adentro de la nube */}
        <Interactive.Svg name="Mano en la nube" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, C.tocaras + 6, C.mojarias + 2, 6)}}>
          <circle cx={612} cy={748 + hundida} r={54} fill={CREMA} />
          <circle cx={652} cy={786 + hundida} r={34} fill={CREMA} />
        </Interactive.Svg>
        {/* Gotas que vuelan cuando Ajo se sacude */}
        <Interactive.Svg name="Gotas de la sacudida" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {frame > C.mojarias + 6 && frame < C.mojarias + 36
            ? [200, 235, 270, 305, 340, 20, 55].map((ang, i) => {
                const t = lineal(frame, C.mojarias + 6, C.mojarias + 36);
                const a = (ang * Math.PI) / 180;
                return <path key={ang} d={gotaPath(AJO_GLOBO.x + globo.x + Math.cos(a) * (60 + 170 * t), AJO_GLOBO.y + globo.y - 40 + Math.sin(a) * (60 + 170 * t) + 160 * t * t, 9 - (i % 3))} fill={AGUA} opacity={1 - t} />;
              })
            : null}
        </Interactive.Svg>
        <Texto name="¿?" style={{left: NUBE.x - 50, top: NUBE.y + 230, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 150, color: AMBAR, textShadow: `0 6px 0 ${NOCHE}`, rotate: `${8 * Math.sin(frame / 7)}deg`, ...entra(frame, C.por + 4, C.e2 + 20)}}>
          ?
        </Texto>
      </Interactive.Div>

      {/* ───────── La calle con niebla ───────── */}
      <Interactive.Div name="Calle con niebla" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${1920 * (1 - abajo)}px)`}}>
        <Interactive.Svg name="Calle, casas y faroles" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
          <defs>
            <linearGradient id="ep006-alba" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1d2240" />
              <stop offset="0.36" stopColor="#3b4678" />
              <stop offset="0.56" stopColor="#7d88b0" />
            </linearGradient>
            <radialGradient id="ep006-farol">
              <stop offset="0" stopColor={AMBAR} stopOpacity={0.55} />
              <stop offset="1" stopColor={AMBAR} stopOpacity={0} />
            </radialGradient>
            <radialGradient id="ep006-bruma">
              <stop offset="0" stopColor={CREMA} stopOpacity={0.42} />
              <stop offset="1" stopColor={CREMA} stopOpacity={0} />
            </radialGradient>
          </defs>
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ep006-alba)" />
          <g fill="#232a52">
            <path d="M 20 1060 L 20 820 L 140 730 L 260 820 L 260 1060 Z" />
            <rect x={290} y={800} width={230} height={260} />
            <path d="M 550 1060 L 550 780 L 680 690 L 810 780 L 810 1060 Z" />
            <rect x={840} y={840} width={240} height={220} />
          </g>
          <g fill={AMBAR} opacity={0.85}>
            {[
              [70, 880],
              [170, 880],
              [330, 850],
              [430, 850],
              [330, 950],
              [600, 820],
              [710, 820],
              [655, 930],
              [880, 890],
              [980, 890],
            ].map(([x, y]) => (
              <rect key={`${x}-${y}`} x={x} y={y} width={42} height={42} rx={4} />
            ))}
          </g>
          {[0, 1, 2].map((i) => (
            <ellipse key={i} cx={540 + 90 * Math.sin(frame / 50 + i * 2)} cy={820 + i * 110} rx={780} ry={80} fill="url(#ep006-bruma)" />
          ))}
          <rect x={0} y={1060} width={1080} height={860} fill="#161a36" />
          <rect x={0} y={1060} width={1080} height={16} fill="#2b3160" />
          {[180, 900].map((x) => (
            <g key={x}>
              <path d={`M ${x - 30} 652 L ${x + 30} 652 L ${x + 170} 1170 L ${x - 170} 1170 Z`} fill="rgba(244,196,48,0.12)" />
              <circle cx={x} cy={650} r={170} fill="url(#ep006-farol)" />
              <rect x={x - 8} y={640} width={16} height={460} fill="#0e1124" />
              <path d={`M ${x - 40} 640 L ${x + 40} 640 L ${x + 24} 606 L ${x - 24} 606 Z`} fill="#0e1124" />
              <ellipse cx={x} cy={646} rx={26} ry={10} fill={AMBAR} />
            </g>
          ))}
        </Interactive.Svg>
        <Ajo
          name="Ajo en la niebla"
          expresion={frame < C.tocaste ? 'feliz' : frame < C.tocaste + 24 ? 'sorprendido' : 'guino'}
          pose={frame < C.tocaste ? 'reposo' : 'brazosArriba'}
          colorPiel="#f6a5c0"
          colorBranquias="#e05a8f"
          voltear={false}
          animado
          style={{left: xCalle - 180, top: 740 - 12 * paso, scale: '0.6', transformOrigin: '180px 300px', rotate: `${caminando ? 4 * Math.sin((frame * Math.PI) / 8) : 0}deg`}}
        />
        <Interactive.Svg name="Niebla de adelante" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
          <defs>
            <radialGradient id="ep006-bruma2">
              <stop offset="0" stopColor={CREMA} stopOpacity={0.34} />
              <stop offset="1" stopColor={CREMA} stopOpacity={0} />
            </radialGradient>
          </defs>
          {[0, 1].map((i) => (
            <ellipse key={i} cx={540 - 110 * Math.sin(frame / 44 + i * 3)} cy={1000 + i * 150} rx={760} ry={90} fill="url(#ep006-bruma2)" />
          ))}
          {/* "ya tocaste una": destellos de agua en las manos */}
          <g opacity={ap(frame, C.tocaste, C.quinientas2 - 20)}>
            {[
              [-120, -150],
              [-90, -200],
              [-150, -110],
              [120, -150],
              [90, -200],
              [150, -110],
            ].map(([dx, dy], i) => (
              <circle key={`${dx}-${dy}`} cx={xCalle + dx} cy={1040 + dy} r={7 + 4 * Math.sin(frame / 4 + i)} fill={CREMA} />
            ))}
          </g>
        </Interactive.Svg>
        <Interactive.Svg name="Flecha niebla = nube" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, C.nube2 + 4, C.quinientas2 - 24)}}>
          <line x1={700} y1={560} x2={700} y2={760} stroke={AMBAR} strokeWidth={8} strokeLinecap="round" />
          <path d="M 676 732 L 700 764 L 724 732" stroke={AMBAR} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </Interactive.Svg>
        <Interactive.Div
          name="niebla = nube"
          style={{position: 'absolute', left: 390, top: 440, padding: '8px 30px 12px', borderRadius: 30, backgroundColor: AMBAR, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 76, color: NOCHE, ...entra(frame, C.nube2 - 4, C.quinientas2 - 24)}}
        >
          niebla = nube
        </Interactive.Div>
      </Interactive.Div>

      {/* Al bajar y subir, la cámara atraviesa la bruma */}
      <Interactive.Div name="Bruma del paso" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, background: `radial-gradient(ellipse 80% 60% at 50% 50%, ${CREMA} 0%, rgba(255,244,210,0.5) 100%)`, opacity: 0.8 * Math.sin(Math.PI * abajo)}} />

      {/* ───────── Rótulos del cielo ───────── */}
      <Interactive.Div
        name="≈ 500 t de agua"
        style={{position: 'absolute', left: 90, width: 460, top: 1040, whiteSpace: 'nowrap', textAlign: 'center', padding: '6px 0 10px', borderRadius: 28, backgroundColor: AMBAR, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 58, color: NOCHE, ...entra(frame, C.toneladas2, C.gotitas + 6)}}
      >
        ≈ 500 t de agua
      </Interactive.Div>
      <Interactive.Div
        name="Gotita de nube: 3 mm/s"
        style={{position: 'absolute', left: 100, width: 600, top: 975, textAlign: 'center', padding: '8px 0 12px', borderRadius: 28, backgroundColor: '#2a9d8f', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 50, color: CREMA, ...entra(frame, C.tres, C.juntan - 4)}}
      >
        gotita de nube: 3 mm/s
      </Interactive.Div>
      <Interactive.Div
        name="Contador de gotitas"
        style={{position: 'absolute', left: LC.x - 250, width: 500, top: LC.y - LR + 34, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 60, color: '#2b3160', opacity: ap(frame, C.millon, C.ahi)}}
      >
        × {miles(conteo)}
      </Interactive.Div>
      <Interactive.Div
        name="1 gota de lluvia = 1.000.000 de gotitas"
        style={{position: 'absolute', left: 80, width: 640, top: 965, textAlign: 'center', padding: '10px 0 14px', borderRadius: 28, backgroundColor: AMBAR, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 50, lineHeight: 1.12, color: NOCHE, ...entra(frame, C.gota, C.cae)}}
      >
        1 gota de lluvia =<br />
        1.000.000 de gotitas
      </Interactive.Div>
      <Interactive.Div
        name="≈ 4 m/s"
        style={{position: 'absolute', left: 150, top: 790, padding: '6px 26px 10px', borderRadius: 28, backgroundColor: '#e63946', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 64, color: CREMA, ...entra(frame, C.ahi + 6, FIN - 16)}}
      >
        ≈ 4 m/s
      </Interactive.Div>
      <Texto name="¡plic!" style={{left: 640, top: 960, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 60, color: CREMA, textShadow: `0 4px 0 ${NOCHE}`, ...entra(frame, C.mojarias + 4, C.por + 6)}}>
        ¡plic!
      </Texto>
      <Texto name="¡plop!" style={{left: 520, top: 840, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 64, color: CREMA, textShadow: `0 4px 0 ${NOCHE}`, ...entra(frame, C.cae + 4, FIN - 6)}}>
        ¡plop!
      </Texto>

      <Texto
        name="Gancho: 500 toneladas flotando"
        style={{left: 0, right: 0, top: 168, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 88, color: AMBAR, textShadow: `0 6px 0 ${NOCHE}`, opacity: Math.max(ap(frame, -8, T006.fin(1) + 4), ap(frame, FIN - 14))}}
      >
        500 toneladas flotando
      </Texto>
      <RotuloSerie />
      <SubtitulosShort tiempos={T006} />
      <PreguntaCierre pregunta="¿Alguna vez caminaste dentro de una nube?" tiempos={T006} />
      <VozShort slug="006-tocar-una-nube" version="v1" tiempos={T006} />
      <MusicaShort src="001-si-la-tierra-dejara-de-girar/musica/musica-v1.mp3" desdeSegundos={234} volumen={0.25} tiempos={T006} />
    </AbsoluteFill>
  );
};

export const Short006v1 = Interactive.create({
  Component: Short006Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
