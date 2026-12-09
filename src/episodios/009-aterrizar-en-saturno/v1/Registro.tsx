import {Composition, Folder} from 'remotion';
import {Short009, T009} from './Short';

// Ep009 v1 · Short "¿Y si aterrizaras en Saturno?" (vertical). La duración sale de la narración aprobada.
export const Episodio009: React.FC = () => (
  <Folder name="EP009">
    <Composition id="Ep009-Short-v1" component={Short009} durationInFrames={T009.total} fps={30} width={1080} height={1920} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
  </Folder>
);
