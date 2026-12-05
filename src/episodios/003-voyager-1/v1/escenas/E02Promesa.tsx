import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Planeta} from '../../../../comun/espacio/Planeta';
import {Voyager} from '../../../../comun/espacio/Voyager';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {DiscoDeOro} from '../objetos/Objetos';
import {ap, entra} from '../animar';

// Escena 2 · La promesa (635 fotogramas; voz desde el 12).
// "Voyager" 17 · "lejos" 113 · "mil novecientos" 187 · "funciona" 275 · "En este video" 309 ·
// "cómo llegó" 349 · "descubrió" 408 · "lleva guardado" 461 · "qué le está pasando" 547.
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Tarjeta: React.FC<{name: string; x: number; desde: number; frame: number; titulo: string; children: React.ReactNode}> = ({name, x, desde, frame, titulo, children}) => (
  <Interactive.Div name={name} style={{position: 'absolute', left: x, top: 560, width: 380, height: 400, borderRadius: 36, backgroundColor: '#151937', border: '5px solid #2b3160', ...entra(frame, desde)}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 30, height: 240}}>{children}</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 44, color: '#fff4d2'}}>{titulo}</div>
  </Interactive.Div>
);

const E02Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const flota = 10 * Math.sin(frame / 25);
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={150} semilla={32} />
      <Voyager
        name="Voyager"
        colorAntena="#f2eee0"
        colorCuerpo="#c9cfe0"
        senal={0.5}
        disco
        camaraEncendida
        style={{
          left: interpolate(frame, [300, 340], [666, 760], {...fijo, easing: Easing.inOut(Easing.cubic)}),
          top: interpolate(frame, [300, 340], [280, 60], {...fijo, easing: Easing.inOut(Easing.cubic)}) + flota,
          scale: interpolate(frame, [0, 20, 300, 340], [1.2, 1.4, 1.4, 0.95], {...fijo, easing: Easing.inOut(Easing.cubic)}),
          transformOrigin: '0 0',
          opacity: ap(frame, 0),
        }}
      />
      <Texto name="Voyager 1" style={{left: 0, right: 0, top: 60, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 110, color: '#f4c430', opacity: ap(frame, 17, 305)}}>
        Voyager 1
      </Texto>
      <Texto name="Lo más lejos que llegó algo nuestro" style={{left: 0, right: 0, top: 200, textAlign: 'center', fontSize: 50, opacity: ap(frame, 113, 305)}}>
        el objeto humano que más lejos llegó
      </Texto>
      <Texto name="Salió en 1977" style={{left: 140, top: 820, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 84, ...entra(frame, 187, 305)}}>
        1977
      </Texto>
      <Texto name="Todavía funciona" style={{right: 140, top: 830, fontSize: 60, color: '#2a9d8f', ...entra(frame, 275, 305)}}>
        y todavía funciona ✓
      </Texto>
      <Tarjeta name="Tarjeta cómo llegó" x={70} desde={349} frame={frame} titulo="Cómo llegó">
        <svg width={380} height={240} viewBox="0 0 380 240">
          <path d="M 40 200 Q 120 40 200 120 Q 280 200 340 40" stroke="#f4c430" strokeWidth={8} strokeDasharray="14 12" fill="none" strokeLinecap="round" />
          <circle cx={40} cy={200} r={18} fill="#3159b8" />
          <circle cx={340} cy={40} r={10} fill="#fff4d2" />
        </svg>
      </Tarjeta>
      <Tarjeta name="Tarjeta qué descubrió" x={530} desde={408} frame={frame} titulo="Qué descubrió">
        <Planeta name="Júpiter chico" color="#d9a77a" colorBandas="#a8714d" bandas mancha anillos={false} colorAnillos="#e8d6a8" bruma={false} style={{left: 70, top: 0, scale: 0.6, transformOrigin: '0 0'}} />
      </Tarjeta>
      <Tarjeta name="Tarjeta qué lleva" x={990} desde={461} frame={frame} titulo="Qué lleva">
        <DiscoDeOro name="Disco chico" color="#d9a520" giro={frame * 2} style={{left: 70, top: 0, scale: 0.8, transformOrigin: '0 0'}} />
      </Tarjeta>
      <Tarjeta name="Tarjeta qué le pasa" x={1450} desde={547} frame={frame} titulo="Qué le pasa hoy">
        <div style={{textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 200, color: '#e63946', lineHeight: '240px'}}>?</div>
      </Tarjeta>
      <Audio name="Narración escena 2" src={staticFile('003-voyager-1/voz-v1/escena-02.mp3')} from={12} />
    </>
  );
};

export const Escena02 = Interactive.create({
  Component: E02Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
