import {Audio} from '@remotion/media';
import {Interactive, interpolate, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Barra} from '../../../../comun/graficos/Barra';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {ap, avance, centrar, entra} from '../animar';
import {Linterna} from '../objetos/Objetos';
import {cueDe, vozEscena} from '../tiempos';

// Escena 6 · La linterna. Derecha: círculo chico y brillante; inclinada: óvalo grande y débil. Después el Sol
// de Buenos Aires: 79° en diciembre y 32° en junio; el mismo haz se reparte en más suelo (seno de la altura:
// sen 79° ÷ sen 32° = 1,85).
const c = cueDe(6);
const T = {
  importa: c('importa'),
  haz: c('Haz'),
  linterna: c('linterna'),
  apuntas: c('apuntas'),
  circulo: c('círculo'),
  brillante: c('brillante'),
  inclinas: c('inclinas'),
  estira: c('estira'),
  grande: c('grande'),
  debil: c('débil'),
  con: c('Con', 2),
  diciembre: c('diciembre'),
  setenta: c('setenta'),
  junio: c('junio'),
  treinta: c('treinta'),
  asi: c('Así'),
  metro: c('metro'),
  doble: c('doble'),
};

// Panel con el suelo, el metro cuadrado y el haz de luz que llega con `altura` grados.
const Haz: React.FC<{name: string; cx: number; altura: number; etiqueta: string; titulo: string; opacidad: number}> = ({name, cx, altura, etiqueta, titulo, opacidad}) => {
  const suelo = 830;
  const ancho = 220; // ancho del haz medido de costado, igual al metro cuadrado
  const a = (altura * Math.PI) / 180;
  const huella = ancho / Math.sin(a);
  const largo = 430;
  const dx = largo * Math.cos(a);
  const dy = largo * Math.sin(a);
  const x0 = cx - huella / 2;
  const x1 = cx + huella / 2;
  const rayos = [0.1, 0.3, 0.5, 0.7, 0.9];
  return (
    <Interactive.Svg name={name} width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: opacidad}}>
      <polygon points={`${x0 - dx},${suelo - dy} ${x1 - dx},${suelo - dy} ${x1},${suelo} ${x0},${suelo}`} fill="#f4c430" opacity={0.28} />
      {rayos.map((f) => {
        const x = x0 + huella * f;
        return <line key={`rayo-${f}`} x1={x - dx} y1={suelo - dy} x2={x} y2={suelo} stroke="#f4c430" strokeWidth={5} strokeLinecap="round" opacity={0.9} />;
      })}
      <circle cx={cx - dx} cy={suelo - dy} r={46} fill="#f4c430" />
      <circle cx={cx - dx} cy={suelo - dy} r={60} fill="#ffb347" opacity={0.3} />
      <rect x={cx - 400} y={suelo} width={800} height={70} rx={16} fill="#3f8f5a" />
      <rect x={cx - ancho / 2} y={suelo - 6} width={ancho} height={16} rx={6} fill="#e63946" />
      <text x={cx} y={suelo + 56} textAnchor="middle" fontFamily="Nunito" fontWeight={800} fontSize={34} fill="#fff4d2">
        1 m²
      </text>
      <text x={cx} y={250} textAnchor="middle" fontFamily="Fredoka" fontWeight={600} fontSize={56} fill="#fff4d2">
        {titulo}
      </text>
      <text x={cx + 230} y={suelo - 40} textAnchor="start" fontFamily="Fredoka" fontWeight={600} fontSize={64} fill="#f4c430">
        {etiqueta}
      </text>
    </Interactive.Svg>
  );
};

const E06Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const parteA = ap(frame, 0, T.con - 4, 12);
  const parteB = ap(frame, T.con - 4, undefined, 12);
  // Linterna: derecha y después inclinada (más arriba, apuntando hacia abajo).
  const k = avance(frame, T.inclinas, T.estira + 20);
  const lente = {x: 800, y: interpolate(k, [0, 1], [540, 300])};
  const giro = interpolate(k, [0, 1], [0, 26]);
  const mancha = {cx: 1480, cy: interpolate(k, [0, 1], [540, 610]), rx: interpolate(k, [0, 1], [95, 120]), ry: interpolate(k, [0, 1], [95, 250])};
  const brillo = interpolate(k, [0, 1], [1, 0.42]);
  const prendida = ap(frame, T.apuntas, undefined, 4);
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Texto name="¿Por qué importa?" style={{left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 76, color: '#f4c430', opacity: ap(frame, T.importa - 10, T.con - 4)}}>
        ¿Por qué importa inclinarse hacia el Sol?
      </Texto>

      {/* Parte A: la linterna y la pared */}
      <Interactive.Div name="Pared" style={{position: 'absolute', left: 1180, top: 170, width: 600, height: 780, borderRadius: 24, backgroundColor: '#3a3f63', opacity: parteA * ap(frame, T.haz)}} />
      <Interactive.Svg name="Luz de la linterna" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: parteA * prendida}}>
        <polygon points={`${lente.x},${lente.y - 40} ${mancha.cx},${mancha.cy - mancha.ry} ${mancha.cx},${mancha.cy + mancha.ry} ${lente.x},${lente.y + 40}`} fill="#fff1a8" opacity={0.16 * brillo} />
        <ellipse cx={mancha.cx} cy={mancha.cy} rx={mancha.rx + 18} ry={mancha.ry + 18} fill="#fff1a8" opacity={0.25 * brillo} />
        <ellipse cx={mancha.cx} cy={mancha.cy} rx={mancha.rx} ry={mancha.ry} fill="#fff1a8" opacity={0.95 * brillo} />
      </Interactive.Svg>
      <Linterna name="Linterna" color="#7b61ff" style={{left: lente.x - 240, top: lente.y - 55, transformOrigin: '240px 55px', rotate: `${giro}deg`, opacity: parteA * ap(frame, T.linterna - 6)}} />
      <Texto name="Círculo chico y brillante" style={{left: 1180, width: 600, top: 980, textAlign: 'center', fontSize: 46, opacity: parteA * ap(frame, T.circulo, T.inclinas)}}>
        círculo chico y brillante
      </Texto>
      <Texto name="Óvalo grande y débil" style={{left: 1080, width: 800, top: 975, textAlign: 'center', fontSize: 46, color: '#d8d4ea', opacity: parteA * ap(frame, T.grande)}}>
        {'óvalo más grande… '}
        <span style={{opacity: ap(frame, T.debil)}}>y más débil</span>
      </Texto>
      <Ajo
        name="Ajo con la linterna"
        expresion={frame < T.grande ? 'feliz' : 'sorprendido'}
        pose="reposo"
        colorPiel="#f6a5c0"
        colorBranquias="#e05a8f"
        voltear={false}
        animado
        style={{...centrar(380, 720, 360, 520, 1), opacity: parteA * ap(frame, T.haz - 6)}}
      />

      {/* Parte B: el Sol de Buenos Aires en diciembre y en junio */}
      <Texto name="Con el Sol pasa lo mismo" style={{left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 76, color: '#fff4d2', opacity: parteB * ap(frame, T.con, T.asi)}}>
        Buenos Aires · Sol del mediodía
      </Texto>
      <Texto name="Cada metro cuadrado" style={{left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 76, color: '#fff4d2', opacity: parteB * ap(frame, T.asi)}}>
        Energía que recibe cada metro cuadrado
      </Texto>
      <Haz name="Diciembre" cx={520} altura={79} etiqueta="79°" titulo="DICIEMBRE" opacidad={parteB * ap(frame, T.diciembre) * (frame < T.asi ? 1 : 0.18)} />
      <Haz name="Junio" cx={1400} altura={32} etiqueta="32°" titulo="JUNIO" opacidad={parteB * ap(frame, T.junio) * (frame < T.asi ? 1 : 0.18)} />
      <Barra name="Barra diciembre" etiqueta="diciembre" valor="casi el doble" progreso={avance(frame, T.metro, T.metro + 30)} largo={900} color="#f4c430" style={{left: 460, top: 380, opacity: ap(frame, T.metro - 6)}} />
      <Barra name="Barra junio" etiqueta="junio" valor="" progreso={0.54 * avance(frame, T.metro + 10, T.metro + 40)} largo={900} color="#2a9d8f" style={{left: 460, top: 520, opacity: ap(frame, T.metro - 6)}} />
      <Texto name="1,85 veces" style={{left: 0, right: 0, top: 660, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#f4c430', ...entra(frame, T.doble)}}>
        diciembre ≈ 1,85 × junio
      </Texto>
      <Audio name="Narración escena 6" src={vozEscena(6)} from={12} />
    </>
  );
};

export const Escena06 = Interactive.create({
  Component: E06Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
