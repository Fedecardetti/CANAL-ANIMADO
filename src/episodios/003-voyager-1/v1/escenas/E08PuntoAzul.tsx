import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Sol} from '../../../../comun/espacio/Sol';
import {Voyager} from '../../../../comun/espacio/Voyager';
import {Ficha} from '../../../../comun/graficos/Ficha';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {Reloj} from '../../../../comun/objetos/Instrumentos';
import {ap, avance, entra} from '../animar';

// Escena 8 · El punto azul pálido (1087 fotogramas; voz desde el 12).
// "catorce de febrero" 65 · "seis mil millones" 163 · "giró su cámara" 241 · "hacia casa" 296 · "Carl Sagan" 391 ·
// "fotos" 476 · "Tierra" 569 · "puntito" 599 · "píxel" 659 · "rayo de luz" 715 · "Treinta y cuatro" 775 ·
// "apagó sus cámaras" 871 · "para siempre" 914 · "Fueron sus últimas fotos" 982.
// La "foto" es un dibujo nuestro inspirado en la original, no la imagen de la NASA.
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const FOTO = {x: 140, y: 170, ancho: 1180, alto: 660};
const PUNTO = {x: 830, y: 500};

const E08Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const parteA = ap(frame, 0, 440, 12);
  const parteB = ap(frame, 432);
  const giro = interpolate(frame, [241, 290], [1, -1], {...fijo, easing: Easing.inOut(Easing.cubic)});
  const apagado = interpolate(frame, [871, 895], [0, 0.82], fijo);
  const camara = frame < 871;
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={150} semilla={38} />

      {/* Parte A: la nave gira su cámara hacia casa */}
      <Sol name="Sol lejano" color="#f4c430" halo="#ffb347" style={{left: 90, top: 560, scale: 0.12, transformOrigin: '0 0', opacity: parteA}} />
      <Voyager
        name="Voyager gira"
        colorAntena="#f2eee0"
        colorCuerpo="#c9cfe0"
        senal={0}
        disco
        camaraEncendida
        style={{left: 750, top: 360, scale: `${giro} 1`, transformOrigin: '210px 160px', opacity: parteA}}
      />
      <Texto name="14 feb 1990" style={{left: 140, top: 80, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 84, color: '#f4c430', ...entra(frame, 65, 440)}}>
        14 feb 1990
      </Texto>
      <Texto name="6.000 millones de km" style={{left: 140, top: 190, fontSize: 52, opacity: ap(frame, 163, 440)}}>
        a ≈ 6.000 millones de km
      </Texto>
      <Interactive.Svg name="Flecha hacia casa" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, 292, 440)}}>
        <line x1={640} y1={590} x2={240} y2={590} stroke="#fff4d2" strokeWidth={7} strokeDasharray="4 16" strokeLinecap="round" />
        <path d="M 270 562 L 236 590 L 270 618" stroke="#fff4d2" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </Interactive.Svg>
      <Texto name="Última mirada a casa" style={{left: 260, top: 630, fontSize: 46, opacity: ap(frame, 292, 440)}}>
        última mirada hacia casa
      </Texto>
      <Ficha name="Carl Sagan" etiqueta="La idea fue de" titulo="Carl Sagan" color="#7b61ff" style={{left: 1260, top: 110, ...entra(frame, 343, 440, 0.8)}} />

      {/* Parte B: la foto (dibujada) con el punto azul */}
      <Interactive.Svg name="Foto punto azul" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, ...entra(frame, 476)}}>
        <defs>
          <clipPath id="foto-punto-azul">
            <rect x={FOTO.x} y={FOTO.y} width={FOTO.ancho} height={FOTO.alto} rx={12} />
          </clipPath>
          <linearGradient id="rayo-sol" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#c9a46a" stopOpacity={0} />
            <stop offset="50%" stopColor="#e7c993" stopOpacity={0.55} />
            <stop offset="100%" stopColor="#c9a46a" stopOpacity={0} />
          </linearGradient>
        </defs>
        <rect x={FOTO.x - 14} y={FOTO.y - 14} width={FOTO.ancho + 28} height={FOTO.alto + 28} rx={18} fill="#fff4d2" />
        <g clipPath="url(#foto-punto-azul)">
          <rect x={FOTO.x} y={FOTO.y} width={FOTO.ancho} height={FOTO.alto} fill="#06060a" />
          {[-80, 0, 70].map((d, i) => (
            <rect key={`rayo-${d}`} x={PUNTO.x - 120 + d} y={FOTO.y - 300} width={[90, 150, 60][i]} height={FOTO.alto + 600} fill="url(#rayo-sol)" transform={`rotate(-18 ${PUNTO.x} ${PUNTO.y})`} />
          ))}
          <circle cx={PUNTO.x} cy={PUNTO.y} r={3.2} fill="#9cc9ff" opacity={ap(frame, 569)} />
          <rect x={FOTO.x} y={FOTO.y} width={FOTO.ancho} height={FOTO.alto} fill="#000000" opacity={apagado} />
        </g>
        {/* Círculo que señala el punto */}
        <circle cx={PUNTO.x} cy={PUNTO.y} r={interpolate(frame, [569, 590], [80, 34], {...fijo, easing: Easing.out(Easing.cubic)})} stroke="#f4c430" strokeWidth={5} fill="none" opacity={ap(frame, 569, 875)} />
        <line x1={PUNTO.x + 34} y1={PUNTO.y - 20} x2={PUNTO.x + 170} y2={PUNTO.y - 110} stroke="#f4c430" strokeWidth={4} opacity={ap(frame, 641, 875)} />
      </Interactive.Svg>
      <Texto name="Una serie de fotos" style={{left: FOTO.x, width: FOTO.ancho, top: 70, textAlign: 'center', fontSize: 48, opacity: ap(frame, 476, 560) * parteB}}>
        una serie de fotos de los planetas
      </Texto>
      <Texto name="La Tierra" style={{left: FOTO.x, width: FOTO.ancho, top: 70, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#9cc9ff', opacity: ap(frame, 569, 770) * parteB}}>
        esa es la Tierra
      </Texto>
      <Texto name="Menos de 1 píxel" style={{left: PUNTO.x + 180, top: PUNTO.y - 170, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#f4c430', ...entra(frame, 641, 875)}}>
        {'< 1 píxel'}
      </Texto>
      <Texto name="Rayo de luz del Sol" style={{left: FOTO.x + 40, top: FOTO.y + FOTO.alto - 80, fontSize: 38, color: '#e7c993', opacity: ap(frame, 715, 875)}}>
        en un rayo de luz del Sol
      </Texto>
      <Texto name="Ilustración" style={{right: 1920 - FOTO.x - FOTO.ancho, top: FOTO.y + FOTO.alto + 24, fontSize: 26, opacity: 0.6 * parteB}}>
        ilustración inspirada en la foto
      </Texto>
      <Ajo name="Ajo con lupa" expresion={frame < 569 ? 'pensativo' : 'sorprendido'} pose="lupa" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear animado style={{left: 1420, top: 500, scale: 0.95, transformOrigin: '0 0', opacity: ap(frame, 520, 772)}} />

      {/* Parte C: 34 minutos después, se apagan las cámaras */}
      <Reloj name="Reloj 34 minutos" hora={12 + (34 / 60) * avance(frame, 775, 820)} color="#2a9d8f" style={{left: 1520, top: 170, scale: 0.9, transformOrigin: '0 0', opacity: ap(frame, 772)}} />
      <Texto name="Más 34 minutos" style={{left: 1440, width: 380, top: 400, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#2a9d8f', ...entra(frame, 790)}}>
        +34 min
      </Texto>
      <Voyager name="Voyager apaga la cámara" colorAntena="#f2eee0" colorCuerpo="#c9cfe0" senal={0} disco camaraEncendida={camara} style={{left: 1460, top: 560, scale: 0.8, transformOrigin: '0 0', opacity: ap(frame, 836)}} />
      <Texto name="Cámaras apagadas" style={{left: 1440, width: 400, top: 840, textAlign: 'center', fontSize: 46, color: '#e63946', ...entra(frame, 875)}}>
        cámaras: apagadas
      </Texto>
      <Texto name="Últimas fotos" style={{left: FOTO.x, width: FOTO.ancho, top: 430, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 96, color: '#fff4d2', ...entra(frame, 982)}}>
        sus últimas fotos
      </Texto>
      <Audio name="Narración escena 8" src={staticFile('003-voyager-1/voz-v1/escena-08.mp3')} from={12} />
    </>
  );
};

export const Escena08 = Interactive.create({
  Component: E08Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
