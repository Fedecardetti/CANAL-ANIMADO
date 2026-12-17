import {Composition, Folder} from 'remotion';
import {Short016, T016} from './Short';

// Ep016 v1 · Short "Cuando borras un archivo, ¿desaparece?" (borrador con tiempos estimados, sin narración todavía).
export const Episodio016: React.FC = () => (
  <Folder name="EP016">
    <Composition
      id="Ep016-Short-v1"
      component={Short016}
      durationInFrames={T016.total}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{style: {backgroundColor: '#0b0d17'}}}
    />
  </Folder>
);
