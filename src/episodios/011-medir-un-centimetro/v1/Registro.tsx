import {Composition, Folder} from 'remotion';
import {Short011, T011} from './Short';

// Ep011 v1 · Short "¿Y si midieras 1 centímetro?" (vertical). La duración sale de la narración aprobada.
export const Episodio011: React.FC = () => (
  <Folder name="EP011">
    <Composition id="Ep011-Short-v1" component={Short011} durationInFrames={T011.total} fps={30} width={1080} height={1920} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
  </Folder>
);
