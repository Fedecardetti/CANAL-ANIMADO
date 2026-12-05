import {AbsoluteFill, Interactive} from 'remotion';
import {Ajo} from '../../comun/ajo/Ajo';

// Foto de perfil del canal Curiosolote (800 × 800).
// YouTube la recorta en círculo y la muestra a 98 px en la página del canal y a 24–40 px en el
// feed y los comentarios: por eso es solo la cara de Ajo, grande, con la lupa junto a la mejilla.
// Todo lo importante queda dentro del círculo inscrito (radio 400).
export type FondoPerfil = 'noche' | 'turquesa';

export type PerfilProps = {
  readonly fondo: FondoPerfil;
};

// Ajo a 2,15×: la cabeza (centro 180, 232 en su dibujo) queda en (400, 390); las puntas de las
// branquias y la lupa llegan hasta unos 390 px del centro, justo dentro del círculo.
const estiloAjo = {left: 13, top: -109, scale: 2.15, transformOrigin: '0 0'};

export const CaraPerfil: React.FC<PerfilProps> = ({fondo}) => (
  <AbsoluteFill style={{overflow: 'hidden'}}>
    {fondo === 'noche' ? (
      <>
        <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 46%, #2b3160 0%, #1d2240 40%, #0b0d17 74%)'}} />
        {/* Luz cálida detrás de la cabeza */}
        <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 46%, rgba(244,196,48,0.30) 0%, rgba(244,196,48,0.10) 30%, rgba(244,196,48,0) 52%)'}} />
        <Interactive.Svg name="Estrellitas" width={800} height={800} viewBox="0 0 800 800" style={{position: 'absolute', left: 0, top: 0}}>
          <circle cx={226} cy={150} r={6} fill="#fff4d2" opacity={0.8} />
          <circle cx={590} cy={128} r={5} fill="#fff4d2" opacity={0.7} />
          <circle cx={672} cy={236} r={4} fill="#f4c430" opacity={0.9} />
          <circle cx={150} cy={300} r={4} fill="#f4c430" opacity={0.8} />
          <circle cx={404} cy={96} r={4} fill="#fff4d2" opacity={0.6} />
        </Interactive.Svg>
      </>
    ) : (
      <>
        <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 46%, #45bfae 0%, #2a9d8f 46%, #1d7369 100%)'}} />
        <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 46%, rgba(255,244,210,0.35) 0%, rgba(255,244,210,0) 50%)'}} />
      </>
    )}
    <Ajo name="Ajo" expresion="feliz" pose="lupa" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado={false} style={estiloAjo} />
  </AbsoluteFill>
);

export const Perfil: React.FC<PerfilProps> = ({fondo}) => <CaraPerfil fondo={fondo} />;

// Marca de agua (300 × 300, fondo transparente): la misma cara en un círculo con borde crema.
// YouTube la pone abajo a la derecha de cada video y sirve como botón para suscribirse.
export const MarcaDeAgua: React.FC = () => (
  <AbsoluteFill>
    <Interactive.Div
      name="Círculo"
      style={{position: 'absolute', left: 6, top: 6, width: 288, height: 288, borderRadius: '50%', overflow: 'hidden', border: '10px solid #fff4d2', boxSizing: 'border-box'}}
    >
      <div style={{position: 'absolute', left: -10, top: -10, width: 800, height: 800, scale: 0.36, transformOrigin: '0 0'}}>
        <CaraPerfil fondo="noche" />
      </div>
    </Interactive.Div>
  </AbsoluteFill>
);
