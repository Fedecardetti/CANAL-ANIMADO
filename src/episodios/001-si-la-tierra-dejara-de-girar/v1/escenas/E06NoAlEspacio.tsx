import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Barra} from '../../../../comun/graficos/Barra';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';

// Escena 6 · No, no saldrías al espacio (522 fotogramas; voz desde el 12).
// Ajo sale en un arco que sube y vuelve a bajar (20–150) · línea hacia el espacio y
// velocidad de escape (163) · barras 1.674 frente a 40.270 km/h (244) · "aquí abajo" (326).
// Velocidad de escape: 11,19 km/s ≈ 40.270 km/h (NASA, ver guion).
const E06Inner: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={110} semilla={6} />
      <Interactive.Svg name="Suelo" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <path d="M 0 900 Q 960 840 1920 900 L 1920 1080 L 0 1080 Z" fill="#45b07a" />
        <path d="M 0 930 Q 960 870 1920 930 L 1920 1080 L 0 1080 Z" fill="#3a9a6a" />
      </Interactive.Svg>
      <Interactive.Svg name="Camino hacia el espacio" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: interpolate(frame, [160, 172], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <line x1={560} y1={860} x2={560} y2={120} stroke="#fff4d2" strokeWidth={6} strokeDasharray="4 22" strokeLinecap="round" />
        <path d="M 535 145 L 560 100 L 585 145" stroke="#fff4d2" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </Interactive.Svg>
      <Texto name="Velocidad de escape" style={{left: 610, top: 100, fontSize: 44, opacity: interpolate(frame, [163, 171], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        {'Para llegar al espacio:\n'}
        <span style={{fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#f4c430'}}>40.270 km/h</span>
      </Texto>
      <Interactive.Svg name="Trayectoria de Ajo" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: interpolate(frame, [20, 30, 300, 320], [0, 0.7, 0.7, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <path d="M 150 880 Q 450 200 750 880" stroke="#f4c430" strokeWidth={6} strokeDasharray="6 18" strokeLinecap="round" fill="none" />
      </Interactive.Svg>
      <Ajo
        name="Ajo sale volando y vuelve"
        expresion={frame < 150 ? 'asustado' : frame < 430 ? 'dudoso' : 'asustado'}
        pose={frame < 150 ? 'brazosArriba' : 'hombros'}
        colorPiel="#f6a5c0"
        colorBranquias="#e05a8f"
        voltear={false}
        animado
        style={{
          left: -30,
          top: 452,
          scale: 0.6,
          transformOrigin: '180px 320px',
          translate: interpolate(frame, [20, 85, 150], ['0px 0px', '300px -340px', '600px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: [Easing.out(Easing.quad), Easing.in(Easing.quad)]}),
          rotate: interpolate(frame, [20, 85, 150, 158, 166], ['0deg', '200deg', '360deg', '360deg', '360deg'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}
      />
      <Texto
        name="¿Al espacio? No."
        style={{left: 1000, top: 140, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 90, opacity: interpolate(frame, [67, 75, 236, 244], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}
      >
        {'¿Al espacio?\n'}
        <span style={{color: '#e63946'}}>No.</span>
      </Texto>
      <Barra name="Barra frenazo" etiqueta="Lo que sale disparado (ecuador)" valor="1.674 km/h" largo={560} color="#e63946" progreso={interpolate(frame, [244, 262], [0, 0.042], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} style={{left: 1000, top: 300, opacity: interpolate(frame, [242, 250], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
      <Barra name="Barra escape" etiqueta="Lo que hace falta para escapar" valor="40.270 km/h" largo={560} color="#7b61ff" progreso={interpolate(frame, [262, 300], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)})} style={{left: 1000, top: 440, opacity: interpolate(frame, [260, 268], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
      <Texto name="24 veces más" style={{left: 1000, top: 590, fontSize: 52, color: '#f4c430', opacity: interpolate(frame, [302, 310], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        ¡24 veces más!
      </Texto>
      <Texto name="Te quedarías aquí abajo" style={{left: 1000, top: 700, fontSize: 52, opacity: interpolate(frame, [326, 334], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Te quedarías aquí abajo…
      </Texto>
      <Texto name="No es una buena noticia" style={{left: 1000, top: 780, fontSize: 52, color: '#e63946', opacity: interpolate(frame, [455, 463], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        …y no es una buena noticia.
      </Texto>
      <Audio name="Narración escena 6" src={staticFile('001-si-la-tierra-dejara-de-girar/voz-v1/escena-06.mp3')} from={12} />
    </>
  );
};

export const Escena06 = Interactive.create({
  Component: E06Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
