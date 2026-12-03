import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {formatearNumero} from '../../../../comun/fuentes';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Ficha} from '../../../../comun/graficos/Ficha';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {Taza} from '../../../../comun/objetos/Hogar';
import {Reloj} from '../../../../comun/objetos/Instrumentos';
import {CalleFondo, Mar, Silla, Viento} from '../objetos/Calle';
import {Auto} from '../objetos/Vehiculos';

// Escena 5 · Escenario 1: el frenazo (906 fotogramas; voz desde el 12).
// Ficha (12) · reloj 9:00 (74) · la Tierra se detiene: tiembla el suelo (179) ·
// "sujeto a la roca" (323) · "hacia el este" (449) · se señala lo suelto: tú (475), silla (499),
// café (526), autos (557), mar (586), aire (624) · todo sale disparado (708) · 1.674 km/h (738)
// · más rápido que el sonido (827). Tono de caricatura: nada choca, todo sale del cuadro.
const E05Inner: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <CalleFondo
        name="Calle (lo sujeto a la roca)"
        temblor={interpolate(frame, [176, 179, 182, 185, 188, 192], [0, -16, 13, -8, 4, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
        style={{opacity: interpolate(frame, [50, 64], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}
      />
      <Ficha
        name="Ficha escenario 1"
        etiqueta="Escenario 1"
        titulo="De golpe"
        color="#e63946"
        style={{
          left: 0,
          right: 0,
          marginLeft: 'auto',
          marginRight: 'auto',
          width: 'fit-content',
          top: 400,
          opacity: interpolate(frame, [6, 14, 52, 60], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          scale: interpolate(frame, [6, 20], [0.7, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({damping: 12}), output: 'perceptual-scale'}),
        }}
      />
      <Reloj name="Reloj 9:00" hora={9} color="#2a9d8f" style={{left: 70, top: 60, scale: 0.75, transformOrigin: '0 0', opacity: interpolate(frame, [70, 78, 700, 708], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
      <Texto name="9:00 a. m." style={{left: 270, top: 100, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, opacity: interpolate(frame, [74, 82, 700, 708], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        9:00 a. m.
      </Texto>
      <Texto
        name="¡La Tierra se detiene!"
        style={{left: 0, right: 0, top: 200, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 96, color: '#e63946', textShadow: '0 6px 28px rgba(11,13,23,0.7)', opacity: interpolate(frame, [176, 180, 262, 270], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}
      >
        ¡La Tierra se detiene!
      </Texto>
      <Texto name="El suelo: 0 km/h" style={{left: 0, right: 0, top: 310, textAlign: 'center', fontSize: 54, textShadow: '0 4px 20px rgba(11,13,23,0.8)', opacity: interpolate(frame, [212, 220, 262, 270], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        El suelo se queda quieto.
      </Texto>
      <Texto name="Etiqueta: edificio sujeto" style={{left: 200, top: 300, fontSize: 34, padding: '8px 22px', borderRadius: 30, backgroundColor: '#151937', opacity: interpolate(frame, [323, 331, 440, 448], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Sujeto a la roca
      </Texto>
      <Texto name="Etiqueta: árbol sujeto" style={{left: 800, top: 390, fontSize: 34, padding: '8px 22px', borderRadius: 30, backgroundColor: '#151937', opacity: interpolate(frame, [330, 338, 440, 448], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Sujeto a la roca
      </Texto>
      <Texto
        name="Hacia el este"
        style={{
          left: 0,
          right: 0,
          top: 190,
          textAlign: 'center',
          fontFamily: 'Fredoka',
          fontWeight: 700,
          fontSize: 120,
          color: '#f4c430',
          textShadow: '0 6px 28px rgba(11,13,23,0.7)',
          opacity: interpolate(frame, [446, 452, 700, 708], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          translate: interpolate(frame, [446, 470, 494, 518, 542, 566, 590, 614, 638, 662, 686], ['0px 0px', '24px 0px', '0px 0px', '24px 0px', '0px 0px', '24px 0px', '0px 0px', '24px 0px', '0px 0px', '24px 0px', '0px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}
      >
        ESTE →
      </Texto>
      {/* Todo lo suelto: se señala cuando se nombra y a los 708 sale disparado hacia el este */}
      <Interactive.Div
        name="Todo lo suelto"
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 1920,
          height: 1080,
          opacity: interpolate(frame, [50, 64], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          translate: interpolate(frame, [708, 742], ['0px 0px', '2600px -30px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.cubic)}),
        }}
      >
        <Viento name="Aire" avance={interpolate(frame, [600, 906], [0, 2400], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} color="#fff4d2" style={{left: 100, top: 360, opacity: interpolate(frame, [617, 627], [0, 0.9], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
        <Mar
          name="Agua del mar"
          fase={interpolate(frame, [0, 906], [0, 30], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
          style={{left: -420, top: 820, scale: interpolate(frame, [586, 592, 604], [1, 1.12, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}
        />
        <Silla name="Silla" color="#f4c430" style={{left: 560, top: 560, scale: interpolate(frame, [499, 505, 515], [1, 1.12, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
        <Ajo
          name="Ajo en la silla"
          expresion={frame < 179 ? 'feliz' : frame < 700 ? 'sorprendido' : 'asustado'}
          pose={frame < 700 ? 'reposo' : 'brazosArriba'}
          colorPiel="#f6a5c0"
          colorBranquias="#e05a8f"
          voltear={false}
          animado
          style={{left: 567, top: 400, scale: interpolate(frame, [475, 481, 491], [0.6, 0.68, 0.6], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), transformOrigin: '0 0'}}
        />
        <Interactive.Svg name="Mesita" width={160} height={180} viewBox="0 0 160 180" style={{position: 'absolute', left: 820, top: 640}}>
          <ellipse cx={80} cy={20} rx={78} ry={18} fill="#d8d4ea" />
          <rect x={72} y={30} width={16} height={130} fill="#b9b3d1" />
          <ellipse cx={80} cy={162} rx={44} ry={10} fill="#b9b3d1" />
        </Interactive.Svg>
        <Taza name="Café" color="#e63946" style={{left: 850, top: 560, scale: interpolate(frame, [526, 532, 542], [0.7, 0.85, 0.7], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
        <Auto name="Auto" color="#7b61ff" ruedas={0} style={{left: 1180, top: 730, scale: interpolate(frame, [557, 563, 573], [0.7, 0.78, 0.7], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), transformOrigin: '0 0'}} />
      </Interactive.Div>
      <Interactive.Div name="Oscurecer para leer" style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, backgroundColor: '#0b0d17', opacity: interpolate(frame, [728, 744], [0, 0.6], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
      <Viento name="Viento del frenazo" avance={interpolate(frame, [700, 906], [0, 5200], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} color="#fff4d2" style={{left: 0, top: 120, scale: '2.2 2.2', transformOrigin: '0 0', opacity: interpolate(frame, [700, 712], [0, 0.8], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
      <Texto
        name="Contador de velocidad"
        style={{left: 0, right: 0, top: 380, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 170, color: '#f4c430', opacity: interpolate(frame, [736, 744], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}
      >
        {`${formatearNumero(Math.round(interpolate(frame, [738, 806], [0, 1674], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)})))} km/h`}
      </Texto>
      <Texto name="Más rápido que el sonido" style={{left: 0, right: 0, top: 620, textAlign: 'center', fontSize: 64, color: '#e63946', opacity: interpolate(frame, [826, 834], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        ¡Más rápido que el sonido!
      </Texto>
      <Texto name="Velocidad del sonido" style={{left: 0, right: 0, top: 710, textAlign: 'center', fontSize: 40, opacity: interpolate(frame, [840, 848], [0, 0.8], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        (el sonido va a unos 1.235 km/h)
      </Texto>
      <Audio name="Narración escena 5" src={staticFile('001-si-la-tierra-dejara-de-girar/voz-v1/escena-05.mp3')} from={12} />
    </>
  );
};

export const Escena05 = Interactive.create({
  Component: E05Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
