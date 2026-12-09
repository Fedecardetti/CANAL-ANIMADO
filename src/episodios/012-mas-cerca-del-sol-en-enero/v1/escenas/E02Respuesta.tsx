import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Sol} from '../../../../comun/espacio/Sol';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {GorroLana} from '../../../../comun/objetos/Accesorios';
import {Termometro} from '../../../../comun/objetos/Instrumentos';
import {ap, avance, centrar, entra} from '../animar';
import {AnteojosSol, Bufanda, IconoCopo, IconoSol, TierraEje} from '../objetos/Objetos';
import {cueDe, vozEscena} from '../tiempos';

// Escena 2 · La respuesta de siempre. "¿Más cerca = verano?"; después Buenos Aires (29 °C) y Madrid (10 °C)
// en el mismo diciembre; al final la Tierra se tuerce de golpe: "la respuesta está torcida".
const c = cueDe(2);
const T = {
  verano: c('verano'),
  acercamos: c('acercamos'),
  suena: c('Suena'),
  pero: c('Pero'),
  buenos: c('Buenos'),
  veintinueve: c('veintinueve'),
  madrid: c('Madrid'),
  diez: c('diez'),
  hoy: c('Hoy'),
  decide: c('decide'),
  torcida: c('torcida'),
  literalmente: c('Literalmente'),
};
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Panel de una ciudad (cielo, nombre y temperatura).
const Panel: React.FC<{name: string; left: number; cielo: string; opacidad: number; titulo: string}> = ({name, left, cielo, opacidad, titulo}) => (
  <Interactive.Div
    name={name}
    style={{position: 'absolute', left, top: 170, width: 860, height: 840, borderRadius: 40, overflow: 'hidden', background: cielo, opacity: opacidad}}
  >
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 150, backgroundColor: '#1d2a3f'}} />
    {[60, 170, 250, 380, 470, 600, 700].map((x, i) => (
      <div key={`edificio-${x}`} style={{position: 'absolute', left: x, bottom: 150, width: 90, height: 120 + ((i * 53) % 140), backgroundColor: '#1d2a3f', borderRadius: '10px 10px 0 0'}} />
    ))}
    <div style={{position: 'absolute', left: 40, top: 30, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 58, color: '#fff4d2'}}>{titulo}</div>
  </Interactive.Div>
);

const E02Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const parteA = ap(frame, 0, T.pero - 4, 10);
  const parteB = ap(frame, T.pero, T.hoy + 6, 12);
  const acercar = avance(frame, T.verano, T.verano + 60);
  const giro = interpolate(frame, [T.torcida, T.torcida + 16], [0, -23.4], {...fijo, easing: Easing.out(Easing.back(3))});
  const estiloAjoBA = {...centrar(330, 750, 360, 520, 0.85), opacity: ap(frame, T.buenos) * parteB};
  const estiloAjoMadrid = {...centrar(1240, 750, 360, 520, 0.85), opacity: ap(frame, T.madrid) * parteB};
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={110} semilla={22} />

      {/* Parte A: la idea de siempre */}
      <Sol name="Sol" color="#f4c430" halo="#ffb347" style={{...centrar(420, 560, 300, 300, 1.1), opacity: parteA}} />
      <TierraEje
        name="Tierra que se acerca"
        eje={0}
        luz={180}
        noche={0.8}
        tinteNorte={0}
        tinteSur={0}
        ejeVisible={0}
        brilloEje={0}
        longitud={-60}
        style={{...centrar(interpolate(acercar, [0, 1], [1550, 980]), 560, 400, 400, 0.45), opacity: parteA}}
      />
      <Texto name="¿Más cerca = verano?" style={{left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 92, color: '#f4c430', opacity: ap(frame, T.verano, T.pero - 4)}}>
        ¿Más cerca del Sol = verano?
      </Texto>
      <Texto name="Suena lógico" style={{left: 0, right: 0, top: 830, textAlign: 'center', fontSize: 60, opacity: ap(frame, T.suena, T.pero - 4)}}>
        Suena lógico…
      </Texto>

      {/* Parte B: el mismo diciembre en dos ciudades */}
      <Texto name="Diciembre" style={{left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 84, color: '#fff4d2', opacity: parteB}}>
        DICIEMBRE · máxima promedio
      </Texto>
      <Panel name="Panel Buenos Aires" left={60} cielo="linear-gradient(#f4a259, #f4c430)" opacidad={ap(frame, T.buenos - 6) * parteB} titulo="Buenos Aires" />
      <Panel name="Panel Madrid" left={1000} cielo="linear-gradient(#5b6b8c, #9aa7c0)" opacidad={ap(frame, T.madrid - 6) * parteB} titulo="Madrid" />
      <IconoSol name="Sol de Buenos Aires" color="#fff1a8" style={{left: 700, top: 220, scale: 1.3, opacity: ap(frame, T.buenos) * parteB}} />
      <IconoCopo name="Copo de Madrid" color="#eef3ff" style={{left: 1640, top: 220, scale: 1.1, opacity: ap(frame, T.madrid) * parteB}} />
      <Termometro name="Termómetro Buenos Aires" nivel={interpolate(frame, [T.veintinueve - 10, T.veintinueve + 14], [0.1, 0.85], fijo)} color="#e63946" style={{left: 620, top: 360, opacity: ap(frame, T.buenos) * parteB}} />
      <Texto name="29 °C" style={{left: 560, top: 800, width: 280, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 96, color: '#fff4d2', ...entra(frame, T.veintinueve), opacity: entra(frame, T.veintinueve).opacity * parteB}}>
        29 °C
      </Texto>
      <Termometro name="Termómetro Madrid" nivel={interpolate(frame, [T.diez - 10, T.diez + 14], [0.1, 0.32], fijo)} color="#2a9d8f" style={{left: 1560, top: 360, opacity: ap(frame, T.madrid) * parteB}} />
      <Texto name="10 °C" style={{left: 1500, top: 800, width: 280, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 96, color: '#fff4d2', ...entra(frame, T.diez), opacity: entra(frame, T.diez).opacity * parteB}}>
        10 °C
      </Texto>
      <Ajo name="Ajo de verano" expresion="feliz" pose="reposo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={estiloAjoBA} />
      <AnteojosSol name="Anteojos de sol" color="#151937" voltear={false} style={estiloAjoBA} />
      <Ajo name="Ajo de invierno" expresion="asustado" pose="reposo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear animado style={estiloAjoMadrid} />
      <Bufanda name="Bufanda" color="#2a9d8f" voltear style={estiloAjoMadrid} />
      <GorroLana name="Gorro de lana" color="#e63946" voltear style={estiloAjoMadrid} />

      {/* Parte C: ¿qué decide de verdad? La respuesta está torcida */}
      <Texto name="¿Qué decide?" style={{left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 84, color: '#fff4d2', opacity: ap(frame, T.decide)}}>
        ¿Qué decide si hace calor o frío?
      </Texto>
      <TierraEje
        name="Tierra que se tuerce"
        eje={giro}
        luz={180}
        noche={0}
        tinteNorte={0}
        tinteSur={0}
        ejeVisible={ap(frame, T.hoy + 20)}
        brilloEje={avance(frame, T.torcida, T.torcida + 20)}
        longitud={-60 - frame * 0.3}
        style={{...centrar(900, 620, 400, 400, 1.05), opacity: ap(frame, T.hoy + 10)}}
      />
      <Texto name="Torcida" style={{left: 1300, top: 500, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 110, color: '#f4c430', rotate: '-12deg', ...entra(frame, T.torcida)}}>
        torcida
      </Texto>
      <Ajo name="Ajo sorprendido" expresion="sorprendido" pose="lupa" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{...centrar(330, 720, 360, 520, 0.9), opacity: ap(frame, T.literalmente - 4)}} />
      <Audio name="Narración escena 2" src={vozEscena(2)} from={12} />
    </>
  );
};

export const Escena02 = Interactive.create({
  Component: E02Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
