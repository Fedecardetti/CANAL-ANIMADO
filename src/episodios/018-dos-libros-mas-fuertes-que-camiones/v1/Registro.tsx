import {Composition, Folder} from 'remotion';
import {Short018, T018} from './Short';

export const Episodio018: React.FC = () => (
  <Folder name="EP018">
    <Composition
      id="Ep018-Short-v1"
      component={Short018}
      durationInFrames={T018.total}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{style: {backgroundColor: '#120914'}}}
    />
  </Folder>
);
