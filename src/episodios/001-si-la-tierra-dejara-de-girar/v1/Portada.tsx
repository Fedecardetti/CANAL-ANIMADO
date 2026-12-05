import {AbsoluteFill, Interactive} from 'remotion';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Tierra} from '../../../comun/espacio/Tierra';
import '../../../comun/fuentes';

export const Portada001v1 = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 72% 48%, #2b3160, #0b0d17 72%)', overflow: 'hidden'}}>
    <Interactive.Div name="Texto de portada" style={{position: 'absolute', left: 64, top: 66, fontFamily: 'Fredoka', fontSize: 126, fontWeight: 700, lineHeight: 0.98, color: '#fff4d2', width: 660}}>
      ¡TODO<br />SIGUE!
    </Interactive.Div>
    <Tierra name="Tierra detenida" longitud={-55} inclinacion={12} colorOceano="#3159b8" colorTierra="#45b07a" ecuador={false} sombra style={{left: 710, top: 160, scale: 1.15, transformOrigin: '0 0'}} />
    <Interactive.Svg name="Flecha de la inercia" width={600} height={260} viewBox="0 0 600 260" style={{position: 'absolute', left: 590, top: 400}}>
      <path d="M 35 90 C 180 205 430 195 535 70" fill="none" stroke="#f4c430" strokeWidth={28} strokeLinecap="round" />
      <path d="M 445 65 L 550 45 L 550 145" fill="none" stroke="#f4c430" strokeWidth={28} strokeLinecap="round" strokeLinejoin="round" />
    </Interactive.Svg>
    <Ajo name="Ajo sorprendido" expresion="sorprendido" pose="brazosArriba" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado={false} style={{left: 252, top: 292, scale: 0.86, rotate: '-12deg', transformOrigin: '180px 260px'}} />
    <Interactive.Div name="Frenazo" style={{position: 'absolute', left: 825, top: 87, width: 220, height: 90, borderRadius: 22, backgroundColor: '#e63946', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Fredoka', fontSize: 58, fontWeight: 700, color: '#fff4d2', rotate: '8deg'}}>¡ALTO!</Interactive.Div>
  </AbsoluteFill>
);
