import {Composition, Folder} from 'remotion';
import {Short022, T022} from './Short';

export const Episodio022: React.FC = () => (
  <Folder name="EP022">
    <Composition
      id="Ep022-Short-v1"
      component={Short022}
      durationInFrames={T022.total}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{style: {backgroundColor: '#09061a'}}}
    />
  </Folder>
);
