import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Tierra} from '../../../../comun/espacio/Tierra';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {Velocimetro} from '../../../../comun/graficos/Velocimetro';
import {SalaFondo, SalaFrente, Taza} from '../../../../comun/objetos/Hogar';

// Escena 1 · Gancho (329 fotogramas a 30 fps; la voz empieza en el 12).
// Ajo toma café en su sala; la cámara se aleja hasta la Tierra que gira; el velocímetro
// sube a +1.000 km/h; en "de golpe" (271) la Tierra se frena y el café sale volando.
const E01Inner: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={170} semilla={1} style={{opacity: interpolate(frame, [80, 120], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
      <Tierra
        name="Tierra"
        longitud={interpolate(frame, [0, 271], [-45, -100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
        inclinacion={18}
        colorOceano="#3159b8"
        colorTierra="#45b07a"
        ecuador={false}
        sombra
        style={{
          left: 760,
          top: 340,
          scale: interpolate(frame, [60, 150], [9, 1.35], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.6, 0, 0.2, 1), output: 'perceptual-scale'}),
          translate: interpolate(frame, [271, 274, 277, 280, 284], ['0px 0px', '-22px 4px', '14px -3px', '-6px 2px', '0px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}
      />
      <Interactive.Div
        name="Sala"
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 1920,
          height: 1080,
          transformOrigin: '960px 600px',
          overflow: 'hidden',
          borderRadius: interpolate(frame, [60, 120], [0, 540], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          scale: interpolate(frame, [60, 140], [1, 0.03], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.6, 0, 0.2, 1), output: 'perceptual-scale'}),
          opacity: interpolate(frame, [100, 132], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}
      >
        <SalaFondo name="Sala (fondo)" colorSillon="#e63946" />
        <Ajo name="Ajo con café" expresion="feliz" pose="taza" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: 798, top: 350, scale: 0.9, transformOrigin: '0 0'}} />
        <SalaFrente name="Sala (frente)" colorSillon="#e63946" />
      </Interactive.Div>
      <Velocimetro
        name="Velocímetro"
        valor={interpolate(frame, [62, 102, 271, 282], [0, 1000, 1000, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.3, 0, 0.2, 1)})}
        maximo={2000}
        prefijo="+"
        style={{left: 1500, top: 60, opacity: interpolate(frame, [56, 66], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}
      />
      <Texto name="Nunca lo sentiste" style={{left: 0, right: 0, top: 930, textAlign: 'center', fontSize: 54, opacity: interpolate(frame, [124, 132, 170, 176], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        …y nunca lo sentiste.
      </Texto>
      <Texto
        name="¿Por qué?"
        style={{
          left: 0,
          right: 0,
          top: 70,
          textAlign: 'center',
          fontFamily: 'Fredoka',
          fontWeight: 600,
          fontSize: 110,
          color: '#f4c430',
          opacity: interpolate(frame, [177, 183, 198, 204], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          scale: interpolate(frame, [177, 189], [0.6, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({damping: 12}), output: 'perceptual-scale'}),
        }}
      >
        ¿Por qué?
      </Texto>
      <Texto name="¿Y si se detuviera?" style={{left: 0, right: 0, top: 80, textAlign: 'center', fontSize: 72, opacity: interpolate(frame, [206, 214, 262, 268], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        ¿Y si se detuviera…
      </Texto>
      <Texto
        name="¡De golpe!"
        style={{
          left: 0,
          right: 0,
          top: 60,
          textAlign: 'center',
          fontFamily: 'Fredoka',
          fontWeight: 700,
          fontSize: 140,
          color: '#e63946',
          opacity: interpolate(frame, [269, 272, 300, 306], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          scale: interpolate(frame, [269, 280], [1.6, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({damping: 10}), output: 'perceptual-scale'}),
        }}
      >
        ¡DE GOLPE!
      </Texto>
      <Taza
        name="Café que sale volando"
        color="#e63946"
        style={{
          left: 900,
          top: 470,
          opacity: interpolate(frame, [271, 273], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          translate: interpolate(frame, [271, 300], ['0px 0px', '1150px 300px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.3, 0, 0.6, 1)}),
          rotate: interpolate(frame, [271, 300], ['0deg', '540deg'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          scale: interpolate(frame, [271, 300], [0.3, 1.8], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', output: 'perceptual-scale'}),
        }}
      />
      <Interactive.Div name="Negro final" style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, backgroundColor: '#000000', opacity: interpolate(frame, [292, 306], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
      <Audio name="Narración escena 1" src={staticFile('001-si-la-tierra-dejara-de-girar/voz-v1/escena-01.mp3')} from={12} />
    </>
  );
};

export const Escena01 = Interactive.create({
  Component: E01Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
