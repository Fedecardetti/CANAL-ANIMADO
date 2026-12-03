import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, interpolateColors, staticFile, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Luna} from '../../../../comun/espacio/Luna';
import {Sol} from '../../../../comun/espacio/Sol';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';

// Escena 17 · ¿Se detendrá del todo? (938 fotogramas; voz desde el 12).
// "Tampoco" (84) · Tierra y Luna sincronizadas, vista desde arriba: la marca roja siempre mira a
// la Luna (120–395) · línea del tiempo: 50.000 millones de años (408) y, mucho antes, 5.000
// millones: el Sol gigante roja (492–672) · Ajo: "puedes estar tranquilo" (712–877).
const CX = 700;
const CY = 560;
const RX = 470;
const RY = 300;
const T0 = 160;
const T1 = 1760;

const E17Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const theta = ((frame - 120) / 150) * 2 * Math.PI - Math.PI / 2;
  const lunaX = CX + RX * Math.cos(theta);
  const lunaY = CY + RY * Math.sin(theta);
  const haciaLuna = (Math.atan2(lunaY - CY, lunaX - CX) * 180) / Math.PI;
  const gigante = interpolate(frame, [601, 672], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={150} semilla={17} />
      {/* 1 · ¿Se detendrá? Tampoco. */}
      <Texto name="¿Se detendrá del todo?" style={{left: 0, right: 0, top: 360, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 100, opacity: interpolate(frame, [30, 38, 110, 120], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        ¿Se detendrá del todo?
      </Texto>
      <Texto
        name="Tampoco"
        style={{
          left: 0,
          right: 0,
          top: 540,
          textAlign: 'center',
          fontFamily: 'Fredoka',
          fontWeight: 700,
          fontSize: 120,
          color: '#e63946',
          opacity: interpolate(frame, [84, 88, 110, 120], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          scale: interpolate(frame, [84, 96], [1.6, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({damping: 10}), output: 'perceptual-scale'}),
        }}
      >
        Tampoco.
      </Texto>
      {/* 2 · Tierra y Luna sincronizadas */}
      <Interactive.Div name="Tierra y Luna sincronizadas" style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: interpolate(frame, [118, 132, 385, 398], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <Interactive.Svg name="Órbita y Tierra vista desde arriba" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
          <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="none" stroke="#fff4d2" strokeOpacity={0.3} strokeWidth={4} strokeDasharray="6 14" />
          <g transform={`translate(${CX} ${CY}) rotate(${haciaLuna})`}>
            <circle r={110} fill="#3159b8" />
            <path d="M -60 -60 Q -10 -90 30 -50 Q 10 -10 -40 -20 Z" fill="#45b07a" />
            <path d="M -20 30 Q 40 10 70 50 Q 30 90 -10 70 Z" fill="#45b07a" />
            <path d="M -90 10 Q -70 40 -80 70 Q -100 40 -90 10 Z" fill="#45b07a" />
            <circle r={110} fill="none" stroke="#8fd3ff" strokeOpacity={0.4} strokeWidth={5} />
            <circle cx={110} cy={0} r={16} fill="#e63946" stroke="#fff4d2" strokeWidth={4} />
            <path d="M 134 0 L 200 0" stroke="#e63946" strokeWidth={6} strokeDasharray="10 8" strokeLinecap="round" opacity={0.8} />
          </g>
        </Interactive.Svg>
        <Luna name="Luna" cara="feliz" color="#d8d4ea" style={{left: lunaX - 100, top: lunaY - 100, scale: 0.6}} />
        <Texto name="Al ritmo de la Luna" style={{left: 1280, width: 580, top: 340, fontSize: 54, opacity: interpolate(frame, [186, 194], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          La Tierra giraría al mismo ritmo que la Luna da vueltas.
        </Texto>
        <Texto name="Días de varias semanas" style={{left: 1280, width: 580, top: 620, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#f4c430', opacity: interpolate(frame, [313, 321], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          Días de varias semanas
        </Texto>
      </Interactive.Div>
      {/* 3 · Línea del tiempo */}
      <Interactive.Div name="Línea del tiempo" style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: interpolate(frame, [396, 408, 690, 704], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <Interactive.Svg name="Eje del tiempo" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
          <path d={`M ${T0} 220 L ${T1} 220`} stroke="#fff4d2" strokeWidth={6} strokeLinecap="round" />
          <circle cx={T0} cy={220} r={14} fill="#2a9d8f" />
          <circle cx={T1} cy={220} r={14} fill="#7b61ff" opacity={interpolate(frame, [408, 416], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
          <circle cx={T0 + (T1 - T0) * 0.1} cy={220} r={14} fill="#e63946" opacity={interpolate(frame, [492, 500], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
          <path d={`M ${T0 + 30} 220 L ${T0 + (T1 - T0) * 0.1 - 24} 220`} stroke="#e63946" strokeWidth={10} strokeLinecap="round" opacity={interpolate(frame, [500, 520], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
        </Interactive.Svg>
        <Texto name="Hoy" style={{left: T0 - 100, width: 200, top: 250, textAlign: 'center', fontSize: 40}}>
          Hoy
        </Texto>
        <Texto name="50.000 millones de años" style={{left: T1 - 560, width: 600, top: 250, textAlign: 'right', fontSize: 40, color: '#b3a6ff', opacity: interpolate(frame, [408, 416], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          {'50.000 millones de años:\nTierra sincronizada con la Luna'}
        </Texto>
        <Texto name="5.000 millones de años" style={{left: T0 + (T1 - T0) * 0.1 - 40, width: 900, top: 80, fontSize: 40, color: '#ff8a93', opacity: interpolate(frame, [492, 500], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          Mucho antes: 5.000 millones de años
        </Texto>
        <Sol
          name="Sol que se vuelve gigante roja"
          color={interpolateColors(gigante, [0, 1], ['#f4c430', '#e63946'])}
          halo={interpolateColors(gigante, [0, 1], ['#ffb347', '#ff6b4a'])}
          style={{
            left: 810,
            top: 520,
            opacity: interpolate(frame, [540, 556], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
            scale: interpolate(frame, [601, 672], [0.8, 2.1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic), output: 'perceptual-scale'}),
          }}
        />
        <Texto name="El Sol: gigante roja" style={{left: 0, right: 0, top: 940, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#ff8a93', textShadow: '0 3px 14px #0b0d17', opacity: interpolate(frame, [640, 648], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          El Sol se convertirá en una gigante roja
        </Texto>
      </Interactive.Div>
      {/* 4 · Puedes estar tranquilo */}
      <Ajo
        name="Ajo tranquilo"
        expresion={frame >= 712 && frame < 760 ? 'guino' : 'feliz'}
        pose="saludo"
        colorPiel="#f6a5c0"
        colorBranquias="#e05a8f"
        voltear={false}
        animado
        style={{left: 220, top: 400, scale: 1.1, transformOrigin: '0 0', opacity: interpolate(frame, [700, 712], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}
      />
      <Texto name="Puedes estar tranquilo" style={{left: 760, width: 1040, top: 300, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 90, color: '#f4c430', opacity: interpolate(frame, [710, 718], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Puedes estar tranquilo:
      </Texto>
      <Texto name="Se acaba antes el combustible del Sol" style={{left: 760, width: 1040, top: 470, fontSize: 60, opacity: interpolate(frame, [761, 769], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        al Sol se le acabará el combustible mucho antes de que la Tierra deje de girar.
      </Texto>
      <Audio name="Narración escena 17" src={staticFile('001-si-la-tierra-dejara-de-girar/voz-v1/escena-17.mp3')} from={12} />
    </>
  );
};

export const Escena17 = Interactive.create({
  Component: E17Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
