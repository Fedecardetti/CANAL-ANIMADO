import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {MapaPlano} from '../../../../comun/espacio/MapaPlano';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';

// Escena 12 · El nuevo mapa del mundo (599 fotogramas; voz desde el 12).
// Mapa actual → se borran los continentes (150–250) · aparece un único supercontinente a lo
// largo del ecuador, entre un océano norte y un océano sur más grande (258–413) · se destaca el sur (442).
// Ilustración propia basada en los resultados de W. Fraczek (Esri); no copia sus mapas.
const borde = (base: number, amplitud: number, fase: number) =>
  new Array(33).fill(true).map((_, i) => {
    const x = i * 25;
    return {x, y: base + amplitud * (Math.sin(i * 0.9 + fase) * 0.6 + Math.sin(i * 0.37 + fase * 2) * 0.4)};
  });

const NORTE = borde(85, 14, 0.4);
const SUR = borde(268, 12, 1.7);

const E12Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const crece = interpolate(frame, [258, 330], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const ecuador = 200;
  const continente = `M ${NORTE.map((p) => `${p.x} ${(ecuador + (p.y - ecuador) * crece).toFixed(1)}`).join(' L ')} L ${[...SUR]
    .reverse()
    .map((p) => `${p.x} ${(ecuador + (p.y - ecuador) * crece).toFixed(1)}`)
    .join(' L ')} Z`;
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Texto name="Título del mapa" style={{left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, opacity: interpolate(frame, [12, 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Sin el giro: el nuevo mapa del mundo
      </Texto>
      <MapaPlano
        name="Mapa"
        colorOceano="#3159b8"
        colorTierra="#45b07a"
        opacidadContinentes={interpolate(frame, [150, 250], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
        style={{left: 160, top: 170, scale: 2, transformOrigin: '0 0'}}
      >
        <path d={continente} fill="#45b07a" stroke="#3a9a6a" strokeWidth={3} strokeLinejoin="round" opacity={crece > 0 ? 1 : 0} />
        <path d="M 0 200 L 800 200" stroke="#f4c430" strokeWidth={1.5} strokeDasharray="6 6" opacity={interpolate(frame, [240, 258, 330, 360], [0, 0.8, 0.8, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
        <rect x={2} y={272} width={796} height={126} rx={18} fill="none" stroke="#7fc8ff" strokeWidth={4} opacity={interpolate(frame, [442, 452, 560, 575], [0, 1, 1, 0.5], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
      </MapaPlano>
      <Texto name="Océano norte" style={{left: 0, right: 0, top: 220, textAlign: 'center', fontSize: 52, textShadow: '0 3px 12px #0b0d17', opacity: interpolate(frame, [202, 210], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Océano norte
      </Texto>
      <Texto name="Supercontinente ecuatorial" style={{left: 0, right: 0, top: 500, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#fff4d2', textShadow: '0 3px 12px #0b0d17', opacity: interpolate(frame, [312, 320], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Supercontinente ecuatorial
      </Texto>
      <Texto
        name="Océano sur (el más grande)"
        style={{
          left: 0,
          right: 0,
          top: 800,
          textAlign: 'center',
          fontSize: 52,
          textShadow: '0 3px 12px #0b0d17',
          opacity: interpolate(frame, [212, 220], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          scale: interpolate(frame, [442, 452, 462], [1, 1.15, 1.08], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}
      >
        Océano sur <span style={{color: '#7fc8ff', opacity: interpolate(frame, [442, 450], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>(el más grande)</span>
      </Texto>
      <Texto name="Crédito del análisis" style={{left: 160, top: 985, fontSize: 28, fontWeight: 700, opacity: 0.65}}>
        Ilustración basada en el análisis de W. Fraczek (Esri)
      </Texto>
      <Audio name="Narración escena 12" src={staticFile('001-si-la-tierra-dejara-de-girar/voz-v1/escena-12.mp3')} from={12} />
    </>
  );
};

export const Escena12 = Interactive.create({
  Component: E12Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
