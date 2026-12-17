import {Composition, Folder} from 'remotion';
import {Short014, T014} from './Short';

// Ep014 v1 · Short "Cómo tus auriculares fabrican silencio" (borrador con tiempos estimados, sin narración todavía).
export const Episodio014: React.FC = () => (
  <Folder name="EP014">
    <Composition
      id="Ep014-Short-v1"
      component={Short014}
      durationInFrames={T014.total}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{style: {backgroundColor: '#0b0d17'}}}
    />
  </Folder>
);
