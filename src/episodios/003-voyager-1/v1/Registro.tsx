import {Composition, Folder, Still} from 'remotion';
import {Portada003v1} from './Portada';
import {DURACION_003_V1, ESCENAS_003_V1, Video003v1} from './Video';

// Ep003 v1 · "Voyager 1": video completo (borrador) y cada escena por separado (con su voz),
// para revisarlas y editarlas solas. Root.tsx solo importa <Episodio003 />.
export const Episodio003: React.FC = () => (
  <>
    <Folder name="EP003">
      <Composition id="Ep003-Video-v1" component={Video003v1} durationInFrames={DURACION_003_V1} fps={30} width={1920} height={1080} />
      <Still id="Ep003-Portada-v1" component={Portada003v1} width={1280} height={720} />
    </Folder>
    <Folder name="Ep003-v1-escenas">
      {ESCENAS_003_V1.map((e) => (
        <Composition key={e.id} id={`Ep003-v1-${e.id}`} component={e.Componente} durationInFrames={e.duracion} fps={30} width={1920} height={1080} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
      ))}
    </Folder>
  </>
);
