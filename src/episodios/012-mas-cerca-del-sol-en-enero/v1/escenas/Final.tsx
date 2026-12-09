import {Interactive, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {ap, entra} from '../animar';

// Pantalla final del 012 (600 fotogramas = 20 s, sin narración), igual a la del 003.
// Deja libres los lugares de los elementos de pantalla final de YouTube: dos videos (16:9) a la derecha
// (el 001 y otro publicado) y el botón de suscripción (círculo). Los marcos son solo guías:
// en YouTube Studio se colocan los elementos encima.
const LugarVideo: React.FC<{name: string; top: number; desde: number; frame: number}> = ({name, top, desde, frame}) => (
  <Interactive.Div
    name={name}
    style={{position: 'absolute', left: 1060, top, width: 720, height: 405, borderRadius: 24, border: '6px dashed #fff4d2', boxSizing: 'border-box', backgroundColor: '#ffffff10', ...entra(frame, desde)}}
  >
    <div style={{position: 'absolute', left: 0, right: 0, top: 160, textAlign: 'center', fontFamily: 'Nunito', fontWeight: 800, fontSize: 48, color: '#fff4d2', opacity: 0.8}}>Mira otro video</div>
  </Interactive.Div>
);

const FinalInner: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={120} semilla={98} />
      <Texto name="¡Gracias por mirar!" style={{left: 120, width: 860, top: 110, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 88, color: '#f4c430', ...entra(frame, 10)}}>
        ¡Gracias por mirar!
      </Texto>
      <Ajo name="Ajo saludando" expresion="feliz" pose="saludo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: 180, top: 420, scale: 1.1, transformOrigin: '0 0', opacity: ap(frame, 0, undefined, 12)}} />
      <LugarVideo name="Lugar del video sugerido 1" top={110} desde={24} frame={frame} />
      <LugarVideo name="Lugar del video sugerido 2" top={565} desde={32} frame={frame} />
      <Interactive.Div name="Lugar del botón de suscripción" style={{position: 'absolute', left: 680, top: 640, width: 240, height: 240, borderRadius: 120, border: '6px dashed #f4c430', boxSizing: 'border-box', backgroundColor: '#ffffff10', ...entra(frame, 40)}} />
      <Texto name="Suscríbete" style={{left: 620, width: 360, top: 900, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 56, ...entra(frame, 44)}}>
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
