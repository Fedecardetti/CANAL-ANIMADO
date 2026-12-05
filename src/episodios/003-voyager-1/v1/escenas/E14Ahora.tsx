import {Audio} from '@remotion/media';
import {Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {Auriculares} from '../../../../comun/objetos/Accesorios';
import {AntenaEspacioProfundo} from '../objetos/Objetos';
import {ap, entra} from '../animar';

// Escena 14 · Lo que está pasando ahora (1054 fotogramas; voz desde el 12).
// "octubre" 90 · "dos días sin dar señales" 175 · "volvió sola" 235 · "catorce de noviembre" 288 · "Australia" 353 ·
// "recibir su señal" 386 · "sin datos" 446 · "computadora" 533 · "un día de ida" 643 · "semanas" 772 ·
// "día luz" 834 · "dieciocho" 868 · "hablándonos" 917 · "sin decirnos nada" 958.
// Si la situación de la nave cambia antes de publicar, esta escena se actualiza (ver notas del guion).
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const LINEA_Y = 250;
const NODOS = [
  {x: 330, fecha: '18–20 oct 2026', desde: 90},
  {x: 960, fecha: '14 nov 2026', desde: 288},
  {x: 1590, fecha: '18 nov 2026', desde: 806},
];

const E14Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const largo = interpolate(frame, [84, 110, 280, 300, 800, 830], [180, 330, 330, 960, 960, 1590], fijo);
  const estiloAjo = {left: 1440, top: 560, scale: 0.85, transformOrigin: '0 0', opacity: ap(frame, 900)};
  // Señal de la nave: un tono parejo que llega a la antena (sin "pitidos" de datos).
  const onda = new Array(40)
    .fill(true)
    .map((_, i) => {
      const x = 760 + i * 3.5;
      const y = 300 + i * 3.8 + 8 * Math.sin(i * 0.9 - frame / 3);
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={110} semilla={44} />
      <Texto name="Importa ahora" style={{left: 0, right: 0, top: 90, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 84, color: '#f4c430', opacity: ap(frame, 14, 84)}}>
        esa historia importa ahora
      </Texto>

      {/* Línea de tiempo */}
      <Interactive.Svg name="Línea de tiempo" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, 80)}}>
        <line x1={180} y1={LINEA_Y} x2={largo} y2={LINEA_Y} stroke="#fff4d2" strokeOpacity={0.6} strokeWidth={8} strokeLinecap="round" />
        {NODOS.map((n) => (
          <circle key={n.fecha} cx={n.x} cy={LINEA_Y} r={22} fill="#f4c430" stroke="#0b0d17" strokeWidth={5} opacity={ap(frame, n.desde)} />
        ))}
        {/* Nodo 1: dos días de silencio (línea plana) y vuelve */}
        <g opacity={ap(frame, 175)}>
          <line x1={200} y1={420} x2={460} y2={420} stroke="#e63946" strokeWidth={6} strokeLinecap="round" />
          <path d={`M 200 420 ${new Array(26).fill(true).map((_, i) => `L ${200 + i * 10} ${420 + (frame >= 235 ? 22 * Math.sin(i * 1.1 + frame / 4) : 0)}`).join(' ')}`} stroke="#7ee0a3" strokeWidth={6} fill="none" opacity={frame >= 235 ? 1 : 0} />
        </g>
        {/* Nodo 2: la señal llega a la antena */}
        <path d={onda} stroke="#7ee0a3" strokeWidth={6} fill="none" opacity={ap(frame, 373, 800)} />
        <rect x={880} y={700} width={420} height={150} rx={26} fill="#151937" stroke="#2b3160" strokeWidth={6} opacity={ap(frame, 434, 800)} />
      </Interactive.Svg>
      {NODOS.map((n) => (
        <Texto key={n.fecha} name={`Fecha ${n.fecha}`} style={{left: n.x - 220, width: 440, top: LINEA_Y - 100, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 54, color: '#f4c430', ...entra(frame, n.desde)}}>
          {n.fecha}
        </Texto>
      ))}
      <Texto name="Dos días sin señal" style={{left: 130, width: 400, top: 300, textAlign: 'center', fontSize: 44, color: '#e63946', ...entra(frame, 175)}}>
        2 días sin señal
      </Texto>
      <Texto name="Volvió sola" style={{left: 130, width: 400, top: 480, textAlign: 'center', fontSize: 44, color: '#7ee0a3', ...entra(frame, 240)}}>
        …y volvió sola ✓
      </Texto>
      <AntenaEspacioProfundo name="Antena de Australia" color="#f2eee0" style={{left: 820, top: 370, scale: 0.9, transformOrigin: '0 0', opacity: ap(frame, 340, 800)}} />
      <Texto name="Antena en Australia" style={{left: 1110, top: 500, fontSize: 40, opacity: ap(frame, 353, 800)}}>
        antena en Australia
      </Texto>
      <Texto name="Señal sí" style={{left: 1110, top: 420, fontSize: 44, color: '#7ee0a3', ...entra(frame, 395, 800)}}>
        señal: sí
      </Texto>
      <Texto name="Datos vacíos" style={{left: 880, width: 420, top: 730, textAlign: 'center', fontSize: 52, color: '#e63946', ...entra(frame, 446, 800)}}>
        datos: (vacío)
      </Texto>
      <Texto name="Sospechan de la computadora" style={{left: 0, right: 0, top: 900, textAlign: 'center', fontSize: 46, opacity: ap(frame, 510, 630)}}>
        sospechan de la computadora que junta la información de toda la nave
      </Texto>
      <Texto name="Puede llevar semanas" style={{left: 0, right: 0, top: 900, textAlign: 'center', fontSize: 46, color: '#f4c430', opacity: ap(frame, 639, 800)}}>
        1 día de ida + 1 de vuelta: encontrar la falla puede llevar semanas
      </Texto>
      <Texto name="1 día luz" style={{left: 1390, width: 400, top: 320, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#fff4d2', ...entra(frame, 834)}}>
        1 día luz
      </Texto>
      <Texto name="Hablándonos sin decir nada" style={{left: 120, top: 640, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#f4c430', ...entra(frame, 917)}}>
        {'hablándonos…\npero sin decirnos nada'}
      </Texto>
      <Ajo name="Ajo escucha" expresion="dudoso" pose="hombros" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={estiloAjo} />
      <Auriculares name="Auriculares de Ajo" color="#2a9d8f" voltear={false} style={estiloAjo} />
      <Texto name="Al momento de hacer este video" style={{right: 40, top: 1020, fontSize: 28, opacity: 0.7 * ap(frame, 80)}}>
        al momento de hacer este video
      </Texto>
      <Audio name="Narración escena 14" src={staticFile('003-voyager-1/voz-v1/escena-14.mp3')} from={12} />
    </>
  );
};

export const Escena14 = Interactive.create({
  Component: E14Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
