import {Composition, Still} from 'remotion';
import {AjoAnimacion} from './canal/personaje/ajo-v1/AjoAnimacion';
import {HojaAjo} from './canal/personaje/ajo-v1/HojaAjo';
import {PropuestasPersonaje} from './canal/personaje/propuestas-v1/Propuestas';
import {PruebaCanal} from './episodios/000-prueba-canal/v1/PruebaCanal';

// Registro de todas las animaciones del canal.
// Convención de IDs: Ep<NNN>-Video-v<N> y Ep<NNN>-Portada-v<N>; piezas del canal: Canal-<Pieza>-v<N>.
// Nunca borrar ni modificar la composición de una versión aprobada: crear una nueva.
export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 000 · Prueba del canal (ensayo técnico, no se publica) */}
      <Composition
        id="Ep000-Video-v1"
        component={PruebaCanal}
        durationInFrames={240}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Canal · propuestas de personaje y paleta (lámina fija) */}
      <Still
        id="Canal-Personaje-Propuestas-v1"
        component={PropuestasPersonaje}
        width={1920}
        height={1080}
      />

      {/* Canal · Ajo, el personaje: hoja de expresiones y poses, y demostración en movimiento */}
      <Still id="Canal-Personaje-Ajo-Hoja-v1" component={HojaAjo} width={1920} height={1080} />
      <Composition
        id="Canal-Personaje-Ajo-Animacion-v1"
        component={AjoAnimacion}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
