import {Composition, Folder, Still} from 'remotion';
import {PruebaSkills} from './episodios/000-prueba-skills/v1/Video';
import {PruebaSkills as PruebaSkillsV2} from './episodios/000-prueba-skills/v2/Video';
import {Episodio002} from './episodios/002-el-nino/v1/Registro';
import {Episodio003} from './episodios/003-voyager-1/v1/Registro';
import {Episodio004} from './episodios/004-si-el-sol-desapareciera/v1/Registro';
import {Episodio005} from './episodios/005-tunel-a-traves-de-la-tierra/v1/Registro';
import {Episodio006} from './episodios/006-tocar-una-nube/v1/Registro';
import {Episodio007} from './episodios/007-regenerarte-como-un-ajolote/v1/Registro';
import {Episodio008} from './episodios/008-repartir-todos-los-regalos/v1/Registro';
import {Episodio008v2} from './episodios/008-repartir-todos-los-regalos/v2/Registro';
import {Episodio009} from './episodios/009-aterrizar-en-saturno/v1/Registro';
import {Episodio010} from './episodios/010-bajar-al-fondo-del-oceano/v1/Registro';
import {Episodio011} from './episodios/011-medir-un-centimetro/v1/Registro';
import {Episodio012} from './episodios/012-mas-cerca-del-sol-en-enero/v1/Registro';
import {Episodio013} from './episodios/013-como-funciona-pantalla-tactil/v1/Registro';
import {Episodio014} from './episodios/014-cancelacion-de-ruido/v1/Registro';
import {Episodio015} from './episodios/015-como-funciona-bluetooth/v1/Registro';
import {Episodio016} from './episodios/016-que-pasa-al-borrar-un-archivo/v1/Registro';
import {Episodio017} from './episodios/017-patas-hidraulicas-de-arana/v1/Registro';
import {Episodio018} from './episodios/018-dos-libros-mas-fuertes-que-camiones/v1/Registro';
import {Episodio019} from './episodios/019-el-objeto-mas-filoso-del-mundo/v1/Registro';
import {Episodio020} from './episodios/020-por-que-el-hielo-sale-blanco/v1/Registro';
import {Episodio021} from './episodios/021-el-metal-que-destruye-aviones/v1/Registro';
import {Episodio022} from './episodios/022-punto-ciego-en-tu-ojo/v1/Registro';
import {Episodio023} from './episodios/023-por-que-tu-voz-suena-rara/v1/Registro';
import {Episodio024} from './episodios/024-tapa-este-qr-y-funciona/v1/Registro';
import {Episodio025} from './episodios/025-por-que-ajo-regenera-su-cuerpo/v1/Registro';
import {Episodio026} from './episodios/026-si-cayeras-en-un-volcan-de-lava/v1/Registro';
import {Episodio027} from './episodios/027-si-no-parpadearas-24-horas/v1/Registro';
import {Episodio028} from './episodios/028-si-tus-huesos-fueran-de-acero/v1/Registro';
import {Episodio029} from './episodios/029-si-la-gravedad-se-duplicara-un-minuto/v1/Registro';
import {Portada001v1} from './episodios/001-si-la-tierra-dejara-de-girar/v1/Portada';
import {Short001v1} from './episodios/001-si-la-tierra-dejara-de-girar/v1/Short';
import {Episodio001ShortsV2} from './episodios/001-si-la-tierra-dejara-de-girar/v2/Registro';
import {CanalYouTube} from './canal/youtube-v1/Registro';
import {CanalYouTubeV2} from './canal/youtube-v2/Registro';
import {AjoAnimacion} from './canal/personaje/ajo-v1/AjoAnimacion';
import {HojaAjo} from './canal/personaje/ajo-v1/HojaAjo';
import {AnimacionAjoNavidad, HojaAjoNavidad} from './canal/personaje/ajo-navidad-v1/HojaAjoNavidad';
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
      <Composition id="Ep000-PruebaSkills-v1" component={PruebaSkills} durationInFrames={300} fps={30} width={1920} height={1080} />
      <Composition id="Ep000-PruebaSkills-v2" component={PruebaSkillsV2} durationInFrames={300} fps={30} width={1920} height={1080} />
      <Episodio002 />
      {/* Ep003 v1 · "Voyager 1" (borrador): 17 escenas + pantalla final, 8 min 57 s */}
      <Episodio003 />
      {/* Shorts originales "¿Qué pasaría si…?" de 30 s (borrador): 004 Sol, 005 túnel, 006 nube, 007 ajolote */}
      <Episodio004 />
      <Episodio005 />
      <Episodio006 />
      <Episodio007 />
      {/* Short navideño 008: "¿Y si repartieras tú todos los regalos de Navidad?", Ajo con gorrito. v1 aprobada; v2 = la
          misma con música solo instrumental (borrador) */}
      <Episodio008 />
      <Episodio008v2 />
      {/* Shorts "¿Qué pasaría si…?" 009 Saturno, 010 fondo del océano y 011 un centímetro (v1 aprobados el 2026-12-08) */}
      <Episodio009 />
      <Episodio010 />
      <Episodio011 />
      {/* Ep012 v1 · "2 de enero: más cerca del Sol… ¿y hace frío?" (borrador): 16 escenas + pantalla final */}
      <Episodio012 />
      {/* Shorts "POR DENTRO" (ingeniería cotidiana) 013 pantalla táctil, 014 ANC, 015 Bluetooth y 016 borrar archivo (borradores sin narración) */}
      <Episodio013 />
      <Episodio014 />
      <Episodio015 />
      <Episodio016 />
      {/* Shorts "POR DENTRO" (lupa de rayos X, 28–34 s) 017 araña hidráulica, 018 libros vs camiones, 019 filo #1, 020 hielo blanco y 021 galio (borradores) */}
      <Episodio017 />
      <Episodio018 />
      <Episodio019 />
      <Episodio020 />
      <Episodio021 />
      {/* Shorts de alto engagement 022 punto ciego (prueba en vivo), 023 voz grabada y 024 QR real nivel H (borradores) */}
      <Episodio022 />
      <Episodio023 />
      <Episodio024 />
      {/* Ep025 v1 · "¿Por qué Ajo puede regenerar su cuerpo y tú no?" (largo + portada + 3 Shorts puente en fondos temáticos nuevos) */}
      <Episodio025 />
      {/* Shorts "¿Qué pasaría si…?" 026 lava, 027 24 h sin parpadear, 028 huesos de acero y 029 doble gravedad (borradores) */}
      <Episodio026 />
      <Episodio027 />
      <Episodio028 />
      <Episodio029 />
      {/* 000 · Prueba del canal (ensayo técnico, no se publica) */}

      {/* Canal · propuestas de personaje y paleta (lámina fija) */}
      <Still
        id="Canal-Personaje-Propuestas-v1"
        component={PropuestasPersonaje}
        width={1920}
        height={1080}
      />

      {/* Ep001 v1 · video completo (borrador): 18 escenas + pantalla final, 8 min 1 s */}
      <Folder name="EP001">
        <Composition id="Ep001-Short-v1" component={Short001v1} durationInFrames={792} fps={30} width={1080} height={1920} defaultProps={{numero: 1, titulo: 'La Tierra gira. ¿Por qué no lo sientes?'}} />
        <Composition id="Ep001-Video-v1" component={Video001v1} durationInFrames={DURACION_001_V1} fps={30} width={1920} height={1080} />
        <Composition id="Ep001-Short02-v1" component={Short001v1} durationInFrames={1374} fps={30} width={1080} height={1920} defaultProps={{numero: 2, titulo: 'Sin giro, el mar cambiaría de lugar'}} />
        <Composition id="Ep001-Short03-v1" component={Short001v1} durationInFrames={1372} fps={30} width={1080} height={1920} defaultProps={{numero: 3, titulo: 'La Luna está frenando la Tierra'}} />
        <Composition
          id="Ep000-Video-v1"
          component={PruebaCanal}
          durationInFrames={240}
          fps={30}
          width={1920}
          height={1080}
        />
        <Still id="Ep001-Portada-v1" component={Portada001v1} width={1280} height={720} />
        <Still id="Canal-Piezas-v1" component={Piezas} width={1920} height={1080} />
      </Folder>
      {/* Ep001 v2 · Shorts 02 y 03 rehechos en vertical (aprobados el 2026-12-07); los v1 de arriba no se tocan */}
      <Episodio001ShortsV2 />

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
        <Composition id="Ep001-v1-Final" component={PantallaFinal} durationInFrames={420} fps={30} width={1920} height={1080} defaultProps={{style: {backgroundColor: '#0b0d17'}}} />
      </Folder>

      {/* Canal · piezas reutilizables de src/comun/ (Tierra, Luna, Sol, gráficos) */}

      {/* Canal · YouTube v1 (Curiosolote): foto de perfil, banner, marca de agua y lámina de revisión */}
      <CanalYouTube />
      {/* Canal · YouTube v2: banner con el lema "Tú preguntas, Ajo investiga" */}
      <CanalYouTubeV2 />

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
      {/* Canal · Ajo con el gorro de Navidad (para el Short navideño 008): hoja fija y prueba en movimiento */}
      <Still id="Canal-Personaje-AjoNavidad-Hoja-v1" component={HojaAjoNavidad} width={1920} height={1080} />
      <Composition id="Canal-Personaje-AjoNavidad-Animacion-v1" component={AnimacionAjoNavidad} durationInFrames={180} fps={30} width={1920} height={1080} />
    </>
  );
};
