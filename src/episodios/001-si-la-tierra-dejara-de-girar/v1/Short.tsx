import {Audio} from '@remotion/media';
import {AbsoluteFill, Interactive, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import cortes from '../../../../public/001-si-la-tierra-dejara-de-girar/shorts-v1/cortes.json';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Escena03} from './escenas/E03NoLoSentimos';
import {Escena11} from './escenas/E11MarSeMuda';
import {Escena12} from './escenas/E12NuevoMapa';
import {Escena15} from './escenas/E15YaEstaPasando';
import {Escena16} from './escenas/E16Dinosaurios';
import '../../../comun/fuentes';

const escenas: Record<number, typeof Escena03> = {3: Escena03, 11: Escena11, 12: Escena12, 15: Escena15, 16: Escena16};

const SubtitulosShort = ({numero}: {numero: number}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const texto = cortes[numero - 1].captions.find(c => frame * 1000 / fps >= c.startMs && frame * 1000 / fps < c.endMs)?.text;
  return (
    <Interactive.Div name="Subtítulos sincronizados" style={{position: 'absolute', left: 100, top: 1135, width: 840, color: '#fff4d2', fontFamily: 'Nunito', fontSize: 62, lineHeight: 1.22, fontWeight: 800, textAlign: 'center'}}>
      {texto}
    </Interactive.Div>
  );
};

const MusicaShort = () => {
  const {durationInFrames} = useVideoConfig();
  return <Audio name="Música suave" src={staticFile('001-si-la-tierra-dejara-de-girar/musica/musica-v1.mp3')} volume={f => interpolate(f, [0, 15, durationInFrames - 24, durationInFrames - 1], [0, 0.13, 0.13, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />;
};

export const Short001v1 = ({numero, titulo}: {numero: number; titulo: string}) => {
  const corte = cortes[numero - 1];
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #2b3160, #0b0d17 72%)', overflow: 'hidden'}}>
      <Interactive.Div name="Serie" style={{position: 'absolute', top: 116, left: 100, color: '#5fe0d0', fontFamily: 'Nunito', fontWeight: 800, fontSize: 30, letterSpacing: 4}}>¿QUÉ PASARÍA SI…?</Interactive.Div>
      <Interactive.Div name="Gancho vertical" style={{position: 'absolute', top: 208, left: 100, width: 840, color: '#f4c430', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 88, lineHeight: 1.06}}>{titulo}</Interactive.Div>
      <Interactive.Div name="Animación completa sin recorte" style={{position: 'absolute', left: 60, top: 530, width: 960, height: 540, borderRadius: 28, overflow: 'hidden', boxShadow: '0 0 0 3px #5fe0d040'}}>
        <div style={{width: 1920, height: 1080, scale: '0.5', transformOrigin: '0 0'}}>
          {corte.segmentos.map(s => {
            const Escena = escenas[s.escena];
            return <Sequence key={s.escena} name={`Escena ${s.escena}`} from={s.inicio} trimBefore={s.desde} durationInFrames={s.hasta - s.desde} width={1920} height={1080}><Escena style={{backgroundColor: '#0b0d17'}} /></Sequence>;
          })}
        </div>
      </Interactive.Div>
      <SubtitulosShort numero={numero} />
      <Ajo name="Ajo al pie" expresion="pensativo" pose="lupa" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: 110, top: 1470, scale: 0.32, transformOrigin: '0 0'}} />
      <Interactive.Div name="Cierre de la pieza" style={{position: 'absolute', left: 270, top: 1530, width: 580, color: '#fff4d2', fontFamily: 'Nunito', fontSize: 35, fontWeight: 700}}>Una pregunta.<br />Un planeta por descubrir.</Interactive.Div>
      <MusicaShort />
    </AbsoluteFill>
  );
};
