import {Composition, Folder, Still} from 'remotion';
import {AjoAnimacion} from './canal/personaje/ajo-v1/AjoAnimacion';
import {HojaAjo} from './canal/personaje/ajo-v1/HojaAjo';
import {Piezas} from './canal/piezas-v1/Piezas';
import {PropuestasPersonaje} from './canal/personaje/propuestas-v1/Propuestas';
import {Escena01} from './episodios/001-si-la-tierra-dejara-de-girar/v1/escenas/E01Gancho';
import {Escena02} from './episodios/001-si-la-tierra-dejara-de-girar/v1/escenas/E02Promesa';
import {Escena03} from './episodios/001-si-la-tierra-dejara-de-girar/v1/escenas/E03NoLoSentimos';
import {Escena04} from './episodios/001-si-la-tierra-dejara-de-girar/v1/escenas/E04QueTanRapido';
import {Escena05} from './episodios/001-si-la-tierra-dejara-de-girar/v1/escenas/E05Frenazo';
import {Escena06} from './episodios/001-si-la-tierra-dejara-de-girar/v1/escenas/E06NoAlEspacio';
import {Escena07} from './episodios/001-si-la-tierra-dejara-de-girar/v1/escenas/E07Viento';
import {Escena08} from './episodios/001-si-la-tierra-dejara-de-girar/v1/escenas/E08Oceanos';
import {Escena09} from './episodios/001-si-la-tierra-dejara-de-girar/v1/escenas/E09Despacio';
import {Escena10} from './episodios/001-si-la-tierra-dejara-de-girar/v1/escenas/E10DiaDeUnAno';
import {Escena11} from './episodios/001-si-la-tierra-dejara-de-girar/v1/escenas/E11MarSeMuda';
import {Escena12} from './episodios/001-si-la-tierra-dejara-de-girar/v1/escenas/E12NuevoMapa';
import {Escena13} from './episodios/001-si-la-tierra-dejara-de-girar/v1/escenas/E13ClimaPeso';
import {Escena14} from './episodios/001-si-la-tierra-dejara-de-girar/v1/escenas/E14CampoMagnetico';
import {Escena15} from './episodios/001-si-la-tierra-dejara-de-girar/v1/escenas/E15YaEstaPasando';
import {Escena16} from './episodios/001-si-la-tierra-dejara-de-girar/v1/escenas/E16Dinosaurios';
import {Escena17} from './episodios/001-si-la-tierra-dejara-de-girar/v1/escenas/E17Futuro';
import {Escena18} from './episodios/001-si-la-tierra-dejara-de-girar/v1/escenas/E18Cierre';
import {PantallaFinal} from './episodios/001-si-la-tierra-dejara-de-girar/v1/escenas/Final';
import {DURACION_001_V1, Video001v1} from './episodios/001-si-la-tierra-dejara-de-girar/v1/Video';
import {PruebaCanal} from './episodios/000-prueba-canal/v1/PruebaCanal';

// Registro de todas las animaciones del canal.
// Convención de IDs: Ep<NNN>-Video-v<N> y Ep<NNN>-Portada-v<N>; piezas del canal: Canal-<Pieza>-v<N>.
// Nunca borrar ni modificar la composición de una versión aprobada: crear una nueva.
export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 000 · Prueba del canal (ensayo técnico, no se publica) */}
      <Composition
        id="Ep000-Video-v1"
        component={PruebaCanal}
        durationInFrames={240}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Canal · propuestas de personaje y paleta (lámina fija) */}
      <Still
        id="Canal-Personaje-Propuestas-v1"
        component={PropuestasPersonaje}
        width={1920}
        height={1080}
      />

      {/* Ep001 v1 · video completo (borrador): 18 escenas + pantalla final, 8 min 7 s */}
      <Composition id="Ep001-Video-v1" component={Video001v1} durationInFrames={DURACION_001_V1} fps={30} width={1920} height={1080} />

      {/* Ep001 v1 · escenas por separado (cada una con su voz), para revisarlas y editarlas solas */}
      <Folder name="Ep001-v1-escenas">
        <Composition id="Ep001-v1-E01" component={Escena01} durationInFrames={329} fps={30} width={1920} height={1080} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
        <Composition id="Ep001-v1-E02" component={Escena02} durationInFrames={551} fps={30} width={1920} height={1080} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
        <Composition id="Ep001-v1-E03" component={Escena03} durationInFrames={861} fps={30} width={1920} height={1080} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
        <Composition id="Ep001-v1-E04" component={Escena04} durationInFrames={1119} fps={30} width={1920} height={1080} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
        <Composition id="Ep001-v1-E05" component={Escena05} durationInFrames={906} fps={30} width={1920} height={1080} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
        <Composition id="Ep001-v1-E06" component={Escena06} durationInFrames={522} fps={30} width={1920} height={1080} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
        <Composition id="Ep001-v1-E07" component={Escena07} durationInFrames={741} fps={30} width={1920} height={1080} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
        <Composition id="Ep001-v1-E08" component={Escena08} durationInFrames={802} fps={30} width={1920} height={1080} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
        <Composition id="Ep001-v1-E09" component={Escena09} durationInFrames={1211} fps={30} width={1920} height={1080} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
        <Composition id="Ep001-v1-E10" component={Escena10} durationInFrames={683} fps={30} width={1920} height={1080} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
        <Composition id="Ep001-v1-E11" component={Escena11} durationInFrames={875} fps={30} width={1920} height={1080} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
        <Composition id="Ep001-v1-E12" component={Escena12} durationInFrames={599} fps={30} width={1920} height={1080} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
        <Composition id="Ep001-v1-E13" component={Escena13} durationInFrames={1069} fps={30} width={1920} height={1080} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
        <Composition id="Ep001-v1-E14" component={Escena14} durationInFrames={956} fps={30} width={1920} height={1080} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
        <Composition id="Ep001-v1-E15" component={Escena15} durationInFrames={1015} fps={30} width={1920} height={1080} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
        <Composition id="Ep001-v1-E16" component={Escena16} durationInFrames={606} fps={30} width={1920} height={1080} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
        <Composition id="Ep001-v1-E17" component={Escena17} durationInFrames={938} fps={30} width={1920} height={1080} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
        <Composition id="Ep001-v1-E18" component={Escena18} durationInFrames={446} fps={30} width={1920} height={1080} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
        <Composition id="Ep001-v1-Final" component={PantallaFinal} durationInFrames={600} fps={30} width={1920} height={1080} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
      </Folder>

      {/* Canal · piezas reutilizables de src/comun/ (Tierra, Luna, Sol, gráficos) */}
      <Still id="Canal-Piezas-v1" component={Piezas} width={1920} height={1080} />

      {/* Canal · Ajo, el personaje: hoja de expresiones y poses, y demostración en movimiento */}
      <Still id="Canal-Personaje-Ajo-Hoja-v1" component={HojaAjo} width={1920} height={1080} />
      <Composition
        id="Canal-Personaje-Ajo-Animacion-v1"
        component={AjoAnimacion}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
