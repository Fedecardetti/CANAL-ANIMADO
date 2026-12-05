import {AbsoluteFill, Interactive} from 'remotion';
import '../../comun/fuentes';
import {ALTO_BANNER, ANCHO_BANNER, ContenidoBanner, FRANJA_COMPUTADORA, ZONA_SEGURA} from './Banner';
import {CaraPerfil, type FondoPerfil} from './Perfil';

// Lámina de revisión (1920 × 1080): cómo se ven el banner y la foto de perfil en cada pantalla.
// No se sube a YouTube; sirve para elegir y aprobar.

type Recorte = {x: number; y: number; ancho: number; alto: number};

// Muestra un recorte del banner achicado, como lo muestra YouTube (con esquinas redondeadas).
const VentanaBanner: React.FC<{x: number; y: number; escala: number; recorte: Recorte; guias: boolean}> = ({x, y, escala, recorte, guias}) => (
  <div style={{position: 'absolute', left: x, top: y, width: recorte.ancho * escala, height: recorte.alto * escala, overflow: 'hidden', borderRadius: 14}}>
    <div style={{position: 'absolute', left: -recorte.x * escala, top: -recorte.y * escala, width: ANCHO_BANNER, height: ALTO_BANNER, scale: escala, transformOrigin: '0 0'}}>
      <ContenidoBanner guias={guias} />
    </div>
  </div>
);

const Avatar: React.FC<{x: number; y: number; tam: number; fondo: FondoPerfil}> = ({x, y, tam, fondo}) => (
  <div style={{position: 'absolute', left: x, top: y, width: tam, height: tam, borderRadius: '50%', overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 800, height: 800, scale: tam / 800, transformOrigin: '0 0'}}>
      <CaraPerfil fondo={fondo} />
    </div>
  </div>
);

const Etiqueta: React.FC<{x: number; y: number; children: React.ReactNode; color?: string}> = ({x, y, children, color = '#aaaaaa'}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: 'Nunito', fontWeight: 700, fontSize: 22, color}}>{children}</div>
);

// Panel con las dos fotos de perfil a los tamaños en que aparecen en YouTube.
const PanelAvatares: React.FC<{x: number; y: number; claro: boolean}> = ({x, y, claro}) => {
  const texto = claro ? '#0f0f0f' : '#f1f1f1';
  const gris = claro ? '#606060' : '#aaaaaa';
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 420, height: 290, borderRadius: 14, backgroundColor: claro ? '#ffffff' : '#0f0f0f', border: '2px solid #272727'}}>
      {(['noche', 'turquesa'] as const).map((fondo, i) => {
        const fila = 22 + i * 132;
        return (
          <div key={fondo}>
            <Avatar x={20} y={fila} tam={98} fondo={fondo} />
            <div style={{position: 'absolute', left: 134, top: fila + 6, fontFamily: 'Nunito', fontWeight: 800, fontSize: 26, color: texto}}>Curiosolote</div>
            <div style={{position: 'absolute', left: 134, top: fila + 40, fontFamily: 'Nunito', fontWeight: 600, fontSize: 19, color: gris}}>@Curiosolote</div>
            <div style={{position: 'absolute', left: 134, top: fila + 68, fontFamily: 'Nunito', fontWeight: 800, fontSize: 17, color: '#f4c430'}}>{fondo === 'noche' ? 'A · noche' : 'B · turquesa'}</div>
            <Avatar x={318} y={fila + 30} tam={40} fondo={fondo} />
            <Avatar x={372} y={fila + 38} tam={24} fondo={fondo} />
          </div>
        );
      })}
    </div>
  );
};

export const VistaCanal: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#181818'}}>
    <Interactive.Div name="Título" style={{position: 'absolute', left: 40, top: 22, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 40, color: '#fff4d2'}}>
      Curiosolote · banner y foto de perfil v1 <span style={{color: '#aaaaaa', fontSize: 28, fontWeight: 500}}>(borrador)</span>
    </Interactive.Div>

    <Etiqueta x={40} y={86}>Computadora: franja del medio, 2560 × 423</Etiqueta>
    <VentanaBanner x={40} y={118} escala={1840 / 2560} recorte={FRANJA_COMPUTADORA} guias={false} />

    <Etiqueta x={40} y={450}>Celular: solo la zona segura, 1546 × 423</Etiqueta>
    <VentanaBanner x={40} y={482} escala={0.55} recorte={ZONA_SEGURA} guias={false} />

    <Etiqueta x={40} y={724}>Foto de perfil: 98 px en el canal; 40 y 24 px en el feed y los comentarios</Etiqueta>
    <PanelAvatares x={40} y={758} claro={false} />
    <PanelAvatares x={480} y={758} claro />

    <Etiqueta x={958} y={450}>Televisor: imagen completa (rojo = zona segura, verde = computadora)</Etiqueta>
    <VentanaBanner x={958} y={482} escala={922 / 2560} recorte={{x: 0, y: 0, ancho: ANCHO_BANNER, alto: ALTO_BANNER}} guias />
  </AbsoluteFill>
);
