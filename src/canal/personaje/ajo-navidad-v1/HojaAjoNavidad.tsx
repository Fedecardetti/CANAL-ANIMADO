import {AbsoluteFill, Interactive, interpolate, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../comun/ajo/Ajo';
import {GorroNavidad} from '../../../comun/objetos/Accesorios';

// Ajo con el gorro de Navidad (src/comun/objetos/Accesorios.tsx), para el Short navideño 008.
// Hoja fija (1920 × 1080): las seis expresiones arriba, poses y variantes abajo, a escala 0,6 como la hoja de Ajo.
// Animación (1920 × 1080, 6 s): respiración y balanceo de la punta, y el viento que la levanta.

type Expresion = 'feliz' | 'sorprendido' | 'pensativo' | 'asustado' | 'guino' | 'dudoso';
type Pose = 'reposo' | 'lupa' | 'saludo' | 'brazosArriba' | 'hombros' | 'taza';

const AjoConGorro: React.FC<{
  nombre: string;
  expresion: Expresion;
  pose: Pose;
  left: number;
  top: number;
  escala?: number;
  voltear?: boolean;
  animado?: boolean;
  viento?: number;
}> = ({nombre, expresion, pose, left, top, escala = 0.6, voltear = false, animado = false, viento = 0}) => {
  const estilo = {left, top, scale: escala, transformOrigin: '0 0'};
  return (
    <>
      <Ajo name={nombre} expresion={expresion} pose={pose} colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={voltear} animado={animado} style={estilo} />
      <GorroNavidad name={`Gorro · ${nombre}`} color="#e63946" voltear={voltear} animado={animado} viento={viento} style={estilo} />
    </>
  );
};

const Fondo: React.FC = () => (
  <>
    <AbsoluteFill style={{backgroundColor: '#0b0d17'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 50% 50%, #1d2240 0%, #0b0d17 75%)'}} />
  </>
);

const Rotulos: React.FC<{nombre: string; top: number; textos: string[]}> = ({nombre, top, textos}) => (
  <Interactive.Div
    name={nombre}
    style={{position: 'absolute', top, left: 60, width: 1800, display: 'flex', fontFamily: 'Segoe UI, Arial, sans-serif', fontSize: 26, color: '#fff4d2'}}
  >
    {textos.map((texto) => (
      <div key={texto} style={{width: 300, textAlign: 'center'}}>
        {texto}
      </div>
    ))}
  </Interactive.Div>
);

export const HojaAjoNavidad: React.FC = () => {
  const columnas = [102, 402, 702, 1002, 1302, 1602];
  const expresiones: Array<[string, Expresion]> = [
    ['Feliz', 'feliz'],
    ['Sorprendido', 'sorprendido'],
    ['Pensativo', 'pensativo'],
    ['Asustado', 'asustado'],
    ['Guiño', 'guino'],
    ['Dudoso', 'dudoso'],
  ];
  return (
    <AbsoluteFill>
      <Fondo />
      <Interactive.Div
        name="Título"
        style={{position: 'absolute', top: 30, left: 0, right: 0, textAlign: 'center', fontFamily: 'Georgia, "Times New Roman", serif', fontWeight: 700, fontSize: 54, color: '#fff4d2'}}
      >
        Ajo · gorro de Navidad
      </Interactive.Div>
      <Interactive.Div name="Encabezado expresiones" style={{position: 'absolute', top: 112, left: 90, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 32, color: '#f4c430'}}>
        Expresiones (las cejas quedan a la vista)
      </Interactive.Div>
      {expresiones.map(([nombre, expresion], i) => (
        <AjoConGorro key={nombre} nombre={nombre} expresion={expresion} pose="reposo" left={columnas[i]} top={150} />
      ))}
      <Rotulos nombre="Nombres de expresiones" top={466} textos={expresiones.map(([nombre]) => nombre)} />

      <Interactive.Div name="Encabezado poses" style={{position: 'absolute', top: 540, left: 90, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 32, color: '#f4c430'}}>
        Poses y viento
      </Interactive.Div>
      <AjoConGorro nombre="Reposo" expresion="feliz" pose="reposo" left={columnas[0]} top={578} />
      <AjoConGorro nombre="Saludo" expresion="feliz" pose="saludo" left={columnas[1]} top={578} />
      <AjoConGorro nombre="Brazos arriba" expresion="sorprendido" pose="brazosArriba" left={columnas[2]} top={578} />
      <AjoConGorro nombre="Mirando al otro lado" expresion="guino" pose="lupa" left={columnas[3]} top={578} voltear />
      <AjoConGorro nombre="Viento 35" expresion="sorprendido" pose="reposo" left={columnas[4]} top={578} viento={35} />
      <AjoConGorro nombre="Viento 65" expresion="asustado" pose="brazosArriba" left={columnas[5]} top={578} viento={65} />
      <Rotulos nombre="Nombres de poses" top={894} textos={['Reposo', 'Saludo', 'Brazos arriba', 'Mirando al otro lado', 'Viento 35°', 'Viento 65° (volando)']} />

      <Interactive.Div
        name="Nota"
        style={{position: 'absolute', top: 990, left: 0, right: 0, textAlign: 'center', fontFamily: 'Segoe UI, Arial, sans-serif', fontSize: 24, color: '#fff4d2', opacity: 0.65}}
      >
        Mismo estilo que la instancia de Ajo. Respira con él, la punta se balancea sola y el viento la levanta hacia atrás.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

// Animación de prueba del gorro: a la izquierda, en reposo (respira y la punta se balancea); a la derecha,
// el viento sube de 0 a 65° y vuelve, como cuando Ajo arranca a volar y frena.
export const AnimacionAjoNavidad: React.FC = () => {
  const frame = useCurrentFrame();
  const viento = interpolate(frame, [30, 75, 120, 165], [0, 65, 65, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <Fondo />
      <AjoConGorro nombre="En reposo" expresion="feliz" pose="reposo" left={300} top={180} escala={1.4} animado />
      <AjoConGorro nombre="Con viento" expresion={viento > 30 ? 'sorprendido' : 'feliz'} pose="reposo" left={1100} top={180} escala={1.4} animado viento={viento} />
    </AbsoluteFill>
  );
};
