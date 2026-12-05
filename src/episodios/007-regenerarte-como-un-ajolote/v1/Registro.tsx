import {Composition, Folder} from 'remotion';
import {Short007v1, T007} from './Short';

// Ep007 v1 · Short "¿Y si te regeneraras como un ajolote?" (vertical). La duración sale de la narración aprobada.
export const Episodio007: React.FC = () => (
  <Folder name="EP007">
    <Composition id="Ep007-Short-v1" component={Short007v1} durationInFrames={T007.total} fps={30} width={1080} height={1920} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
  </Folder>
);
