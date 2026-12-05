import {Audio} from '@remotion/media';
import {Interactive, random, staticFile, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Voyager} from '../../../../comun/espacio/Voyager';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {Auriculares, Radio} from '../../../../comun/objetos/Accesorios';
import {ap, avance, entra} from '../animar';

// Escena 1 · Gancho (359 fotogramas; voz desde el 12).
// "hola" 55 · "esperarías" 118 · "días" 144 · "catorce" 200 · "mandarnos" 256 · "Podemos" 298.
// Un "¿Hola?" viaja de Ajo a la sonda (24 h) y la respuesta vuelve, pero se corta en estática.
const DESDE = {x: 560, y: 560};
const HASTA = {x: 1630, y: 280};

const E01Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const ida = avance(frame, 60, 150);
  const vuelta = avance(frame, 152, 250);
  const corte = frame >= 256;
  const estiloAjo = {left: 150, top: 440, scale: 1, transformOrigin: '0 0', opacity: ap(frame, 0)};
  const expresion = frame < 256 ? 'feliz' : frame < 298 ? 'sorprendido' : 'pensativo';
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={140} semilla={31} />
      <Interactive.Svg name="Camino del mensaje" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, 30)}}>
        <line x1={DESDE.x} y1={DESDE.y} x2={HASTA.x} y2={HASTA.y} stroke="#fff4d2" strokeOpacity={0.35} strokeWidth={5} strokeDasharray="4 18" strokeLinecap="round" />
        {/* Mensaje de ida */}
        {frame >= 60 && frame < 156 ? (
          <g transform={`translate(${DESDE.x + (HASTA.x - DESDE.x) * ida} ${DESDE.y + (HASTA.y - DESDE.y) * ida})`}>
            <rect x={-80} y={-44} width={160} height={70} rx={28} fill="#f4c430" />
            <text x={0} y={4} textAnchor="middle" fontFamily="Fredoka" fontWeight={600} fontSize={38} fill="#0b0d17">
              ¿Hola?
            </text>
          </g>
        ) : null}
        {/* Respuesta que vuelve y se corta en estática */}
        {frame >= 152 ? (
          <g transform={`translate(${HASTA.x - (HASTA.x - DESDE.x) * Math.min(vuelta, 0.48)} ${HASTA.y - (HASTA.y - DESDE.y) * Math.min(vuelta, 0.48)})`}>
            {corte ? (
              new Array(26).fill(true).map((_, i) => (
                <rect
                  key={`ruido-${i}`}
                  x={-90 + random(`x${i}-${Math.floor(frame / 3)}`) * 180}
                  y={-46 + random(`y${i}-${Math.floor(frame / 3)}`) * 80}
                  width={10}
                  height={6}
                  fill="#d8d4ea"
                  opacity={0.7}
                />
              ))
            ) : (
              <>
                <rect x={-70} y={-44} width={140} height={70} rx={28} fill="#2a9d8f" />
                <text x={0} y={4} textAnchor="middle" fontFamily="Fredoka" fontWeight={600} fontSize={40} fill="#fff4d2">
                  …
                </text>
              </>
            )}
          </g>
        ) : null}
      </Interactive.Svg>
      <Voyager name="Voyager lejana" colorAntena="#f2eee0" colorCuerpo="#c9cfe0" senal={0.6} disco camaraEncendida={false} style={{left: 1560, top: 170, scale: 0.42, transformOrigin: '0 0', opacity: ap(frame, 20)}} />
      <Texto name="24 h de ida" style={{left: 900, top: 330, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#f4c430', ...entra(frame, 118)}}>
        24 h de ida
      </Texto>
      <Texto name="24 h de vuelta" style={{left: 960, top: 520, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#2a9d8f', ...entra(frame, 144)}}>
        + 24 h de vuelta
      </Texto>
      <Texto name="14 nov 2026 sin datos" style={{left: 960, top: 640, fontSize: 48, color: '#e63946', ...entra(frame, 256)}}>
        14 nov 2026: sin datos
      </Texto>
      <Ajo name="Ajo con radio" expresion={expresion} pose="reposo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={estiloAjo} />
      <Radio name="Radio de Ajo" color="#2b3160" voltear={false} style={estiloAjo} />
      <Auriculares name="Auriculares de Ajo" color="#2a9d8f" voltear={false} style={estiloAjo} />
      <Texto name="¿Podemos perderla?" style={{left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 104, color: '#f4c430', ...entra(frame, 298)}}>
        ¿Podemos perderla?
      </Texto>
      <Audio name="Narración escena 1" src={staticFile('003-voyager-1/voz-v1/escena-01.mp3')} from={12} />
    </>
  );
};

export const Escena01 = Interactive.create({
  Component: E01Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
