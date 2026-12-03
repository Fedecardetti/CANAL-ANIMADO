import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {formatearNumero} from '../../../../comun/fuentes';
import {Ficha} from '../../../../comun/graficos/Ficha';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {Balanza, Celular} from '../../../../comun/objetos/Instrumentos';
import {Huracan} from '../objetos/Naturaleza';

// Escena 13 · Clima y peso (1069 fotogramas; voz desde el 12).
// Cambio 3: el huracán deja de girar y se deshace en flechas rectas (80–290); corrientes simples
// entre zonas calientes y frías (300–490). Cambio 4: Ajo en la balanza: 70 kg → 70,24 kg (864–936)
// y un celular de 240 g (994). Dato: +0,35 % sin rotación en el ecuador (cálculo propio, ver guion).
const E13Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const kilos = interpolate(frame, [864, 936], [70, 70.24], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const corriente = interpolate(frame, [300, 500], [0, -500], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Ficha name="Ficha cambio 3" etiqueta="Cambio 3" titulo="El clima" color="#2a9d8f" style={{left: 0, right: 0, marginLeft: 'auto', marginRight: 'auto', width: 'fit-content', top: 30, scale: 0.7, opacity: interpolate(frame, [12, 20, 486, 496], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
      {/* Huracán que se deshace */}
      <Huracan
        name="Huracán"
        giro={interpolate(frame, [70, 196, 250], [0, -560, -620], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: [Easing.linear, Easing.out(Easing.cubic)]})}
        style={{left: 700, top: 290, opacity: interpolate(frame, [70, 85, 236, 262], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), scale: interpolate(frame, [236, 262], [1, 1.25], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}
      />
      <Interactive.Svg name="Flechas rectas" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: interpolate(frame, [244, 262, 288, 298], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        {[380, 480, 580, 680, 780].map((y, i) => (
          <g key={`flecha-${y}`} transform={`translate(${interpolate(frame, [244, 298], [-40, 60], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) + (i % 2) * 60} 0)`}>
            <path d={`M 640 ${y} L 1240 ${y} M 1200 ${y - 30} L 1250 ${y} L 1200 ${y + 30}`} stroke="#fff4d2" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.85} />
          </g>
        ))}
      </Interactive.Svg>
      <Texto name="Giran gracias a la rotación" style={{left: 0, right: 0, top: 920, textAlign: 'center', fontSize: 54, opacity: interpolate(frame, [112, 120, 188, 196], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Los huracanes giran gracias a la rotación.
      </Texto>
      <Texto name="Sin ella, no se formarían así" style={{left: 0, right: 0, top: 920, textAlign: 'center', fontSize: 54, color: '#f4c430', opacity: interpolate(frame, [196, 204, 288, 298], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Sin ella, no podrían formarse como los conocemos.
      </Texto>
      {/* Corrientes simples entre lo caliente y lo frío */}
      <Interactive.Svg name="Corrientes entre calor y frío" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: interpolate(frame, [300, 314, 486, 496], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <rect x={260} y={250} width={1400} height={120} rx={60} fill="#7fc8ff" opacity={0.25} />
        <rect x={260} y={760} width={1400} height={120} rx={60} fill="#e63946" opacity={0.25} />
        <path d="M 420 760 Q 300 560 420 370 M 1500 370 Q 1620 560 1500 760" stroke="#fff4d2" strokeWidth={16} strokeLinecap="round" fill="none" strokeDasharray="40 26" strokeDashoffset={corriente} />
        <path d="M 520 330 L 1400 330 M 1400 800 L 520 800" stroke="#fff4d2" strokeWidth={16} strokeLinecap="round" fill="none" strokeDasharray="40 26" strokeDashoffset={corriente} />
      </Interactive.Svg>
      <Texto name="Zonas frías" style={{left: 0, right: 0, top: 280, textAlign: 'center', fontSize: 50, color: '#7fc8ff', opacity: interpolate(frame, [455, 463, 486, 496], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Zonas frías
      </Texto>
      <Texto name="Zonas calientes" style={{left: 0, right: 0, top: 790, textAlign: 'center', fontSize: 50, color: '#ff8a93', opacity: interpolate(frame, [430, 438, 486, 496], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Zonas calientes
      </Texto>
      <Texto name="Un viento más simple" style={{left: 0, right: 0, top: 510, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 76, opacity: interpolate(frame, [318, 326, 486, 496], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Un viento mucho más simple
      </Texto>
      {/* Cambio 4: el peso */}
      <Interactive.Div name="El peso" style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: interpolate(frame, [496, 510], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <Ficha name="Ficha cambio 4" etiqueta="Cambio 4" titulo="El peso" color="#f4c430" style={{left: 0, right: 0, marginLeft: 'auto', marginRight: 'auto', width: 'fit-content', top: 30, scale: 0.7}} />
        <Balanza name="Balanza" texto={`${formatearNumero(kilos, 2)} kg`} style={{left: 750, top: 820}} />
        <Ajo
          name="Ajo en la balanza"
          expresion={frame < 936 ? 'feliz' : 'sorprendido'}
          pose={frame < 960 ? 'reposo' : 'brazosArriba'}
          colorPiel="#f6a5c0"
          colorBranquias="#e05a8f"
          voltear={false}
          animado
          style={{left: 789, top: 375, scale: 0.95, transformOrigin: '0 0'}}
        />
        <Interactive.Svg name="Flecha: el giro te empuja" width={200} height={240} viewBox="0 0 200 240" style={{position: 'absolute', left: 1180, top: 330, opacity: interpolate(frame, [650, 660, 750, 770], [0, 1, 1, 0.45], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          <path d="M 100 220 L 100 40 M 50 90 L 100 30 L 150 90" stroke="#5fe0d0" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M 20 200 L 180 40" stroke="#e63946" strokeWidth={14} strokeLinecap="round" opacity={interpolate(frame, [758, 768], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
        </Interactive.Svg>
        <Texto name="El giro te empuja hacia afuera" style={{left: 1380, width: 480, top: 370, fontSize: 46, color: '#5fe0d0', opacity: interpolate(frame, [688, 696, 750, 770], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          Hoy, el giro te empuja un poquito hacia afuera
        </Texto>
        <Texto name="Persona de 70 kg" style={{left: 120, width: 560, top: 380, fontSize: 50, opacity: interpolate(frame, [809, 817], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          En el ecuador, una persona de 70 kg…
        </Texto>
        <Texto
          name="+240 gramos"
          style={{
            left: 120,
            top: 560,
            fontFamily: 'Fredoka',
            fontWeight: 700,
            fontSize: 130,
            color: '#f4c430',
            opacity: interpolate(frame, [924, 932], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
            scale: interpolate(frame, [924, 938], [0.5, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({damping: 11}), output: 'perceptual-scale'}),
          }}
        >
          +240 g
        </Texto>
        <Celular
          name="Celular extra"
          color="#7b61ff"
          style={{
            left: 1300,
            top: 640,
            opacity: interpolate(frame, [992, 998], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
            scale: interpolate(frame, [992, 1006], [0.3, 1.2], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({damping: 10}), output: 'perceptual-scale'}),
            rotate: '12deg',
          }}
        />
        <Texto name="Un celular extra" style={{left: 1440, width: 420, top: 700, fontSize: 46, opacity: interpolate(frame, [996, 1004], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          ≈ un celular extra en el bolsillo
        </Texto>
      </Interactive.Div>
      <Audio name="Narración escena 13" src={staticFile('001-si-la-tierra-dejara-de-girar/voz-v1/escena-13.mp3')} from={12} />
    </>
  );
};

export const Escena13 = Interactive.create({
  Component: E13Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
