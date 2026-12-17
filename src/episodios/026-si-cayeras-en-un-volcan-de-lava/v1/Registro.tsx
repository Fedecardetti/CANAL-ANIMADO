import {Composition, Folder} from 'remotion';
import {Short026, T026} from './Short';

export const Episodio026: React.FC = () => (
  <Folder name="EP026">
    <Composition id="Ep026-Short-v1" component={Short026} durationInFrames={T026.total} fps={30} width={1080} height={1920} />
  </Folder>
);
