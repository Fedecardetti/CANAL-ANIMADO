import {Composition, Folder} from 'remotion';
import {Short019, T019} from './Short';

export const Episodio019: React.FC = () => (
  <Folder name="EP019">
    <Composition
      id="Ep019-Short-v1"
      component={Short019}
      durationInFrames={T019.total}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{style: {backgroundColor: '#071318'}}}
    />
  </Folder>
);
