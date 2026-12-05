import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, interpolateColors, random, staticFile, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Sol} from '../../../../comun/espacio/Sol';
import {Voyager} from '../../../../comun/espacio/Voyager';
import {Ficha} from '../../../../comun/graficos/Ficha';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {ap, entra} from '../animar';

// Escena 10 · Fuera de la burbuja del Sol (1039 fotogramas; voz desde el 12).
// "Sol" 106 · "viento de partículas" 191 · "burbuja enorme" 248 · "planetas" 308 · "veinticinco de agosto" 343 ·
// "salió de esa burbuja" 448 · "primero hecho por humanos" 517 · "Ojo" 636 · "sistema solar" 719 ·
// "nube de cuerpos helados" 800 · "nadie vio directamente" 868 · "trescientos años" 946.
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const C = {x: 960, y: 540};
const BURBUJA = {rx: 430, ry: 370};
const RUMBO = (-28 * Math.PI) / 180;
const NUBE_R = 1320;

const E10Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [700, 800], [1, 0.28], {...fijo, easing: Easing.inOut(Easing.cubic)});
  const distancia = interpolate(frame, [0, 448, 700], [240, 400, 500], fijo);
  const sonda = {x: C.x + distancia * Math.cos(RUMBO) * 1.05, y: C.y + distancia * Math.sin(RUMBO)};
  const burbuja = interpolate(frame, [248, 290], [0.2, 1], {...fijo, easing: Easing.out(Easing.cubic)});
  const afuera = interpolateColors(frame, [440, 470], ['#1d2240', '#2a1f45']);
  return (
    <>
      <Fondo name="Fondo" colorCentro={afuera} colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={170} semilla={40} />

      {/* Todo lo que se aleja con la cámara */}
      <Interactive.Div name="Vista que se aleja" style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, scale: zoom, transformOrigin: `${C.x}px ${C.y}px`}}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {/* Nube de cuerpos helados: punteada porque nadie la vio */}
          <g opacity={ap(frame, 780)}>
            <circle cx={C.x} cy={C.y} r={NUBE_R} stroke="#bcd7ff" strokeOpacity={0.6} strokeWidth={8} strokeDasharray="6 26" fill="none" />
            {new Array(160).fill(true).map((_, i) => {
              const a = random(`nube-a-${i}`) * Math.PI * 2;
              const r = NUBE_R + (random(`nube-r-${i}`) - 0.5) * 260;
              return <circle key={`hielo-${i}`} cx={C.x + r * Math.cos(a)} cy={C.y + r * Math.sin(a)} r={7 + random(`nube-t-${i}`) * 7} fill="#dbe9ff" opacity={0.55} />;
            })}
          </g>
          {/* Burbuja del Sol */}
          <ellipse
            cx={C.x}
            cy={C.y}
            rx={BURBUJA.rx * burbuja}
            ry={BURBUJA.ry * burbuja}
            fill="#2a9d8f"
            fillOpacity={0.14}
            stroke="#2a9d8f"
            strokeWidth={6}
            opacity={ap(frame, 248)}
          />
          {/* Órbitas de los planetas */}
          {[70, 110, 160, 220].map((r) => (
            <circle key={`orbita-${r}`} cx={C.x} cy={C.y} r={r} stroke="#fff4d2" strokeOpacity={0.18} strokeWidth={3} strokeDasharray="4 10" fill="none" opacity={ap(frame, 282)} />
          ))}
          {/* Viento de partículas */}
          {frame >= 175
            ? new Array(48).fill(true).map((_, i) => {
                const a = (i / 48) * Math.PI * 2 + random(`p-${i}`) * 0.2;
                const r = 70 + (((frame - 175) * 2.6 + random(`d-${i}`) * 400) % 360);
                const borde = Math.cos(a) ** 2 / BURBUJA.rx ** 2 + Math.sin(a) ** 2 / BURBUJA.ry ** 2;
                const limite = 1 / Math.sqrt(borde);
                return r < limite ? (
                  <circle key={`particula-${i}`} cx={C.x + r * Math.cos(a)} cy={C.y + r * Math.sin(a)} r={5} fill="#f4c430" opacity={0.75 * (1 - r / limite) * ap(frame, 175)} />
                ) : null;
              })
            : null}
          {/* Camino que falta hasta la nube */}
          <line x1={sonda.x + 40} y1={sonda.y - 20} x2={C.x + (NUBE_R - 140) * Math.cos(RUMBO)} y2={C.y + (NUBE_R - 140) * Math.sin(RUMBO)} stroke="#f4c430" strokeWidth={10} strokeDasharray="20 22" strokeLinecap="round" opacity={ap(frame, 940)} />
        </svg>
        <Sol name="Sol" color="#f4c430" halo="#ffb347" style={{left: C.x - 60, top: C.y - 60, scale: 0.4, transformOrigin: '0 0'}} />
        <Voyager name="Voyager" colorAntena="#f2eee0" colorCuerpo="#c9cfe0" senal={0.3} disco camaraEncendida={false} style={{left: sonda.x - 210, top: sonda.y - 160, scale: 0.3 / Math.max(zoom, 0.6), transformOrigin: '210px 160px'}} />
      </Interactive.Div>

      <Texto name="Viento de partículas" style={{left: 120, top: 120, fontSize: 52, color: '#f4c430', opacity: ap(frame, 191, 330)}}>
        el Sol sopla un viento de partículas
      </Texto>
      <Texto name="Burbuja del Sol" style={{left: 120, top: 120, fontSize: 52, color: '#2a9d8f', opacity: ap(frame, 330, 690)}}>
        …que forma una burbuja enorme
      </Texto>
      <Texto name="25 ago 2012" style={{left: 1400, top: 120, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 84, color: '#f4c430', ...entra(frame, 343, 690)}}>
        25 ago 2012
      </Texto>
      <Ficha name="Espacio interestelar" etiqueta="Primer objeto humano en" titulo="el espacio entre las estrellas" color="#2a9d8f" style={{left: '50%', translate: '-50% 0', top: 840, ...entra(frame, 517, 690, 0.8)}} />
      <Ajo name="Ajo dice ojo" expresion="guino" pose="saludo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: 90, top: 560, scale: 0.9, transformOrigin: '0 0', opacity: ap(frame, 626, 790)}} />
      <Texto name="Ojo" style={{left: 140, top: 430, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 96, color: '#e63946', ...entra(frame, 636, 790)}}>
        ¡Ojo!
      </Texto>
      <Texto name="No salió del sistema solar" style={{left: 0, right: 0, top: 120, textAlign: 'center', fontSize: 56, ...entra(frame, 658, 790)}}>
        todavía no salió del sistema solar
      </Texto>
      <Texto name="Nube de cuerpos helados" style={{left: 0, right: 0, top: 36, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#bcd7ff', ...entra(frame, 800)}}>
        una nube de cuerpos helados
      </Texto>
      <Texto name="Nadie la vio" style={{left: 0, right: 0, top: 976, textAlign: 'center', fontSize: 46, opacity: ap(frame, 868)}}>
        (punteada: nadie la vio directamente)
      </Texto>
      <Texto name="300 años" style={{left: 0, right: 0, top: 680, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#f4c430', ...entra(frame, 946)}}>
        {'≈ 300 años\npara llegar'}
      </Texto>
      <Audio name="Narración escena 10" src={staticFile('003-voyager-1/voz-v1/escena-10.mp3')} from={12} />
    </>
  );
};

export const Escena10 = Interactive.create({
  Component: E10Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
