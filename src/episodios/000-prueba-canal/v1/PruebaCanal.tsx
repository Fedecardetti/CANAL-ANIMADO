import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {Door} from './Door';
import {Key} from './Key';

// Puertas de 300 px de ancho en x = 410, 810 y 1210 (centros 560, 960, 1360).
// La cerradura de cada puerta queda 262 px a la derecha y 310 px abajo de su esquina.
export const PruebaCanal: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill style={{backgroundColor: '#0b0d17', perspective: 1400}}>
      {/* Fondo */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 48%, #1d2240 0%, #0b0d17 70%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 920,
          bottom: 0,
          background: 'linear-gradient(180deg, #171a2c 0%, #0b0d17 100%)',
        }}
      />

      <Interactive.Div
        name="Resplandor"
        style={{
          position: 'absolute',
          left: 460,
          top: 150,
          width: 1000,
          height: 1000,
          background:
            'radial-gradient(circle, rgba(255,190,100,0.5) 0%, rgba(255,190,100,0.2) 30%, rgba(255,190,100,0) 60%)',
          opacity: interpolate(frame, [5.2 * fps, 6.2 * fps], [0, 1], {
            easing: Easing.bezier(0.33, 0, 0.2, 1),
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      />

      <Interactive.Div
        name="Luz en el piso"
        style={{
          position: 'absolute',
          left: 740,
          top: 920,
          width: 440,
          height: 160,
          background:
            'linear-gradient(180deg, rgba(255,205,120,0.55) 0%, rgba(255,205,120,0) 100%)',
          clipPath: 'polygon(16% 0%, 84% 0%, 100% 100%, 0% 100%)',
          opacity: interpolate(frame, [5.3 * fps, 6.3 * fps], [0, 1], {
            easing: Easing.bezier(0.33, 0, 0.2, 1),
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      />

      <Door
        name="Puerta 1"
        color="#e63946"
        apertura={0}
        style={{
          left: 410,
          top: 380,
          opacity: interpolate(
            frame,
            [0, 0.5 * fps, 5.2 * fps, 6 * fps],
            [0, 1, 1, 0.45],
            {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
          ),
          translate: interpolate(frame, [0, 0.6 * fps], ['0px 40px', '0px 0px'], {
            easing: Easing.spring({damping: 200}),
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      />
      <Door
        name="Puerta 2"
        color="#2a9d8f"
        apertura={interpolate(frame, [5.2 * fps, 6.3 * fps], [0, 78], {
          easing: Easing.bezier(0.7, 0, 0.2, 1),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })}
        style={{
          left: 810,
          top: 380,
          opacity: interpolate(frame, [0.15 * fps, 0.65 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp'
          }),
          translate: interpolate(frame, [0.15 * fps, 0.75 * fps, 43], ['0px 40px', '0px 0px', '0px -1.8px'], {
            easing: [Easing.spring({
              damping: 200,
              mass: 1,
              stiffness: 100,
              overshootClamping: false
            }), Easing.linear],
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            outputType: 'translate'
          })
        }}
      />
      <Door
        name="Puerta 3"
        color="#7b61ff"
        apertura={0}
        style={{
          left: 1210,
          top: 380,
          opacity: interpolate(
            frame,
            [0.3 * fps, 0.8 * fps, 5.2 * fps, 6 * fps],
            [0, 1, 1, 0.45],
            {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
          ),
          translate: interpolate(
            frame,
            [0.3 * fps, 0.9 * fps],
            ['0px 40px', '0px 0px'],
            {
              easing: Easing.spring({damping: 200}),
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            },
          ),
        }}
      />

      {/* Entra por la izquierda, recorre las tres puertas, duda en la tercera y vuelve a la segunda */}
      <Key
        name="Llave"
        color="#f4c430"
        style={{
          left: 0,
          top: 640,
          translate: interpolate(
            frame,
            [0.5 * fps, 3 * fps, 3.5 * fps, 4.5 * fps],
            ['-320px 30px', '1222px 0px', '1222px 0px', '822px 0px'],
            {
              easing: [
                Easing.bezier(0.45, 0, 0.25, 1),
                Easing.linear,
                Easing.spring({damping: 200}),
              ],
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            },
          ),
          rotate: interpolate(frame, [4.7 * fps, 5.1 * fps], ['x 0deg', 'x 75deg'], {
            easing: Easing.bezier(0.33, 0, 0.2, 1),
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          opacity: interpolate(frame, [5.1 * fps, 5.5 * fps], [1, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      />

      <Interactive.Div
        name="Destello"
        style={{
          position: 'absolute',
          left: 1002,
          top: 620,
          width: 140,
          height: 140,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(255,244,210,0.95) 0%, rgba(255,200,90,0.5) 35%, rgba(255,200,90,0) 70%)',
          opacity: interpolate(
            frame,
            [5 * fps, 5.2 * fps, 5.8 * fps],
            [0, 1, 0],
            {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
          ),
          scale: interpolate(frame, [5 * fps, 5.8 * fps], [0.3, 2], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: 'perceptual-scale',
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      />

      <Interactive.Div
        name="Texto revelación"
        style={{
          position: 'absolute',
          left: 0,
          top: 130,
          width: 1920,
          textAlign: 'center',
          fontFamily: 'Georgia, "Times New Roman", serif',
          fontSize: 124,
          fontWeight: 700,
          color: '#fff1d0',
          textShadow: '0 0 40px rgba(255,190,90,0.6), 0 6px 18px rgba(0,0,0,0.6)',
          opacity: interpolate(frame, [5.9 * fps, 6.7 * fps], [0, 1], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          translate: interpolate(
            frame,
            [5.9 * fps, 6.7 * fps],
            ['0px 30px', '0px 0px'],
            {
              easing: Easing.spring({damping: 200}),
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            },
          ),
          scale: interpolate(frame, [5.9 * fps, 6.7 * fps], [0.92, 1], {
            easing: Easing.spring({damping: 200}),
            output: 'perceptual-scale',
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        La pista estaba acá
      </Interactive.Div>
    </AbsoluteFill>
  );
};
