import {Composition, Folder} from 'remotion';
import {Short017, T017} from './Short';

export const Episodio017: React.FC = () => (
  <Folder name="EP017">
    <Composition
      id="Ep017-Short-v1"
      component={Short017}
      durationInFrames={T017.total}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{style: {backgroundColor: '#0d081d'}}}
    />
  </Folder>
);
