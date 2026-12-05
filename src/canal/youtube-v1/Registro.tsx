import {Folder, Still} from 'remotion';
import {Banner} from './Banner';
import {MarcaDeAgua, Perfil} from './Perfil';
import {VistaCanal} from './Vista';

// Canal · identidad de YouTube v1 (Curiosolote): foto de perfil, banner, marca de agua y la
// lámina de revisión. Textos del canal en canal/youtube/canal-youtube-v1.md.
// Root.tsx solo importa <CanalYouTube />.
export const CanalYouTube: React.FC = () => (
  <Folder name="Canal-YouTube-v1">
    <Still id="Canal-Perfil-v1" component={Perfil} width={800} height={800} defaultProps={{fondo: 'noche' as const}} />
    <Still id="Canal-PerfilTurquesa-v1" component={Perfil} width={800} height={800} defaultProps={{fondo: 'turquesa' as const}} />
    <Still id="Canal-Banner-v1" component={Banner} width={2560} height={1440} defaultProps={{guias: false}} />
    <Still id="Canal-MarcaDeAgua-v1" component={MarcaDeAgua} width={300} height={300} />
    <Still id="Canal-YouTube-Vista-v1" component={VistaCanal} width={1920} height={1080} />
  </Folder>
);
