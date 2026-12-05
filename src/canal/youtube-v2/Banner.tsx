import {AbsoluteFill, Interactive, random} from 'remotion';
import {Ajo} from '../../comun/ajo/Ajo';
import {Luna} from '../../comun/espacio/Luna';
import {Planeta} from '../../comun/espacio/Planeta';
import {Sol} from '../../comun/espacio/Sol';
import {Tierra} from '../../comun/espacio/Tierra';
import {Voyager} from '../../comun/espacio/Voyager';
import '../../comun/fuentes';

// Banner del canal Curiosolote v2 (2560 × 1440, lo que recomienda YouTube).
// Igual que la v1 (aprobada) salvo la franja amarilla: "Tú preguntas, Ajo investiga" en lugar de
// "Cada semana, una pregunta nueva", que el usuario pidió sacar el 2026-12-05.
// Cada pantalla muestra un recorte distinto:
// - Televisor: la imagen completa.
// - Computadora: la franja del medio, 2560 × 423.
// - Celular: solo la zona segura del centro, 1546 × 423. Nombre, Ajo y lema van ahí adentro.
// Lo de afuera de la zona segura es decoración que puede no verse.
export const ANCHO_BANNER = 2560;
export const ALTO_BANNER = 1440;
export const ZONA_SEGURA = {x: 507, y: 508, ancho: 1546, alto: 423};
export const FRANJA_COMPUTADORA = {x: 0, y: 508, ancho: 2560, alto: 423};

export type BannerProps = {
  readonly guias: boolean;
};

// Cielo de fondo con tamaño propio (no el de la composición), para poder mostrar el banner
// achicado dentro de la lámina de revisión.
const Cielo: React.FC = () => (
  <Interactive.Svg name="Estrellas" width={ANCHO_BANNER} height={ALTO_BANNER} viewBox={`0 0 ${ANCHO_BANNER} ${ALTO_BANNER}`} style={{position: 'absolute', left: 0, top: 0}}>
    {new Array(320).fill(true).map((_, i) => (
      <circle
        key={`estrella-${i}`}
        cx={random(`bx-${i}`) * ANCHO_BANNER}
        cy={random(`by-${i}`) * ALTO_BANNER}
        r={1 + random(`br-${i}`) * 2.6}
        fill="#fff4d2"
        opacity={0.3 + random(`bo-${i}`) * 0.5}
      />
    ))}
  </Interactive.Svg>
);

const estiloAjo = {left: 552, top: 386, scale: 1.05, transformOrigin: '0 0'};

export const ContenidoBanner: React.FC<BannerProps> = ({guias}) => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 70% at 50% 50%, #2b3160 0%, #1d2240 45%, #0b0d17 100%)', overflow: 'hidden'}}>
    {/* Luz cálida detrás del nombre */}
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 34% 22% at 54% 50%, rgba(244,196,48,0.16) 0%, rgba(244,196,48,0) 100%)'}} />
    <Cielo />

    {/* Solo en televisor (fuera de la franja del medio) */}
    <Sol name="Sol" color="#f4c430" halo="#ffb347" style={{left: -70, top: -60, scale: 1.3, transformOrigin: '0 0'}} />
    <Voyager name="Voyager" colorAntena="#f2eee0" colorCuerpo="#c9cfe0" senal={0.4} disco camaraEncendida={false} style={{left: 2210, top: 150, scale: 0.55, transformOrigin: '0 0'}} />

    {/* Franja de la computadora, a los costados de la zona segura */}
    <Tierra name="Tierra" longitud={-70} inclinacion={18} colorOceano="#3159b8" colorTierra="#45b07a" ecuador={false} sombra style={{left: 40, top: 530, scale: 0.95, transformOrigin: '0 0'}} />
    <Luna name="Luna" cara="ninguna" color="#d8d4ea" style={{left: 396, top: 514, scale: 0.5, transformOrigin: '0 0'}} />
    <Planeta name="Saturno" color="#e3c07a" colorBandas="#c49a52" bandas mancha={false} anillos colorAnillos="#f1e2b4" bruma={false} style={{left: 2140, top: 560, scale: 0.8, transformOrigin: '0 0'}} />
    <Interactive.Div name="Pregunta violeta" style={{position: 'absolute', left: 2080, top: 500, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 120, color: '#7b61ff', rotate: '14deg', opacity: 0.9}}>
      ?
    </Interactive.Div>
    <Interactive.Div name="Pregunta turquesa" style={{position: 'absolute', left: 440, top: 790, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 104, color: '#2a9d8f', rotate: '-12deg', opacity: 0.9}}>
      ¿
    </Interactive.Div>

    {/* Zona segura: Ajo, nombre, lema e invitación a preguntar */}
    <Ajo name="Ajo" expresion="feliz" pose="lupa" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado={false} style={estiloAjo} />
    <Interactive.Div name="Nombre del canal" style={{position: 'absolute', left: 968, top: 522, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 184, lineHeight: 1, letterSpacing: -2, color: '#fff4d2', whiteSpace: 'nowrap'}}>
      Curioso<span style={{color: '#f6a5c0'}}>lote</span>
    </Interactive.Div>
    <Interactive.Div name="Lema" style={{position: 'absolute', left: 976, top: 720, fontFamily: 'Nunito', fontWeight: 800, fontSize: 56, lineHeight: 1.2, color: '#fff4d2', opacity: 0.9, whiteSpace: 'nowrap'}}>
      Ciencia y curiosidades, animadas
    </Interactive.Div>
    <Interactive.Div name="Tú preguntas, Ajo investiga" style={{position: 'absolute', left: 976, top: 810, padding: '8px 34px 12px', borderRadius: 40, backgroundColor: '#f4c430', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 46, lineHeight: 1.1, color: '#0b0d17', whiteSpace: 'nowrap'}}>
      Tú preguntas, Ajo investiga
    </Interactive.Div>

    {guias ? (
      <Interactive.Svg name="Guías" width={ANCHO_BANNER} height={ALTO_BANNER} viewBox={`0 0 ${ANCHO_BANNER} ${ALTO_BANNER}`} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={FRANJA_COMPUTADORA.x + 4} y={FRANJA_COMPUTADORA.y} width={FRANJA_COMPUTADORA.ancho - 8} height={FRANJA_COMPUTADORA.alto} fill="none" stroke="#2a9d8f" strokeWidth={8} strokeDasharray="30 20" />
        <rect x={ZONA_SEGURA.x} y={ZONA_SEGURA.y} width={ZONA_SEGURA.ancho} height={ZONA_SEGURA.alto} fill="none" stroke="#e63946" strokeWidth={10} strokeDasharray="30 20" />
      </Interactive.Svg>
    ) : null}
  </AbsoluteFill>
);

export const Banner: React.FC<BannerProps> = ({guias}) => <ContenidoBanner guias={guias} />;
