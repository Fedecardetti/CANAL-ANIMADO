import {Audio} from '@remotion/media';
import {Interactive, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {ap, avance, centrar, entra} from '../animar';
import {GorroDormir, RelojDia} from '../objetos/Objetos';
import {cueDe, vozEscena} from '../tiempos';

// Escena 7 · Días largos, días cortos. El camino del Sol en verano (largo y alto) y en invierno (corto y
// bajo); después los relojes de día y noche de Buenos Aires y de Ushuaia en los solsticios.
const c = cueDe(7);
const T = {
  segundo: c('segundo'),
  duracion: c('duración'),
  cuando: c('Cuando'),
  sale: c('sale'),
  antes: c('antes'),
  pone: c('pone'),
  despues: c('después'),
  en: c('En'),
  catorce: c('catorce'),
  media: c('media'),
  corto: c('corto'),
  diez: c('diez'),
  mas: c('Más', 3),
  noche: c('noche'),
  cuanto: c('cuanto'),
  extremo: c('extremo'),
  ushuaia: c('Ushuaia'),
  diecisiete: c('diecisiete'),
  junio: c('junio'),
  siete: c('siete'),
};

// Punto de un arco (camino del Sol) entre dos puntos del horizonte con una altura máxima.
const enArco = (t: number, x0: number, x1: number, horizonte: number, alto: number) => ({
  x: x0 + (x1 - x0) * t,
  y: horizonte - alto * Math.sin(Math.PI * t),
});

const E07Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const parteA = ap(frame, 0, T.en - 4, 12);
  const horizonte = 800;
  const recorrido = avance(frame, T.sale - 6, T.despues + 14);
  const sol = enArco(recorrido, 300, 1620, horizonte, 520);
  const caminoVerano = new Array(41).fill(true).map((_, i) => enArco(i / 40, 300, 1620, horizonte, 520));
  const caminoInvierno = new Array(41).fill(true).map((_, i) => enArco(i / 40, 660, 1260, horizonte, 230));
  const linea = (pts: {x: number; y: number}[]) => pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const estiloAjo = {...centrar(1745, 900, 360, 520, 0.55), opacity: ap(frame, T.diecisiete - 10)};
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Texto name="Segundo efecto" style={{left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 80, color: '#f4c430', opacity: ap(frame, T.segundo, T.en - 4)}}>
        {'Segundo efecto: '}
        <span style={{color: '#fff4d2', opacity: ap(frame, T.duracion)}}>la duración del día</span>
      </Texto>

      {/* Parte A: el camino del Sol */}
      <Interactive.Svg name="Caminos del Sol" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: parteA * ap(frame, T.cuando - 10)}}>
        <path d={linea(caminoInvierno)} fill="none" stroke="#9fb4d8" strokeWidth={5} strokeDasharray="10 12" opacity={0.7} />
        <path d={linea(caminoVerano)} fill="none" stroke="#f4c430" strokeWidth={6} strokeDasharray="10 12" />
        <rect x={0} y={horizonte} width={1920} height={280} fill="#3f8f5a" />
        <circle cx={sol.x} cy={sol.y} r={70} fill="#ffb347" opacity={0.3 * ap(frame, T.sale - 6)} />
        <circle cx={sol.x} cy={sol.y} r={52} fill="#f4c430" opacity={ap(frame, T.sale - 6)} />
        <text x={1290} y={horizonte - 30} textAnchor="middle" fontFamily="Nunito" fontWeight={800} fontSize={36} fill="#9fb4d8">
          invierno
        </text>
      </Interactive.Svg>
      <Texto name="Sale antes" style={{left: 140, top: 860, fontSize: 52, ...entra(frame, T.antes), opacity: entra(frame, T.antes).opacity * parteA}}>
        sale antes
      </Texto>
      <Texto name="Se pone después" style={{left: 1380, top: 860, fontSize: 52, ...entra(frame, T.despues), opacity: entra(frame, T.despues).opacity * parteA}}>
        se pone después
      </Texto>

      {/* Parte B: Buenos Aires */}
      <Texto name="Buenos Aires" style={{left: 120, width: 760, top: 170, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#fff4d2', opacity: ap(frame, T.en)}}>
        Buenos Aires
      </Texto>
      <RelojDia name="Buenos Aires en diciembre" horas={14 + 29 / 60} progreso={avance(frame, T.catorce - 10, T.media + 6)} etiqueta="DICIEMBRE" texto="14 h 29 min" style={{left: 120, top: 280, opacity: ap(frame, T.en + 6)}} />
      <RelojDia name="Buenos Aires en junio" horas={9 + 50 / 60} progreso={avance(frame, T.corto, T.diez + 10)} etiqueta="JUNIO" texto="9 h 50 min" style={{left: 520, top: 280, opacity: ap(frame, T.corto - 6)}} />
      <Texto name="Más horas de sol" style={{left: 120, width: 760, top: 770, textAlign: 'center', fontSize: 44, color: '#d8d4ea', opacity: ap(frame, T.mas, T.cuanto)}}>
        {'+ horas de Sol calentando\n'}
        <span style={{opacity: ap(frame, T.noche)}}>− horas de noche para enfriarse</span>
      </Texto>

      {/* Parte C: Ushuaia, más lejos del ecuador */}
      <Texto name="Ushuaia" style={{left: 1000, width: 760, top: 170, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#fff4d2', opacity: ap(frame, T.ushuaia - 6)}}>
        Ushuaia
      </Texto>
      <Texto name="Más extremo" style={{left: 1000, width: 690, top: 770, textAlign: 'center', fontSize: 44, color: '#d8d4ea', opacity: ap(frame, T.extremo)}}>
        más lejos del ecuador: más extremo
      </Texto>
      <RelojDia name="Ushuaia en diciembre" horas={17 + 20 / 60} progreso={avance(frame, T.diecisiete - 10, T.diecisiete + 26)} etiqueta="DICIEMBRE" texto="17 h 20 min" style={{left: 1000, top: 280, opacity: ap(frame, T.ushuaia)}} />
      <RelojDia name="Ushuaia en junio" horas={7 + 12 / 60} progreso={avance(frame, T.junio, T.siete + 10)} etiqueta="JUNIO" texto="7 h 12 min" style={{left: 1400, top: 280, opacity: ap(frame, T.junio - 6)}} />
      <Ajo name="Ajo con sueño" expresion={frame < T.junio ? 'sorprendido' : 'pensativo'} pose="reposo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear animado style={estiloAjo} />
      <GorroDormir name="Gorro de dormir" color="#7b61ff" voltear style={estiloAjo} />
      <Texto name="¡Todavía de día!" style={{left: 1380, top: 1000, fontSize: 36, color: '#f4c430', opacity: ap(frame, T.diecisiete + 10, T.junio)}}>
        ¡y todavía es de día!
      </Texto>
      <Audio name="Narración escena 7" src={vozEscena(7)} from={12} />
    </>
  );
};

export const Escena07 = Interactive.create({
  Component: E07Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
