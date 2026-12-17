import {Composition, Folder} from 'remotion';
import {Short027, T027} from './Short';

export const Episodio027: React.FC = () => (
  <Folder name="EP027">
    <Composition id="Ep027-Short-v1" component={Short027} durationInFrames={T027.total} fps={30} width={1080} height={1920} />
  </Folder>
);
