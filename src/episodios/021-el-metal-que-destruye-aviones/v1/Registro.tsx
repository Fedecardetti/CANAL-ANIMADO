import {Composition, Folder} from 'remotion';
import {Short021, T021} from './Short';

export const Episodio021: React.FC = () => (
  <Folder name="EP021">
    <Composition
      id="Ep021-Short-v1"
      component={Short021}
      durationInFrames={T021.total}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{style: {backgroundColor: '#120b08'}}}
    />
  </Folder>
);
