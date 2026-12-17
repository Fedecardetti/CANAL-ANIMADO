import {Composition, Folder} from 'remotion';
import {Short028, T028} from './Short';

export const Episodio028: React.FC = () => (
  <Folder name="EP028">
    <Composition id="Ep028-Short-v1" component={Short028} durationInFrames={T028.total} fps={30} width={1080} height={1920} />
  </Folder>
);
