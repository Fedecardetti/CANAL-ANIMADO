import {Composition, Folder, Still} from 'remotion';
import {Portada025v1} from './Portada';
import {Short025_01, Short025_02, Short025_03, T025_S01, T025_S02, T025_S03} from './ShortsPuente';
import {DURACION_025_V1, ESCENAS_025_V1, Video025v1} from './Video';

// Ep025 v1 · "¿Por qué Ajo puede regenerar su cuerpo y tú no?" (video largo + portada + 3 Shorts puente + 16 escenas).
export const Episodio025: React.FC = () => (
  <>
    <Folder name="EP025">
      <Composition id="Ep025-Video-v1" component={Video025v1} durationInFrames={DURACION_025_V1} fps={30} width={1920} height={1080} />
      <Still id="Ep025-Portada-v1" component={Portada025v1} width={1280} height={720} />
      <Composition id="Ep025-Short01-v1" component={Short025_01} durationInFrames={T025_S01.total} fps={30} width={1080} height={1920} />
      <Composition id="Ep025-Short02-v1" component={Short025_02} durationInFrames={T025_S02.total} fps={30} width={1080} height={1920} />
      <Composition id="Ep025-Short03-v1" component={Short025_03} durationInFrames={T025_S03.total} fps={30} width={1080} height={1920} />
    </Folder>
    <Folder name="Ep025-v1-escenas">
      {ESCENAS_025_V1.map((e) => (
        <Composition
          key={e.id}
          id={`Ep025-v1-${e.id}`}
          component={e.Componente}
          durationInFrames={e.duracion}
          fps={30}
          width={1920}
          height={1080}
        />
      ))}
    </Folder>
  </>
);
