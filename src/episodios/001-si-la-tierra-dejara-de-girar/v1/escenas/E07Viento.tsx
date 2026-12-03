import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {aPlano, MapaPlano} from '../../../../comun/espacio/MapaPlano';
import {Barra} from '../../../../comun/graficos/Barra';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {Viento} from '../objetos/Calle';
import {Tornado} from '../objetos/Naturaleza';

// Escena 7 · El viento (741 fotogramas; voz desde el 12).
// "El aire tampoco frena" (12) · tornado de Oklahoma 1999 (217) · barra 484 km/h (324) ·
// barra 1.674 km/h y ×3,5 (430–542) · mapa con viento hacia el este en todo el planeta (571–741).
// Récord: ~484 km/h (301 mph), tornado de Bridge Creek–Moore, 3/5/1999 (NOAA, ver guion).
const E07Inner: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Viento name="Viento de entrada" avance={interpolate(frame, [0, 120], [0, 1500], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} color="#fff4d2" style={{left: 0, top: 240, scale: '2.2 1.6', transformOrigin: '0 0', opacity: interpolate(frame, [0, 10, 70, 84], [0, 0.6, 0.6, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
      <Texto name="El aire tampoco frena" style={{left: 0, right: 0, top: 440, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 96, opacity: interpolate(frame, [12, 20, 70, 80], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        El aire tampoco frena.
      </Texto>
      <Interactive.Div name="Tornado y barras" style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: interpolate(frame, [84, 94, 560, 572], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <Texto name="El viento más rápido medido" style={{left: 0, right: 0, top: 60, textAlign: 'center', fontSize: 64, opacity: interpolate(frame, [86, 94], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          El viento más rápido jamás medido
        </Texto>
        <Tornado
          name="Tornado"
          giro={interpolate(frame, [84, 572], [0, 2400], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
          style={{left: 170, top: 250, opacity: interpolate(frame, [188, 200], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), scale: interpolate(frame, [188, 210], [0.6, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({damping: 14}), output: 'perceptual-scale'})}}
        />
        <Texto name="Oklahoma, 1999" style={{left: 130, width: 400, top: 790, textAlign: 'center', fontSize: 48, color: '#f4c430', opacity: interpolate(frame, [235, 243], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          Oklahoma, 1999
        </Texto>
        <Barra name="Barra tornado" etiqueta="Tornado de Oklahoma (1999)" valor="484 km/h" largo={640} color="#8f8bb3" progreso={interpolate(frame, [324, 352], [0, 0.289], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)})} style={{left: 760, top: 330, opacity: interpolate(frame, [321, 328], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
        <Barra name="Barra viento del frenazo" etiqueta="Viento del frenazo (ecuador)" valor="1.674 km/h" largo={640} color="#e63946" progreso={interpolate(frame, [430, 472], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)})} style={{left: 760, top: 480, opacity: interpolate(frame, [427, 434], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
        <Texto
          name="Tres veces y media"
          style={{
            left: 760,
            top: 640,
            fontFamily: 'Fredoka',
            fontWeight: 700,
            fontSize: 120,
            color: '#e63946',
            opacity: interpolate(frame, [494, 502], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
            scale: interpolate(frame, [494, 508], [0.5, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({damping: 11}), output: 'perceptual-scale'}),
          }}
        >
          ×3,5
        </Texto>
      </Interactive.Div>
      <Interactive.Div name="Mapa con viento" style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: interpolate(frame, [566, 580], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <MapaPlano name="Mapa del mundo" colorOceano="#3159b8" colorTierra="#45b07a" opacidadContinentes={1} style={{left: 160, top: 200, scale: 2, transformOrigin: '0 0'}}>
          {new Array(14).fill(true).flatMap((_, fila) => {
            const lat = 62 - fila * 9.5;
            const {y} = aPlano(0, lat);
            const largo = 40 * Math.cos((lat * Math.PI) / 180) + 10;
            return new Array(6).fill(true).map((__, k) => {
              const x = ((((k * 150 + fila * 47 + (frame - 571) * 9 * Math.cos((lat * Math.PI) / 180)) % 900) + 900) % 900) - 60;
              return <line key={`v-${fila}-${k}`} x1={x} y1={y} x2={x + largo} y2={y} stroke="#fff4d2" strokeWidth={3} strokeLinecap="round" opacity={0.8} />;
            });
          })}
        </MapaPlano>
        <Texto name="Barrería casi todo el planeta" style={{left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 80, opacity: interpolate(frame, [634, 642], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          Barrería casi todo el planeta
        </Texto>
      </Interactive.Div>
      <Audio name="Narración escena 7" src={staticFile('001-si-la-tierra-dejara-de-girar/voz-v1/escena-07.mp3')} from={12} />
    </>
  );
};

export const Escena07 = Interactive.create({
  Component: E07Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
