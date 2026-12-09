import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Sol} from '../../../../comun/espacio/Sol';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {ap, avance, centrar, entra} from '../animar';
import {TierraEje} from '../objetos/Objetos';
import {atras, enOrbita, haciaElSol} from '../orbita';
import {cueDe, vozEscena} from '../tiempos';

// Escena 5 · La Tierra está torcida. Primero la Tierra grande con su eje (23,4°) y Ajo que intenta
// enderezarlo; después la órbita: el eje apunta siempre al mismo lado, así que en diciembre el sur mira
// al Sol y en junio el norte.
const c = cueDe(5);
const T = {
  inclinacion: c('inclinación'),
  eje: c('eje'),
  linea: c('línea'),
  gira: c('gira'),
  no: c('no'),
  derecho: c('derecho'),
  inclinado: c('inclinado'),
  veintitres: c('veintitrés'),
  apunta: c('apunta'),
  sol: c('Sol'),
  hemisferio: c('hemisferio'),
  sur: c('sur'),
  seis: c('seis'),
  orbita2: c('órbita', 2),
  norte: c('norte'),
};
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ORBITA = {cx: 960, cy: 560, rx: 640, ry: 230};
const SOL = {x: ORBITA.cx, y: ORBITA.cy};
const EJE = -23.4;

const E05Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const parteA = ap(frame, 0, T.apunta - 2, 12);
  const parteB = ap(frame, T.apunta - 8, undefined, 12);
  // Parte A: se inclina, Ajo empuja y vuelve a su lugar.
  const empuje = interpolate(frame, [T.no, T.no + 14, T.derecho + 10, T.inclinado], [0, 5, 5, 0], fijo);
  const ejeA = interpolate(frame, [T.inclinacion, T.inclinacion + 20], [0, EJE], {...fijo, easing: Easing.out(Easing.back(2))}) + empuje;
  // Parte B: una vuelta entera y después de diciembre (izquierda) a junio (derecha) pasando por adelante.
  const vuelta = 180 + 360 * avance(frame, T.apunta, T.sol + 10);
  const cruce = avance(frame, T.seis, T.orbita2 + 10);
  const angulo = frame < T.seis ? vuelta : 180 - 180 * cruce;
  const p = enOrbita(ORBITA, angulo);
  const tierraOrbita = (
    <TierraEje
      name="Tierra en la órbita"
      eje={EJE}
      luz={haciaElSol(SOL, p)}
      noche={0.9}
      tinteNorte={0}
      tinteSur={0}
      ejeVisible={1}
      brilloEje={0}
      longitud={-60 - frame}
      style={{...centrar(p.x, p.y, 400, 400, 0.36), opacity: parteB}}
    />
  );
  const detras = atras(ORBITA, p);
  // Transportador: arco entre la vertical y el eje.
  const r = 300;
  const a = (EJE * Math.PI) / 180;
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={140} semilla={55} />

      {/* Parte A */}
      <TierraEje
        name="Tierra grande"
        eje={ejeA}
        luz={180}
        noche={0}
        tinteNorte={0}
        tinteSur={0}
        ejeVisible={ap(frame, T.eje - 4)}
        brilloEje={interpolate(frame, [T.linea, T.linea + 10, T.gira, T.gira + 10], [0, 1, 1, 0], fijo)}
        longitud={-60 - Math.max(0, frame - T.gira) * 0.8}
        style={{...centrar(860, 580, 400, 400, 1.15), opacity: parteA}}
      />
      <Interactive.Svg name="Transportador" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, T.inclinado, T.apunta - 2)}}>
        <line x1={860} y1={580} x2={860} y2={580 - r - 60} stroke="#fff4d2" strokeOpacity={0.6} strokeWidth={5} strokeDasharray="12 10" />
        <path d={`M 860 ${580 - r} A ${r} ${r} 0 0 0 ${860 + r * Math.sin(a)} ${580 - r * Math.cos(a)}`} fill="none" stroke="#f4c430" strokeWidth={8} />
      </Interactive.Svg>
      <Texto name="Eje" style={{left: 1020, top: 160, fontSize: 52, color: '#f4c430', opacity: ap(frame, T.linea, T.inclinado)}}>
        {'eje: la línea imaginaria\nalrededor de la que gira'}
      </Texto>
      <Texto name="23,4°" style={{left: 290, top: 150, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 110, color: '#f4c430', ...entra(frame, T.veintitres), opacity: entra(frame, T.veintitres).opacity * parteA}}>
        23,4°
      </Texto>
      <Ajo
        name="Ajo empujando el eje"
        expresion={frame < T.derecho ? 'pensativo' : 'asustado'}
        pose={frame >= T.no && frame < T.inclinado + 20 ? 'brazosArriba' : 'reposo'}
        colorPiel="#f6a5c0"
        colorBranquias="#e05a8f"
        voltear
        animado
        style={{...centrar(1420 - empuje * 6, 700, 360, 520, 0.9), opacity: ap(frame, T.eje) * parteA}}
      />

      {/* Parte B: la órbita */}
      <Interactive.Svg name="Órbita" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: parteB}}>
        <ellipse cx={ORBITA.cx} cy={ORBITA.cy} rx={ORBITA.rx} ry={ORBITA.ry} fill="none" stroke="#fff4d2" strokeOpacity={0.35} strokeWidth={4} strokeDasharray="6 14" />
      </Interactive.Svg>
      {detras ? tierraOrbita : null}
      <Sol name="Sol" color="#f4c430" halo="#ffb347" style={{...centrar(SOL.x, SOL.y, 300, 300, 0.75), opacity: parteB}} />
      {detras ? null : tierraOrbita}
      <Texto name="Siempre hacia el mismo lado" style={{left: 0, right: 0, top: 60, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#fff4d2', opacity: ap(frame, T.apunta + 10, T.hemisferio - 10)}}>
        El eje apunta siempre hacia el mismo lado
      </Texto>
      <Texto name="Diciembre: verano en el sur" style={{left: 90, top: 760, width: 560, textAlign: 'center', fontSize: 50, ...entra(frame, T.sur)}}>
        {'DICIEMBRE\n'}
        <span style={{color: '#f4c430'}}>el sur mira al Sol: verano en el sur</span>
      </Texto>
      <Texto name="Junio: verano en el norte" style={{left: 1290, top: 760, width: 560, textAlign: 'center', fontSize: 50, ...entra(frame, T.norte)}}>
        {'JUNIO\n'}
        <span style={{color: '#f4c430'}}>el norte mira al Sol: verano en el norte</span>
      </Texto>
      <Audio name="Narración escena 5" src={vozEscena(5)} from={12} />
    </>
  );
};

export const Escena05 = Interactive.create({
  Component: E05Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
