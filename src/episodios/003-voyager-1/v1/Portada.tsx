import {AbsoluteFill, Interactive, random} from 'remotion';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Estrellas} from '../../../comun/espacio/Estrellas';
import {Voyager} from '../../../comun/espacio/Voyager';
import {Auriculares, Radio} from '../../../comun/objetos/Accesorios';
import '../../../comun/fuentes';

// Portada del 003 (1280 × 720). Va con el título "¿Podemos perder la Voyager 1?".
// Ajo, con auriculares y su radio, manda un "¿HOLA?" a la Voyager, chiquita y lejísimos;
// la respuesta llega cortada en estática. El texto no repite el título.
const estiloAjo = {left: 40, top: 236, scale: 0.98, rotate: '-4deg', transformOrigin: '180px 500px'};

export const Portada003v1 = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 84% 26%, #2b3160, #0b0d17 66%)', overflow: 'hidden'}}>
    <Estrellas name="Estrellas" cantidad={90} semilla={5} />
    <Interactive.Svg name="Camino del mensaje" width={1280} height={720} viewBox="0 0 1280 720" style={{position: 'absolute', left: 0, top: 0}}>
      <line x1={318} y1={548} x2={1120} y2={118} stroke="#fff4d2" strokeOpacity={0.55} strokeWidth={7} strokeDasharray="2 20" strokeLinecap="round" />
      {/* Respuesta que no llega: un globo cortado en estática */}
      <g transform="translate(1120 262) scale(0.8)">
        <rect x={-86} y={-46} width={172} height={84} rx={32} fill="#2a9d8f" opacity={0.35} />
        {new Array(30).fill(true).map((_, i) => (
          <rect key={`ruido-${i}`} x={-80 + random(`px-${i}`) * 160} y={-40 + random(`py-${i}`) * 70} width={12} height={7} fill="#d8d4ea" opacity={0.85} />
        ))}
      </g>
    </Interactive.Svg>
    <Voyager name="Voyager lejana" colorAntena="#f2eee0" colorCuerpo="#c9cfe0" senal={0.5} disco camaraEncendida={false} style={{left: 1060, top: 34, scale: 0.42, transformOrigin: '0 0'}} />
    <Interactive.Div
      name="Globo ¿HOLA?"
      style={{position: 'absolute', left: 300, top: 70, padding: '4px 40px 14px', borderRadius: 44, backgroundColor: '#f4c430', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 150, lineHeight: 1.05, color: '#0b0d17', rotate: '-5deg', boxShadow: '0 0 60px #f4c43055'}}
    >
      ¿HOLA?
    </Interactive.Div>
    <Interactive.Svg name="Punta del globo" width={1280} height={720} viewBox="0 0 1280 720" style={{position: 'absolute', left: 0, top: 0}}>
      <path d="M 370 250 L 318 330 L 450 262 Z" fill="#f4c430" />
    </Interactive.Svg>
    <Ajo name="Ajo esperando" expresion="asustado" pose="reposo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado={false} style={estiloAjo} />
    <Radio name="Radio de Ajo" color="#2b3160" voltear={false} style={estiloAjo} />
    <Auriculares name="Auriculares de Ajo" color="#2a9d8f" voltear={false} style={estiloAjo} />
  </AbsoluteFill>
);
