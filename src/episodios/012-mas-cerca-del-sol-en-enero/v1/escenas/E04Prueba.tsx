import {Audio} from '@remotion/media';
import {Interactive, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {aPlano, MapaPlano} from '../../../../comun/espacio/MapaPlano';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {ap, centrar, entra} from '../animar';
import {IconoCopo, IconoSol} from '../objetos/Objetos';
import {cueDe, vozEscena} from '../tiempos';

// Escena 4 · La prueba. Si mandara la distancia, todo el planeta tendría verano en enero; pero en enero
// el sur está en verano y el norte en invierno.
const c = cueDe(4);
const T = {
  prueba: c('prueba'),
  si: c('Si'),
  toda: c('toda'),
  enero: c('enero'),
  pero: c('Pero'),
  argentina: c('Argentina'),
  chile: c('Chile'),
  uruguay: c('Uruguay'),
  verano: c('verano', 2),
  mexico: c('México'),
  espana: c('España'),
  estados: c('Estados'),
  invierno: c('invierno'),
  mismo: c('mismo', 2),
  opuestas: c('opuestas'),
  algo: c('Algo'),
};
const ESCALA = 1.7;
const MAPA = {left: 530, top: 250};
const enPantalla = (lon: number, lat: number) => {
  const p = aPlano(lon, lat);
  return {x: MAPA.left + p.x * ESCALA, y: MAPA.top + p.y * ESCALA};
};
const SUR = [
  {nombre: 'Argentina', lon: -64, lat: -35, cue: T.argentina},
  {nombre: 'Chile', lon: -71, lat: -30, cue: T.chile},
  {nombre: 'Uruguay', lon: -56, lat: -33, cue: T.uruguay},
];
const NORTE = [
  {nombre: 'México', lon: -102, lat: 23, cue: T.mexico},
  {nombre: 'España', lon: -4, lat: 40, cue: T.espana},
  {nombre: 'Estados Unidos', lon: -98, lat: 39, cue: T.estados},
];

const Tarjeta: React.FC<{name: string; left: number; top: number; color: string; titulo: string; nombres: {nombre: string; cue: number}[]; frame: number; desde: number}> = ({
  name,
  left,
  top,
  color,
  titulo,
  nombres,
  frame,
  desde,
}) => (
  <Interactive.Div name={name} style={{position: 'absolute', left, top, width: 400, padding: '20px 30px', boxSizing: 'border-box', borderRadius: 30, backgroundColor: '#151937ee', border: `5px solid ${color}`, ...entra(frame, desde)}}>
    <div style={{fontFamily: 'Fredoka', fontWeight: 600, fontSize: 56, color}}>{titulo}</div>
    {nombres.map((n) => (
      <div key={n.nombre} style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 42, color: '#fff4d2', opacity: ap(frame, n.cue)}}>
        {n.nombre}
      </div>
    ))}
  </Interactive.Div>
);

const E04Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const hipotesis = ap(frame, T.toda - 6, T.pero, 10);
  const ecuador = enPantalla(0, 0).y;
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Texto name="La prueba" style={{left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 84, color: '#fff4d2', opacity: ap(frame, T.prueba - 10, T.si)}}>
        La prueba
      </Texto>
      <Texto name="Si dependiera de la distancia" style={{left: 0, right: 0, top: 60, textAlign: 'center', fontSize: 64, color: '#f4c430', opacity: ap(frame, T.si, T.pero)}}>
        Si mandara la distancia… en enero, verano en todo el planeta
      </Texto>
      <Texto name="En enero" style={{left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 84, color: '#fff4d2', opacity: ap(frame, T.pero, T.mismo - 6)}}>
        EN ENERO
      </Texto>
      <Texto name="Mismo planeta" style={{left: 0, right: 0, top: 60, textAlign: 'center', fontSize: 64, color: '#fff4d2', opacity: ap(frame, T.mismo - 6)}}>
        {'mismo planeta · misma distancia · '}
        <span style={{color: '#f4c430', opacity: ap(frame, T.opuestas)}}>dos estaciones opuestas</span>
      </Texto>
      <MapaPlano name="Mapa" colorOceano="#24407f" colorTierra="#45b07a" opacidadContinentes={1} style={{...MAPA, scale: ESCALA, transformOrigin: '0 0', opacity: ap(frame, 0)}} />
      {/* Lo que pasaría si mandara la distancia: todo en verano */}
      <MapaPlano name="Mapa todo en verano" colorOceano="#24407f" colorTierra="#f4c430" opacidadContinentes={1} style={{...MAPA, scale: ESCALA, transformOrigin: '0 0', opacity: hipotesis}} />
      {/* Lo que pasa de verdad: verano en el sur e invierno en el norte */}
      <Interactive.Div name="Mitad sur" style={{position: 'absolute', left: MAPA.left, top: ecuador, width: 800 * ESCALA, height: 200 * ESCALA, overflow: 'hidden', opacity: ap(frame, T.verano)}}>
        <MapaPlano name="Mapa sur en verano" colorOceano="#24407f" colorTierra="#f4c430" opacidadContinentes={1} style={{left: 0, top: -200 * ESCALA, scale: ESCALA, transformOrigin: '0 0'}} />
      </Interactive.Div>
      <Interactive.Div name="Mitad norte" style={{position: 'absolute', left: MAPA.left, top: MAPA.top, width: 800 * ESCALA, height: 200 * ESCALA, overflow: 'hidden', opacity: ap(frame, T.invierno)}}>
        <MapaPlano name="Mapa norte en invierno" colorOceano="#24407f" colorTierra="#dceffa" opacidadContinentes={1} style={{left: 0, top: 0, scale: ESCALA, transformOrigin: '0 0'}} />
      </Interactive.Div>
      <Interactive.Svg name="Línea del ecuador" width={800 * ESCALA} height={10} viewBox={`0 0 ${800 * ESCALA} 10`} style={{position: 'absolute', left: MAPA.left, top: ecuador - 5, opacity: ap(frame, T.pero)}}>
        <line x1={0} y1={5} x2={800 * ESCALA} y2={5} stroke="#fff4d2" strokeWidth={3} strokeDasharray="10 10" />
      </Interactive.Svg>
      {[...SUR, ...NORTE].map((p) => {
        const s = enPantalla(p.lon, p.lat);
        return (
          <Interactive.Svg key={p.nombre} name={`Punto ${p.nombre}`} width={60} height={60} viewBox="0 0 60 60" style={{position: 'absolute', left: s.x - 30, top: s.y - 30, ...entra(frame, p.cue)}}>
            <circle cx={30} cy={30} r={24} fill="#0b0d17" opacity={0.4} />
            <circle cx={30} cy={30} r={16} fill={SUR.includes(p) ? '#f4c430' : '#d9f1ff'} stroke="#0b0d17" strokeWidth={4} />
          </Interactive.Svg>
        );
      })}
      <Texto name="Ecuador" style={{left: 1720, top: ecuador - 44, fontSize: 34, color: '#fff4d2', opacity: ap(frame, T.pero)}}>
        ecuador
      </Texto>
      <Tarjeta name="Tarjeta verano" left={50} top={600} color="#f4c430" titulo="VERANO" nombres={SUR} frame={frame} desde={T.argentina - 6} />
      <IconoSol name="Sol de la tarjeta" color="#f4c430" style={{left: 340, top: 570, scale: 0.8, opacity: ap(frame, T.argentina - 6)}} />
      <Tarjeta name="Tarjeta invierno" left={50} top={250} color="#d9f1ff" titulo="INVIERNO" nombres={NORTE} frame={frame} desde={T.mexico - 6} />
      <IconoCopo name="Copo de la tarjeta" color="#d9f1ff" style={{left: 340, top: 220, scale: 0.8, opacity: ap(frame, T.mexico - 6)}} />
      <Texto name="Signo de pregunta" style={{left: 1180, top: 300, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 360, color: '#f4c430', ...entra(frame, T.algo)}}>
        ?
      </Texto>
      <Ajo name="Ajo pensativo" expresion="pensativo" pose="lupa" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear animado style={{...centrar(1620, 800, 360, 520, 0.8), opacity: ap(frame, T.algo - 6)}} />
      <Audio name="Narración escena 4" src={vozEscena(4)} from={12} />
    </>
  );
};

export const Escena04 = Interactive.create({
  Component: E04Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
