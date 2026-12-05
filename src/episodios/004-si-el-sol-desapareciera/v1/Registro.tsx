import {Composition, Folder} from 'remotion';
import {Short004v1, T004} from './Short';

// Ep004 v1 · Short "¿Y si el Sol desapareciera?" (vertical). La duración sale de la narración aprobada.
export const Episodio004: React.FC = () => (
  <Folder name="EP004">
    <Composition id="Ep004-Short-v1" component={Short004v1} durationInFrames={T004.total} fps={30} width={1080} height={1920} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
  </Folder>
);
