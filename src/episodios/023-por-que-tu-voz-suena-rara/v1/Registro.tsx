import {Composition, Folder} from 'remotion';
import {Short023, T023} from './Short';

export const Episodio023: React.FC = () => (
  <Folder name="EP023">
    <Composition
      id="Ep023-Short-v1"
      component={Short023}
      durationInFrames={T023.total}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{style: {backgroundColor: '#12060d'}}}
    />
  </Folder>
);
