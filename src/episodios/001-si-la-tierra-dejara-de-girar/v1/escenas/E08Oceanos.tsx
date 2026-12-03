import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {Calendario} from '../../../../comun/objetos/Instrumentos';
import {Pinguino} from '../objetos/Naturaleza';

// Escena 8 · Los océanos (802 fotogramas; voz desde el 12).
// Corte del mar: el agua avanza hacia el este y entra en la costa (86–254) · pingüino tranquilo
// cerca del polo (302–600) · calendario que pasa 365 días en "un año entero" (624–727).
const E08Inner: React.FC = () => {
  const frame = useCurrentFrame();
  // Superficie del mar: se inclina hacia el este y forma una ola que avanza sobre la costa.
  const inclinacion = interpolate(frame, [86, 254], [0, 150], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const frente = interpolate(frame, [150, 254], [1050, 1560], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const altoOla = interpolate(frame, [150, 230], [0, 230], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  // Suelo: fondo marino hasta x = 1000, sube hasta la costa (1350) y sigue en pendiente suave.
  const suelo = (x: number) => {
    if (x <= 1000) return 1010;
    if (x <= 1350) return 1010 - 370 * (0.5 - 0.5 * Math.cos((Math.PI * (x - 1000)) / 350));
    return 640 - ((x - 1350) / 570) * 80;
  };
  const puntos = new Array(81).fill(true).map((_, i) => {
    const x = i * 24;
    const ola = altoOla * Math.exp(-(((x - frente) / 150) ** 2));
    const agua = 640 - inclinacion * (x / 1920) - ola + 8 * Math.sin(frame / 8 + i * 0.35);
    return {x, agua: Math.min(agua, suelo(x)), tierra: suelo(x)};
  });
  const mar = `M ${puntos.map((q) => `${q.x} ${q.agua.toFixed(1)}`).join(' L ')} L ${[...puntos]
    .reverse()
    .map((q) => `${q.x} ${q.tierra.toFixed(1)}`)
    .join(' L ')} Z`;
  // Línea blanca de la superficie, solo donde hay agua.
  const espuma = puntos
    .map((q, i) => (q.agua < q.tierra - 2 ? `${i === 0 || puntos[i - 1].agua >= puntos[i - 1].tierra - 2 ? 'M' : 'L'} ${q.x} ${q.agua.toFixed(1)}` : ''))
    .join(' ');
  const tierra = `M 0 1080 L ${puntos.map((q) => `${q.x} ${q.tierra.toFixed(1)}`).join(' L ')} L 1920 1080 Z`;
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Interactive.Div name="Corte del océano" style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: interpolate(frame, [0, 10, 290, 302], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <Interactive.Svg name="Costa y océano" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
          <path d={tierra} fill="#6b4a2b" />
          <path d={`M 1000 1010 L ${puntos.filter((q) => q.x >= 1000).map((q) => `${q.x} ${q.tierra.toFixed(1)}`).join(' L ')}`} stroke="#45b07a" strokeWidth={26} fill="none" strokeLinejoin="round" />
          {[1460, 1570, 1680, 1790].map((x) => {
            const y = suelo(x + 30);
            return (
              <g key={`casa-${x}`}>
                <rect x={x} y={y - 54} width={60} height={50} fill="#fff4d2" />
                <path d={`M ${x - 8} ${y - 52} L ${x + 30} ${y - 84} L ${x + 68} ${y - 52} Z`} fill="#e63946" />
              </g>
            );
          })}
          <path d={mar} fill="#3159b8" opacity={0.9} />
          <path d={espuma} stroke="#d6efff" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </Interactive.Svg>
        <Texto name="Los océanos" style={{left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 84, opacity: interpolate(frame, [12, 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          Los océanos, también
        </Texto>
        <Texto
          name="Agua hacia el este"
          style={{
            left: 300,
            top: 820,
            fontFamily: 'Fredoka',
            fontWeight: 700,
            fontSize: 100,
            color: '#f4c430',
            opacity: interpolate(frame, [100, 110], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
            translate: interpolate(frame, [100, 254], ['0px 0px', '160px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          }}
        >
          ESTE →
        </Texto>
      </Interactive.Div>
      <Interactive.Div name="Cerca del polo" style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: interpolate(frame, [296, 308, 606, 618], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <Estrellas name="Estrellas" cantidad={120} semilla={8} />
        <Interactive.Svg name="Témpano" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
          <rect x={0} y={820} width={1920} height={260} fill="#3159b8" />
          <path d="M 640 830 L 700 760 L 1220 760 L 1290 830 Z" fill="#eef3ff" />
          <path d="M 640 830 L 1290 830 L 1250 880 L 680 880 Z" fill="#b9c8ef" />
        </Interactive.Svg>
        <Pinguino name="Pingüino tranquilo" parpadeo={frame % 90 < 5} style={{left: 850, top: 492}} />
        <Texto name="Cerca de los polos" style={{left: 0, right: 0, top: 120, textAlign: 'center', fontSize: 70, opacity: interpolate(frame, [358, 366], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          Cerca de los polos…
        </Texto>
        <Texto name="Casi cero" style={{left: 0, right: 0, top: 220, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 110, color: '#f4c430', opacity: interpolate(frame, [469, 477], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          ≈ 0 km/h
        </Texto>
        <Texto name="Para el resto: un día terrible" style={{left: 0, right: 0, top: 380, textAlign: 'center', fontSize: 56, color: '#e63946', opacity: interpolate(frame, [539, 547], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          Para el resto: un día terrible.
        </Texto>
      </Interactive.Div>
      <Interactive.Div name="Un día de un año" style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: interpolate(frame, [614, 626], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <Texto name="Un día que duraría" style={{left: 0, right: 0, top: 90, textAlign: 'center', fontSize: 70, opacity: interpolate(frame, [624, 632], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          Un día que duraría…
        </Texto>
        <Calendario
          name="Calendario"
          dia={interpolate(frame, [650, 727], [1, 365], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.quad)})}
          etiqueta="DÍA"
          style={{left: 830, top: 300, scale: 1.4, rotate: interpolate(frame, [650, 727, 735], ['0deg', '0deg', '-4deg'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}
        />
        <Texto name="Un año entero" style={{left: 0, right: 0, top: 840, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 96, color: '#f4c430', opacity: interpolate(frame, [722, 730], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          …un año entero.
        </Texto>
      </Interactive.Div>
      <Audio name="Narración escena 8" src={staticFile('001-si-la-tierra-dejara-de-girar/voz-v1/escena-08.mp3')} from={12} />
    </>
  );
};

export const Escena08 = Interactive.create({
  Component: E08Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
