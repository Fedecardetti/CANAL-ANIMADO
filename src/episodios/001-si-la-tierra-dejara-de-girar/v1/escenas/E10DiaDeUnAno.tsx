import {Audio} from '@remotion/media';
import {Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Sol} from '../../../../comun/espacio/Sol';
import {Ficha} from '../../../../comun/graficos/Ficha';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {Termometro} from '../../../../comun/objetos/Instrumentos';

// Escena 10 · Un día que dura un año (683 fotogramas; voz desde el 12).
// Órbita vista desde arriba: la Tierra, sin girar sobre sí misma, da la vuelta al Sol (desde 173).
// La marca roja ("tú") mira al Sol en la mitad derecha de la órbita (6 meses de día, 374) y le da
// la espalda en la izquierda (6 meses de noche, 427). Termómetros: calor (480) y frío (571).
const CX = 960;
const CY = 615;
const RX = 430;
const RY = 245;

const E10Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const theta = (Math.max(0, frame - 173) / 330) * 2 * Math.PI;
  const x = CX + RX * Math.cos(theta);
  const y = CY + RY * Math.sin(theta);
  const haciaSol = (Math.atan2(CY - y, CX - x) * 180) / Math.PI;
  const esDia = Math.cos(theta) > 0;
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={140} semilla={10} />
      <Ficha name="Ficha cambio 1" etiqueta="Cambio 1" titulo="El día" color="#f4c430" style={{left: 0, right: 0, marginLeft: 'auto', marginRight: 'auto', width: 'fit-content', top: 30, scale: 0.7, opacity: interpolate(frame, [12, 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
      <Interactive.Svg name="Órbita y mitades" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: interpolate(frame, [60, 75], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="none" stroke="#fff4d2" strokeOpacity={0.35} strokeWidth={4} strokeDasharray="6 14" />
        <path d={`M ${CX} ${CY - RY} A ${RX} ${RY} 0 0 1 ${CX} ${CY + RY}`} fill="none" stroke="#f4c430" strokeWidth={14} strokeLinecap="round" opacity={interpolate(frame, [374, 384], [0, 0.85], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
        <path d={`M ${CX} ${CY + RY} A ${RX} ${RY} 0 0 1 ${CX} ${CY - RY}`} fill="none" stroke="#7b61ff" strokeWidth={14} strokeLinecap="round" opacity={interpolate(frame, [427, 437], [0, 0.85], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
      </Interactive.Svg>
      <Sol name="Sol" color="#f4c430" halo="#ffb347" style={{left: CX - 150, top: CY - 150, scale: 0.75}} />
      <Interactive.Svg name="Tierra en órbita (sin girar)" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: interpolate(frame, [60, 75], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <circle cx={x} cy={y} r={50} fill="#1d2a5a" />
        <path d="M 0 -50 A 50 50 0 0 1 0 50 Z" fill="#4a78e0" transform={`translate(${x} ${y}) rotate(${haciaSol})`} />
        <circle cx={x} cy={y} r={50} fill="none" stroke="#8fd3ff" strokeOpacity={0.4} strokeWidth={4} />
        <circle cx={x - 50} cy={y} r={11} fill="#e63946" stroke="#fff4d2" strokeWidth={3} />
        <text x={x - 50} y={y + 44} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={24} fill="#fff4d2" stroke="#0b0d17" strokeWidth={5} paintOrder="stroke">
          tú
        </text>
        {frame >= 173 ? (
          <text x={x} y={y - 68} textAnchor="middle" fontFamily="Fredoka" fontWeight={600} fontSize={34} fill={esDia ? '#f4c430' : '#b3a6ff'}>
            {esDia ? 'DÍA' : 'NOCHE'}
          </text>
        ) : null}
      </Interactive.Svg>
      <Texto name="Seis meses de día" style={{left: 1180, top: 215, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 56, color: '#f4c430', opacity: interpolate(frame, [374, 382], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        6 meses de día
      </Texto>
      <Texto name="Seis meses de noche" style={{left: 330, top: 215, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 56, color: '#b3a6ff', opacity: interpolate(frame, [427, 435], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        6 meses de noche
      </Texto>
      <Texto name="Aunque dejara de girar" style={{left: 0, right: 0, top: 940, textAlign: 'center', fontSize: 50, opacity: interpolate(frame, [85, 93, 165, 173], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Aunque dejara de girar sobre sí misma…
      </Texto>
      <Texto name="Seguiría girando alrededor del Sol" style={{left: 0, right: 0, top: 940, textAlign: 'center', fontSize: 50, opacity: interpolate(frame, [173, 181, 251, 259], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        …seguiría dando vueltas alrededor del Sol.
      </Texto>
      <Texto name="El Sol cruzaría el cielo una vez al año" style={{left: 0, right: 0, top: 940, textAlign: 'center', fontSize: 50, color: '#f4c430', opacity: interpolate(frame, [259, 267, 366, 374], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        El Sol cruzaría el cielo una sola vez al año.
      </Texto>
      <Termometro name="Termómetro caliente" nivel={interpolate(frame, [480, 552], [0.5, 0.96], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} color="#e63946" style={{left: 1690, top: 380, opacity: interpolate(frame, [476, 486], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
      <Texto name="Calor" style={{left: 1650, width: 220, top: 820, textAlign: 'center', fontSize: 46, color: '#e63946', opacity: interpolate(frame, [480, 488], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Calor
      </Texto>
      <Termometro name="Termómetro frío" nivel={interpolate(frame, [571, 624], [0.5, 0.06], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} color="#7fc8ff" style={{left: 90, top: 380, opacity: interpolate(frame, [567, 577], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
      <Texto name="Frío" style={{left: 50, width: 220, top: 820, textAlign: 'center', fontSize: 46, color: '#7fc8ff', opacity: interpolate(frame, [571, 579], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Frío
      </Texto>
      <Audio name="Narración escena 10" src={staticFile('001-si-la-tierra-dejara-de-girar/voz-v1/escena-10.mp3')} from={12} />
    </>
  );
};

export const Escena10 = Interactive.create({
  Component: E10Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
