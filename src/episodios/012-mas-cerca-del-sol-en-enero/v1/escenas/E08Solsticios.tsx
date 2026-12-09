import {Audio} from '@remotion/media';
import {Interactive, useCurrentFrame} from 'remotion';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Sol} from '../../../../comun/espacio/Sol';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {Calendario} from '../../../../comun/objetos/Instrumentos';
import {ap, centrar, entra} from '../animar';
import {TierraEje} from '../objetos/Objetos';
import {enOrbita, haciaElSol} from '../orbita';
import {cueDe, vozEscena} from '../tiempos';

// Escena 8 · Solsticios y equinoccios: la órbita con la Tierra en sus cuatro puntos (el eje siempre igual)
// y, al final, el 21 de diciembre partido en dos: empieza el verano en el sur y el invierno en el norte.
const c = cueDe(8);
const T = {
  esos: c('Esos'),
  alrededor: c('Alrededor'),
  solsticio: c('solsticio'),
  dia: c('día'),
  corto: c('corto'),
  junio: c('junio'),
  reves: c('revés'),
  mitad: c('mitad'),
  marzo: c('marzo'),
  septiembre: c('septiembre'),
  equinoccios: c('equinoccios'),
  ninguna: c('ninguna'),
  dia2: c('día', 2),
  por: c('Por'),
  verano: c('verano'),
  invierno: c('invierno'),
};
const ORBITA = {cx: 960, cy: 540, rx: 620, ry: 250};
const SOL = {x: ORBITA.cx, y: ORBITA.cy};
const PUNTOS = [
  {nombre: 'Diciembre', angulo: 180, desde: T.alrededor, titulo: 'Solsticio', fecha: '21 dic', etiqueta: {left: 40, top: 300}},
  {nombre: 'Junio', angulo: 0, desde: T.junio, titulo: 'Solsticio', fecha: '21 jun', etiqueta: {left: 1420, top: 300}},
  {nombre: 'Marzo', angulo: 90, desde: T.marzo, titulo: 'Equinoccio', fecha: 'marzo', etiqueta: {left: 1160, top: 760}},
  {nombre: 'Septiembre', angulo: 270, desde: T.septiembre, titulo: 'Equinoccio', fecha: 'septiembre', etiqueta: {left: 1160, top: 200}},
];

const E08Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const orbita = ap(frame, 0, T.por + 6, 12);
  const final = ap(frame, T.por, undefined, 12);
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={130} semilla={88} />
      <Interactive.Svg name="Órbita" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: orbita}}>
        <ellipse cx={ORBITA.cx} cy={ORBITA.cy} rx={ORBITA.rx} ry={ORBITA.ry} fill="none" stroke="#fff4d2" strokeOpacity={0.35} strokeWidth={4} strokeDasharray="6 14" />
      </Interactive.Svg>
      {/* La de atrás (septiembre) va antes que el Sol */}
      {[PUNTOS[3]].map((p) => {
        const pos = enOrbita(ORBITA, p.angulo);
        return (
          <TierraEje key={p.nombre} name={`Tierra en ${p.nombre}`} eje={-23.4} luz={haciaElSol(SOL, pos)} noche={0.9} tinteNorte={0} tinteSur={0} ejeVisible={1} brilloEje={0} longitud={-60 - frame * 0.5} style={{...centrar(pos.x, pos.y, 400, 400, 0.27), ...entra(frame, p.desde, undefined, 0.27), opacity: entra(frame, p.desde).opacity * orbita}} />
        );
      })}
      <Sol name="Sol" color="#f4c430" halo="#ffb347" style={{...centrar(SOL.x, SOL.y, 300, 300, 0.7), opacity: orbita}} />
      {PUNTOS.slice(0, 3).map((p) => {
        const pos = enOrbita(ORBITA, p.angulo);
        return (
          <TierraEje key={p.nombre} name={`Tierra en ${p.nombre}`} eje={-23.4} luz={haciaElSol(SOL, pos)} noche={0.9} tinteNorte={0} tinteSur={0} ejeVisible={1} brilloEje={0} longitud={-60 - frame * 0.5} style={{...centrar(pos.x, pos.y, 400, 400, 0.27), ...entra(frame, p.desde, undefined, 0.27), opacity: entra(frame, p.desde).opacity * orbita}} />
        );
      })}
      {PUNTOS.map((p) => (
        <Texto key={`etiqueta-${p.nombre}`} name={`Etiqueta ${p.nombre}`} style={{...p.etiqueta, width: 460, textAlign: 'center', fontSize: 44, ...entra(frame, p.titulo === 'Solsticio' ? (p.angulo === 180 ? T.solsticio : T.junio) : T.equinoccios), opacity: entra(frame, p.titulo === 'Solsticio' ? (p.angulo === 180 ? T.solsticio : T.junio) : T.equinoccios).opacity * orbita}}>
          <span style={{fontFamily: 'Fredoka', fontWeight: 600, fontSize: 56, color: p.titulo === 'Solsticio' ? '#f4c430' : '#2a9d8f'}}>{p.titulo}</span>
          {`\n${p.fecha}`}
        </Texto>
      ))}
      <Texto name="Diciembre: sur largo, norte corto" style={{left: 40, top: 640, width: 460, textAlign: 'center', fontSize: 38, color: '#d8d4ea', opacity: ap(frame, T.dia, T.reves) * orbita}}>
        {'sur: el día más largo\n'}
        <span style={{opacity: ap(frame, T.corto)}}>norte: el más corto</span>
      </Texto>
      <Texto name="Junio: al revés" style={{left: 1420, top: 640, width: 460, textAlign: 'center', fontSize: 38, color: '#d8d4ea', opacity: ap(frame, T.reves - 4, T.mitad) * orbita}}>
        al revés
      </Texto>
      <Texto name="Equinoccio: día y noche iguales" style={{left: 0, right: 0, top: 960, textAlign: 'center', fontSize: 46, color: '#fff4d2', opacity: ap(frame, T.ninguna) * orbita}}>
        {'ninguna mitad mira más al Sol'}
        <span style={{color: '#2a9d8f', opacity: ap(frame, T.dia2)}}> · día y noche ≈ 12 h en toda la Tierra</span>
      </Texto>

      {/* Final: el mismo 21 de diciembre */}
      <Calendario name="21 de diciembre" dia={21} etiqueta="DIC" style={{...centrar(960, 330, 260, 300, 1), ...entra(frame, T.por), opacity: entra(frame, T.por).opacity * final}} />
      <Interactive.Div name="Empieza el verano" style={{position: 'absolute', left: 200, top: 560, width: 700, padding: '30px 20px', boxSizing: 'border-box', borderRadius: 34, backgroundColor: '#f4c43022', border: '6px solid #f4c430', textAlign: 'center', ...entra(frame, T.verano - 10)}}>
        <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 40, color: '#fff4d2'}}>en el sur</div>
        <div style={{fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#f4c430'}}>empieza el verano</div>
      </Interactive.Div>
      <Interactive.Div name="Empieza el invierno" style={{position: 'absolute', left: 1020, top: 560, width: 700, padding: '30px 20px', boxSizing: 'border-box', borderRadius: 34, backgroundColor: '#2a9d8f22', border: '6px solid #2a9d8f', textAlign: 'center', ...entra(frame, T.invierno - 10)}}>
        <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 40, color: '#fff4d2'}}>en el norte</div>
        <div style={{fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#9ff0e4'}}>empieza el invierno</div>
      </Interactive.Div>
      <Texto name="Esos días tienen nombre" style={{left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#fff4d2', opacity: ap(frame, T.esos, T.alrededor + 30)}}>
        Los días extremos tienen nombre
      </Texto>
      <Audio name="Narración escena 8" src={vozEscena(8)} from={12} />
    </>
  );
};

export const Escena08 = Interactive.create({
  Component: E08Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
