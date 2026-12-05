import {Audio} from '@remotion/media';
import {staticFile, Track} from 'remotion';

export const Efectos001v1 = ({inicios}: {inicios: number[]}) => (
  <Track name="Efectos suaves">
    <Audio name="Ráfaga de viento" from={inicios[6] + 120} src={staticFile('001-si-la-tierra-dejara-de-girar/efectos/viento-v1.mp3')} volume={0.12} />
    <Audio name="Ola del océano" from={inicios[7] + 150} src={staticFile('001-si-la-tierra-dejara-de-girar/efectos/agua-v1.mp3')} volume={0.12} />
    <Audio name="Cambio en la balanza" from={inicios[12] + 936} src={staticFile('001-si-la-tierra-dejara-de-girar/efectos/campana-v1.mp3')} volume={0.09} />
  </Track>
);
