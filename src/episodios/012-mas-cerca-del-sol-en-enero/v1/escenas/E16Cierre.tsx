import {Audio} from '@remotion/media';
import {Interactive, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Texto} from '../../../../comun/graficos/Texto';
import {GorroNavidad} from '../../../../comun/objetos/Accesorios';
import {ap, centrar, entra} from '../animar';
import {AnteojosSol, Bufanda, IconoCopo, IconoSol} from '../objetos/Objetos';
import {cueDe, vozEscena} from '../tiempos';

// Escena 16 · Cierre. Ajo con gorro de Navidad, anteojos de sol y bufanda (mitad verano, mitad invierno);
// la pregunta para los comentarios y el lema del canal.
const c = cueDe(16);
const T = {
  tu: c('tú'),
  navidad: c('Navidad'),
  calor: c('calor'),
  frio: c('frío'),
  cuentaselo: c('Cuéntaselo'),
  tu2: c('Tú', 2),
};

const E16Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const estiloAjo = {...centrar(960, 640, 360, 520, 1.05), opacity: ap(frame, 0, undefined, 12)};
  return (
    <>
      <Interactive.Div name="Mitad verano" style={{position: 'absolute', left: 0, top: 0, width: 960, height: 1080, background: 'radial-gradient(ellipse at 30% 60%, #6b4a1e 0%, #1d1a2a 75%)'}} />
      <Interactive.Div name="Mitad invierno" style={{position: 'absolute', left: 960, top: 0, width: 960, height: 1080, background: 'radial-gradient(ellipse at 70% 60%, #2c4f6e 0%, #141a2e 75%)'}} />
      <IconoSol name="Sol" color="#f4c430" style={{left: 380, top: 420, ...entra(frame, T.calor, undefined, 1.6)}} />
      <IconoCopo name="Copo" color="#d9f1ff" style={{left: 1420, top: 420, ...entra(frame, T.frio, undefined, 1.6)}} />
      <Texto name="¿Navidad con calor o con frío?" style={{left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 92, color: '#fff4d2', ...entra(frame, T.tu)}}>
        {'¿Y tú, cómo pasas la Navidad:\n'}
        <span style={{color: '#f4c430', opacity: ap(frame, T.calor)}}>con calor</span>
        <span style={{opacity: ap(frame, T.frio)}}>{' o '}</span>
        <span style={{color: '#9ff0e4', opacity: ap(frame, T.frio)}}>con frío?</span>
      </Texto>
      <Ajo name="Ajo navideño" expresion={frame < T.cuentaselo ? 'feliz' : 'guino'} pose="saludo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={estiloAjo} />
      <Bufanda name="Bufanda" color="#2a9d8f" voltear={false} style={estiloAjo} />
      <AnteojosSol name="Anteojos de sol" color="#151937" voltear={false} style={estiloAjo} />
      <GorroNavidad name="Gorro de Navidad" color="#e63946" voltear={false} animado viento={0} style={estiloAjo} />
      <Texto name="Cuéntaselo a Ajo" style={{left: 0, right: 0, top: 930, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#fff4d2', ...entra(frame, T.cuentaselo), opacity: entra(frame, T.cuentaselo).opacity * ap(frame, 0, T.tu2 - 2)}}>
        Cuéntaselo a Ajo en los comentarios
      </Texto>
      <Texto name="Tú preguntas, Ajo investiga" style={{left: 0, right: 0, top: 930, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#f4c430', ...entra(frame, T.tu2)}}>
        Tú preguntas, Ajo investiga.
      </Texto>
      <Audio name="Narración escena 16" src={vozEscena(16)} from={12} />
    </>
  );
};

export const Escena16 = Interactive.create({
  Component: E16Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
