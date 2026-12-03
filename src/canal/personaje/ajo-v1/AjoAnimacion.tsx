import {AbsoluteFill, Interactive, Sequence} from 'remotion';
import {Ajo} from '../../../comun/ajo/Ajo';

// Demostración de Ajo en movimiento (10 s a 30 fps): un estado cada 2 segundos.
// Ajo se muestra a escala 1,3 (468 × 676), con los pies a 1.000 px del borde superior.
export const AjoAnimacion: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0d17'}}>
      <AbsoluteFill
        style={{background: 'radial-gradient(ellipse 70% 65% at 50% 55%, #1d2240 0%, #0b0d17 72%)'}}
      />

      <Sequence name="Reposo" durationInFrames={60} layout="none">
        <Ajo name="Ajo reposo" expresion="feliz" pose="reposo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: 726, top: 350, scale: 1.3, transformOrigin: '0 0'}} />
        <Interactive.Div name="Rótulo reposo" style={{position: 'absolute', top: 60, left: 0, right: 0, textAlign: 'center', fontFamily: 'Georgia, serif', fontSize: 48, color: '#fff4d2'}}>
          Respira, parpadea, mueve las branquias
        </Interactive.Div>
      </Sequence>
      <Sequence name="Saludo" from={60} durationInFrames={60} layout="none">
        <Ajo name="Ajo saludo" expresion="feliz" pose="saludo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: 726, top: 350, scale: 1.3, transformOrigin: '0 0'}} />
        <Interactive.Div name="Rótulo saludo" style={{position: 'absolute', top: 60, left: 0, right: 0, textAlign: 'center', fontFamily: 'Georgia, serif', fontSize: 48, color: '#fff4d2'}}>
          Saluda
        </Interactive.Div>
      </Sequence>
      <Sequence name="Sorpresa" from={120} durationInFrames={60} layout="none">
        <Ajo name="Ajo sorpresa" expresion="sorprendido" pose="brazosArriba" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: 726, top: 350, scale: 1.3, transformOrigin: '0 0'}} />
        <Interactive.Div name="Rótulo sorpresa" style={{position: 'absolute', top: 60, left: 0, right: 0, textAlign: 'center', fontFamily: 'Georgia, serif', fontSize: 48, color: '#fff4d2'}}>
          Se sorprende
        </Interactive.Div>
      </Sequence>
      <Sequence name="Duda" from={180} durationInFrames={60} layout="none">
        <Ajo name="Ajo duda" expresion="dudoso" pose="hombros" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear animado style={{left: 726, top: 350, scale: 1.3, transformOrigin: '0 0'}} />
        <Interactive.Div name="Rótulo duda" style={{position: 'absolute', top: 60, left: 0, right: 0, textAlign: 'center', fontFamily: 'Georgia, serif', fontSize: 48, color: '#fff4d2'}}>
          Duda (y mira para el otro lado)
        </Interactive.Div>
      </Sequence>
      <Sequence name="Lupa" from={240} durationInFrames={60} layout="none">
        <Ajo name="Ajo lupa" expresion="guino" pose="lupa" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: 726, top: 350, scale: 1.3, transformOrigin: '0 0'}} />
        <Interactive.Div name="Rótulo lupa" style={{position: 'absolute', top: 60, left: 0, right: 0, textAlign: 'center', fontFamily: 'Georgia, serif', fontSize: 48, color: '#fff4d2'}}>
          Investiga
        </Interactive.Div>
      </Sequence>
    </AbsoluteFill>
  );
};
