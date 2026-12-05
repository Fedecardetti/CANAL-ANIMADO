import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Sol} from '../../../../comun/espacio/Sol';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {Celular} from '../../../../comun/objetos/Instrumentos';
import {Generador, IconoSimple} from '../objetos/Objetos';
import {ap, entra} from '../animar';

// Escena 12 · Una batería que se apaga (1228 fotogramas; voz desde el 12).
// "energía" 38 · "tan lejos del Sol" 68 · "plutonio" 144 · "calor" 254 · "electricidad" 326 · "cuatrocientos setenta" 407 ·
// "pierde unos cuatro" 504 · "menos de la mitad" 581 · "apagando instrumentos" 660 · "cierras aplicaciones" 722 ·
// "abril de dos mil veintiséis" 840 · "apagó uno más" 888 · "quedan dos" 979 · "campos magnéticos" 1054 · "ondas" 1135.
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Diez instrumentos científicos: siete ya apagados antes de 2026, uno se apaga en abril de 2026, quedan dos.
const CAJA = 130;
const PASO = 154;
const FILA_X = 202;
const FILA_Y = 330;
const apagadoEn = (i: number) => (i < 7 ? 836 + i * 5 : i === 7 ? 896 : Infinity);

const E12Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const parteA = ap(frame, 0, 362, 12);
  const parteB = ap(frame, 356, 646, 12);
  const parteC = ap(frame, 640, 830, 12);
  const parteD = ap(frame, 824);
  const brillo = interpolate(frame, [204, 254], [0, 1], fijo);
  const rayo = interpolate(frame, [300, 330], [0, 1], {...fijo, easing: Easing.out(Easing.cubic)});
  const carga = interpolate(frame, [395, 420, 504, 595], [0, 1, 1, 0.45], {...fijo, easing: Easing.inOut(Easing.quad)});
  const vatios = Math.round((470 * carga) / 10) * 10;
  const apps = [0, 1, 2, 3, 4, 5];
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={120} semilla={42} />

      {/* Parte A: plutonio → calor → electricidad */}
      <Texto name="De dónde saca energía" style={{left: 0, right: 0, top: 90, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 84, color: '#f4c430', opacity: ap(frame, 14, 362)}}>
        ¿de dónde saca energía?
      </Texto>
      <Sol name="Sol lejano" color="#f4c430" halo="#ffb347" style={{left: 90, top: 300, scale: 0.1, transformOrigin: '0 0', opacity: ap(frame, 68, 362) * 0.8}} />
      <Texto name="Tan lejos del Sol" style={{left: 70, top: 350, fontSize: 36, opacity: ap(frame, 68, 362) * 0.8}}>
        {'el Sol,\nlejísimos'}
      </Texto>
      <Generador name="Generador de plutonio" color="#5c6178" brillo={brillo} style={{left: 560, top: 300, scale: 1.5, transformOrigin: '0 0', opacity: ap(frame, 110) * parteA}} />
      <Texto name="Plutonio" style={{left: 520, width: 420, top: 780, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#e63946', ...entra(frame, 144, 362)}}>
        plutonio
      </Texto>
      <Interactive.Svg name="Calor y electricidad" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: parteA}}>
        {[0, 1, 2].map((i) => (
          <path
            key={`calor-${i}`}
            d={`M ${660 + i * 60} ${300 - ((frame * 2 + i * 20) % 60)} q 14 -20 0 -40 q -14 -20 0 -40`}
            stroke="#e63946"
            strokeWidth={8}
            strokeLinecap="round"
            fill="none"
            opacity={brillo * 0.8}
          />
        ))}
        <path d="M 960 520 L 1180 470 L 1150 540 L 1400 480" stroke="#f4c430" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - rayo} />
        <circle cx={1470} cy={470} r={60} fill="#f4c430" opacity={rayo} />
        <circle cx={1470} cy={470} r={100} fill="#f4c430" opacity={0.2 * rayo} />
      </Interactive.Svg>
      <Texto name="Calor" style={{left: 980, top: 200, fontSize: 56, color: '#e63946', ...entra(frame, 254, 362)}}>
        calor
      </Texto>
      <Texto name="Electricidad" style={{left: 1300, top: 580, fontSize: 56, color: '#f4c430', ...entra(frame, 326, 362)}}>
        electricidad
      </Texto>

      {/* Parte B: la batería baja con los años */}
      <Interactive.Svg name="Batería" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: parteB}}>
        <rect x={520} y={360} width={820} height={300} rx={40} fill="#151937" stroke="#fff4d2" strokeWidth={12} />
        <rect x={1340} y={450} width={50} height={120} rx={14} fill="#fff4d2" />
        <rect x={548} y={388} width={764 * carga} height={244} rx={24} fill={carga > 0.6 ? '#2a9d8f' : '#f4c430'} />
      </Interactive.Svg>
      <Texto name="Vatios" style={{left: 520, width: 820, top: 440, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 110, color: '#fff4d2', opacity: ap(frame, 400) * parteB}}>
        {`≈ ${vatios} W`}
      </Texto>
      <Texto name="Al despegar" style={{left: 520, top: 250, fontSize: 52, opacity: ap(frame, 372, 500) * parteB}}>
        al despegar (1977): ≈ 470 W
      </Texto>
      <Texto name="Menos 4 W por año" style={{left: 520, top: 250, fontSize: 52, color: '#e63946', opacity: ap(frame, 516) * parteB}}>
        −4 W por año
      </Texto>
      <Texto name="Menos de la mitad" style={{left: 0, right: 0, top: 740, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 80, color: '#f4c430', ...entra(frame, 581, 646)}}>
        hoy: menos de la mitad
      </Texto>

      {/* Parte C: como cerrar aplicaciones del celular */}
      <Texto name="Apagando instrumentos" style={{left: 0, right: 0, top: 90, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 80, color: '#f4c430', opacity: ap(frame, 650) * parteC}}>
        la NASA va apagando instrumentos
      </Texto>
      <Ajo name="Ajo con celular" expresion="pensativo" pose="reposo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: 460, top: 400, scale: 1.1, transformOrigin: '0 0', opacity: parteC}} />
      <Celular name="Celular" color="#7b61ff" style={{left: 1000, top: 300, scale: 3.2, transformOrigin: '0 0', opacity: parteC}} />
      <Interactive.Svg name="Aplicaciones" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: parteC}}>
        {apps.map((i) => {
          const cerrada = interpolate(frame, [722 + i * 11, 732 + i * 11], [1, 0], fijo);
          const x = 1052 + (i % 2) * 110;
          const y = 380 + Math.floor(i / 2) * 120;
          return (
            <rect
              key={`app-${i}`}
              x={-42}
              y={-42}
              width={84}
              height={84}
              rx={20}
              fill={['#f4c430', '#2a9d8f', '#e63946', '#fff4d2', '#2a9d8f', '#f4c430'][i]}
              opacity={cerrada}
              transform={`translate(${x + 42} ${y + 42}) scale(${Math.max(cerrada, 0.01)})`}
            />
          );
        })}
      </Interactive.Svg>
      <Texto name="Para que dure la batería" style={{left: 1360, top: 760, fontSize: 44, opacity: ap(frame, 760) * parteC}}>
        {'para que dure\nla batería'}
      </Texto>

      {/* Parte D: quedan dos instrumentos encendidos */}
      <Interactive.Svg name="Instrumentos" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: parteD}}>
        {new Array(10).fill(true).map((_, i) => {
          const encendido = frame < apagadoEn(i);
          const x = FILA_X + i * PASO;
          return (
            <g key={`instrumento-${i}`}>
              <rect x={x} y={FILA_Y} width={CAJA} height={CAJA} rx={24} fill="#151937" stroke={encendido ? '#2a9d8f' : '#3a3f5c'} strokeWidth={7} />
              <circle cx={x + CAJA / 2} cy={FILA_Y + CAJA / 2} r={26} fill={encendido ? '#7ee0a3' : '#3a3f5c'} />
              {encendido ? <circle cx={x + CAJA / 2} cy={FILA_Y + CAJA / 2} r={44} fill="#7ee0a3" opacity={0.18} /> : null}
            </g>
          );
        })}
      </Interactive.Svg>
      <Texto name="Instrumentos científicos" style={{left: FILA_X, top: 220, fontSize: 48, opacity: parteD}}>
        sus instrumentos científicos
      </Texto>
      <Texto name="Abril 2026" style={{left: FILA_X + 7 * PASO - 70, width: 270, top: FILA_Y + CAJA + 20, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 48, color: '#e63946', ...entra(frame, 840)}}>
        {'abril 2026:\nuno más'}
      </Texto>
      <Texto name="Quedan dos" style={{left: FILA_X, top: 600, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#7ee0a3', ...entra(frame, 979)}}>
        quedan dos encendidos:
      </Texto>
      <IconoSimple name="Ícono campos magnéticos" color="#7ee0a3" icono="iman" style={{left: FILA_X, top: 720, ...entra(frame, 1054)}} />
      <Texto name="Campos magnéticos" style={{left: FILA_X + 150, top: 750, fontSize: 52, ...entra(frame, 1054)}}>
        uno mide campos magnéticos
      </Texto>
      <IconoSimple name="Ícono ondas" color="#7ee0a3" icono="ondas" style={{left: FILA_X, top: 870, ...entra(frame, 1135)}} />
      <Texto name="Ondas del gas" style={{left: FILA_X + 150, top: 900, fontSize: 52, ...entra(frame, 1135)}}>
        otro escucha las ondas del gas entre las estrellas
      </Texto>
      <Audio name="Narración escena 12" src={staticFile('003-voyager-1/voz-v1/escena-12.mp3')} from={12} />
    </>
  );
};

export const Escena12 = Interactive.create({
  Component: E12Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
