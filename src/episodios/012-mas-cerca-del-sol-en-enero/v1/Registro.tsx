import {Composition, Folder, Still} from 'remotion';
import {Portada012v1} from './Portada';
import {DURACION_012_V1, ESCENAS_012_V1, Video012v1} from './Video';

// Ep012 v1 · "2 de enero: más cerca del Sol… ¿y hace frío?": video completo y portada (borradores) y cada escena por
// separado (con su voz), para revisarlas y editarlas solas. Root.tsx solo importa <Episodio012 />.
export const Episodio012: React.FC = () => (
  <>
    <Folder name="EP012">
      <Composition id="Ep012-Video-v1" component={Video012v1} durationInFrames={DURACION_012_V1} fps={30} width={1920} height={1080} />
      <Still id="Ep012-Portada-v1" component={Portada012v1} width={1280} height={720} />
    </Folder>
    <Folder name="Ep012-v1-escenas">
      {ESCENAS_012_V1.map((e) => (
        <Composition key={e.id} id={`Ep012-v1-${e.id}`} component={e.Componente} durationInFrames={e.duracion} fps={30} width={1920} height={1080} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
      ))}
    </Folder>
  </>
);
