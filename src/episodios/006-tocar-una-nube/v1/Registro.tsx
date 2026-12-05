import {Composition, Folder} from 'remotion';
import {Short006v1, T006} from './Short';

// Ep006 v1 · Short "¿Y si tocaras una nube?" (vertical). La duración sale de la narración aprobada.
export const Episodio006: React.FC = () => (
  <Folder name="EP006">
    <Composition id="Ep006-Short-v1" component={Short006v1} durationInFrames={T006.total} fps={30} width={1080} height={1920} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
  </Folder>
);
