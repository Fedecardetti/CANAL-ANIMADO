import {Audio} from '@remotion/media';
import {Interactive, random, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {aPlano, MapaPlano} from '../../../../comun/espacio/MapaPlano';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {ap, avance, centrar, entra} from '../animar';
import {AnteojosSol, Paraguas, RelojDia} from '../objetos/Objetos';
import {cueDe, vozEscena} from '../tiempos';

// Escena 11 · ¿Y si vives cerca del ecuador? Mapa de América con Quito, Bogotá y Guayaquil; el día de Quito
// dura casi lo mismo en diciembre (12 h 8 min) y en junio (12 h 7 min). Las estaciones se notan en las lluvias.
const c = cueDe(11);
const T = {
  vives: c('vives'),
  ecuador: c('ecuador'),
  quito: c('Quito'),
  bogota: c('Bogotá'),
  guayaquil: c('Guayaquil'),
  ahi: c('Ahí'),
  nada: c('nada'),
  sol: c('Sol'),
  dia: c('día'),
  doce: c('doce'),
  ano: c('año'),
  por: c('Por'),
  verano: c('verano'),
  invierno: c('invierno'),
  estaciones: c('estaciones'),
  tiempo: c('tiempo'),
  lluvias: c('lluvias'),
};
const ESCALA = 3.5;
const CAJA = {left: 60, top: 150, ancho: 840, alto: 860};
// El ecuador en lon −78 queda en el centro de la caja.
const centro = aPlano(-78, 0);
const MAPA = {left: CAJA.ancho / 2 - centro.x * ESCALA, top: CAJA.alto / 2 - centro.y * ESCALA};
const enCaja = (lon: number, lat: number) => {
  const p = aPlano(lon, lat);
  return {x: MAPA.left + p.x * ESCALA, y: MAPA.top + p.y * ESCALA};
};
const CIUDADES = [
  {nombre: 'Bogotá', lon: -74.1, lat: 4.7, cue: T.bogota, dy: -90},
  {nombre: 'Quito', lon: -78.5, lat: -0.2, cue: T.quito, dy: 0},
  {nombre: 'Guayaquil', lon: -79.9, lat: -2.2, cue: T.guayaquil, dy: 90},
];

const E11Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const relojes = ap(frame, T.dia - 10, T.estaciones - 6, 12);
  const final = ap(frame, T.estaciones - 6, undefined, 12);
  const ecuadorY = enCaja(0, 0).y;
  const estiloAjo = {...centrar(1500, 720, 360, 520, 1), opacity: final};
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Texto name="¿Y si vives cerca del ecuador?" style={{left: 0, right: 0, top: 40, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#f4c430', opacity: ap(frame, T.vives - 10)}}>
        ¿Y si vives cerca del ecuador?
      </Texto>
      <Interactive.Div name="Caja del mapa" style={{position: 'absolute', left: CAJA.left, top: CAJA.top, width: CAJA.ancho, height: CAJA.alto, borderRadius: 36, overflow: 'hidden', opacity: ap(frame, 0)}}>
        <MapaPlano name="Mapa de América" colorOceano="#24407f" colorTierra="#45b07a" opacidadContinentes={1} style={{left: MAPA.left, top: MAPA.top, scale: ESCALA, transformOrigin: '0 0'}} />
        <div style={{position: 'absolute', left: 0, top: ecuadorY - 40, width: CAJA.ancho, height: 80, backgroundColor: '#f4c430', opacity: 0.25 * ap(frame, T.ecuador)}} />
        <div style={{position: 'absolute', left: 0, top: ecuadorY - 2, width: CAJA.ancho, height: 4, backgroundColor: '#f4c430', opacity: ap(frame, T.ecuador)}} />
        {CIUDADES.map((ciudad) => {
          const p = enCaja(ciudad.lon, ciudad.lat);
          return (
            <svg key={ciudad.nombre} width={CAJA.ancho} height={CAJA.alto} viewBox={`0 0 ${CAJA.ancho} ${CAJA.alto}`} style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, ciudad.cue)}}>
              <line x1={p.x} y1={p.y} x2={p.x - 170} y2={p.y + ciudad.dy} stroke="#fff4d2" strokeWidth={3} />
              <circle cx={p.x} cy={p.y} r={10} fill="#e63946" stroke="#fff4d2" strokeWidth={3} />
              <text x={p.x - 180} y={p.y + ciudad.dy + 12} textAnchor="end" fontFamily="Fredoka" fontWeight={600} fontSize={40} fill="#fff4d2">
                {ciudad.nombre}
              </text>
            </svg>
          );
        })}
        <div style={{position: 'absolute', left: CAJA.ancho - 170, top: ecuadorY - 52, fontFamily: 'Nunito', fontWeight: 800, fontSize: 32, color: '#f4c430', opacity: ap(frame, T.ecuador)}}>ecuador</div>
      </Interactive.Div>

      {/* El día de Quito casi no cambia */}
      <Texto name="Casi no cambia" style={{left: 960, width: 900, top: 180, textAlign: 'center', fontSize: 50, opacity: ap(frame, T.ahi, T.dia - 10)}}>
        {'la inclinación\ncasi no cambia nada'}
      </Texto>
      <Texto name="Quito" style={{left: 960, width: 900, top: 170, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 60, color: '#fff4d2', opacity: relojes}}>
        Quito
      </Texto>
      <RelojDia name="Quito en diciembre" horas={12 + 8 / 60} progreso={avance(frame, T.dia, T.doce + 10)} etiqueta="DICIEMBRE" texto="12 h 8 min" style={{left: 1010, top: 270, opacity: relojes}} />
      <RelojDia name="Quito en junio" horas={12 + 7 / 60} progreso={avance(frame, T.doce, T.ano + 10)} etiqueta="JUNIO" texto="12 h 7 min" style={{left: 1430, top: 270, opacity: relojes}} />
      <Texto name="Sol siempre alto" style={{left: 960, width: 900, top: 760, textAlign: 'center', fontSize: 46, color: '#d8d4ea', opacity: relojes * ap(frame, T.sol)}}>
        Sol del mediodía: siempre alto
      </Texto>
      <Texto name="Sin verano ni invierno" style={{left: 960, width: 900, top: 860, textAlign: 'center', fontSize: 50, color: '#fff4d2', opacity: relojes * ap(frame, T.verano)}}>
        <span style={{textDecoration: 'line-through', textDecorationColor: '#e63946', textDecorationThickness: 6}}>verano</span>
        {' · '}
        <span style={{textDecoration: 'line-through', textDecorationColor: '#e63946', textDecorationThickness: 6, opacity: ap(frame, T.invierno)}}>invierno</span>
      </Texto>

      {/* Las estaciones se notan en el tiempo que se repite: las lluvias */}
      <Interactive.Svg name="Lluvia" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: final * ap(frame, T.tiempo)}}>
        {new Array(40).fill(true).map((_, i) => {
          const x = 980 + random(`lx${i}`) * 900;
          const y = ((random(`ly${i}`) * 900 + frame * 22) % 900) + 120;
          return <line key={`gota-${i}`} x1={x} y1={y} x2={x - 8} y2={y + 34} stroke="#9fd3ff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />;
        })}
      </Interactive.Svg>
      <Ajo name="Ajo sin saber qué usar" expresion="dudoso" pose="hombros" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={estiloAjo} />
      <AnteojosSol name="Anteojos de sol" color="#151937" voltear={false} style={estiloAjo} />
      <Paraguas name="Paraguas" color="#7b61ff" voltear={false} style={estiloAjo} />
      <Texto name="Las lluvias" style={{left: 960, width: 900, top: 170, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 60, color: '#9fd3ff', ...entra(frame, T.tiempo), opacity: entra(frame, T.tiempo).opacity * final}}>
        {'las estaciones se notan\nen el tiempo: '}
        <span style={{color: '#f4c430', opacity: ap(frame, T.lluvias)}}>las lluvias</span>
      </Texto>
      <Audio name="Narración escena 11" src={vozEscena(11)} from={12} />
    </>
  );
};

export const Escena11 = Interactive.create({
  Component: E11Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
