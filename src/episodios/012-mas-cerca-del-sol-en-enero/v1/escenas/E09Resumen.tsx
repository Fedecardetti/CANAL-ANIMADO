import {Audio} from '@remotion/media';
import {Interactive, useCurrentFrame} from 'remotion';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Ficha} from '../../../../comun/graficos/Ficha';
import {Texto} from '../../../../comun/graficos/Texto';
import {ap, avance, entra} from '../animar';
import {RelojDia, SolAltura} from '../objetos/Objetos';
import {cueDe, vozEscena} from '../tiempos';

// Escena 9 · Lo que decide de verdad: verano = luz derecha + días largos; invierno = luz de costado + días
// cortos. Después, el mismo 21 de diciembre en Buenos Aires (79°, 14 h 29 min) y en Madrid (26°, 9 h 17 min).
const c = cueDe(9);
const T = {
  verano: c('verano'),
  es: c('Es', 2),
  derecha: c('derecha'),
  horas: c('horas'),
  invierno: c('invierno'),
  costado: c('costado'),
  cortos: c('cortos'),
  por: c('Por'),
  buenos: c('Buenos'),
  vertical: c('vertical'),
  madrid: c('Madrid'),
  veintiseis: c('veintiséis'),
  dia: c('día'),
  nueve: c('nueve'),
};

const E09Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const parteA = ap(frame, 0, T.por - 4, 12);
  const subida = (desde: number) => 79 * avance(frame, desde, desde + 30);
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Texto name="No es estar más cerca" style={{left: 0, right: 0, top: 120, textAlign: 'center', fontSize: 60, color: '#d8d4ea', opacity: ap(frame, T.verano, T.por - 4)}}>
        <span style={{textDecoration: frame >= T.es ? 'line-through' : 'none', textDecorationColor: '#e63946', textDecorationThickness: 8}}>verano = estar más cerca del Sol</span>
      </Texto>
      <Ficha name="Ficha verano" etiqueta="Verano" titulo="luz derecha + días largos" color="#f4c430" style={{left: 0, right: 0, top: 330, margin: '0 auto', width: 'fit-content', ...entra(frame, T.es), opacity: entra(frame, T.es).opacity * parteA}} />
      <Ficha name="Ficha invierno" etiqueta="Invierno" titulo="luz de costado + días cortos" color="#2a9d8f" style={{left: 0, right: 0, top: 680, margin: '0 auto', width: 'fit-content', ...entra(frame, T.invierno), opacity: entra(frame, T.invierno).opacity * parteA}} />

      {/* El mismo 21 de diciembre en dos ciudades */}
      <Texto name="21 de diciembre" style={{left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#fff4d2', opacity: ap(frame, T.por)}}>
        El mismo día, al mediodía
      </Texto>
      <Texto name="Buenos Aires" style={{left: 60, width: 860, top: 180, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 60, color: '#f4c430', opacity: ap(frame, T.buenos - 6)}}>
        Buenos Aires
      </Texto>
      <SolAltura name="Sol de Buenos Aires" altura={subida(T.buenos)} etiqueta="79°" colorCielo="#f4a259" style={{left: 60, top: 300, scale: 0.9, transformOrigin: '0 0', opacity: ap(frame, T.buenos - 6)}} />
      <RelojDia name="Día en Buenos Aires" horas={14 + 29 / 60} progreso={avance(frame, T.buenos + 10, T.buenos + 50)} etiqueta="DÍA" texto="14 h 29 min" style={{left: 600, top: 290, scale: 0.8, transformOrigin: '0 0', opacity: ap(frame, T.buenos)}} />
      <Texto name="Casi vertical" style={{left: 60, width: 860, top: 700, textAlign: 'center', fontSize: 50, ...entra(frame, T.vertical - 10)}}>
        cae casi vertical
      </Texto>
      <Texto name="Madrid" style={{left: 1000, width: 860, top: 180, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 60, color: '#2a9d8f', opacity: ap(frame, T.madrid - 6)}}>
        Madrid
      </Texto>
      <SolAltura name="Sol de Madrid" altura={26 * avance(frame, T.madrid, T.veintiseis + 10)} etiqueta="26°" colorCielo="#5b6b8c" style={{left: 1000, top: 300, scale: 0.9, transformOrigin: '0 0', opacity: ap(frame, T.madrid - 6)}} />
      <RelojDia name="Día en Madrid" horas={9 + 17 / 60} progreso={avance(frame, T.dia, T.nueve + 10)} etiqueta="DÍA" texto="9 h 17 min" style={{left: 1540, top: 290, scale: 0.8, transformOrigin: '0 0', opacity: ap(frame, T.dia - 6)}} />
      <Texto name="Apenas 26 grados" style={{left: 1000, width: 860, top: 700, textAlign: 'center', fontSize: 50, ...entra(frame, T.veintiseis)}}>
        {'apenas 26° '}
        <span style={{opacity: ap(frame, T.nueve)}}>y poco más de 9 h de día</span>
      </Texto>
      <Interactive.Div name="Separador" style={{position: 'absolute', left: 958, top: 190, width: 4, height: 600, borderRadius: 2, backgroundColor: '#fff4d2', opacity: 0.2 * ap(frame, T.madrid - 6)}} />
      <Audio name="Narración escena 9" src={vozEscena(9)} from={12} />
    </>
  );
};

export const Escena09 = Interactive.create({
  Component: E09Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
