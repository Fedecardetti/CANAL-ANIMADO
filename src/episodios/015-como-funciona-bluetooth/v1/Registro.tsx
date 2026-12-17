import {Composition, Folder} from 'remotion';
import {Short015, T015} from './Short';

// Ep015 v1 · Short "Por qué tu Bluetooth no se mezcla con nadie" (borrador con tiempos estimados, sin narración todavía).
export const Episodio015: React.FC = () => (
  <Folder name="EP015">
    <Composition
      id="Ep015-Short-v1"
      component={Short015}
      durationInFrames={T015.total}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{style: {backgroundColor: '#0b0d17'}}}
    />
  </Folder>
);
