import type React from 'react';
import {AbsoluteFill, Interactive, useCurrentFrame} from 'remotion';
import indice from '../../../../public/007-regenerarte-como-un-ajolote/voz-v1/narracion.json';
import voz1 from '../../../../public/007-regenerarte-como-un-ajolote/voz-v1/escena-01.json';
import voz2 from '../../../../public/007-regenerarte-como-un-ajolote/voz-v1/escena-02.json';
import voz3 from '../../../../public/007-regenerarte-como-un-ajolote/voz-v1/escena-03.json';
import {Ajo} from '../../../comun/ajo/Ajo';
import {MapaPlano, aPlano} from '../../../comun/espacio/MapaPlano';
import {Texto} from '../../../comun/graficos/Texto';
import {ap, avance, entra, lineal} from '../../../comun/shorts/animar';
import {MusicaShort, PreguntaCierre, RotuloSerie, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import '../../../comun/fuentes';

// Short 007 v1 · "¿Y si te regeneraras como un ajolote?" (1080 × 1920).
// Todo pasa bajo el agua de un canal: Ajo guiña un ojo, una silueta humana muestra el hígado que
// vuelve a crecer (con otra forma), Ajo muestra lo suyo (pata, corazón, cerebro) y la cámara sube a la
// superficie de Xochimilco: chinampas, ahuejotes y una trajinera al atardecer, con ajolotes silvestres
// (oscuros) en el agua. Al final vuelve a Ajo de frente, como el primer cuadro, para que el loop empalme.
// Sin sangre ni cirugía: el hígado solo "se vacía" y se vuelve a llenar.
// El final dura 96 fotogramas para que entre la pregunta del cierre antes de volver al primer cuadro.
export const T007 = armarTiempos(indice, [voz1, voz2, voz3], {despues: 96});

const C = {
  tu: T007.cue(1, 'Tu'),
  higado: T007.cue(1, 'hígado'),
  dos: T007.cue(1, 'dos'),
  tercios: T007.cue(1, 'tercios'),
  ocho: T007.cue(1, 'ocho'),
  tamano: T007.cue(1, 'tamaño'),
  eso: T007.cue(2, 'Eso'),
  otra: T007.cue(2, 'otra'),
  ajolote2: T007.cue(2, 'ajolote'),
  rehace: T007.cue(2, 'rehace'),
  pata: T007.cue(2, 'pata'),
  entera: T007.cue(2, 'entera'),
  cicatriz: T007.cue(2, 'cicatriz'),
  corazon: T007.cue(2, 'corazón'),
  cerebro: T007.cue(2, 'cerebro'),
  e3: T007.inicios[2],
  quedan: T007.cue(3, 'quedan'),
  viven: T007.cue(3, 'viven'),
  xochimilco: T007.cue(3, 'Xochimilco'),
  mexico: T007.cue(3, 'México'),
  ojala: T007.cue(3, 'Ojalá'),
  perderlos: T007.cue(3, 'perderlos'),
};
const FIN = T007.total;

const CREMA = '#fff4d2';
const AMBAR = '#f4c430';
const NOCHE = '#0b0d17';
const CORAL = '#e63946';
const VIOLETA = '#7b61ff';
const PIEL = '#f6a5c0';

// Dónde está Ajo (centro de su dibujo) en cada momento: de frente, a un lado de la silueta,
// otra vez al centro mostrando lo suyo y, en la escena 3, cerca de los ajolotes silvestres.
const P0 = {x: 540, y: 830, s: 1.3};
const P1 = {x: 230, y: 900, s: 0.6};
const P2 = {x: 470, y: 850, s: 0.85};
const P3 = {x: 280, y: 1060, s: 0.62};
const mezcla = (a: typeof P0, b: typeof P0, t: number) => ({x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, s: a.s + (b.s - a.s) * t});

// Hígado de la silueta: la forma original y la que vuelve (mismo tamaño, otro contorno).
const HIGADO = 'M 590 700 Q 600 664 680 668 Q 762 672 772 694 Q 752 724 700 742 Q 646 762 606 748 Q 580 730 590 700 Z';
const HIGADO_NUEVO = 'M 588 712 Q 586 670 650 662 Q 730 654 770 684 Q 774 716 724 736 Q 660 770 616 756 Q 590 744 588 712 Z';
const HIGADO_X = 580;
const HIGADO_ANCHO = 196;

// Ajolotes silvestres (oscuros, como los de Xochimilco) en la escena 3.
const SILVESTRES = [
  {x: 650, y: 1070, s: 0.3, f: 0, v: true},
  {x: 800, y: 1180, s: 0.26, f: 2, v: false},
  {x: 860, y: 990, s: 0.24, f: 4, v: true},
];

const Short007Inner: React.FC = () => {
  const frame = useCurrentFrame();

  // Cámara: con "viven" sube a la superficie del canal; al final vuelve abajo.
  const sube = avance(frame, C.viven - 12, C.viven + 26) - avance(frame, FIN - 36, FIN - 8);
  const camY = 650 * sube;

  const ajo = mezcla(
    mezcla(mezcla(mezcla(P0, P1, avance(frame, C.tu - 4, C.higado + 16)), P2, avance(frame, C.ajolote2 - 10, C.ajolote2 + 20)), P3, avance(frame, C.viven - 12, C.viven + 26)),
    P0,
    avance(frame, FIN - 36, FIN - 8),
  );
  const flota = 10 * Math.sin((2 * Math.PI * frame * 8) / FIN);
  const final = FIN - 36;
  const pose = frame < C.rehace ? 'reposo' : frame < C.e3 ? 'brazosArriba' : frame < C.viven ? 'reposo' : frame < final ? 'lupa' : 'reposo';
  const expresion =
    frame < C.tu
      ? 'guino'
      : frame < C.tercios
        ? 'pensativo'
        : frame < C.ocho
          ? 'sorprendido'
          : frame < C.eso
            ? 'feliz'
            : frame < C.ajolote2
              ? 'dudoso'
              : frame < C.corazon
                ? 'feliz'
                : frame < C.cerebro
                  ? 'sorprendido'
                  : frame < C.e3
                    ? 'feliz'
                    : frame < C.viven
                      ? 'pensativo'
                      : frame < C.perderlos
                        ? 'feliz'
                        : frame < final
                          ? 'pensativo'
                          : 'guino';
  // Un punto del dibujo de Ajo (360 × 520, centro en 180, 300), en la pantalla.
  const enAjo = (x: number, y: number) => ({x: ajo.x + (x - 180) * ajo.s, y: ajo.y + flota + (y - 300) * ajo.s});

  // Hígado: dos tercios se vacían; en unas semanas vuelve casi entero, con otra forma.
  const queda = 1 - (2 / 3) * avance(frame, C.dos, C.tercios + 14);
  const vuelve = avance(frame, C.ocho, C.tamano + 10);
  const llenoNuevo = (1 / 3 + (0.96 - 1 / 3) * vuelve) * HIGADO_ANCHO;
  const barra = frame < C.ocho ? queda : 1 / 3 + (0.96 - 1 / 3) * vuelve;
  const silueta = entra(frame, C.higado - 6, C.ajolote2 + 10);

  // Pata: el contorno punteado se rellena desde el hombro hasta los dedos.
  const relleno = avance(frame, C.pata, C.entera + 26);
  const mano = enAjo(299, 284);

  // Destello de "ding" al encenderse cada ícono.
  const ding = (desde: number) => (frame >= desde && frame < desde + 20 ? lineal(frame, desde, desde + 20) : 0);
  const corazon = enAjo(180, 410);
  const cerebro = enAjo(180, 118);
  const cdmx = aPlano(-99.13, 19.43);

  return (
    <AbsoluteFill style={{backgroundColor: '#17405a'}}>
      {/* ───────── El canal: bajo el agua y, arriba, Xochimilco al atardecer ───────── */}
      <Interactive.Svg name="Canal de Xochimilco" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id="ep007-cielo" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2b3160" />
            <stop offset="0.5" stopColor="#5b4fb0" />
            <stop offset="0.82" stopColor="#e0707a" />
            <stop offset="1" stopColor={AMBAR} />
          </linearGradient>
          <linearGradient id="ep007-agua" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1d5f6b" />
            <stop offset="0.3" stopColor="#17405a" />
            <stop offset="1" stopColor="#0d1626" />
          </linearGradient>
          <linearGradient id="ep007-rayo" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={CREMA} stopOpacity={0.22} />
            <stop offset="1" stopColor={CREMA} stopOpacity={0} />
          </linearGradient>
          <radialGradient id="ep007-sol">
            <stop offset="0" stopColor={AMBAR} stopOpacity={0.7} />
            <stop offset="1" stopColor={AMBAR} stopOpacity={0} />
          </radialGradient>
        </defs>
        <g transform={`translate(0 ${camY})`}>
          {/* Arriba del agua (la línea del agua está en y = 0) */}
          <rect x={0} y={-900} width={1080} height={900} fill="url(#ep007-cielo)" />
          <circle cx={820} cy={-40} r={220} fill="url(#ep007-sol)" />
          <circle cx={820} cy={-30} r={70} fill={AMBAR} />
          <path d="M 0 -60 L 120 -150 L 230 -90 L 380 -210 L 520 -80 L 640 -130 L 760 -60 L 1080 -120 L 1080 0 L 0 0 Z" fill="#3b3570" />
          {/* Chinampas con ahuejotes y flores */}
          {[
            {x: -20, w: 380},
            {x: 720, w: 380},
          ].map((c) => (
            <g key={c.x}>
              <rect x={c.x} y={-46} width={c.w} height={56} rx={10} fill="#1f7a70" />
              <rect x={c.x} y={-46} width={c.w} height={14} rx={7} fill="#2a9d8f" />
              {[0.12, 0.34, 0.58, 0.82].map((t, i) => (
                <g key={t} transform={`translate(${c.x + c.w * t} -46) rotate(${2.5 * Math.sin(frame / 25 + i)})`}>
                  <rect x={-5} y={-40} width={10} height={40} fill="#3b2a1a" />
                  <ellipse cx={0} cy={-150} rx={30} ry={120} fill="#17645c" />
                </g>
              ))}
              {[0.06, 0.22, 0.46, 0.7, 0.94].map((t, i) => (
                <circle key={t} cx={c.x + c.w * t} cy={-50} r={9} fill={i % 2 ? CORAL : AMBAR} />
              ))}
            </g>
          ))}
          {/* Trajinera */}
          <g transform={`translate(${520 + 30 * Math.sin((2 * Math.PI * frame) / FIN)} ${-6 + 4 * Math.sin(frame / 12)}) rotate(${1.5 * Math.sin(frame / 15)})`}>
            <path d="M -170 -20 L 170 -20 L 150 22 L -150 22 Z" fill={CORAL} />
            <rect x={-160} y={-12} width={320} height={10} fill={AMBAR} />
            <g stroke="#6b3d12" strokeWidth={8}>
              <line x1={-140} y1={-20} x2={-140} y2={-120} />
              <line x1={140} y1={-20} x2={140} y2={-120} />
            </g>
            <path d="M -160 -118 Q 0 -190 160 -118 L 160 -100 Q 0 -168 -160 -100 Z" fill={VIOLETA} />
            <rect x={-150} y={-118} width={300} height={16} fill={AMBAR} />
            {[-110, -55, 0, 55, 110].map((x, i) => (
              <circle key={x} cx={x} cy={-138 - (x === 0 ? 14 : Math.abs(x) < 60 ? 10 : 0)} r={11} fill={[CORAL, AMBAR, '#2a9d8f', AMBAR, CORAL][i]} />
            ))}
          </g>
          {/* Bajo el agua */}
          <rect x={0} y={0} width={1080} height={2000} fill="url(#ep007-agua)" />
          <path d={`M 0 0 ${Array.from({length: 13}, (_, i) => `Q ${i * 90 + 45} ${8 * Math.sin(frame / 8 + i)} ${(i + 1) * 90} 0`).join(' ')} L 1080 14 L 0 14 Z`} fill={CREMA} opacity={0.35} />
          {[120, 380, 640, 880].map((x, i) => (
            <path key={x} d={`M ${x} 0 L ${x + 90} 0 L ${x + 260} 1100 L ${x + 80} 1100 Z`} fill="url(#ep007-rayo)" opacity={0.6 + 0.4 * Math.sin(frame / 20 + i * 1.7)} />
          ))}
          {/* Fondo del canal, plantas y burbujas */}
          <path d="M 0 1270 Q 270 1240 540 1268 Q 810 1296 1080 1260 L 1080 2000 L 0 2000 Z" fill="#122430" />
          {[60, 150, 250, 820, 900, 1000].map((x, i) => (
            <path
              key={x}
              d={`M ${x} 1280 Q ${x + 30 * Math.sin(frame / 18 + i)} ${1180} ${x + 10} ${1080 - (i % 3) * 60} Q ${x - 20 + 26 * Math.sin(frame / 15 + i)} ${1000 - (i % 3) * 60} ${x + 14 * Math.sin(frame / 12 + i)} ${930 - (i % 3) * 70}`}
              stroke={i % 2 ? '#2a9d8f' : '#1f7a70'}
              strokeWidth={18}
              strokeLinecap="round"
              fill="none"
            />
          ))}
          {Array.from({length: 14}, (_, i) => {
            const y = 1250 - ((frame * (2.4 + (i % 3) * 0.6) + i * 137) % 1250);
            return <circle key={i} cx={80 + ((i * 263) % 920) + 8 * Math.sin(frame / 10 + i)} cy={y} r={5 + (i % 4) * 3} fill="none" stroke={CREMA} strokeWidth={3} opacity={0.45} />;
          })}
        </g>
      </Interactive.Svg>

      {/* ───────── Escena 1: la silueta y el hígado ───────── */}
      <Interactive.Svg name="Silueta con el hígado" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, transformOrigin: '680px 700px', ...silueta}}>
        <defs>
          <clipPath id="ep007-queda">
            <rect x={HIGADO_X} y={600} width={HIGADO_ANCHO * queda} height={200} />
          </clipPath>
          <clipPath id="ep007-vuelve">
            <rect x={HIGADO_X} y={600} width={llenoNuevo} height={200} />
          </clipPath>
        </defs>
        <rect x={430} y={360} width={500} height={770} rx={40} fill="rgba(11,13,23,0.55)" stroke={CREMA} strokeOpacity={0.35} strokeWidth={4} />
        <g fill="#5b6aa8">
          <circle cx={680} cy={470} r={62} />
          <path d="M 680 548 Q 560 548 548 620 L 520 820 Q 516 846 540 846 Q 560 846 566 820 L 590 680 L 594 980 Q 596 1010 626 1010 Q 652 1010 656 980 L 670 840 L 690 840 L 704 980 Q 708 1010 734 1010 Q 764 1010 766 980 L 770 680 L 794 820 Q 800 846 820 846 Q 844 846 840 820 L 812 620 Q 800 548 680 548 Z" />
        </g>
        {/* El hígado de antes, que se vacía (antes de "ocho") */}
        {frame < C.ocho ? <path d={HIGADO} fill={AMBAR} clipPath="url(#ep007-queda)" /> : <path d={HIGADO_NUEVO} fill={AMBAR} clipPath="url(#ep007-vuelve)" />}
        <path d={HIGADO} fill="none" stroke={CREMA} strokeWidth={5} strokeDasharray="12 10" opacity={ap(frame, C.tercios, C.ajolote2 + 10) * (frame >= C.otra ? 0.75 + 0.25 * Math.sin(frame / 4) : 1)} />
      </Interactive.Svg>
      <Interactive.Div name="Barra del hígado" style={{position: 'absolute', left: 470, top: 1032, width: 420, height: 34, borderRadius: 17, backgroundColor: 'rgba(255,244,210,0.18)', overflow: 'hidden', opacity: silueta.opacity}}>
        <div style={{width: `${100 * barra}%`, height: '100%', borderRadius: 17, backgroundColor: AMBAR}} />
      </Interactive.Div>
      <Texto name="⅓" style={{left: 470, top: 1074, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 46, color: CREMA, opacity: Math.min(silueta.opacity, ap(frame, C.tercios + 6))}}>
        ⅓
      </Texto>
      <Texto name="casi 100 %" style={{left: 610, width: 280, top: 1074, textAlign: 'right', whiteSpace: 'nowrap', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 46, color: AMBAR, opacity: Math.min(silueta.opacity, ap(frame, C.tamano))}}>
        casi 100 %
      </Texto>
      <Interactive.Div
        name="Dona ⅔"
        style={{position: 'absolute', left: 790, top: 640, padding: '4px 18px 8px', borderRadius: 22, backgroundColor: CORAL, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 46, color: CREMA, ...entra(frame, C.dos, C.ocho)}}
      >
        −⅔
      </Interactive.Div>
      <Interactive.Div
        name="6–8 semanas"
        style={{position: 'absolute', left: 500, width: 360, top: 262, textAlign: 'center', padding: '6px 0 10px', borderRadius: 24, backgroundColor: '#2a9d8f', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 48, color: CREMA, ...entra(frame, C.ocho, C.otra - 4)}}
      >
        6–8 semanas
      </Interactive.Div>
      <Interactive.Div
        name="Mismo tamaño, otra forma"
        style={{position: 'absolute', left: 390, width: 580, top: 262, whiteSpace: 'nowrap', textAlign: 'center', padding: '6px 0 10px', borderRadius: 24, backgroundColor: AMBAR, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 44, color: NOCHE, ...entra(frame, C.otra, C.ajolote2 + 10)}}
      >
        mismo tamaño, otra forma
      </Interactive.Div>

      {/* ───────── Escena 2: lo que rehace el ajolote ───────── */}
      <Interactive.Svg name="Pata que vuelve a crecer" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, C.rehace - 4, C.e3 + 10)}}>
        <defs>
          <clipPath id="ep007-pata">
            <circle cx={700} cy={760} r={20 + 300 * relleno} />
          </clipPath>
        </defs>
        <line x1={mano.x} y1={mano.y} x2={736} y2={690} stroke={CREMA} strokeWidth={4} strokeDasharray="8 8" />
        <circle cx={800} cy={600} r={150} fill="rgba(11,13,23,0.55)" stroke={CREMA} strokeWidth={6} />
        {/* Pata de ajolote (brazo, mano y cuatro dedos): se rellena desde el hombro */}
        <g clipPath="url(#ep007-pata)">
          <path
            transform="translate(800 600)"
            d="M -100 160 Q -60 40 -10 -10 Q 10 -34 20 -60 Q 0 -96 14 -104 Q 30 -100 34 -72 Q 40 -110 56 -108 Q 66 -96 54 -64 Q 82 -94 94 -84 Q 98 -70 68 -48 Q 100 -62 104 -46 Q 100 -32 62 -24 Q 40 10 20 40 Q -20 100 -40 160 Z"
            fill={PIEL}
          />
        </g>
        <path
          transform="translate(800 600)"
          d="M -100 160 Q -60 40 -10 -10 Q 10 -34 20 -60 Q 0 -96 14 -104 Q 30 -100 34 -72 Q 40 -110 56 -108 Q 66 -96 54 -64 Q 82 -94 94 -84 Q 98 -70 68 -48 Q 100 -62 104 -46 Q 100 -32 62 -24 Q 40 10 20 40 Q -20 100 -40 160 Z"
          fill="none"
          stroke={CREMA}
          strokeWidth={5}
          strokeDasharray="12 9"
          opacity={1 - 0.7 * relleno}
        />
        <circle cx={800} cy={600} r={150} fill="none" stroke={CREMA} strokeWidth={6} />
        <g opacity={ap(frame, C.cicatriz)} transform={`translate(905 480) scale(${0.6 + 0.4 * avance(frame, C.cicatriz, C.cicatriz + 10)})`}>
          <circle r={36} fill="#2a9d8f" stroke={CREMA} strokeWidth={5} />
          <path d="M -16 2 L -4 14 L 18 -12" stroke={CREMA} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </Interactive.Svg>
      <Interactive.Div
        name="Pata entera · sin cicatriz"
        style={{position: 'absolute', left: 90, width: 900, top: 352, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 56, color: CREMA, textShadow: `0 4px 0 ${NOCHE}`, ...entra(frame, C.pata, C.e3 + 10)}}
      >
        pata entera <span style={{color: AMBAR}}>·</span> {frame >= C.cicatriz ? 'sin cicatriz' : ''}
      </Interactive.Div>

      <Ajo
        name="Ajo"
        expresion={expresion}
        pose={pose}
        colorPiel={PIEL}
        colorBranquias="#e05a8f"
        voltear={false}
        animado
        style={{left: ajo.x - 180, top: ajo.y + flota - 300, scale: String(ajo.s), transformOrigin: '180px 300px'}}
      />

      {/* Íconos que se encienden en Ajo */}
      <Interactive.Svg name="Corazón y cerebro" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: ap(frame, C.corazon - 2, C.e3 + 10)}}>
        <g transform={`translate(${corazon.x} ${corazon.y}) scale(${0.85 + 0.15 * Math.sin(frame / 3.5)})`}>
          <circle r={64 * ding(C.corazon)} fill="none" stroke={CORAL} strokeWidth={6} opacity={1 - ding(C.corazon)} />
          <path d="M 0 22 C -40 -6 -36 -36 -16 -38 C -6 -38 0 -30 0 -24 C 0 -30 6 -38 16 -38 C 36 -36 40 -6 0 22 Z" fill={CORAL} stroke={CREMA} strokeWidth={4} />
        </g>
        <g opacity={ap(frame, C.cerebro - 2)} transform={`translate(${cerebro.x} ${cerebro.y})`}>
          <circle r={70 * ding(C.cerebro)} fill="none" stroke={VIOLETA} strokeWidth={6} opacity={1 - ding(C.cerebro)} />
          <circle r={42} fill={VIOLETA} opacity={0.35} />
          <path d="M -30 8 Q -36 -18 -14 -24 Q -8 -36 6 -30 Q 24 -36 30 -18 Q 40 0 26 14 Q 18 26 0 22 Q -20 28 -30 8 Z" fill={VIOLETA} stroke={CREMA} strokeWidth={4} />
          <path d="M 0 -28 L 0 20 M -18 -8 Q -8 -2 -16 10 M 18 -8 Q 8 -2 16 10" stroke={CREMA} strokeWidth={3} fill="none" strokeLinecap="round" />
        </g>
      </Interactive.Svg>
      <Texto name="corazón" style={{left: corazon.x - 350, top: corazon.y - 32, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 52, color: CREMA, textShadow: `0 4px 0 ${NOCHE}`, ...entra(frame, C.corazon, C.e3 + 10)}}>
        corazón →
      </Texto>
      <Texto name="cerebro" style={{left: cerebro.x - 350, top: cerebro.y - 32, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 52, color: CREMA, textShadow: `0 4px 0 ${NOCHE}`, ...entra(frame, C.cerebro, C.e3 + 10)}}>
        cerebro →
      </Texto>

      {/* ───────── Escena 3: Xochimilco ───────── */}
      {SILVESTRES.map((a, i) => (
        <Ajo
          key={a.f}
          name={`Ajolote silvestre ${i + 1}`}
          expresion="feliz"
          pose="reposo"
          colorPiel="#8f8a62"
          colorBranquias="#9a5f6e"
          voltear={a.v}
          animado
          style={{
            left: a.x - 180 + 18 * Math.sin(frame / 20 + a.f),
            top: a.y - 300 + 8 * Math.sin(frame / 13 + a.f),
            scale: String(a.s),
            transformOrigin: '180px 300px',
            rotate: `${8 * Math.sin(frame / 20 + a.f)}deg`,
            opacity: ap(frame, C.viven + 14, final + 6),
          }}
        />
      ))}
      <Interactive.Div
        name="En peligro crítico"
        style={{position: 'absolute', left: 60, width: 520, top: 306, textAlign: 'center', padding: '8px 0 12px', borderRadius: 28, backgroundColor: CORAL, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 46, lineHeight: 1.15, color: CREMA, ...entra(frame, C.quedan, final)}}
      >
        En peligro crítico
        <br />
        <span style={{fontSize: 40}}>50 a 1.000 en libertad</span>
      </Interactive.Div>
      <Interactive.Div
        name="Mapa de México"
        style={{position: 'absolute', left: 610, top: 300, width: 320, height: 210, borderRadius: 26, overflow: 'hidden', border: `5px solid ${CREMA}`, ...entra(frame, C.viven + 6, C.ojala + 20)}}
      >
        <MapaPlano name="Mapa" colorOceano="#3159b8" colorTierra="#45b07a" opacidadContinentes={1} style={{left: 160 - cdmx.x * 3.2, top: 105 - cdmx.y * 3.2, scale: '3.2', transformOrigin: '0 0'}} />
        <svg width={320} height={210} style={{position: 'absolute', left: 0, top: 0}}>
          <circle cx={160} cy={105} r={10 + 22 * ((frame % 30) / 30)} fill="none" stroke={CORAL} strokeWidth={4} opacity={1 - (frame % 30) / 30} />
          <circle cx={160} cy={105} r={11} fill={CORAL} stroke={CREMA} strokeWidth={4} />
        </svg>
        <div style={{position: 'absolute', left: 14, top: 8, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 34, color: CREMA, textShadow: `0 3px 0 ${NOCHE}`}}>México</div>
      </Interactive.Div>
      <Interactive.Div
        name="Xochimilco · Ciudad de México"
        style={{position: 'absolute', left: 140, width: 800, top: 700, textAlign: 'center', padding: '6px 0 10px', borderRadius: 26, backgroundColor: AMBAR, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 48, color: NOCHE, ...entra(frame, C.xochimilco, final)}}
      >
        Xochimilco · Ciudad de México
      </Interactive.Div>

      <Texto
        name="Gancho: Vuelve a crecer"
        style={{left: 0, right: 0, top: 160, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 104, color: AMBAR, textShadow: `0 6px 0 ${NOCHE}`, opacity: Math.max(ap(frame, -8, C.higado), ap(frame, FIN - 14))}}
      >
        Vuelve a crecer
      </Texto>
      <RotuloSerie />
      <SubtitulosShort tiempos={T007} />
      <PreguntaCierre pregunta="¿Qué te gustaría poder regenerar?" tiempos={T007} />
      <VozShort slug="007-regenerarte-como-un-ajolote" version="v1" tiempos={T007} />
      <MusicaShort src="001-si-la-tierra-dejara-de-girar/musica/musica-v1.mp3" desdeSegundos={372} volumen={0.22} tiempos={T007} />
    </AbsoluteFill>
  );
};

export const Short007v1 = Interactive.create({
  Component: Short007Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
