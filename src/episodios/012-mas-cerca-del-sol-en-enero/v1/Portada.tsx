import {AbsoluteFill, Interactive} from 'remotion';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Estrellas} from '../../../comun/espacio/Estrellas';
import {Sol} from '../../../comun/espacio/Sol';
import '../../../comun/fuentes';
import {centrar} from './animar';
import {TierraEje} from './objetos/Objetos';

// Portada del 012 (1280 × 720). Va con el título "2 de enero: más cerca del Sol… ¿y hace frío?".
// La Tierra torcida, con la mitad norte nevada y la sur en verano, y el Sol arriba a la izquierda. Ajo la mira con
// su lupa y contesta "¿DISTANCIA? NO" (lo que decide es la inclinación). El texto no repite el título. Abajo a la
// derecha queda libre, donde YouTube pone la duración.
const SOL = {x: 40, y: 60};
const TIERRA = {x: 410, y: 440};
const luz = (Math.atan2(SOL.y - TIERRA.y, SOL.x - TIERRA.x) * 180) / Math.PI;
const estiloAjo = {left: 800, top: 214, scale: 0.92, transformOrigin: '0 0'};

export const Portada012v1 = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 8% 10%, #5a3a1e, #2b3160 38%, #0b0d17 78%)', overflow: 'hidden'}}>
    <Estrellas name="Estrellas" cantidad={70} semilla={12} />
    <Sol name="Sol" color="#f4c430" halo="#ffb347" style={centrar(SOL.x, SOL.y, 300, 300, 1.55)} />
    <TierraEje
      name="Tierra torcida"
      eje={23.4}
      luz={luz}
      noche={0.2}
      tinteNorte={1}
      tinteSur={1}
      ejeVisible={1}
      brilloEje={0}
      longitud={-70}
      style={centrar(TIERRA.x, TIERRA.y, 400, 400, 1.22)}
    />
    <Interactive.Div
      name="Globo ¿DISTANCIA? NO"
      style={{position: 'absolute', left: 640, top: 26, padding: '10px 34px 6px', borderRadius: 44, backgroundColor: '#fff4d2', fontFamily: 'Fredoka', fontWeight: 700, lineHeight: 1, color: '#0b0d17', textAlign: 'center', rotate: '3deg', boxShadow: '0 0 50px #fff4d244'}}
    >
      <div style={{fontSize: 92}}>¿DISTANCIA?</div>
      <div style={{fontSize: 150, color: '#e63946', marginTop: -6}}>NO</div>
    </Interactive.Div>
    <Interactive.Svg name="Punta del globo" width={1280} height={720} viewBox="0 0 1280 720" style={{position: 'absolute', left: 0, top: 0}}>
      <path d="M 960 300 L 1000 372 L 1040 296 Z" fill="#fff4d2" />
    </Interactive.Svg>
    <Ajo name="Ajo con la lupa" expresion="guino" pose="lupa" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear animado={false} style={estiloAjo} />
  </AbsoluteFill>
);
