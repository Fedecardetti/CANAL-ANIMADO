import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Voyager} from '../../../../comun/espacio/Voyager';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {ap, entra} from '../animar';

// Escena 15 · ¿Podemos perderla? (765 fotogramas; voz desde el 12).
// "podemos perderla" 42 · "Tarde o temprano, sí" 90 · "plutonio" 212 · "al menos un instrumento" 319 ·
// "dos mil treinta" 409 · "silencio" 535 · "no se va a detener" 583 · "sin nadie que la escuche" 694.
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const E15Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const parteA = ap(frame, 0, 452, 12);
  const parteB = ap(frame, 446);
  const carga = interpolate(frame, [206, 280], [0.45, 0.06], {...fijo, easing: Easing.inOut(Easing.quad)});
  const senal = interpolate(frame, [454, 560], [0.7, 0], fijo);
  const viaje = Math.max(0, frame - 573);
  return (
    <>
      <Fondo name="Fondo" colorCentro="#181c36" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={120} semilla={45} />

      {/* Parte A: tarde o temprano, sí */}
      <Texto name="Podemos perderla" style={{left: 0, right: 0, top: 90, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 104, color: '#f4c430', ...entra(frame, 12, 452)}}>
        ¿Podemos perderla?
      </Texto>
      <Texto name="Tarde o temprano sí" style={{left: 0, right: 0, top: 230, textAlign: 'center', fontSize: 64, ...entra(frame, 90, 452)}}>
        Tarde o temprano, sí.
      </Texto>
      <Interactive.Svg name="Batería" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, 160) * parteA}}>
        <rect x={360} y={420} width={620} height={230} rx={34} fill="#151937" stroke="#fff4d2" strokeWidth={10} />
        <rect x={980} y={490} width={40} height={90} rx={12} fill="#fff4d2" />
        <rect x={384} y={444} width={572 * carga} height={182} rx={20} fill={carga > 0.2 ? '#f4c430' : '#e63946'} />
      </Interactive.Svg>
      <Texto name="Plutonio se agota" style={{left: 360, top: 690, fontSize: 48, color: '#e63946', opacity: ap(frame, 206) * parteA}}>
        el plutonio se sigue agotando
      </Texto>
      <Texto name="Un instrumento hasta 2030" style={{left: 1110, top: 420, fontSize: 52, ...entra(frame, 288, 452)}}>
        la NASA espera mantener
      </Texto>
      <Texto name="Al menos 1 instrumento" style={{left: 1110, top: 490, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 60, color: '#7ee0a3', ...entra(frame, 319, 452)}}>
        al menos 1 instrumento
      </Texto>
      <Texto name="Hasta los años 2030" style={{left: 1110, top: 590, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#f4c430', ...entra(frame, 404, 452)}}>
        hasta los años 2030
      </Texto>

      {/* Parte B: se queda en silencio, pero sigue viajando */}
      <Interactive.Svg name="Estrellas que pasan" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, 573)}}>
        {new Array(50).fill(true).map((_, i) => {
          const y = random(`y-${i}`) * 1080;
          const v = 4 + random(`v-${i}`) * 10;
          const x = 1960 - ((random(`x-${i}`) * 2000 + viaje * v) % 2040);
          return <line key={`pasa-${i}`} x1={x} y1={y} x2={x + v * 6} y2={y} stroke="#fff4d2" strokeOpacity={0.5} strokeWidth={3} strokeLinecap="round" />;
        })}
      </Interactive.Svg>
      <Voyager name="Voyager sola" colorAntena="#f2eee0" colorCuerpo="#c9cfe0" senal={senal} disco camaraEncendida={false} style={{left: 750, top: 360 + 10 * Math.sin(frame / 25), scale: 1, transformOrigin: '0 0', opacity: parteB}} />
      <Texto name="En silencio" style={{left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 84, color: '#d8d4ea', ...entra(frame, 520, 586)}}>
        …en silencio
      </Texto>
      <Texto name="No se va a detener" style={{left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 84, color: '#f4c430', ...entra(frame, 584)}}>
        pero no se va a detener
      </Texto>
      <Texto name="Sin nadie que la escuche" style={{left: 0, right: 0, top: 820, textAlign: 'center', fontSize: 56, opacity: ap(frame, 690)}}>
        sin nadie que la escuche
      </Texto>
      <Audio name="Narración escena 15" src={staticFile('003-voyager-1/voz-v1/escena-15.mp3')} from={12} />
    </>
  );
};

export const Escena15 = Interactive.create({
  Component: E15Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
