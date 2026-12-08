import {Composition, Folder} from 'remotion';
import {Short01v2, T01} from './Short01';
import {Short02v2, T02} from './Short02';
import {Short03v2, T03} from './Short03';

// Ep001 v2 · Shorts 01, 02 y 03 rehechos en vertical, arrancando con el dato (los v1 siguen registrados en la
// carpeta EP001 y no se tocan). La duración sale de los tramos de la narración aprobada del 001.
export const Episodio001ShortsV2: React.FC = () => (
  <Folder name="EP001-Shorts-v2">
    <Composition id="Ep001-Short01-v2" component={Short01v2} durationInFrames={T01.total} fps={30} width={1080} height={1920} />
    <Composition id="Ep001-Short02-v2" component={Short02v2} durationInFrames={T02.total} fps={30} width={1080} height={1920} />
    <Composition id="Ep001-Short03-v2" component={Short03v2} durationInFrames={T03.total} fps={30} width={1080} height={1920} />
  </Folder>
);
