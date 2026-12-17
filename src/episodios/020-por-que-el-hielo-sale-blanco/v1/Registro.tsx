import {Composition, Folder} from 'remotion';
import {Short020, T020} from './Short';

export const Episodio020: React.FC = () => (
  <Folder name="EP020">
    <Composition
      id="Ep020-Short-v1"
      component={Short020}
      durationInFrames={T020.total}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{style: {backgroundColor: '#071321'}}}
    />
  </Folder>
);
