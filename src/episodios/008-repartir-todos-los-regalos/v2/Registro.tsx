import {Composition, Folder} from 'remotion';
import {Short008v2, T008} from './Short';

// Ep008 v2 · Short navideño "¿Y si repartieras tú todos los regalos de Navidad?" (vertical). La duración sale de la
// narración aprobada.
export const Episodio008v2: React.FC = () => (
  <Folder name="EP008-v2">
    <Composition id="Ep008-Short-v2" component={Short008v2} durationInFrames={T008.total} fps={30} width={1080} height={1920} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
  </Folder>
);
