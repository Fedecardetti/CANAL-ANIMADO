import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Luna} from '../../../../comun/espacio/Luna';
import {Tierra} from '../../../../comun/espacio/Tierra';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';

// Escena 15 · Ya está pasando (1015 fotogramas; voz desde el 12).
// La pregunta (12–208) · "la Tierra sí se está frenando" (254) · la Luna culpable (366) ·
// mareas que frenan (439–620) · +1,7 milésimas de segundo por siglo (660) ·
// la Luna se aleja +3,8 cm por año (869), como crecen las uñas (917).
// Fuentes: Scientific American (día), EarthSky (Luna), ver guion.
const E15Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const lunaX = interpolate(frame, [800, 900], [0, 60], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={140} semilla={15} />
      <Texto name="La pregunta del principio" style={{left: 0, right: 0, top: 300, textAlign: 'center', fontSize: 60, opacity: interpolate(frame, [12, 20, 196, 206], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        La pregunta del principio:
      </Texto>
      <Texto name="¿Puede pasar de verdad?" style={{left: 0, right: 0, top: 400, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 100, opacity: interpolate(frame, [99, 107, 196, 206], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        ¿Puede pasar de verdad?
      </Texto>
      <Texto name="De golpe, no" style={{left: 0, right: 0, top: 580, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 90, color: '#e63946', opacity: interpolate(frame, [166, 172, 196, 206], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        De golpe: no.
      </Texto>
      <Tierra
        name="Tierra"
        longitud={interpolate(frame, [206, 1015], [-40, -260], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
        inclinacion={15}
        colorOceano="#3159b8"
        colorTierra="#45b07a"
        ecuador={false}
        sombra
        style={{
          left: 760,
          top: 380,
          opacity: interpolate(frame, [206, 220], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          translate: interpolate(frame, [352, 376], ['0px 0px', '-560px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)}),
        }}
      />
      <Texto
        name="Ya está pasando"
        style={{
          left: 0,
          right: 0,
          top: 120,
          textAlign: 'center',
          fontFamily: 'Fredoka',
          fontWeight: 700,
          fontSize: 120,
          color: '#f4c430',
          opacity: interpolate(frame, [250, 258, 352, 364], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          scale: interpolate(frame, [250, 264], [0.6, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({damping: 12}), output: 'perceptual-scale'}),
        }}
      >
        Ya está pasando.
      </Texto>
      <Texto name="Se está frenando ahora mismo" style={{left: 0, right: 0, top: 280, textAlign: 'center', fontSize: 56, opacity: interpolate(frame, [289, 297, 352, 364], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        La Tierra se está frenando. Ahora mismo.
      </Texto>
      {/* Mareas: el agua levantada por la Luna roza y frena */}
      <Interactive.Svg name="Mareas" width={600} height={600} viewBox="0 0 600 600" style={{position: 'absolute', left: 100, top: 280, overflow: 'visible', opacity: interpolate(frame, [439, 455, 760, 780], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <ellipse cx={300} cy={300} rx={interpolate(frame, [439, 482], [195, 250], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} ry={200} fill="#7fc8ff" opacity={0.28} transform="rotate(-8 300 300)" />
        <path d="M 300 70 Q 450 90 520 200" stroke="#fff4d2" strokeWidth={8} fill="none" strokeLinecap="round" opacity={interpolate(frame, [506, 516], [0, 0.8], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
        <path d="M 505 170 L 522 204 L 486 208" stroke="#fff4d2" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={interpolate(frame, [506, 516], [0, 0.8], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
      </Interactive.Svg>
      <Luna
        name="Luna culpable"
        cara="culpable"
        color="#d8d4ea"
        style={{
          left: 1360,
          top: 380,
          scale: 1.1,
          opacity: interpolate(frame, [366, 378], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          translate: interpolate(frame, [366, 386, 800, 900], ['300px 0px', '0px 0px', '0px 0px', '60px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}),
        }}
      />
      <Texto name="La culpable" style={{left: 1330, top: 300, fontSize: 44, padding: '8px 26px', borderRadius: 40, backgroundColor: '#e63946', opacity: interpolate(frame, [403, 411, 620, 632], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        La culpable
      </Texto>
      <Texto name="Las mareas frenan" style={{left: 0, right: 0, top: 900, textAlign: 'center', fontSize: 54, opacity: interpolate(frame, [520, 528, 620, 632], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        El roce de las mareas: un freno muy suave.
      </Texto>
      <Interactive.Div name="Cada siglo" style={{position: 'absolute', left: 0, right: 0, top: 80, textAlign: 'center', opacity: interpolate(frame, [631, 640, 752, 762], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 52, color: '#fff4d2'}}>Cada siglo, el día dura…</div>
        <div style={{fontFamily: 'Fredoka', fontWeight: 600, fontSize: 110, color: '#f4c430', opacity: interpolate(frame, [700, 708], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>+1,7 milésimas de segundo</div>
      </Interactive.Div>
      {/* La Luna se aleja */}
      <Interactive.Svg name="Regla Tierra–Luna" width={1920} height={200} viewBox="0 0 1920 200" style={{position: 'absolute', left: 0, top: 820, opacity: interpolate(frame, [770, 784], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <rect x={400} y={40} width={1060 + lunaX} height={46} rx={10} fill="#f4c430" />
        {new Array(Math.floor((1060 + lunaX) / 40) + 1).fill(true).map((_, i) => (
          <line key={`mm-${i}`} x1={400 + i * 40} y1={40} x2={400 + i * 40} y2={i % 5 === 0 ? 74 : 60} stroke="#2b3160" strokeWidth={4} />
        ))}
      </Interactive.Svg>
      <Texto name="+3,8 cm por año" style={{left: 0, right: 0, top: 90, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 110, color: '#f4c430', opacity: interpolate(frame, [869, 877], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        +3,8 cm por año
      </Texto>
      <Interactive.Svg name="Dedo con uña" width={240} height={320} viewBox="0 0 240 320" style={{position: 'absolute', left: 840, top: 300, opacity: interpolate(frame, [917, 925], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), scale: interpolate(frame, [917, 931], [0.5, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({damping: 12}), output: 'perceptual-scale'})}}>
        <rect x={50} y={40} width={140} height={300} rx={70} fill="#f2c29b" />
        <rect x={74} y={58} width={92} height={110} rx={40} fill="#fde6ea" />
        <rect x={74} y={58} width={92} height={interpolate(frame, [925, 1000], [24, 34], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} rx={12} fill="#ffffff" />
      </Interactive.Svg>
      <Texto name="Como crecen tus uñas" style={{left: 0, right: 0, top: 650, textAlign: 'center', fontSize: 54, opacity: interpolate(frame, [925, 933], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        ≈ lo que crecen tus uñas en un año
      </Texto>
      <Audio name="Narración escena 15" src={staticFile('001-si-la-tierra-dejara-de-girar/voz-v1/escena-15.mp3')} from={12} />
    </>
  );
};

export const Escena15 = Interactive.create({
  Component: E15Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
