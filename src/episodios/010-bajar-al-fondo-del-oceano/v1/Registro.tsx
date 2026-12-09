import {Composition, Folder} from 'remotion';
import {Short010, T010} from './Short';

// Ep010 v1 · Short "¿Y si bajaras al fondo del océano?" (vertical). La duración sale de la narración aprobada.
export const Episodio010: React.FC = () => (
  <Folder name="EP010">
    <Composition id="Ep010-Short-v1" component={Short010} durationInFrames={T010.total} fps={30} width={1080} height={1920} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
  </Folder>
);
