import {Composition, Folder} from 'remotion';
import {Short005v1, T005} from './Short';

// Ep005 v1 · Short "¿Y si cayeras por un túnel que atraviesa la Tierra?" (vertical).
export const Episodio005: React.FC = () => (
  <Folder name="EP005">
    <Composition id="Ep005-Short-v1" component={Short005v1} durationInFrames={T005.total} fps={30} width={1080} height={1920} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
  </Folder>
);
