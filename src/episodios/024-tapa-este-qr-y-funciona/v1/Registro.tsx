import {Composition, Folder} from 'remotion';
import {Short024, T024} from './Short';

export const Episodio024: React.FC = () => (
  <Folder name="EP024">
    <Composition
      id="Ep024-Short-v1"
      component={Short024}
      durationInFrames={T024.total}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{style: {backgroundColor: '#061418'}}}
    />
  </Folder>
);
