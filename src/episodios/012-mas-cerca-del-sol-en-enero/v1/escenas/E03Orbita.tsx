import {Audio} from '@remotion/media';
import {Interactive, interpolate, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Sol} from '../../../../comun/espacio/Sol';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {ap, avance, centrar, entra} from '../animar';
import {TierraEje} from '../objetos/Objetos';
import {cueDe, vozEscena} from '../tiempos';

// Escena 3 · Una órbita casi redonda (vista desde arriba). Primero exagerada, como en los libros;
// después se "desinfla" a su forma real (excentricidad 0,0167: el Sol queda a 7 px del centro).
const c = cueDe(3);
const T = {
  distancia: c('distancia'),
  orbita: c('órbita'),
  ovalada: c('ovalada'),
  enero: c('enero'),
  ciento: c('ciento'),
  julio: c('julio'),
  cincuenta: c('cincuenta'),
  cinco: c('Cinco', 2),
  tres: c('tres'),
  si: c('Si'),
  hoja: c('hoja'),
  distinguirla: c('distinguirla'),
};
const CX = 960;
const CY = 560;

const E03Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const real = avance(frame, T.si, T.distinguirla);
  const rx = interpolate(real, [0, 1], [560, 420]);
  const ry = interpolate(real, [0, 1], [380, 419.9]);
  const foco = interpolate(real, [0, 1], [Math.sqrt(560 ** 2 - 380 ** 2), 0.0167 * 420]);
  const sol = {x: CX - foco, y: CY};
  const peri = {x: CX - rx, y: CY};
  const afe = {x: CX + rx, y: CY};
  const dibujo = avance(frame, T.orbita, T.orbita + 50);
  const largo = 2 * Math.PI * Math.sqrt((rx ** 2 + ry ** 2) / 2);
  const papel = ap(frame, T.si, undefined, 14);
  const tinta = papel > 0.5 ? '#2b3160' : '#fff4d2';
  const fichas = ap(frame, T.enero - 6, T.si, 10);
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={120} semilla={33} />
      <Interactive.Div name="Hoja de papel" style={{position: 'absolute', left: 470, top: 70, width: 980, height: 980, borderRadius: 18, backgroundColor: '#fff4d2', rotate: '-2deg', opacity: papel, boxShadow: '0 20px 60px #00000080'}} />
      <Texto name="La distancia" style={{left: 0, right: 0, top: 40, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 80, color: '#f4c430', opacity: ap(frame, T.distancia - 20, T.orbita + 40)}}>
        Primero, la distancia
      </Texto>
      <Interactive.Svg name="Órbita" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <ellipse
          cx={CX}
          cy={CY}
          rx={rx}
          ry={ry}
          fill="none"
          stroke={tinta}
          strokeOpacity={papel > 0.5 ? 0.9 : 0.6}
          strokeWidth={6}
          strokeDasharray={`${largo * dibujo} ${largo}`}
        />
        <line x1={peri.x} y1={CY} x2={afe.x} y2={CY} stroke={tinta} strokeOpacity={0.35 * ap(frame, T.enero)} strokeWidth={3} strokeDasharray="8 10" />
      </Interactive.Svg>
      <Texto name="Exagerada" style={{left: 0, right: 0, top: 990, textAlign: 'center', fontSize: 40, color: '#d8d4ea', opacity: ap(frame, T.ovalada, T.si)}}>
        (exagerada, como en los libros)
      </Texto>
      <Sol name="Sol" color="#f4c430" halo="#ffb347" style={{...centrar(sol.x, sol.y, 300, 300, 0.55), opacity: ap(frame, 0)}} />
      <TierraEje name="Tierra en enero" eje={-23.4} luz={0} noche={0.85} tinteNorte={0} tinteSur={0} ejeVisible={0} brilloEje={0} longitud={-60} style={{...centrar(peri.x, peri.y, 400, 400, 0.16), opacity: ap(frame, T.enero - 6)}} />
      <TierraEje name="Tierra en julio" eje={-23.4} luz={180} noche={0.85} tinteNorte={0} tinteSur={0} ejeVisible={0} brilloEje={0} longitud={-60} style={{...centrar(afe.x, afe.y, 400, 400, 0.16), opacity: ap(frame, T.julio - 10)}} />
      <Texto name="Ficha 2 de enero" style={{left: 10, top: 880, width: 620, textAlign: 'center', fontSize: 48, ...entra(frame, T.enero), opacity: entra(frame, T.enero).opacity * fichas}}>
        {'2 de enero\n'}
        <span style={{fontFamily: 'Fredoka', fontWeight: 600, fontSize: 56, color: '#f4c430'}}>{frame >= T.ciento ? '147,1 millones de km' : ' '}</span>
      </Texto>
      <Texto name="Ficha 5 de julio" style={{left: 1290, top: 880, width: 620, textAlign: 'center', fontSize: 48, ...entra(frame, T.julio), opacity: entra(frame, T.julio).opacity * fichas}}>
        {'5 de julio\n'}
        <span style={{fontFamily: 'Fredoka', fontWeight: 600, fontSize: 56, color: '#2a9d8f'}}>{frame >= T.cincuenta ? '152,1 millones de km' : ' '}</span>
      </Texto>
      <Texto name="5 millones de km" style={{left: 0, right: 0, top: 160, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#fff4d2', opacity: ap(frame, T.cinco, T.si)}}>
        5 millones de km de diferencia
      </Texto>
      <Texto name="3 %" style={{left: 0, right: 0, top: 250, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 150, color: '#f4c430', ...entra(frame, T.tres), opacity: entra(frame, T.tres).opacity * ap(frame, 0, T.si + 10)}}>
        ≈ 3 %
      </Texto>
      <Texto name="¿Círculo?" style={{left: 1460, top: 120, width: 420, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#f4c430', ...entra(frame, T.hoja)}}>
        {'la real:\ncasi un círculo'}
      </Texto>
      <Ajo name="Ajo encogido de hombros" expresion="dudoso" pose="hombros" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear animado style={{...centrar(1640, 760, 360, 520, 0.85), opacity: ap(frame, T.distinguirla - 10)}} />
      <Audio name="Narración escena 3" src={vozEscena(3)} from={12} />
    </>
  );
};

export const Escena03 = Interactive.create({
  Component: E03Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
