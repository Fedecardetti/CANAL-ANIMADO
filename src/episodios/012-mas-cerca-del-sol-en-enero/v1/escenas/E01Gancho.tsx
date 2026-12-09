import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Sol} from '../../../../comun/espacio/Sol';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {Calendario} from '../../../../comun/objetos/Instrumentos';
import {ap, avance, centrar, entra} from '../animar';
import {IconoCopo, IconoSol, TierraEje} from '../objetos/Objetos';
import {atras, enOrbita, haciaElSol} from '../orbita';
import {cueDe, vozEscena} from '../tiempos';

// Escena 1 · Gancho. La Tierra llega al punto de su órbita más cercano al Sol, cae el calendario del
// 2 de enero y la cámara se acerca: la mitad de arriba en invierno y la de abajo en verano.
const c = cueDe(1);
const T = {
  tierra: c('Tierra'),
  cerca: c('cerca'),
  sol: c('Sol'),
  dos: c('dos'),
  y: c('Y'),
  medio: c('medio'),
  invierno: c('invierno'),
  porque: c('Por'),
};
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ORBITA = {cx: 960, cy: 470, rx: 660, ry: 250};
const SOL = {x: ORBITA.cx, y: ORBITA.cy};

const E01Inner: React.FC = () => {
  const frame = useCurrentFrame();
  // Parte A: la Tierra recorre la órbita hasta el punto de adelante (el más cercano).
  const angulo = 330 + 120 * avance(frame, 0, T.sol);
  const p = enOrbita(ORBITA, angulo);
  // Parte B: acercamiento a la Tierra.
  const zoom = avance(frame, T.y, T.medio + 20);
  const cx = interpolate(zoom, [0, 1], [p.x, 960]);
  const cy = interpolate(zoom, [0, 1], [p.y, 560]);
  const escala = interpolate(zoom, [0, 1], [0.22, 1.45]);
  const parteA = ap(frame, 0, T.y + 22, 12);
  const caida = interpolate(frame, [T.dos - 8, T.dos + 12], [-420, 560], {...fijo, easing: Easing.out(Easing.back(1.4))});
  const tinte = avance(frame, T.medio, T.invierno);
  const tierra = (
    <TierraEje
      name="Tierra"
      eje={-23.4}
      luz={haciaElSol(SOL, p)}
      noche={0.9 * (1 - zoom)}
      tinteNorte={tinte}
      tinteSur={tinte}
      ejeVisible={interpolate(zoom, [0.5, 1], [0, 0.85], fijo)}
      brilloEje={0}
      longitud={-60 - frame * 0.25}
      style={centrar(cx, cy, 400, 400, escala)}
    />
  );
  const detras = zoom === 0 && atras(ORBITA, p);
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={150} semilla={12} />
      <Interactive.Svg name="Órbita" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: parteA}}>
        <ellipse cx={ORBITA.cx} cy={ORBITA.cy} rx={ORBITA.rx} ry={ORBITA.ry} fill="none" stroke="#fff4d2" strokeOpacity={0.35} strokeWidth={4} strokeDasharray="6 14" />
      </Interactive.Svg>
      {detras ? tierra : null}
      <Sol name="Sol" color="#f4c430" halo="#ffb347" style={{...centrar(SOL.x, SOL.y, 300, 300, 1.1), opacity: parteA}} />
      {detras ? null : tierra}
      <Texto name="Lo más cerca del Sol" style={{left: 0, right: 0, top: 820, textAlign: 'center', fontSize: 52, opacity: ap(frame, T.cerca, T.y + 10)}}>
        lo más cerca del Sol en todo el año
      </Texto>
      <Calendario name="Calendario 2 de enero" dia={2} etiqueta="ENERO" style={{left: 1300, top: caida, opacity: parteA}} />
      {/* Parte B: invierno arriba, verano abajo */}
      <IconoCopo name="Copo" color="#d9f1ff" style={{left: 360, top: 250, ...entra(frame, T.invierno - 6)}} />
      <Texto name="Invierno" style={{left: 250, top: 380, width: 340, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#d9f1ff', ...entra(frame, T.invierno - 6)}}>
        INVIERNO
      </Texto>
      <IconoSol name="Solcito" color="#f4c430" style={{left: 360, top: 640, ...entra(frame, T.invierno)}} />
      <Texto name="Verano" style={{left: 250, top: 770, width: 340, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#f4c430', ...entra(frame, T.invierno)}}>
        VERANO
      </Texto>
      <Ajo
        name="Ajo con lupa"
        expresion="dudoso"
        pose="lupa"
        colorPiel="#f6a5c0"
        colorBranquias="#e05a8f"
        voltear={frame >= T.porque && Math.floor((frame - T.porque) / 14) % 2 === 0}
        animado
        style={{...centrar(1560, 700, 360, 520, 0.8), opacity: ap(frame, T.medio + 20)}}
      />
      <Texto name="¿Por qué?" style={{left: 1260, top: 180, width: 620, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 112, color: '#f4c430', ...entra(frame, T.porque)}}>
        ¿Por qué?
      </Texto>
      <Audio name="Narración escena 1" src={vozEscena(1)} from={12} />
    </>
  );
};

export const Escena01 = Interactive.create({
  Component: E01Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
