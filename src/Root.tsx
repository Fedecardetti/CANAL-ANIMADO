import {Composition} from 'remotion';
import {PruebaCanal} from './episodios/000-prueba-canal/v1/PruebaCanal';

// Registro de todas las animaciones del canal.
// Convención de IDs: Ep<NNN>-Video-v<N> y Ep<NNN>-Portada-v<N>.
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
    </>
  );
};
