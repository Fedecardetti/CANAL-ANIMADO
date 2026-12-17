import {Composition, Folder} from 'remotion';
import {Short029, T029} from './Short';

export const Episodio029: React.FC = () => (
  <Folder name="EP029">
    <Composition id="Ep029-Short-v1" component={Short029} durationInFrames={T029.total} fps={30} width={1080} height={1920} />
  </Folder>
);
