import {Folder, Still} from 'remotion';
import {Banner} from './Banner';

// Canal · identidad de YouTube v2 (Curiosolote): solo cambia el banner (lema "Tú preguntas, Ajo
// investiga"). Foto de perfil y marca de agua siguen siendo las de la v1 (src/canal/youtube-v1/).
// Textos del canal en canal/youtube/canal-youtube-v2.md. Root.tsx solo importa <CanalYouTubeV2 />.
export const CanalYouTubeV2: React.FC = () => (
  <Folder name="Canal-YouTube-v2">
    <Still id="Canal-Banner-v2" component={Banner} width={2560} height={1440} defaultProps={{guias: false}} />
  </Folder>
);
