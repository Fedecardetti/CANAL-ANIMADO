import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Texto} from '../../../../comun/graficos/Texto';
import {Velocimetro} from '../../../../comun/graficos/Velocimetro';
import {SalaFondo, SalaFrente} from '../../../../comun/objetos/Hogar';

// Escena 18 · Cierre (446 fotogramas; voz desde el 12).
// Vuelta a la sala del principio: Ajo con su café (58) · "vas a más de mil km/h" (154) ·
// guiño: todo en orden (242) · pregunta para los comentarios (290–391).
const E18Inner: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <SalaFondo name="Sala (fondo)" colorSillon="#e63946" />
      <Ajo
        name="Ajo con café"
        expresion={frame >= 242 && frame < 300 ? 'guino' : 'feliz'}
        pose="taza"
        colorPiel="#f6a5c0"
        colorBranquias="#e05a8f"
        voltear={false}
        animado
        style={{left: 798, top: 350, scale: 0.9, transformOrigin: '0 0'}}
      />
      <SalaFrente name="Sala (frente)" colorSillon="#e63946" />
      <Texto name="Café sin derramar" style={{left: 0, right: 0, top: 80, textAlign: 'center', fontSize: 60, textShadow: '0 3px 14px #0b0d17', opacity: interpolate(frame, [58, 66, 140, 150], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        La próxima vez que te sirvas un café sin derramarlo…
      </Texto>
      <Velocimetro
        name="Velocímetro"
        valor={interpolate(frame, [154, 200], [0, 1000], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.3, 0, 0.2, 1)})}
        maximo={2000}
        prefijo="+"
        style={{left: 1500, top: 60, opacity: interpolate(frame, [148, 158, 280, 292], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}
      />
      <Texto name="Vas a más de mil km/h" style={{left: 80, width: 1380, top: 90, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 66, color: '#f4c430', textShadow: '0 3px 14px #0b0d17', opacity: interpolate(frame, [154, 162, 280, 292], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        …recuerda: vas a más de 1.000 km/h.
      </Texto>
      <Texto
        name="Todo en orden"
        style={{
          left: 80,
          top: 210,
          fontSize: 56,
          padding: '10px 32px',
          borderRadius: 40,
          backgroundColor: '#2a9d8f',
          opacity: interpolate(frame, [242, 250, 280, 292], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          scale: interpolate(frame, [242, 256], [0.6, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({damping: 12}), output: 'perceptual-scale'}),
        }}
      >
        ✓ Todo está en orden
      </Texto>
      <Interactive.Div name="Oscurecer para la pregunta" style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, backgroundColor: '#0b0d17', opacity: interpolate(frame, [286, 300], [0, 0.55], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
      <Texto name="¿Qué detenemos ahora?" style={{left: 0, right: 0, top: 90, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 68, opacity: interpolate(frame, [290, 298], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        ¿Qué otra cosa del planeta quieres que detengamos?
      </Texto>
      <Interactive.Div
        name="Globo: déjalo en los comentarios"
        style={{
          position: 'absolute',
          left: 1240,
          top: 360,
          width: 560,
          opacity: interpolate(frame, [372, 380], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          scale: interpolate(frame, [372, 386], [0.5, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({damping: 11}), output: 'perceptual-scale'}),
          transformOrigin: '0% 100%',
        }}
      >
        <svg width={560} height={300} viewBox="0 0 560 300" style={{position: 'absolute', left: 0, top: 0}}>
          <path d="M 40 10 L 520 10 Q 550 10 550 40 L 550 210 Q 550 240 520 240 L 120 240 L 40 296 L 70 240 L 40 240 Q 10 240 10 210 L 10 40 Q 10 10 40 10 Z" fill="#fff4d2" />
        </svg>
        <div style={{position: 'absolute', left: 10, top: 10, width: 540, height: 230, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 56, lineHeight: 1.15, color: '#2b3160'}}>
          Déjalo en los comentarios
        </div>
      </Interactive.Div>
      <Audio name="Narración escena 18" src={staticFile('001-si-la-tierra-dejara-de-girar/voz-v1/escena-18.mp3')} from={12} />
    </>
  );
};

export const Escena18 = Interactive.create({
  Component: E18Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
