import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {formatearNumero} from '../../../../comun/fuentes';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Luna} from '../../../../comun/espacio/Luna';
import {Tierra} from '../../../../comun/espacio/Tierra';
import {Ficha} from '../../../../comun/graficos/Ficha';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {Trompo} from '../objetos/Naturaleza';

// Escena 9 · Escenario 2: despacio (1211 fotogramas; voz desde el 12).
// Escenario 1 "imposible" (79) · nube de gas y polvo que gira y forma la Tierra (110–380) ·
// sin roce, por inercia, como un trompo (389–630) · la Luna asoma en "casi nada" (708) ·
// Escenario 2 (833): la Tierra se frena y el día se alarga: 24 h → 100 h → 1.000 h… (912–1150).
const PARTICULAS = new Array(260).fill(true).map((_, i) => ({
  radio: 40 + random(`r-${i}`) * 420,
  angulo: random(`a-${i}`) * Math.PI * 2,
  tamano: 2 + random(`t-${i}`) * 5,
  color: ['#f4c430', '#7b61ff', '#fff4d2', '#e63946'][i % 4],
}));

const E09Inner: React.FC = () => {
  const frame = useCurrentFrame();
  // La nube gira (más rápido cerca del centro) y se condensa entre 250 y 358.
  const condensa = interpolate(frame, [250, 358], [1, 0.12], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.cubic)});
  // Escenario 2: la Tierra se frena (velocidad ∝ (1 − p)²) y el día dura 24 h / velocidad.
  const p = interpolate(frame, [912, 1150], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const velocidad = (1 - p) ** 2;
  // Meridiano de frente: gira a 1,4°/fotograma y, desde el 912, se frena sin saltos.
  const longitud = frame < 912 ? -40 - 1.4 * (frame - 330) : -40 - 1.4 * (912 - 330) - (1.4 * 238 * (1 - (1 - p) ** 3)) / 3;
  const horasDia = Math.min(8766, 24 / Math.max(velocidad, 1e-6));
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={150} semilla={9} />
      {/* 1 · El escenario 1 es imposible */}
      <Ficha
        name="Ficha escenario 1"
        etiqueta="Escenario 1"
        titulo="De golpe"
        color="#e63946"
        style={{left: 0, right: 0, marginLeft: 'auto', marginRight: 'auto', width: 'fit-content', top: 400, opacity: interpolate(frame, [0, 8, 100, 112], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}
      />
      <Texto
        name="Sello: imposible"
        style={{
          left: 0,
          right: 0,
          top: 450,
          textAlign: 'center',
          fontFamily: 'Fredoka',
          fontWeight: 700,
          fontSize: 120,
          color: '#e63946',
          rotate: '-12deg',
          opacity: interpolate(frame, [78, 82, 100, 112], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          scale: interpolate(frame, [78, 88], [2.2, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic), output: 'perceptual-scale'}),
        }}
      >
        <span style={{border: '10px solid #e63946', borderRadius: 24, padding: '0 30px', backgroundColor: '#0b0d17cc'}}>IMPOSIBLE</span>
      </Texto>
      {/* 2 · La nube que gira y forma la Tierra */}
      <Interactive.Svg name="Nube de gas y polvo" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: interpolate(frame, [110, 130, 345, 375], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        {PARTICULAS.map((q, i) => {
          const r = q.radio * condensa;
          const a = q.angulo + ((frame - 110) * 2.2) / Math.sqrt(q.radio);
          return <circle key={`q-${i}`} cx={960 + r * Math.cos(a)} cy={540 + r * 0.42 * Math.sin(a)} r={q.tamano} fill={q.color} opacity={0.75} />;
        })}
      </Interactive.Svg>
      <Texto name="Hace 4.500 millones de años" style={{left: 0, right: 0, top: 80, textAlign: 'center', fontSize: 66, opacity: interpolate(frame, [180, 188, 372, 382], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Hace unos 4.500 millones de años…
      </Texto>
      <Texto name="Nube que ya giraba" style={{left: 0, right: 0, top: 900, textAlign: 'center', fontSize: 56, color: '#f4c430', opacity: interpolate(frame, [292, 300, 372, 382], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        …una nube de gas y polvo que ya daba vueltas.
      </Texto>
      {/* 3 · Gira por inercia, como un trompo; y la Tierra frenándose en el escenario 2 */}
      <Tierra
        name="Tierra"
        longitud={longitud}
        inclinacion={18}
        colorOceano="#3159b8"
        colorTierra="#45b07a"
        ecuador={false}
        sombra
        style={{
          left: 760,
          top: 340,
          opacity: interpolate(frame, [330, 360], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          scale: interpolate(frame, [330, 370], [0.2, 1.2], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic), output: 'perceptual-scale'}),
          translate: interpolate(frame, [540, 570, 820, 850], ['0px 0px', '-380px 0px', '-380px 0px', '-420px 40px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)}),
        }}
      />
      <Texto name="Sin aire, sin suelo, sin roce" style={{left: 0, right: 0, top: 90, textAlign: 'center', fontSize: 64, opacity: interpolate(frame, [400, 408, 520, 530], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Sin aire. Sin suelo. Sin roce.
      </Texto>
      <Texto name="Por pura inercia" style={{left: 0, right: 0, top: 860, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 90, color: '#f4c430', opacity: interpolate(frame, [520, 528, 620, 630], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Por pura inercia
      </Texto>
      <Trompo
        name="Trompo"
        giro={interpolate(frame, [540, 830], [0, 9000], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
        cabeceo={3 * Math.sin(frame / 6)}
        style={{left: 1220, top: 330, scale: 1.3, opacity: interpolate(frame, [556, 568, 808, 820], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}
      />
      <Texto name="Nada puede detenerla de golpe" style={{left: 0, right: 0, top: 90, textAlign: 'center', fontSize: 64, opacity: interpolate(frame, [634, 642, 696, 704], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Nada puede detenerla de golpe.
      </Texto>
      <Texto name="Y casi nada la frena" style={{left: 0, right: 0, top: 90, textAlign: 'center', fontSize: 64, opacity: interpolate(frame, [703, 711, 818, 826], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Y casi nada la frena…
      </Texto>
      <Luna
        name="Luna asomando"
        cara="culpable"
        color="#d8d4ea"
        style={{left: 1700, top: 860, scale: 1.4, translate: interpolate(frame, [712, 728, 790, 806], ['260px 260px', '0px 0px', '0px 0px', '260px 260px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)})}}
      />
      {/* 4 · Escenario 2: despacio */}
      <Ficha
        name="Ficha escenario 2"
        etiqueta="Escenario 2"
        titulo="Despacio"
        color="#2a9d8f"
        style={{
          left: 0,
          right: 0,
          marginLeft: 'auto',
          marginRight: 'auto',
          width: 'fit-content',
          top: 380,
          opacity: interpolate(frame, [833, 841], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          scale: interpolate(frame, [833, 847, 895, 915], [0.7, 1, 1, 0.6], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic), output: 'perceptual-scale'}),
          translate: interpolate(frame, [895, 915], ['0px 0px', '0px -330px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)}),
        }}
      />
      <Interactive.Div name="Duración del día" style={{position: 'absolute', left: 1080, top: 360, width: 720, opacity: interpolate(frame, [915, 925], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 48, color: '#fff4d2'}}>Duración del día</div>
        <div style={{fontFamily: 'Fredoka', fontWeight: 600, fontSize: 150, color: '#f4c430', lineHeight: 1.1}}>{`${formatearNumero(Math.round(horasDia))} h`}</div>
        <div style={{fontFamily: 'Nunito', fontWeight: 700, fontSize: 36, color: '#fff4d2', opacity: 0.7}}>a lo largo de miles de años</div>
      </Interactive.Div>
      <Texto name="Nadie sale volando" style={{left: 1080, top: 700, fontSize: 52, color: '#5fe0d0', opacity: interpolate(frame, [1049, 1057], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        ✓ Nadie sale volando.
      </Texto>
      <Texto name="Pero el planeta cambia" style={{left: 1080, top: 790, fontSize: 52, color: '#f4c430', opacity: interpolate(frame, [1097, 1105], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Pero el planeta cambia por completo.
      </Texto>
      <Audio name="Narración escena 9" src={staticFile('001-si-la-tierra-dejara-de-girar/voz-v1/escena-09.mp3')} from={12} />
    </>
  );
};

export const Escena09 = Interactive.create({
  Component: E09Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
