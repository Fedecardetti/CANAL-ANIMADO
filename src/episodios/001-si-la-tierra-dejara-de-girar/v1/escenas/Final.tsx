import {Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';

// Pantalla final (600 fotogramas = 20 s, sin narración).
// Deja libres los lugares donde se ponen los elementos de pantalla final de YouTube:
// un video (16:9) a la derecha y el botón de suscripción (círculo) debajo.
// Los marcos son solo guías: en YouTube Studio se colocan los elementos encima.
const FinalInner: React.FC = () => {
  const frame = useCurrentFrame();
  const entrada = (desde: number) => ({
    opacity: interpolate(frame, [desde, desde + 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
    scale: interpolate(frame, [desde, desde + 16], [0.8, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({damping: 13}), output: 'perceptual-scale'}),
  });
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={120} semilla={99} />
      <Texto name="¡Gracias por mirar!" style={{left: 120, width: 760, top: 110, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 88, color: '#f4c430', ...entrada(10)}}>
        ¡Gracias por mirar!
      </Texto>
      <Ajo name="Ajo saludando" expresion="feliz" pose="saludo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: 250, top: 380, scale: 1.2, transformOrigin: '0 0', opacity: interpolate(frame, [0, 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
      <Interactive.Div name="Lugar del video sugerido" style={{position: 'absolute', left: 1000, top: 150, width: 800, height: 450, borderRadius: 24, border: '6px dashed #fff4d2', boxSizing: 'border-box', backgroundColor: '#ffffff10', ...entrada(24)}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 180, textAlign: 'center', fontFamily: 'Nunito', fontWeight: 800, fontSize: 52, color: '#fff4d2', opacity: 0.8}}>Mira otro video</div>
      </Interactive.Div>
      <Interactive.Div name="Lugar del botón de suscripción" style={{position: 'absolute', left: 1000, top: 680, width: 260, height: 260, borderRadius: 130, border: '6px dashed #f4c430', boxSizing: 'border-box', backgroundColor: '#ffffff10', ...entrada(36)}} />
      <Texto name="Suscríbete" style={{left: 1300, top: 765, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, ...entrada(40)}}>
        Suscríbete
      </Texto>
    </>
  );
};

export const PantallaFinal = Interactive.create({
  Component: FinalInner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
