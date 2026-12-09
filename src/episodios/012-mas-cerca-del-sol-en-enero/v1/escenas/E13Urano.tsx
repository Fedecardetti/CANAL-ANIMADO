import {Audio} from '@remotion/media';
import {Interactive, interpolate, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Planeta} from '../../../../comun/espacio/Planeta';
import {Sol} from '../../../../comun/espacio/Sol';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {ap, avance, centrar, entra} from '../animar';
import {Despertador, GorroDormir, LadoNoche} from '../objetos/Objetos';
import {atras, enOrbita, haciaElSol} from '../orbita';
import {cueDe, vozEscena} from '../tiempos';

// Escena 13 · Un planeta acostado: Urano, con el eje inclinado 97,8° (NASA), da una vuelta al Sol en 84 años;
// durante casi un cuarto de ese tiempo el Sol le da de frente a un polo y la otra mitad pasa 21 años de noche.
const c = cueDe(13);
const T = {
  manda: c('manda'),
  urano: c('Urano'),
  eje: c('eje'),
  noventa: c('noventa'),
  gira: c('gira'),
  acostado: c('acostado'),
  una: c('Una'),
  ochenta: c('ochenta'),
  anos: c('años'),
  y: c('Y', 3),
  sol2: c('Sol', 2),
  polos: c('polos'),
  mitad: c('mitad'),
  invierno: c('invierno'),
  veintiun: c('veintiún'),
  imagina: c('Imagina'),
  ver: c('ver', 2),
};
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const INCLINACION = 97.8;
const ORBITA = {cx: 960, cy: 560, rx: 650, ry: 220};
const SOL = {x: ORBITA.cx, y: ORBITA.cy};
const CELESTE = '#9fdbe0';

// Urano con su eje (lienzo de 400 × 400 de Planeta, radio 150), girado `inclinacion` grados.
const UranoConEje: React.FC<{name: string; luz: number; noche: number; giro: number; style: React.CSSProperties}> = ({name, luz, noche, giro, style}) => (
  <Interactive.Div name={name} style={{position: 'absolute', width: 400, height: 400, ...style}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 400, height: 400, transform: `rotate(${INCLINACION}deg)`}}>
      <Planeta name="Urano" color={CELESTE} colorBandas="#c3eef0" bandas mancha={false} anillos={false} colorAnillos="#c3eef0" bruma style={{left: 0, top: 0}} />
      <svg width={400} height={400} viewBox="0 0 400 400" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <line x1={200} y1={-20} x2={200} y2={420} stroke="#fff4d2" strokeWidth={8} strokeLinecap="round" />
        {/* Flecha de giro alrededor del eje */}
        <ellipse cx={200} cy={110} rx={120} ry={30} fill="none" stroke="#f4c430" strokeWidth={6} strokeDasharray="30 18" strokeDashoffset={-giro} />
      </svg>
    </div>
    <LadoNoche name="Noche de Urano" radio={150} luz={luz} opacidad={noche} style={{left: 0, top: 0}} />
  </Interactive.Div>
);

const E13Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const parteA = ap(frame, 0, T.una - 4, 12);
  const parteB = ap(frame, T.una - 4, undefined, 12);
  // Parte B: una vuelta rápida (84 años) y se queda a la izquierda, con un polo hacia el Sol.
  const angulo = 180 + 360 * avance(frame, T.una, T.anos + 20);
  const p = enOrbita(ORBITA, angulo);
  const anios = Math.round(84 * avance(frame, T.una, T.anos + 20));
  const urano = (
    <UranoConEje name="Urano en su órbita" luz={haciaElSol(SOL, p)} noche={0.9} giro={frame * 2} style={{...centrar(p.x, p.y, 400, 400, 0.6), opacity: parteB}} />
  );
  const detras = atras(ORBITA, p);
  const estiloAjo = {...centrar(170, 860, 360, 520, 0.6), opacity: ap(frame, T.imagina - 10)};
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={170} semilla={131} />
      <Texto name="Cuánto manda la inclinación" style={{left: 0, right: 0, top: 40, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#fff4d2', opacity: ap(frame, T.manda - 10, T.una - 4)}}>
        {'Para ver cuánto manda la inclinación: '}
        <span style={{color: CELESTE, opacity: ap(frame, T.urano)}}>Urano</span>
      </Texto>

      {/* Parte A: Urano grande, acostado */}
      <UranoConEje name="Urano grande" luz={0} noche={0} giro={Math.max(0, frame - T.gira) * 3} style={{...centrar(900, 600, 400, 400, 1.35), opacity: parteA * ap(frame, T.urano - 6)}} />
      <Texto name="97,8°" style={{left: 1380, top: 300, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 130, color: '#f4c430', ...entra(frame, T.noventa), opacity: entra(frame, T.noventa).opacity * parteA}}>
        97,8°
      </Texto>
      <Texto name="Gira acostado" style={{left: 1380, top: 480, width: 480, fontSize: 52, opacity: parteA * ap(frame, T.acostado - 10)}}>
        {'gira casi acostado\n(la Tierra: 23,4°)'}
      </Texto>

      {/* Parte B: la órbita */}
      <Interactive.Svg name="Órbita de Urano" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: parteB}}>
        <ellipse cx={ORBITA.cx} cy={ORBITA.cy} rx={ORBITA.rx} ry={ORBITA.ry} fill="none" stroke="#fff4d2" strokeOpacity={0.35} strokeWidth={4} strokeDasharray="6 14" />
      </Interactive.Svg>
      {detras ? urano : null}
      <Sol name="Sol" color="#f4c430" halo="#ffb347" style={{...centrar(SOL.x, SOL.y, 300, 300, 0.55), opacity: parteB}} />
      {detras ? null : urano}
      <Texto name="Una vuelta: 84 años" style={{left: 0, right: 0, top: 60, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 80, color: '#fff4d2', opacity: parteB * ap(frame, T.una, T.y)}}>
        {`una vuelta al Sol: ${anios} años`}
      </Texto>
      <Texto name="Un polo de frente al Sol" style={{left: 0, right: 0, top: 60, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#f4c430', opacity: parteB * ap(frame, T.sol2 - 10, T.mitad - 6)}}>
        el Sol le da de frente a un polo
      </Texto>
      <Texto name="21 años de noche" style={{left: 0, right: 0, top: 60, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#d8d4ea', opacity: parteB * ap(frame, T.mitad - 6)}}>
        {'la otra mitad, de noche'}
        <span style={{color: '#f4c430', opacity: ap(frame, T.veintiun - 4)}}>{' · 21 años'}</span>
      </Texto>
      <Ajo name="Ajo esperando el Sol" expresion={frame < T.ver ? 'pensativo' : 'sorprendido'} pose="reposo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={estiloAjo} />
      <GorroDormir name="Gorro de dormir" color="#7b61ff" voltear={false} style={estiloAjo} />
      <Despertador name="Despertador" color="#e63946" style={{left: 300, top: 900, scale: 0.7, transformOrigin: '0 0', rotate: `${interpolate(frame % 8, [0, 4, 8], [-6, 6, -6], fijo) * ap(frame, T.ver)}deg`, opacity: ap(frame, T.imagina)}} />
      <Audio name="Narración escena 13" src={vozEscena(13)} from={12} />
    </>
  );
};

export const Escena13 = Interactive.create({
  Component: E13Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
