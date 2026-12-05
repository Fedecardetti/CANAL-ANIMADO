import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Voyager} from '../../../../comun/espacio/Voyager';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {DiscoDeOro} from '../objetos/Objetos';
import {ap, entra} from '../animar';

// Escena 16 · Un viaje de cuarenta mil años (852 fotogramas; voz desde el 12).
// "trescientos años" 28 · "nube helada" 89 · "treinta mil años" 149 · "cruzarla" 192 · "cuarenta mil" 236 ·
// "dos años luz" 308 · "estrella pequeña" 343 · "Jirafa" 409 · "embajador silencioso" 521 ·
// "mensaje nuestro" 668 · "entre sus saludos" 715 · "hola en español" 770.
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const LINEA_Y = 330;
const SALTOS = [
  {x: 200, texto: 'hoy', desde: 0, color: '#fff4d2'},
  {x: 560, texto: '+300 años', desde: 17, color: '#bcd7ff'},
  {x: 1020, texto: '+30.000 años', desde: 126, color: '#bcd7ff'},
  {x: 1560, texto: '+40.000 años', desde: 228, color: '#e63946'},
];

const E16Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const parteA = ap(frame, 0, 440, 12);
  const parteB = ap(frame, 432, 718, 12);
  const parteC = ap(frame, 712);
  const largo = interpolate(frame, [17, 40, 126, 150, 228, 252], [200, 560, 560, 1020, 1020, 1560], {...fijo, easing: Easing.out(Easing.cubic)});
  const estrella = interpolate(frame, [277, 330], [0, 1], {...fijo, easing: Easing.out(Easing.cubic)});
  const aleja = interpolate(frame, [432, 718], [0, 1], fijo);
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={170} semilla={46} />

      {/* Parte A: línea de tiempo con saltos enormes */}
      <Interactive.Svg name="Línea de tiempo larga" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: parteA}}>
        <line x1={200} y1={LINEA_Y} x2={largo} y2={LINEA_Y} stroke="#f4c430" strokeWidth={10} strokeLinecap="round" />
        {SALTOS.map((s) => (
          <circle key={s.texto} cx={s.x} cy={LINEA_Y} r={20} fill={s.color} stroke="#0b0d17" strokeWidth={5} opacity={ap(frame, s.desde)} />
        ))}
        {/* La nube helada, entre +300 y +30.000 años */}
        <rect x={560} y={LINEA_Y - 70} width={460} height={140} rx={70} fill="#bcd7ff" fillOpacity={0.1} stroke="#bcd7ff" strokeWidth={5} strokeDasharray="6 16" opacity={ap(frame, 89)} />
        {/* Estrella roja pequeña que se acerca */}
        <circle cx={1560 + 120 * (1 - estrella)} cy={560 - 60 * (1 - estrella)} r={22 + 18 * estrella} fill="#e63946" opacity={estrella} />
        <circle cx={1560 + 120 * (1 - estrella)} cy={560 - 60 * (1 - estrella)} r={60 + 30 * estrella} fill="#e63946" opacity={0.2 * estrella} />
      </Interactive.Svg>
      {SALTOS.map((s) => (
        <Texto key={s.texto} name={`Salto ${s.texto}`} style={{left: s.x - 200, width: 400, top: LINEA_Y - 120, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 56, color: s.color, ...entra(frame, s.desde, 440)}}>
          {s.texto}
        </Texto>
      ))}
      <Texto name="Llega a la nube" style={{left: 560, width: 460, top: LINEA_Y + 90, textAlign: 'center', fontSize: 40, color: '#bcd7ff', ...entra(frame, 89, 440)}}>
        {'llega a la nube helada…\n…y tarda en cruzarla'}
      </Texto>
      <Texto name="Menos de 2 años luz" style={{left: 1300, width: 520, top: 660, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#f4c430', ...entra(frame, 308, 440)}}>
        {'< 2 años luz'}
      </Texto>
      <Texto name="Estrella de la Jirafa" style={{left: 1300, width: 520, top: 750, textAlign: 'center', fontSize: 40, opacity: ap(frame, 343, 440)}}>
        {'de una estrella pequeña\n(constelación de la Jirafa)'}
      </Texto>

      {/* Parte B: el embajador silencioso se aleja; Ajo, chiquito, lo saluda */}
      <Voyager
        name="Voyager se aleja"
        colorAntena="#f2eee0"
        colorCuerpo="#c9cfe0"
        senal={0}
        disco
        camaraEncendida={false}
        style={{left: 820 + 700 * aleja, top: 330 - 120 * aleja, scale: 1 - 0.7 * aleja, transformOrigin: '210px 160px', opacity: parteB}}
      />
      <Texto name="Embajador silencioso" style={{left: 0, right: 0, top: 110, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 96, color: '#f4c430', ...entra(frame, 516, 718)}}>
        un embajador silencioso
      </Texto>
      <Texto name="Con un mensaje nuestro" style={{left: 0, right: 0, top: 840, textAlign: 'center', fontSize: 54, opacity: ap(frame, 590, 718)}}>
        viaja entre las estrellas con un mensaje nuestro
      </Texto>
      <Ajo name="Ajo saluda" expresion="feliz" pose="saludo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: 220, top: 600, scale: 0.45, transformOrigin: '0 0', opacity: ap(frame, 600, 718)}} />

      {/* Parte C: "Hola y saludos a todos" */}
      <DiscoDeOro name="Disco de oro" color="#d9a520" giro={frame * 1.5} style={{left: 960 - 270, top: 230, transformOrigin: '0 0', ...entra(frame, 712, undefined, 1.8)}} />
      <Texto name="Entre sus saludos" style={{left: 0, right: 0, top: 90, textAlign: 'center', fontSize: 56, opacity: parteC}}>
        y entre sus saludos…
      </Texto>
      <Texto name="Hola y saludos a todos" style={{left: 0, right: 0, top: 850, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 88, color: '#f4c430', ...entra(frame, 766)}}>
        «Hola y saludos a todos»
      </Texto>
      <Audio name="Narración escena 16" src={staticFile('003-voyager-1/voz-v1/escena-16.mp3')} from={12} />
    </>
  );
};

export const Escena16 = Interactive.create({
  Component: E16Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
