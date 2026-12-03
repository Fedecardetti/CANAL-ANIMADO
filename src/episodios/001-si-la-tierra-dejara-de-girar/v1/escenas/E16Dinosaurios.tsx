import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {Calendario} from '../../../../comun/objetos/Instrumentos';
import {Concha, Dinosaurio} from '../objetos/Naturaleza';

// Escena 16 · Los dinosaurios tenían días más cortos (606 fotogramas; voz desde el 12).
// Bloques que se apilan: "se acumula" (12–80) · hace 70 millones de años (91) · dinosaurio con
// reloj: día de 23 h 30 min (229) · año de 372 días (322) · almeja fósil con una capa por día (444–564).
// Fuente: de Winter et al. 2020, Paleoceanography and Paleoclimatology (ver guion).
const E16Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const bloques = Math.floor(interpolate(frame, [24, 74], [0, 18], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const capas = interpolate(frame, [478, 564], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      {/* 1 · Se acumula */}
      <Interactive.Div name="Se acumula" style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: interpolate(frame, [0, 8, 80, 90], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <Texto name="Parece nada" style={{left: 0, right: 0, top: 140, textAlign: 'center', fontSize: 70}}>
          Parece nada…
        </Texto>
        <Texto name="Pero se acumula" style={{left: 0, right: 0, top: 240, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 90, color: '#f4c430', opacity: interpolate(frame, [38, 46], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          …pero se acumula.
        </Texto>
        <Interactive.Svg name="Bloques apilados" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
          {new Array(bloques).fill(true).map((_, i) => (
            <rect key={`bloque-${i}`} x={880 + ((i % 2) * 2 - 1) * 4} y={960 - (i + 1) * 30} width={160} height={24} rx={6} fill={i % 2 === 0 ? '#f4c430' : '#e0a91f'} />
          ))}
        </Interactive.Svg>
      </Interactive.Div>
      {/* 2 · Hace 70 millones de años */}
      <Interactive.Div name="Prehistoria" style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: interpolate(frame, [88, 98, 430, 444], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <Interactive.Svg name="Paisaje prehistórico" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: interpolate(frame, [160, 185], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          <path d="M 1380 940 L 1600 640 L 1660 640 L 1880 940 Z" fill="#2b3160" />
          <path d="M 1600 640 Q 1630 600 1660 640 Z" fill="#e63946" />
          <ellipse cx={1640} cy={590} rx={60} ry={26} fill="#8f8bb3" opacity={0.5} />
          <ellipse cx={1680} cy={540} rx={80} ry={34} fill="#8f8bb3" opacity={0.35} />
          <rect x={0} y={940} width={1920} height={140} fill="#1f5c45" />
          {[90, 170, 1240, 1320].map((x) => (
            <g key={`helecho-${x}`}>
              <path d={`M ${x} 950 Q ${x - 60} 860 ${x - 90} 820`} stroke="#2a9d8f" strokeWidth={14} fill="none" strokeLinecap="round" />
              <path d={`M ${x} 950 Q ${x + 10} 840 ${x + 60} 800`} stroke="#45b07a" strokeWidth={14} fill="none" strokeLinecap="round" />
              <path d={`M ${x} 950 Q ${x - 10} 870 ${x - 10} 790`} stroke="#2a9d8f" strokeWidth={14} fill="none" strokeLinecap="round" />
            </g>
          ))}
        </Interactive.Svg>
        <Texto
          name="Hace 70 millones de años"
          style={{
            left: 0,
            right: 0,
            top: 440,
            textAlign: 'center',
            fontFamily: 'Fredoka',
            fontWeight: 600,
            fontSize: 110,
            color: '#f4c430',
            translate: interpolate(frame, [160, 185], ['0px 0px', '0px -370px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)}),
            scale: interpolate(frame, [160, 185], [1, 0.7], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic), output: 'perceptual-scale'}),
          }}
        >
          Hace 70 millones de años…
        </Texto>
        <Dinosaurio
          name="Dinosaurio"
          color="#2a9d8f"
          style={{
            left: 240,
            top: 440,
            scale: 1.1,
            transformOrigin: '0 0',
            opacity: interpolate(frame, [186, 196], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
            translate: interpolate(frame, [186, 210], ['-500px 0px', '0px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}),
          }}
        />
        <Interactive.Svg name="Línea del reloj" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: interpolate(frame, [229, 238], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          <path d="M 680 680 Q 760 520 900 400" stroke="#fff4d2" strokeWidth={5} strokeDasharray="10 10" fill="none" strokeLinecap="round" />
          <circle cx={652} cy={685} r={26} fill="none" stroke="#f4c430" strokeWidth={5} />
        </Interactive.Svg>
        <Interactive.Div name="Un día" style={{position: 'absolute', left: 900, top: 300, opacity: interpolate(frame, [229, 238], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 48, color: '#fff4d2'}}>Un día duraba</div>
          <div style={{fontFamily: 'Fredoka', fontWeight: 600, fontSize: 120, color: '#f4c430', lineHeight: 1.05}}>23 h 30 min</div>
        </Interactive.Div>
        <Calendario
          name="Calendario del año"
          dia={interpolate(frame, [326, 386], [365, 372], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
          etiqueta="DÍA"
          style={{left: 920, top: 560, scale: 0.9, transformOrigin: '0 0', opacity: interpolate(frame, [318, 328], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}
        />
        <Texto name="El año tenía 372 días" style={{left: 1180, width: 520, top: 640, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, opacity: interpolate(frame, [370, 378], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          1 año = 372 días
        </Texto>
      </Interactive.Div>
      {/* 3 · La almeja fósil */}
      <Interactive.Div name="Almeja fósil" style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: interpolate(frame, [438, 450], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <Texto name="Lo sabemos por una almeja fósil" style={{left: 0, right: 0, top: 90, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 80}}>
          Lo sabemos por una almeja fósil
        </Texto>
        <Concha name="Concha" capas={capas} style={{left: 300, top: 340, scale: 1.4, transformOrigin: '0 0'}} />
        <Interactive.Div name="Contador de capas" style={{position: 'absolute', left: 1080, top: 380, opacity: interpolate(frame, [478, 486], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 48, color: '#fff4d2'}}>Una capa por cada día:</div>
          <div style={{fontFamily: 'Fredoka', fontWeight: 600, fontSize: 150, color: '#f4c430', lineHeight: 1.1}}>{Math.round(capas * 372)}</div>
          <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 48, color: '#fff4d2', opacity: interpolate(frame, [564, 572], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>capas en un año</div>
        </Interactive.Div>
      </Interactive.Div>
      <Audio name="Narración escena 16" src={staticFile('001-si-la-tierra-dejara-de-girar/voz-v1/escena-16.mp3')} from={12} />
    </>
  );
};

export const Escena16 = Interactive.create({
  Component: E16Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
