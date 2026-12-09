import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Sol} from '../../../../comun/espacio/Sol';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {GorroLana} from '../../../../comun/objetos/Accesorios';
import {Calendario} from '../../../../comun/objetos/Instrumentos';
import {ap, avance, centrar, entra} from '../animar';
import {AnteojosSol, Bufanda, Sombrilla, TierraEje} from '../objetos/Objetos';
import {enOrbita, haciaElSol} from '../orbita';
import {cueDe, vozEscena} from '../tiempos';

// Escena 15 · El 2 de enero. Vuelve la imagen del gancho (la Tierra en el punto más cercano) y cierra el
// círculo: en Buenos Aires se busca la sombra y en Madrid una bufanda; lo decide hacia dónde apunta tu mitad.
const c = cueDe(15);
const T = {
  dos: c('dos'),
  enero: c('enero'),
  ciento: c('ciento'),
  kilometros: c('kilómetros'),
  alguien: c('alguien'),
  sombra: c('sombra'),
  alguien2: c('alguien', 2),
  bufanda: c('bufanda'),
  ninguno: c('ninguno'),
  notar: c('notar'),
  calor: c('calor'),
  distancia: c('distancia'),
  los: c('Los', 3),
  apunta: c('apunta'),
  mitad: c('mitad'),
};
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ORBITA = {cx: 960, cy: 430, rx: 660, ry: 250};
const SOL = {x: ORBITA.cx, y: ORBITA.cy};

const E15Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const parteA = ap(frame, 0, T.alguien - 4, 12);
  const parteB = ap(frame, T.alguien - 4, T.calor - 4, 12);
  const parteC = ap(frame, T.calor - 4, undefined, 12);
  const p = enOrbita(ORBITA, 90);
  const caida = interpolate(frame, [T.dos - 8, T.dos + 12], [-420, 440], {...fijo, easing: Easing.out(Easing.back(1.4))});
  const estiloBA = {...centrar(520, 715, 360, 520, 0.95), opacity: parteB * ap(frame, T.alguien - 4)};
  const estiloMadrid = {...centrar(1400, 715, 360, 520, 0.95), opacity: parteB * ap(frame, T.alguien2 - 4)};
  const dudan = frame >= T.ninguno;
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={150} semilla={12} />

      {/* Parte A: la Tierra en el punto más cercano */}
      <Interactive.Svg name="Órbita" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: parteA}}>
        <ellipse cx={ORBITA.cx} cy={ORBITA.cy} rx={ORBITA.rx} ry={ORBITA.ry} fill="none" stroke="#fff4d2" strokeOpacity={0.35} strokeWidth={4} strokeDasharray="6 14" />
        <line x1={SOL.x} y1={SOL.y + 60} x2={p.x} y2={p.y - 50} stroke="#f4c430" strokeWidth={5} strokeDasharray="10 10" opacity={ap(frame, T.ciento)} />
      </Interactive.Svg>
      <Sol name="Sol" color="#f4c430" halo="#ffb347" style={{...centrar(SOL.x, SOL.y, 300, 300, 1), opacity: parteA}} />
      <TierraEje name="Tierra el 2 de enero" eje={-23.4} luz={haciaElSol(SOL, p)} noche={0.85} tinteNorte={0} tinteSur={0} ejeVisible={1} brilloEje={avance(frame, T.dos, T.enero + 20)} longitud={-60 - frame * 0.4} style={{...centrar(p.x, p.y, 400, 400, 0.3), opacity: parteA}} />
      <Calendario name="Calendario 2 de enero" dia={2} etiqueta="ENERO" style={{left: 1320, top: caida, opacity: parteA}} />
      <Texto name="147,1 millones de km" style={{left: 140, top: 560, width: 620, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#f4c430', ...entra(frame, T.ciento), opacity: entra(frame, T.ciento).opacity * parteA}}>
        {'147,1 millones de km\n'}
        <span style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 40, color: '#fff4d2'}}>lo más cerca del Sol</span>
      </Texto>

      {/* Parte B: en Buenos Aires, la sombra; en Madrid, la bufanda */}
      <Interactive.Div name="Mitad Buenos Aires" style={{position: 'absolute', left: 0, top: 0, width: 960, height: 1080, background: 'linear-gradient(#f4a259, #f4c430)', opacity: parteB * ap(frame, T.alguien - 4)}} />
      <Interactive.Div name="Mitad Madrid" style={{position: 'absolute', left: 960, top: 0, width: 960, height: 1080, background: 'linear-gradient(#5b6b8c, #9aa7c0)', opacity: parteB * ap(frame, T.alguien2 - 4)}} />
      <Texto name="Buenos Aires" style={{left: 0, width: 960, top: 60, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#fff4d2', opacity: parteB * ap(frame, T.alguien)}}>
        {'Buenos Aires · '}
        <span style={{opacity: ap(frame, T.sombra)}}>a la sombra</span>
      </Texto>
      <Texto name="Madrid" style={{left: 960, width: 960, top: 60, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#fff4d2', opacity: parteB * ap(frame, T.alguien2)}}>
        {'Madrid · '}
        <span style={{opacity: ap(frame, T.bufanda)}}>con bufanda</span>
      </Texto>
      <Sombrilla name="Sombrilla" color="#e63946" style={{left: 260, top: 255, opacity: parteB * ap(frame, T.alguien - 4)}} />
      <Ajo name="Ajo a la sombra" expresion={dudan ? 'dudoso' : 'feliz'} pose="reposo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={estiloBA} />
      <AnteojosSol name="Anteojos de sol" color="#151937" voltear={false} style={estiloBA} />
      <Ajo name="Ajo con bufanda" expresion={dudan ? 'dudoso' : 'asustado'} pose="reposo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear animado style={estiloMadrid} />
      <Bufanda name="Bufanda" color="#2a9d8f" voltear style={estiloMadrid} />
      <GorroLana name="Gorro de lana" color="#e63946" voltear style={estiloMadrid} />
      <Texto name="Ninguno lo nota" style={{left: 0, right: 0, top: 985, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#fff4d2', textShadow: '0 4px 20px #0b0d17', opacity: parteB * ap(frame, T.ninguno)}}>
        …y ninguno de los dos lo nota
      </Texto>

      {/* Parte C: lo decide hacia dónde apunta tu mitad */}
      <Texto name="No lo decide la distancia" style={{left: 0, right: 0, top: 60, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#fff4d2', opacity: parteC}}>
        {'El calor y el frío no los decide la '}
        <span style={{textDecoration: frame >= T.distancia + 10 ? 'line-through' : 'none', textDecorationColor: '#e63946', textDecorationThickness: 8}}>distancia</span>
      </Texto>
      <TierraEje
        name="Tierra final"
        eje={-23.4}
        luz={0}
        noche={0}
        tinteNorte={avance(frame, T.mitad - 10, T.mitad + 20)}
        tinteSur={avance(frame, T.mitad - 10, T.mitad + 20)}
        ejeVisible={1}
        brilloEje={avance(frame, T.apunta - 10, T.apunta + 10)}
        longitud={-60 - frame * 0.4}
        style={{...centrar(960, 640, 400, 400, 1), opacity: parteC}}
      />
      <Texto name="Hacia dónde apunta" style={{left: 1300, top: 480, width: 560, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#f4c430', ...entra(frame, T.los), opacity: entra(frame, T.los).opacity * parteC}}>
        {'lo decide hacia dónde apunta '}
        <span style={{color: '#fff4d2', opacity: ap(frame, T.mitad)}}>tu mitad del planeta</span>
      </Texto>
      <Audio name="Narración escena 15" src={vozEscena(15)} from={12} />
    </>
  );
};

export const Escena15 = Interactive.create({
  Component: E15Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
