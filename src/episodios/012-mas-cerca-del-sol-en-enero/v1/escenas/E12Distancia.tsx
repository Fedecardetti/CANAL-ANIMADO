import {Audio} from '@remotion/media';
import {Interactive, useCurrentFrame} from 'remotion';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Sol} from '../../../../comun/espacio/Sol';
import {Barra} from '../../../../comun/graficos/Barra';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {ap, avance, centrar, entra, lineal} from '../animar';
import {TierraEje} from '../objetos/Objetos';
import {enOrbita, haciaElSol} from '../orbita';
import {cueDe, vozEscena} from '../tiempos';

// Escena 12 · ¿La distancia no hace nada? En enero llega ≈ 7 % más de luz (cuadrado inverso:
// (152,1 ÷ 147,1)² = 1,069) y la Tierra va ≈ 1 km/s más rápido (30,29 y 29,29 km/s, NASA): el verano del
// sur dura casi cinco días menos que su invierno.
const c = cueDe(12);
const T = {
  algo: c('Algo'),
  luz: c('luz'),
  cuadrado: c('cuadrado'),
  enero: c('enero'),
  siete: c('siete'),
  julio: c('julio'),
  y: c('Y'),
  rapido: c('rápido'),
  kilometro: c('kilómetro'),
  por: c('Por', 3),
  orbita: c('órbita'),
  resultado: c('Resultado'),
  verano: c('verano'),
  cinco: c('cinco'),
  invierno: c('invierno'),
  un: c('Un', 3),
  pero: c('pero'),
  corto: c('corto'),
};
// Órbita vista desde arriba: casi un círculo, con el Sol apenas corrido hacia enero (a la izquierda).
const ORBITA = {cx: 960, cy: 560, rx: 430, ry: 430};
const SOL = {x: ORBITA.cx - 0.0167 * 430, y: ORBITA.cy};

const E12Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const parteA = ap(frame, 0, T.y - 4, 12);
  const parteB = ap(frame, T.y - 4, T.resultado - 4, 12);
  const parteC = ap(frame, T.resultado, undefined, 12);
  const enero = enOrbita(ORBITA, 180);
  const julio = enOrbita(ORBITA, 0);
  // Parte B: una vuelta más rápida cerca del Sol de enero (exagerado para que se vea).
  const fase = 2 * Math.PI * lineal(frame, T.y, T.resultado - 10);
  const angulo = ((fase + 0.35 * Math.sin(fase)) * 180) / Math.PI;
  const tierra = enOrbita(ORBITA, angulo);
  const rapido = Math.cos((angulo * Math.PI) / 180) < 0;
  const haz = (destino: {x: number; y: number}, ancho: number, opacidad: number) => {
    const dx = destino.x - SOL.x;
    const dy = destino.y - SOL.y;
    const largo = Math.hypot(dx, dy);
    const nx = (-dy / largo) * ancho;
    const ny = (dx / largo) * ancho;
    return <polygon points={`${SOL.x},${SOL.y} ${destino.x + nx},${destino.y + ny} ${destino.x - nx},${destino.y - ny}`} fill="#f4c430" opacity={opacidad} />;
  };
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={120} semilla={121} />
      <Texto name="Algo hace" style={{left: 0, right: 0, top: 40, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#fff4d2', opacity: ap(frame, 0, T.luz)}}>
        {'¿La distancia no hace nada? '}
        <span style={{color: '#f4c430', opacity: ap(frame, T.algo)}}>Algo hace.</span>
      </Texto>
      <Interactive.Svg name="Órbita" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: 1 - parteC}}>
        <ellipse cx={ORBITA.cx} cy={ORBITA.cy} rx={ORBITA.rx} ry={ORBITA.ry} fill="none" stroke="#fff4d2" strokeOpacity={0.35} strokeWidth={4} strokeDasharray="6 14" />
        <g opacity={parteA}>
          <g opacity={ap(frame, T.enero - 6)}>{haz(enero, 64, 0.3)}</g>
          <g opacity={ap(frame, T.julio - 6)}>{haz(julio, 60, 0.18)}</g>
        </g>
        <path d={`M ${ORBITA.cx - 304} ${ORBITA.cy + 304} A 430 430 0 0 1 ${ORBITA.cx - 304} ${ORBITA.cy - 304}`} fill="none" stroke="#f4c430" strokeWidth={12} strokeLinecap="round" opacity={parteB * ap(frame, T.por)} />
      </Interactive.Svg>
      <Sol name="Sol" color="#f4c430" halo="#ffb347" style={{...centrar(SOL.x, SOL.y, 300, 300, 0.6), opacity: 1 - parteC}} />
      <TierraEje name="Tierra en enero" eje={-23.4} luz={0} noche={0.85} tinteNorte={0} tinteSur={0} ejeVisible={0} brilloEje={0} longitud={-60} style={{...centrar(enero.x, enero.y, 400, 400, 0.2), opacity: parteA}} />
      <TierraEje name="Tierra en julio" eje={-23.4} luz={180} noche={0.85} tinteNorte={0} tinteSur={0} ejeVisible={0} brilloEje={0} longitud={-60} style={{...centrar(julio.x, julio.y, 400, 400, 0.2), opacity: parteA * ap(frame, T.julio - 6)}} />
      <Texto name="Cuadrado de la distancia" style={{left: 0, right: 0, top: 40, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#fff4d2', opacity: ap(frame, T.cuadrado - 6, T.y - 4)}}>
        la luz se debilita con el cuadrado de la distancia
      </Texto>
      <Texto name="Enero +7 %" style={{left: 80, top: 640, width: 420, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 96, color: '#f4c430', ...entra(frame, T.siete), opacity: entra(frame, T.siete).opacity * parteA}}>
        {'+7 %'}
        <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 40, color: '#fff4d2'}}>de luz en enero</div>
      </Texto>
      <Texto name="Julio" style={{left: 1440, top: 640, width: 400, textAlign: 'center', fontSize: 44, color: '#d8d4ea', opacity: parteA * ap(frame, T.julio)}}>
        julio
      </Texto>

      {/* Parte B: más rápido cerca del Sol */}
      <TierraEje name="Tierra que recorre la órbita" eje={-23.4} luz={haciaElSol(SOL, tierra)} noche={0.85} tinteNorte={0} tinteSur={0} ejeVisible={0} brilloEje={0} longitud={-60 - frame} style={{...centrar(tierra.x, tierra.y, 400, 400, 0.2), opacity: parteB}} />
      <Texto name="Velocidad" style={{left: 0, right: 0, top: 40, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#fff4d2', opacity: parteB * ap(frame, T.rapido - 10)}}>
        {'cerca del Sol va más rápido: '}
        <span style={{color: '#f4c430', opacity: ap(frame, T.kilometro)}}>≈ 1 km/s más</span>
      </Texto>
      <Texto name="Velocidad en enero" style={{left: 60, top: 520, width: 380, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: rapido ? '#f4c430' : '#9aa3c7', opacity: parteB * ap(frame, T.rapido)}}>
        {'30,3 km/s'}
        <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 36, color: '#fff4d2'}}>enero</div>
      </Texto>
      <Texto name="Velocidad en julio" style={{left: 1480, top: 520, width: 380, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: rapido ? '#9aa3c7' : '#2a9d8f', opacity: parteB * ap(frame, T.rapido)}}>
        {'29,3 km/s'}
        <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 36, color: '#fff4d2'}}>julio</div>
      </Texto>
      <Texto name="Menos tiempo" style={{left: 0, right: 0, top: 980, textAlign: 'center', fontSize: 48, color: '#f4c430', opacity: parteB * ap(frame, T.por)}}>
        pasa menos tiempo en esta parte de la órbita
      </Texto>

      {/* Parte C: el verano del sur, un poco más corto */}
      <Texto name="Resultado" style={{left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#fff4d2', opacity: parteC}}>
        En el hemisferio sur
      </Texto>
      <Barra name="Verano del sur" etiqueta="verano" valor={frame >= T.cinco ? '≈ 5 días menos' : ''} progreso={0.947 * avance(frame, T.verano, T.verano + 30)} largo={1000} color="#f4c430" style={{left: 400, top: 380, opacity: parteC}} />
      <Barra name="Invierno del sur" etiqueta="invierno" valor="" progreso={avance(frame, T.invierno - 10, T.invierno + 20)} largo={1000} color="#2a9d8f" style={{left: 400, top: 540, opacity: parteC * ap(frame, T.invierno - 10)}} />
      <Texto name="Más luz pero más corto" style={{left: 0, right: 0, top: 760, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 68, color: '#f4c430', ...entra(frame, T.un), opacity: entra(frame, T.un).opacity * parteC}}>
        {'un poco más de luz… '}
        <span style={{color: '#fff4d2', opacity: ap(frame, T.pero)}}>pero más corto</span>
      </Texto>
      <Audio name="Narración escena 12" src={vozEscena(12)} from={12} />
    </>
  );
};

export const Escena12 = Interactive.create({
  Component: E12Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
