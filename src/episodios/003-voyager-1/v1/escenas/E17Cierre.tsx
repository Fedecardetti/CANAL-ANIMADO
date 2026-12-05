import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Voyager} from '../../../../comun/espacio/Voyager';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {formatearNumero} from '../../../../comun/fuentes';
import {Auriculares, Radio} from '../../../../comun/objetos/Accesorios';
import {DiscoDeOro} from '../objetos/Objetos';
import {ap, entra} from '../animar';

// Escena 17 · Cierre (479 fotogramas; voz desde el 12).
// "Cada día" 12 · "millón y medio" 103 · "más" 151 · "sigue mandando su señal" 208 · "agregar algo" 302 ·
// "disco de oro" 334 · "qué le pondrías" 368 · "Cuéntanos en los comentarios" 409.
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const E17Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const km = interpolate(frame, [86, 151], [0, 1470000], {...fijo, easing: Easing.out(Easing.cubic)});
  const parteA = ap(frame, 0, 290, 12);
  const estiloAjo = {left: 160, top: 470, scale: 1, transformOrigin: '0 0', opacity: ap(frame, 0)};
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={160} semilla={47} />

      {/* Parte A: cada día, casi 1,5 millones de km más; sigue mandando su señal */}
      <Texto name="Cada día" style={{left: 0, right: 0, top: 100, textAlign: 'center', fontSize: 60, opacity: ap(frame, 12, 290)}}>
        cada día, la Voyager 1 se aleja
      </Texto>
      <Texto name="Contador de km" style={{left: 0, right: 0, top: 190, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 120, color: '#f4c430', opacity: ap(frame, 80, 290)}}>
        {`+${formatearNumero(Math.round(km / 1000) * 1000)} km`}
      </Texto>
      <Voyager name="Voyager con señal" colorAntena="#f2eee0" colorCuerpo="#c9cfe0" senal={interpolate(frame, [175, 200], [0, 0.8], fijo)} disco camaraEncendida={false} style={{left: 1380, top: 420, scale: 0.7, transformOrigin: '0 0', opacity: parteA}} />
      <Texto name="Sigue mandando su señal" style={{left: 1180, width: 640, top: 700, textAlign: 'center', fontSize: 52, color: '#7ee0a3', ...entra(frame, 200, 290)}}>
        {'por ahora, sigue\nmandando su señal'}
      </Texto>

      {/* Parte B: ¿qué le agregarías al disco? */}
      <Texto name="Qué le agregarías" style={{left: 0, right: 0, top: 90, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 92, color: '#f4c430', ...entra(frame, 302)}}>
        ¿Qué le agregarías al disco de oro?
      </Texto>
      <DiscoDeOro name="Disco de oro" color="#d9a520" giro={frame * 1.5} style={{left: 900, top: 300, transformOrigin: '0 0', ...entra(frame, 296, undefined, 1.4)}} />
      <Interactive.Svg name="Lugar vacío" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, 340)}}>
        <rect x={1440} y={380} width={260} height={260} rx={36} fill="#ffffff10" stroke="#fff4d2" strokeWidth={6} strokeDasharray="16 14" />
        <text x={1570} y={545} textAnchor="middle" fontFamily="Fredoka" fontWeight={600} fontSize={130} fill="#fff4d2">
          ¿?
        </text>
        <path d="M 1430 510 L 1340 510" stroke="#f4c430" strokeWidth={8} strokeLinecap="round" />
        <path d="M 1366 486 L 1336 510 L 1366 534" stroke="#f4c430" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </Interactive.Svg>
      <Texto name="Cuéntanos en los comentarios" style={{left: 760, width: 1060, top: 800, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#fff4d2', ...entra(frame, 409)}}>
        Cuéntanos en los comentarios
      </Texto>
      <Ajo name="Ajo con su radio" expresion={frame < 302 ? 'feliz' : frame < 405 ? 'pensativo' : 'guino'} pose="reposo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={estiloAjo} />
      <Radio name="Radio de Ajo" color="#2b3160" voltear={false} style={estiloAjo} />
      <Auriculares name="Auriculares de Ajo" color="#2a9d8f" voltear={false} style={estiloAjo} />
      <Audio name="Narración escena 17" src={staticFile('003-voyager-1/voz-v1/escena-17.mp3')} from={12} />
    </>
  );
};

export const Escena17 = Interactive.create({
  Component: E17Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
