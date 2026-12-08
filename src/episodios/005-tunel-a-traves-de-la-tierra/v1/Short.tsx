import type React from 'react';
import {AbsoluteFill, Interactive, interpolate, useCurrentFrame} from 'remotion';
import indice from '../../../../public/005-tunel-a-traves-de-la-tierra/voz-v1/narracion.json';
import voz1 from '../../../../public/005-tunel-a-traves-de-la-tierra/voz-v1/escena-01.json';
import voz2 from '../../../../public/005-tunel-a-traves-de-la-tierra/voz-v1/escena-02.json';
import voz3 from '../../../../public/005-tunel-a-traves-de-la-tierra/voz-v1/escena-03.json';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Estrellas} from '../../../comun/espacio/Estrellas';
import {Fondo} from '../../../comun/graficos/Fondo';
import {Texto} from '../../../comun/graficos/Texto';
import {Velocimetro} from '../../../comun/graficos/Velocimetro';
import {ap, avance, entra} from '../../../comun/shorts/animar';
import {MusicaShort, PreguntaCierre, RotuloSerie, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import '../../../comun/fuentes';

// Short 005 v1 · "¿Y si cayeras por un túnel que atraviesa la Tierra?" (1080 × 1920).
// Empieza de cerca, con Ajo al borde del agujero; la cámara se aleja y muestra la Tierra cortada al
// medio, con sus capas. Ajo cae con un movimiento de vaivén (rápido en el centro, quieto en las
// puntas), asoma del otro lado, vuelve a caer y termina otra vez en el borde: el loop empalma.
// El final dura 96 fotogramas para que entre la pregunta del cierre antes de volver al primer cuadro.
export const T005 = armarTiempos(indice, [voz1, voz2, voz3], {despues: 96});

const C = {
  atraviesa: T005.cue(1, 'atraviesa'),
  tierra: T005.cue(1, 'Tierra'),
  treinta: T005.cue(1, 'treinta'),
  nunca: T005.cue(1, 'nunca'),
  caes: T005.cue(2, 'Caes'),
  ocho: T005.cue(2, 'ocho'),
  centro: T005.cue(2, 'centro'),
  avion: T005.cue(2, 'avión'),
  gravedad: T005.cue(2, 'gravedad'),
  detienes: T005.cue(2, 'detienes'),
  asomarte: T005.cue(2, 'asomarte'),
  nadie: T005.cue(3, 'nadie'),
  vuelves: T005.cue(3, 'vuelves'),
  ida: T005.cue(3, 'ida'),
  siempre: T005.cue(3, 'siempre'),
};
const FIN = T005.total;

// La Tierra cortada al medio: centro y radio en coordenadas del "mundo" (que la cámara acerca).
// Capas en proporción real: el núcleo externo empieza al 55 % del radio y el interno al 19 %.
const T = {x: 540, y: 800, r: 380};
const R_MANTO = T.r - 14;
const R_NUCLEO = T.r * 0.546;
const R_INTERNO = T.r * 0.19;
const ESCALA_AJO = 0.28;
const MEDIO_TUNEL = 44;
const ALTO_CENTRO = 300; // el centro de giro de Ajo, en su dibujo (360 × 520), está en (180, 300)
const DESDE_CENTRO = T.r + (500 - ALTO_CENTRO) * ESCALA_AJO; // de pie en la superficie

// Fase del vaivén: 0 = arriba, 0,5 = centro, 1 = del otro lado, 2 = arriba otra vez.
// Avanzar la fase a ritmo parejo da el movimiento real (un péndulo): rápido en el medio.
const fase = (frame: number) => {
  if (frame < C.caes) return 0;
  if (frame < C.centro) return interpolate(frame, [C.caes, C.centro], [0, 0.5]);
  if (frame < C.asomarte) return interpolate(frame, [C.centro, C.asomarte], [0.5, 1]);
  if (frame < C.vuelves) return 1;
  return interpolate(frame, [C.vuelves, FIN - 14], [1, 2], {extrapolateRight: 'clamp'});
};

const Short005Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const f = fase(frame);
  const cayendo = (frame >= C.caes && frame < C.asomarte) || (frame >= C.vuelves && frame < FIN - 14);
  const velocidad = cayendo ? 28800 * Math.abs(Math.sin(Math.PI * f)) : 0;
  const minutos = frame < C.caes ? 0 : Math.round(38 * Math.min(f, 1) + (f > 1 ? 38 * (f - 1) : 0));

  // Ajo: salta al agujero, gira al pasar por el centro y asoma cabeza abajo del otro lado.
  const salto = frame < C.caes ? 0 : avance(frame, C.caes, C.caes + 10);
  const regreso = avance(frame, FIN - 14, FIN - 2);
  const xAjo = T.x - MEDIO_TUNEL - 34 + (MEDIO_TUNEL + 34) * (salto - regreso);
  const yCentroAjo = T.y - DESDE_CENTRO * Math.cos(Math.PI * f) - 60 * Math.sin(Math.PI * salto) - 40 * Math.sin(Math.PI * regreso);
  const giro = 180 * (avance(frame, C.centro - 30, C.centro + 30) + avance(frame, interpolate(1.4, [1, 2], [C.vuelves, FIN - 14]), interpolate(1.6, [1, 2], [C.vuelves, FIN - 14])));
  const expresion =
    frame < C.nunca ? 'feliz' : frame < C.caes ? 'asustado' : frame < C.avion ? 'sorprendido' : frame < C.asomarte ? 'feliz' : frame < C.vuelves ? 'asustado' : frame < FIN - 14 ? 'sorprendido' : 'feliz';
  const pose = cayendo || (frame >= C.asomarte && frame < C.vuelves) ? 'brazosArriba' : 'lupa';

  // Cámara: de cerca en el borde del agujero al empezar y al terminar; la Tierra entera en el medio.
  const lejos = avance(frame, C.atraviesa, C.tierra + 16) * (1 - avance(frame, FIN - 64, FIN - 14));
  const zoom = 2.6 - 1.6 * lejos;
  const foco = {x: T.x, y: T.y - T.r - 10 + (T.r + 10) * lejos};

  // Estrías de velocidad alrededor de Ajo cuando va rápido.
  const estrias = velocidad / 28800;

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Fondo name="Fondo espacio" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={200} semilla={7} />

      <Interactive.Div
        name="Mundo (lo que acerca la cámara)"
        style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '0 0', transform: `translate(540px, 800px) scale(${zoom}) translate(${-foco.x}px, ${-foco.y}px)`}}
      >
        <Interactive.Svg name="Tierra cortada" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <defs>
            <radialGradient id="t005-atmosfera">
              <stop offset="0.86" stopColor="#5fb4e8" stopOpacity={0.55} />
              <stop offset="1" stopColor="#5fb4e8" stopOpacity={0} />
            </radialGradient>
            <radialGradient id="t005-manto">
              <stop offset="0.5" stopColor="#f08a4b" />
              <stop offset="1" stopColor="#b8423a" />
            </radialGradient>
            <radialGradient id="t005-nucleo">
              <stop offset="0.3" stopColor="#ffd166" />
              <stop offset="1" stopColor="#f39c3c" />
            </radialGradient>
            <radialGradient id="t005-interno">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor="#fff4d2" />
            </radialGradient>
          </defs>
          <circle cx={T.x} cy={T.y} r={T.r + 60} fill="url(#t005-atmosfera)" />
          <circle cx={T.x} cy={T.y} r={T.r} fill="#45b07a" />
          <circle cx={T.x} cy={T.y} r={T.r - 5} fill="#7a5233" />
          <circle cx={T.x} cy={T.y} r={R_MANTO} fill="url(#t005-manto)" />
          <circle cx={T.x} cy={T.y} r={R_NUCLEO} fill="url(#t005-nucleo)" />
          <circle cx={T.x} cy={T.y} r={R_INTERNO} fill="url(#t005-interno)" />
          <circle cx={T.x} cy={T.y} r={R_INTERNO + 18} fill="none" stroke="#fff4d2" strokeOpacity={0.25 + 0.15 * Math.sin(frame / 8)} strokeWidth={10} />
          {/* Árboles: arriba y, cabeza abajo, del otro lado */}
          {[-1, 1].map((lado) =>
            [-11, -6, 7, 12].map((g) => {
              const a = ((g + (lado === 1 ? -90 : 90)) * Math.PI) / 180;
              const px = T.x + T.r * Math.cos(a);
              const py = T.y + T.r * Math.sin(a);
              const rot = g + (lado === 1 ? 0 : 180);
              return (
                <g key={`arbol-${lado}-${g}`} transform={`translate(${px} ${py}) rotate(${rot})`}>
                  <rect x={-2} y={-16} width={4} height={16} fill="#7a5233" />
                  <circle cx={0} cy={-20} r={9} fill="#2a9d8f" />
                </g>
              );
            }),
          )}
          {/* El túnel */}
          <rect x={T.x - MEDIO_TUNEL} y={T.y - T.r} width={MEDIO_TUNEL * 2} height={T.r * 2} fill="#0b0d17" />
          <rect x={T.x - MEDIO_TUNEL} y={T.y - T.r} width={MEDIO_TUNEL * 2} height={T.r * 2} fill="none" stroke="#fff4d2" strokeOpacity={0.35} strokeWidth={3} />
          {/* Cartel al borde del agujero */}
          <g transform={`translate(${T.x + 82} ${T.y - T.r - 2})`}>
            <rect x={-2} y={-34} width={4} height={34} fill="#fff4d2" />
            <rect x={-26} y={-52} width={58} height={24} rx={5} fill="#f4c430" />
            <text x={3} y={-34} textAnchor="middle" fontFamily="Fredoka" fontWeight={600} fontSize={13} fill="#0b0d17">
              ¡ojo!
            </text>
          </g>
          {/* Estrías de velocidad */}
          {estrias > 0.15
            ? [-22, 0, 22].map((dx) => (
                <line key={`estria-${dx}`} x1={xAjo + dx} y1={yCentroAjo - 90 - 60 * estrias} x2={xAjo + dx} y2={yCentroAjo - 90} stroke="#fff4d2" strokeOpacity={0.6 * estrias} strokeWidth={4} strokeLinecap="round" />
              ))
            : null}
        </Interactive.Svg>
        <Ajo
          name="Ajo"
          expresion={expresion}
          pose={pose}
          colorPiel="#f6a5c0"
          colorBranquias="#e05a8f"
          voltear={false}
          animado
          style={{left: xAjo - 180, top: yCentroAjo - ALTO_CENTRO, transformOrigin: `180px ${ALTO_CENTRO}px`, scale: String(ESCALA_AJO), rotate: `${giro}deg`}}
        />
      </Interactive.Div>

      {/* Capas (en la escena 1) */}
      <Texto name="Corteza" style={{left: 70, top: 470, fontSize: 40, color: '#9be0a0', textShadow: '0 3px 0 #0b0d17', opacity: ap(frame, C.tierra + 6, C.caes)}}>
        corteza
      </Texto>
      <Texto name="Manto" style={{left: 190, top: 790, fontSize: 44, color: '#fff4d2', textShadow: '0 3px 0 #7a2a20', opacity: ap(frame, C.tierra + 12, C.caes)}}>
        manto
      </Texto>
      <Texto name="Núcleo" style={{left: 340, top: 880, fontSize: 40, color: '#7a3d0c', opacity: ap(frame, C.tierra + 18, C.caes)}}>
        núcleo
      </Texto>
      <Interactive.Svg name="Flecha de 38 minutos" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, C.treinta, C.caes)}}>
        <line x1={640} y1={T.y - T.r + 30} x2={640} y2={T.y + T.r - 40} stroke="#f4c430" strokeWidth={8} strokeDasharray="4 16" strokeLinecap="round" />
        <path d={`M 618 ${T.y + T.r - 54} L 640 ${T.y + T.r - 20} L 662 ${T.y + T.r - 54}`} fill="none" stroke="#f4c430" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      </Interactive.Svg>
      <Interactive.Div name="38 min (escena 1)" style={{position: 'absolute', left: 664, top: 760, padding: '6px 22px 10px', borderRadius: 24, backgroundColor: '#f4c430', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 64, color: '#0b0d17', ...entra(frame, C.treinta + 8, C.caes)}}>
        38 min
      </Interactive.Div>
      <Texto name="∞ nunca" style={{left: 690, top: 880, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 120, color: '#fff4d2', textShadow: '0 5px 0 #0b0d17', ...entra(frame, C.nunca, C.caes)}}>
        ∞
      </Texto>

      {/* Escena 2: velocímetro, reloj, avión y gravedad */}
      <Velocimetro name="Velocímetro" valor={velocidad} maximo={30000} prefijo="" style={{left: 40, top: 250, scale: '0.8', transformOrigin: '0 0', opacity: ap(frame, C.caes, FIN - 40)}} />
      <Interactive.Div
        name="Reloj de la caída"
        style={{position: 'absolute', left: 700, width: 330, top: 262, textAlign: 'center', padding: '10px 0 14px', borderRadius: 30, backgroundColor: '#151937', border: '4px solid #fff4d2', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 76, color: '#fff4d2', opacity: ap(frame, C.caes, FIN - 40)}}
      >
        {minutos} min
      </Interactive.Div>
      <Interactive.Svg name="Avión" width={300} height={120} viewBox="0 0 300 120" style={{position: 'absolute', left: 40, top: 452, ...entra(frame, C.avion, C.gravedad)}}>
        <rect x={0} y={0} width={300} height={120} rx={30} fill="#151937" opacity={0.92} />
        <g transform="translate(22 30)">
          <path d="M 0 30 L 90 26 Q 110 26 112 30 Q 110 34 90 34 Z" fill="#fff4d2" />
          <path d="M 46 28 L 30 4 L 42 4 L 66 28 Z" fill="#fff4d2" />
          <path d="M 46 32 L 30 56 L 42 56 L 66 32 Z" fill="#fff4d2" />
          <path d="M 4 30 L -4 18 L 6 18 L 14 28 Z" fill="#fff4d2" />
        </g>
        <text x={150} y={82} fontFamily="Fredoka" fontWeight={700} fontSize={66} fill="#f4c430">
          × 30
        </text>
      </Interactive.Svg>
      <Interactive.Svg name="Flecha de gravedad" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, C.gravedad, C.asomarte + 10)}}>
        <line x1={660} y1={yCentroAjo + 10} x2={660} y2={yCentroAjo - 150} stroke="#2a9d8f" strokeWidth={14} strokeLinecap="round" />
        <path d={`M 630 ${yCentroAjo - 122} L 660 ${yCentroAjo - 162} L 690 ${yCentroAjo - 122}`} fill="none" stroke="#2a9d8f" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      </Interactive.Svg>
      <Interactive.Div name="Te frena" style={{position: 'absolute', left: 700, top: 960, padding: '6px 22px 10px', borderRadius: 24, backgroundColor: '#2a9d8f', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 52, color: '#fff4d2', ...entra(frame, C.gravedad, C.asomarte + 10)}}>
        gravedad:
        <br />
        te frena
      </Interactive.Div>

      {/* Escena 3: ida y vuelta, para siempre */}
      <Interactive.Svg name="Ida y vuelta" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, C.ida, FIN - 40)}}>
        <line x1={680} y1={T.y - 250} x2={680} y2={T.y + 250} stroke="#f4c430" strokeWidth={10} strokeLinecap="round" />
        <path d={`M 654 ${T.y - 222} L 680 ${T.y - 256} L 706 ${T.y - 222}`} fill="none" stroke="#f4c430" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M 654 ${T.y + 222} L 680 ${T.y + 256} L 706 ${T.y + 222}`} fill="none" stroke="#f4c430" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      </Interactive.Svg>
      <Texto name="ida y vuelta" style={{left: 712, top: T.y - 40, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 52, color: '#f4c430', textShadow: '0 4px 0 #0b0d17', opacity: ap(frame, C.ida, FIN - 40)}}>
        ida y vuelta
      </Texto>
      <Texto name="∞ para siempre" style={{left: 760, top: T.y + 40, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 130, color: '#fff4d2', textShadow: '0 5px 0 #0b0d17', ...entra(frame, C.ida + 20, FIN - 20)}}>
        ∞
      </Texto>
      <Texto name="¿Alguien?" style={{left: 600, top: 1170, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 48, color: '#fff4d2', textShadow: '0 4px 0 #0b0d17', ...entra(frame, C.nadie, C.vuelves + 6)}}>
        ¿alguien?
      </Texto>

      <Texto name="Aclaración" style={{left: 0, right: 0, top: 196, textAlign: 'center', fontSize: 30, color: '#fff4d2', opacity: 0.85 * ap(frame, T005.fin(1), FIN - 40)}}>
        Experimento imaginario: sin aire, sin calor y sin el giro de la Tierra
      </Texto>
      <Texto name="Gancho: 38 minutos cayendo" style={{left: 0, right: 0, top: 160, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 100, color: '#f4c430', textShadow: '0 6px 0 #0b0d17', opacity: Math.max(ap(frame, -8, T005.fin(1) + 4), ap(frame, FIN - 14))}}>
        38 minutos cayendo
      </Texto>
      <RotuloSerie />
      <SubtitulosShort tiempos={T005} />
      <PreguntaCierre pregunta="¿A qué país llegarías si cavaras desde tu casa?" tiempos={T005} />
      <VozShort slug="005-tunel-a-traves-de-la-tierra" version="v1" tiempos={T005} />
      <MusicaShort src="001-si-la-tierra-dejara-de-girar/musica/musica-v1.mp3" desdeSegundos={95} volumen={0.17} tiempos={T005} />
    </AbsoluteFill>
  );
};

export const Short005v1 = Interactive.create({
  Component: Short005Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
