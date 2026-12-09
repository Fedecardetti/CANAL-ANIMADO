import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {MapaPlano} from '../../../../comun/espacio/MapaPlano';
import {Sol} from '../../../../comun/espacio/Sol';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {ap, avance, centrar, entra} from '../animar';
import {RelojDia, TierraEje} from '../objetos/Objetos';
import {atras, enOrbita, haciaElSol} from '../orbita';
import {cueDe, vozEscena} from '../tiempos';

// Escena 14 · ¿Y si la Tierra estuviera derecha? Ajo la endereza: el mismo ángulo todo el año, días de unas
// 12 horas en todas partes y solo el 7 % de la distancia. Sin solsticios ni Navidad con calor o con nieve.
// Al final Ajo la vuelve a inclinar.
const c = cueDe(14);
const T = {
  estuviera: c('estuviera'),
  derecha: c('derecha'),
  inclinacion: c('inclinación'),
  casi: c('casi'),
  estaciones: c('estaciones'),
  cada: c('Cada'),
  mismo: c('mismo'),
  dias: c('días'),
  doce: c('doce'),
  planeta: c('planeta'),
  lo: c('Lo'),
  siete: c('siete'),
  distancia: c('distancia'),
  sin2: c('Sin', 2),
  navidad: c('Navidad'),
  calor: c('calor'),
  nieve: c('nieve'),
  cada2: c('cada', 2),
  clima: c('clima'),
  ano2: c('año', 2),
};
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ORBITA = {cx: 960, cy: 410, rx: 640, ry: 190};
const SOL = {x: ORBITA.cx, y: ORBITA.cy};
const CIUDADES = ['Buenos Aires', 'Madrid', 'Ushuaia', 'Quito'];

const E14Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const parteA = ap(frame, 0, T.cada - 4, 12);
  const parteB = ap(frame, T.cada - 4, T.sin2 - 4, 12);
  const parteD = ap(frame, T.sin2 - 4, undefined, 12);
  const enderezar = interpolate(frame, [T.estuviera, T.derecha + 10], [-23.4, 0], {...fijo, easing: Easing.inOut(Easing.cubic)});
  const angulo = 90 + 360 * avance(frame, T.cada, T.lo);
  const p = enOrbita(ORBITA, angulo);
  const tierra = (
    <TierraEje name="Tierra derecha en la órbita" eje={0} luz={haciaElSol(SOL, p)} noche={0.9} tinteNorte={0} tinteSur={0} ejeVisible={1} brilloEje={0} longitud={-60 - frame} style={{...centrar(p.x, p.y, 400, 400, 0.3), opacity: parteB}} />
  );
  const detras = atras(ORBITA, p);
  const reinclinar = interpolate(frame, [T.ano2 - 6, T.ano2 + 16], [0, -23.4], {...fijo, easing: Easing.out(Easing.back(2))});
  const tachado = (desde: number) => ({textDecoration: frame >= desde + 10 ? 'line-through' : 'none', textDecorationColor: '#e63946', textDecorationThickness: 7});
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={130} semilla={141} />

      {/* Parte A: Ajo endereza la Tierra */}
      <Texto name="¿Y si estuviera derecha?" style={{left: 0, right: 0, top: 40, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 80, color: '#f4c430', opacity: parteA}}>
        ¿Y si la Tierra estuviera derecha?
      </Texto>
      <TierraEje name="Tierra grande" eje={enderezar} luz={180} noche={0} tinteNorte={0} tinteSur={0} ejeVisible={1} brilloEje={0} longitud={-60 - frame * 0.5} style={{...centrar(820, 600, 400, 400, 1.05), opacity: parteA}} />
      <Texto name="0°" style={{left: 1080, top: 260, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 120, color: '#f4c430', ...entra(frame, T.inclinacion), opacity: entra(frame, T.inclinacion).opacity * parteA}}>
        0°
      </Texto>
      <Texto name="Casi sin estaciones" style={{left: 1080, top: 440, width: 760, fontSize: 56, opacity: parteA * ap(frame, T.casi)}}>
        casi no habría estaciones
      </Texto>
      <Ajo name="Ajo enderezando" expresion="feliz" pose={frame < T.derecha + 10 ? 'brazosArriba' : 'reposo'} colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear animado style={{...centrar(1460, 760, 360, 520, 0.85), opacity: parteA}} />

      {/* Parte B: la órbita con la Tierra derecha */}
      <Interactive.Svg name="Órbita" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: parteB}}>
        <ellipse cx={ORBITA.cx} cy={ORBITA.cy} rx={ORBITA.rx} ry={ORBITA.ry} fill="none" stroke="#fff4d2" strokeOpacity={0.35} strokeWidth={4} strokeDasharray="6 14" />
      </Interactive.Svg>
      {detras ? tierra : null}
      <Sol name="Sol" color="#f4c430" halo="#ffb347" style={{...centrar(SOL.x, SOL.y, 300, 300, 0.6), opacity: parteB}} />
      {detras ? null : tierra}
      <Texto name="Mismo ángulo" style={{left: 0, right: 0, top: 40, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#fff4d2', opacity: parteB * ap(frame, T.mismo - 10, T.lo - 4)}}>
        la luz llega con el mismo ángulo todo el año
      </Texto>
      <Texto name="Solo el 7 %" style={{left: 0, right: 0, top: 40, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#f4c430', opacity: parteB * ap(frame, T.lo)}}>
        {'lo único que cambia: '}
        <span style={{opacity: ap(frame, T.siete)}}>ese 7 % de la distancia</span>
      </Texto>
      {CIUDADES.map((ciudad, i) => (
        <RelojDia
          key={ciudad}
          name={`Día en ${ciudad}`}
          horas={12}
          progreso={avance(frame, T.dias + i * 6, T.doce + 10 + i * 6)}
          etiqueta={ciudad.toUpperCase()}
          texto="12 h"
          style={{left: 200 + i * 400, top: 715, scale: 0.8, transformOrigin: '0 0', opacity: parteB * ap(frame, T.dias + i * 6)}}
        />
      ))}

      {/* Parte D: sin solsticios ni Navidad con calor o con nieve */}
      <Texto name="Lo que no habría" style={{left: 120, top: 220, width: 760, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#fff4d2', opacity: parteD}}>
        <div style={{...tachado(T.sin2), opacity: ap(frame, T.sin2)}}>solsticios</div>
        <div style={{...tachado(T.navidad), opacity: ap(frame, T.navidad), color: '#f4c430'}}>Navidad con calor</div>
        <div style={{...tachado(T.nieve), opacity: ap(frame, T.nieve), color: '#d9f1ff'}}>Navidad con nieve</div>
      </Texto>
      <MapaPlano name="Mapa de un solo clima" colorOceano="#24407f" colorTierra="#8fbf6a" opacidadContinentes={1} style={{left: 960, top: 260, scale: 1.1, transformOrigin: '0 0', opacity: parteD * ap(frame, T.cada2 - 6)}} />
      <Texto name="Mismo clima" style={{left: 960, width: 880, top: 780, textAlign: 'center', fontSize: 52, color: '#fff4d2', opacity: parteD * ap(frame, T.clima - 10)}}>
        en cada ciudad, casi el mismo clima todo el año
      </Texto>
      <TierraEje name="Tierra chica" eje={reinclinar} luz={180} noche={0} tinteNorte={0} tinteSur={0} ejeVisible={1} brilloEje={interpolate(frame, [T.ano2, T.ano2 + 12], [0, 1], fijo)} longitud={-60 - frame * 0.5} style={{...centrar(330, 800, 400, 400, 0.45), opacity: parteD}} />
      <Ajo name="Ajo que la vuelve a inclinar" expresion={frame < T.ano2 - 6 ? 'dudoso' : 'guino'} pose={frame < T.ano2 - 6 ? 'reposo' : 'brazosArriba'} colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear animado style={{...centrar(600, 860, 360, 520, 0.6), opacity: parteD}} />
      <Audio name="Narración escena 14" src={vozEscena(14)} from={12} />
    </>
  );
};

export const Escena14 = Interactive.create({
  Component: E14Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
