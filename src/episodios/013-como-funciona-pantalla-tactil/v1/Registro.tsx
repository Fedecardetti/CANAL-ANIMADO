import {Composition, Folder} from 'remotion';
import {Short013, T013} from './Short';

// Ep013 v1 · Short "Por qué tu pantalla ignora un guante" (borrador con tiempos estimados, sin narración todavía).
export const Episodio013: React.FC = () => (
  <Folder name="EP013">
    <Composition
      id="Ep013-Short-v1"
      component={Short013}
      durationInFrames={T013.total}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{style: {backgroundColor: '#0b0d17'}}}
    />
  </Folder>
);
