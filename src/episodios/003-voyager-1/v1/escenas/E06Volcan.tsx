import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Planeta} from '../../../../comun/espacio/Planeta';
import {Voyager} from '../../../../comun/espacio/Voyager';
import {Ficha} from '../../../../comun/graficos/Ficha';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {ap, entra} from '../animar';

// Escena 6 · Un volcán en otra luna (1010 fotogramas; voz desde el 12).
// "marzo" 20 · "Voyager" 97 · "Júpiter" 151 · "Días después" 187 · "Linda Morabito" 274 · "foto de Ío" 338 ·
// "borde" 494 · "nube" 521 · "paraguas" 556 · "volcán" 600 · "primera vez" 662 · "uno solo" 804 ·
// "Ío resultó" 840 · "mundo con más actividad volcánica" 872.
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

type Penacho = {grados: number; progreso: number};

// Ío dibujada (no es la foto original): gris en la "foto" y en color al final, con sus penachos.
const IoDibujo: React.FC<{cx: number; cy: number; r: number; color: boolean; penachos: Penacho[]}> = ({cx, cy, r, color, penachos}) => (
  <g>
    {penachos.map((p) => {
      const a = (p.grados * Math.PI) / 180;
      const vx = cx + r * Math.cos(a);
      const vy = cy + r * Math.sin(a);
      const h = r * 0.75 * p.progreso;
      const w = r * 0.7 * p.progreso;
      return p.progreso > 0 ? (
        <path
          key={`penacho-${p.grados}`}
          transform={`translate(${vx} ${vy}) rotate(${p.grados + 90})`}
          d={`M ${-w * 0.08} 4 Q ${-w * 0.1} ${-h * 0.5} ${-w / 2} ${-h * 0.62} Q 0 ${-h * 1.3} ${w / 2} ${-h * 0.62} Q ${w * 0.1} ${-h * 0.5} ${w * 0.08} 4 Z`}
          fill={color ? '#bcd7ff' : '#e9e9e9'}
          opacity={0.7}
        />
      ) : null;
    })}
    <circle cx={cx} cy={cy} r={r} fill={color ? '#e8c547' : '#a9a9a9'} />
    {[
      {dx: -0.35, dy: -0.2, s: 0.16, c: '#c8553d'},
      {dx: 0.25, dy: 0.3, s: 0.13, c: '#7a3b1e'},
      {dx: 0.4, dy: -0.35, s: 0.09, c: '#c8553d'},
      {dx: -0.1, dy: 0.45, s: 0.11, c: '#f3efe0'},
      {dx: -0.5, dy: 0.25, s: 0.08, c: '#7a3b1e'},
      {dx: 0.05, dy: -0.05, s: 0.07, c: '#d96b2b'},
    ].map((m) => (
      <circle key={`mancha-${m.dx}-${m.dy}`} cx={cx + m.dx * r} cy={cy + m.dy * r} r={m.s * r} fill={color ? m.c : '#8a8a8a'} opacity={0.85} />
    ))}
    <circle cx={cx - r * 0.3} cy={cy - r * 0.3} r={r * 0.55} fill="#ffffff" opacity={0.08} />
  </g>
);

const E06Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const parteA = ap(frame, 0, 240, 12);
  const parteB = ap(frame, 232, 640, 12);
  const parteC = ap(frame, 632);
  const primerPenacho = interpolate(frame, [521, 556], [0, 1], {...fijo, easing: Easing.out(Easing.cubic)});
  const lupa = interpolate(frame, [480, 515], [0, 1], {...fijo, easing: Easing.inOut(Easing.cubic)});
  const crecer = (desde: number) => interpolate(frame, [desde, desde + 30], [0, 1], {...fijo, easing: Easing.out(Easing.cubic)});
  const pulso = (fase: number) => 0.92 + 0.08 * Math.sin(frame / 9 + fase);
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={140} semilla={36} />

      {/* Parte A: la Voyager pasa junto a Júpiter */}
      <Planeta name="Júpiter" color="#d9a77a" colorBandas="#a8714d" bandas mancha anillos={false} colorAnillos="#e8d6a8" bruma={false} style={{left: -60, top: 200, scale: 1.7, transformOrigin: '0 0', opacity: parteA}} />
      <Voyager
        name="Voyager pasando"
        colorAntena="#f2eee0"
        colorCuerpo="#c9cfe0"
        senal={0}
        disco
        camaraEncendida
        style={{
          left: interpolate(frame, [80, 220], [1900, 980], fijo),
          top: interpolate(frame, [80, 220], [160, 300], fijo),
          scale: 0.6,
          transformOrigin: '0 0',
          opacity: parteA,
        }}
      />
      <Texto name="Marzo 1979" style={{left: 1280, top: 80, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 84, color: '#f4c430', ...entra(frame, 20, 240)}}>
        marzo 1979
      </Texto>
      <Texto name="Júpiter" style={{left: 280, top: 940, fontSize: 52, opacity: ap(frame, 151, 240)}}>
        Júpiter
      </Texto>

      {/* Parte B: la foto de Ío y el borde con una nube */}
      <Interactive.Svg name="Foto de Ío" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: parteB}}>
        <defs>
          <clipPath id="foto-io">
            <rect x={340} y={180} width={760} height={580} rx={12} />
          </clipPath>
        </defs>
        <rect x={326} y={166} width={788} height={608} rx={18} fill="#fff4d2" />
        <g clipPath="url(#foto-io)">
          <rect x={340} y={180} width={760} height={580} fill="#050608" />
          {new Array(40).fill(true).map((_, i) => (
            <circle key={`estrella-foto-${i}`} cx={360 + ((i * 197) % 730)} cy={200 + ((i * 131) % 540)} r={i % 5 === 0 ? 3 : 1.6} fill="#dcdcdc" opacity={0.7} />
          ))}
          <IoDibujo cx={700} cy={500} r={190} color={false} penachos={[{grados: -60, progreso: primerPenacho}]} />
          {/* Cruces de navegación: buscaban estrellas para saber dónde estaba la nave */}
          {[
            {x: 980, y: 260},
            {x: 430, y: 690},
          ].map((c) => (
            <g key={`cruz-${c.x}`} opacity={ap(frame, 409, 480)} stroke="#2a9d8f" strokeWidth={4}>
              <line x1={c.x - 26} y1={c.y} x2={c.x + 26} y2={c.y} />
              <line x1={c.x} y1={c.y - 26} x2={c.x} y2={c.y + 26} />
            </g>
          ))}
        </g>
        {/* Lupa que se acerca al borde de Ío */}
        <g opacity={lupa > 0 ? 1 : 0} transform={`translate(${interpolate(lupa, [0, 1], [1150, 820])} ${interpolate(lupa, [0, 1], [620, 300])})`}>
          <circle cx={0} cy={0} r={120} fill="#fff4d2" fillOpacity={0.08} stroke="#2b3160" strokeWidth={20} />
          <line x1={85} y1={85} x2={190} y2={190} stroke="#2b3160" strokeWidth={30} strokeLinecap="round" />
        </g>
      </Interactive.Svg>
      <Texto name="Días después" style={{left: 340, width: 760, top: 90, textAlign: 'center', fontSize: 52, opacity: ap(frame, 187, 345) * parteB}}>
        días después…
      </Texto>
      <Texto name="Ío, una luna de Júpiter" style={{left: 340, width: 760, top: 90, textAlign: 'center', fontSize: 52, opacity: ap(frame, 353) * parteB}}>
        Ío, una luna de Júpiter
      </Texto>
      <Ficha name="Linda Morabito" etiqueta="Ingeniera de navegación" titulo="Linda Morabito" color="#2a9d8f" style={{left: 1180, top: 210, transformOrigin: '0 0', ...entra(frame, 274, 640, 0.8)}} />
      <Texto name="Calcular dónde estaba la nave" style={{left: 340, width: 760, top: 800, textAlign: 'center', fontSize: 42, opacity: ap(frame, 409, 490) * parteB}}>
        para calcular dónde estaba la nave
      </Texto>
      <Texto name="Forma de paraguas" style={{left: 340, width: 760, top: 800, textAlign: 'center', fontSize: 46, color: '#fff4d2', opacity: ap(frame, 534, 596) * parteB}}>
        una nube con forma de paraguas
      </Texto>
      <Texto name="Un volcán" style={{left: 340, width: 760, top: 790, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 80, color: '#e63946', ...entra(frame, 600, 640)}}>
        ¡un volcán!
      </Texto>
      <Ajo name="Ajo con lupa" expresion={frame < 556 ? 'pensativo' : 'sorprendido'} pose="lupa" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear animado style={{left: 1300, top: 500, scale: 0.95, transformOrigin: '0 0', opacity: ap(frame, 440) * parteB}} />

      {/* Parte C: Ío en color, con varios penachos a la vez */}
      <Interactive.Svg name="Ío en color" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: parteC}}>
        <IoDibujo
          cx={960}
          cy={640}
          r={230}
          color
          penachos={[
            {grados: -60, progreso: pulso(0)},
            {grados: -150, progreso: crecer(804) * pulso(1)},
            {grados: 165, progreso: crecer(812) * pulso(2)},
            {grados: 20, progreso: crecer(840) * pulso(3)},
            {grados: -120, progreso: crecer(850) * pulso(4)},
          ]}
        />
      </Interactive.Svg>
      <Ficha name="Primer volcán activo" etiqueta="Por primera vez" titulo="un volcán activo fuera de la Tierra" color="#e63946" style={{left: '50%', translate: '-50% 0', top: 30, ...entra(frame, 662, 860, 0.85)}} />
      <Texto name="Más actividad volcánica" style={{left: 0, right: 0, top: 60, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 70, color: '#f4c430', ...entra(frame, 872)}}>
        {'el mundo con más actividad\nvolcánica del sistema solar'}
      </Texto>
      <Ajo name="Ajo sorprendido" expresion="sorprendido" pose="brazosArriba" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: 120, top: 560, scale: 0.9, transformOrigin: '0 0', opacity: ap(frame, 690)}} />
      <Audio name="Narración escena 6" src={staticFile('003-voyager-1/voz-v1/escena-06.mp3')} from={12} />
    </>
  );
};

export const Escena06 = Interactive.create({
  Component: E06Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
