import type React from 'react';
import {Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

// Ajo, el personaje del canal: un ajolote científico.
// Dibujo de 360 × 520 px; los pies quedan en y = 500 (centro horizontal en x = 180).
// Respira, parpadea y mueve branquias y cola solo; expresión y pose se eligen por props.

type Expresion = 'feliz' | 'sorprendido' | 'pensativo' | 'asustado' | 'guino' | 'dudoso';
type Pose = 'reposo' | 'lupa' | 'saludo' | 'brazosArriba' | 'hombros' | 'taza';

type AjoProps = {
  readonly expresion: Expresion;
  readonly pose: Pose;
  readonly colorPiel: string;
  readonly colorBranquias: string;
  readonly voltear: boolean;
  readonly animado: boolean;
  readonly style?: React.CSSProperties;
};

const OSCURO = '#1a1208';
const BOCA = '#8c3a5a';
const MEJILLAS = '#f07aa0';

// Ojo que parpadea: `abierto` va de 0 (cerrado) a 1.
const Ojo: React.FC<{cx: number; cy: number; r: number; abierto: number; brillo?: boolean}> = ({
  cx,
  cy,
  r,
  abierto,
  brillo = true,
}) => (
  <g transform={`translate(${cx} ${cy}) scale(1 ${Math.max(0.08, abierto)}) translate(${-cx} ${-cy})`}>
    <circle cx={cx} cy={cy} r={r} fill={OSCURO} />
    {brillo && abierto > 0.5 ? <circle cx={cx + r * 0.3} cy={cy - r * 0.35} r={r * 0.36} fill="#ffffff" /> : null}
  </g>
);

const Cara: React.FC<{expresion: Expresion; abierto: number}> = ({expresion, abierto}) => {
  switch (expresion) {
    case 'sorprendido':
      return (
        <>
          <Ojo cx={118} cy={214} r={17} abierto={abierto} />
          <Ojo cx={242} cy={214} r={17} abierto={abierto} />
          <path d="M 98 184 Q 118 170 136 180" stroke={BOCA} strokeWidth={6} strokeLinecap="round" fill="none" />
          <path d="M 224 180 Q 242 170 262 184" stroke={BOCA} strokeWidth={6} strokeLinecap="round" fill="none" />
          <ellipse cx={180} cy={266} rx={15} ry={19} fill={BOCA} />
          <ellipse cx={180} cy={275} rx={8} ry={6} fill={MEJILLAS} />
        </>
      );
    case 'pensativo':
      return (
        <>
          <Ojo cx={113} cy={210} r={13} abierto={abierto} />
          <Ojo cx={237} cy={210} r={13} abierto={abierto} />
          <path d="M 102 194 L 134 192" stroke={BOCA} strokeWidth={6} strokeLinecap="round" fill="none" />
          <path d="M 226 186 Q 244 172 262 182" stroke={BOCA} strokeWidth={6} strokeLinecap="round" fill="none" />
          <path d="M 166 264 Q 186 258 204 266" stroke={BOCA} strokeWidth={7} strokeLinecap="round" fill="none" />
        </>
      );
    case 'asustado':
      return (
        <>
          <circle cx={118} cy={216} r={20} fill="#ffffff" />
          <circle cx={242} cy={216} r={20} fill="#ffffff" />
          <Ojo cx={118} cy={218} r={8} abierto={abierto} brillo={false} />
          <Ojo cx={242} cy={218} r={8} abierto={abierto} brillo={false} />
          <path d="M 100 194 L 134 182" stroke={BOCA} strokeWidth={6} strokeLinecap="round" fill="none" />
          <path d="M 226 182 L 260 194" stroke={BOCA} strokeWidth={6} strokeLinecap="round" fill="none" />
          <path
            d="M 144 266 Q 156 254 168 266 Q 180 278 192 266 Q 204 254 216 266"
            stroke={BOCA}
            strokeWidth={6}
            strokeLinecap="round"
            fill="none"
          />
          <path d="M 292 146 Q 304 166 292 176 Q 280 166 292 146 Z" fill="#bfe6ff" />
        </>
      );
    case 'guino':
      return (
        <>
          <path d="M 102 220 Q 118 204 134 220" stroke={OSCURO} strokeWidth={7} strokeLinecap="round" fill="none" />
          <Ojo cx={242} cy={216} r={14} abierto={abierto} />
          <path d="M 130 250 Q 180 298 230 250 Z" fill={BOCA} />
          <ellipse cx={180} cy={277} rx={17} ry={8} fill={MEJILLAS} />
        </>
      );
    case 'dudoso':
      return (
        <>
          <Ojo cx={118} cy={220} r={13} abierto={abierto * 0.6} brillo={false} />
          <Ojo cx={242} cy={220} r={13} abierto={abierto * 0.6} brillo={false} />
          <path d="M 102 210 L 134 210" stroke={OSCURO} strokeWidth={5} strokeLinecap="round" />
          <path d="M 226 210 L 258 210" stroke={OSCURO} strokeWidth={5} strokeLinecap="round" />
          <path d="M 226 188 Q 244 178 262 186" stroke={BOCA} strokeWidth={6} strokeLinecap="round" fill="none" />
          <path d="M 160 266 L 202 258" stroke={BOCA} strokeWidth={7} strokeLinecap="round" />
        </>
      );
    case 'feliz':
    default:
      return (
        <>
          <Ojo cx={118} cy={216} r={14} abierto={abierto} />
          <Ojo cx={242} cy={216} r={14} abierto={abierto} />
          <path d="M 132 252 Q 180 290 228 252" stroke={BOCA} strokeWidth={7} strokeLinecap="round" fill="none" />
        </>
      );
  }
};

const Mano: React.FC<{cx: number; cy: number; color: string}> = ({cx, cy, color}) => (
  <circle cx={cx} cy={cy} r={13} fill={color} />
);

const Brazo: React.FC<{d: string; color: string}> = ({d, color}) => (
  <path d={d} stroke={color} strokeWidth={22} strokeLinecap="round" fill="none" />
);

const Brazos: React.FC<{pose: Pose; color: string; saludo: number}> = ({pose, color, saludo}) => {
  switch (pose) {
    case 'lupa':
      return (
        <>
          <Brazo d="M 116 378 Q 88 410 100 442" color={color} />
          <Mano cx={100} cy={446} color={color} />
          <Brazo d="M 244 378 Q 276 360 284 334" color={color} />
          <line x1={286} y1={330} x2={300} y2={306} stroke="#8a6a12" strokeWidth={10} strokeLinecap="round" />
          <circle cx={312} cy={278} r={32} fill="rgba(190,225,255,0.35)" stroke="#f4c430" strokeWidth={9} />
          <path d="M 296 266 Q 304 254 318 254" stroke="rgba(255,255,255,0.7)" strokeWidth={5} strokeLinecap="round" fill="none" />
          <Mano cx={284} cy={336} color={color} />
        </>
      );
    case 'saludo':
      // Saluda con el brazo izquierdo: del lado derecho está la cola.
      return (
        <>
          <Brazo d="M 244 378 Q 272 410 260 442" color={color} />
          <Mano cx={260} cy={446} color={color} />
          <g transform={`rotate(${-saludo} 116 380)`}>
            <Brazo d="M 116 380 Q 56 384 30 330" color={color} />
            <Mano cx={28} cy={324} color={color} />
            <path d="M 8 300 Q -2 316 4 334" stroke="rgba(255,244,210,0.55)" strokeWidth={5} strokeLinecap="round" fill="none" />
          </g>
        </>
      );
    case 'brazosArriba':
      return (
        <>
          <Brazo d="M 116 378 Q 68 342 62 290" color={color} />
          <Mano cx={61} cy={284} color={color} />
          <Brazo d="M 244 378 Q 292 342 298 290" color={color} />
          <Mano cx={299} cy={284} color={color} />
        </>
      );
    case 'hombros':
      return (
        <>
          <Brazo d="M 116 384 Q 70 394 62 352" color={color} />
          <Mano cx={61} cy={346} color={color} />
          <Brazo d="M 244 384 Q 290 394 298 352" color={color} />
          <Mano cx={299} cy={346} color={color} />
        </>
      );
    case 'taza':
      return (
        <>
          <Brazo d="M 116 378 Q 88 410 100 442" color={color} />
          <Mano cx={100} cy={446} color={color} />
          <path d="M 206 392 Q 199 380 206 368 Q 213 356 206 344" stroke="rgba(255,244,210,0.55)" strokeWidth={4} strokeLinecap="round" fill="none" />
          <path d="M 224 392 Q 217 380 224 368 Q 231 356 224 344" stroke="rgba(255,244,210,0.55)" strokeWidth={4} strokeLinecap="round" fill="none" />
          <path d="M 196 414 Q 180 416 182 430 Q 184 444 198 440" stroke="#e63946" strokeWidth={7} fill="none" />
          <rect x={194} y={398} width={42} height={48} rx={9} fill="#e63946" />
          <rect x={194} y={398} width={42} height={8} rx={4} fill="rgba(0,0,0,0.15)" />
          <Brazo d="M 244 384 Q 270 418 240 428" color={color} />
          <Mano cx={236} cy={428} color={color} />
        </>
      );
    case 'reposo':
    default:
      return (
        <>
          <Brazo d="M 116 378 Q 88 410 100 442" color={color} />
          <Mano cx={100} cy={446} color={color} />
          <Brazo d="M 244 378 Q 272 410 260 442" color={color} />
          <Mano cx={260} cy={446} color={color} />
        </>
      );
  }
};

// Bases de las branquias (donde se unen a la cabeza) y su curva, lado izquierdo.
const BRANQUIAS = [
  {x: 92, y: 196, d: 'M 92 196 Q 54 164 36 136'},
  {x: 80, y: 232, d: 'M 80 232 Q 40 226 18 204'},
  {x: 90, y: 266, d: 'M 90 266 Q 50 286 28 278'},
];

const AjoInner: React.FC<AjoProps> = ({expresion, pose, colorPiel, colorBranquias, voltear, animado, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = animado ? frame / fps : 0;

  // Movimientos propios (decorativos, calculados por fotograma).
  const respiracion = 1 + 0.012 * Math.sin(2 * Math.PI * 0.4 * t);
  const vaiven = (fase: number) => 5 * Math.sin(2 * Math.PI * 0.6 * t + fase);
  const cola = 4 * Math.sin(2 * Math.PI * 0.5 * t);
  const saludo = 14 * Math.sin(2 * Math.PI * 1.6 * t);
  // Parpadeo cada 3,2 s, de 0,2 s. Sin animación (o en imágenes fijas) los ojos quedan abiertos.
  const ciclo = Math.max(1, Math.round(3.2 * fps));
  const parpadeo = Math.max(2, Math.round(0.2 * fps));
  const enCiclo = (frame + Math.round(1.1 * fps)) % ciclo;
  const abierto =
    animado && enCiclo < parpadeo
      ? interpolate(enCiclo, [0, parpadeo / 2, parpadeo], [1, 0, 1])
      : 1;

  return (
    <svg
      width={360}
      height={520}
      viewBox="0 0 360 520"
      style={{position: 'absolute', overflow: 'visible', ...style}}
    >
      <ellipse cx={180} cy={505} rx={95} ry={12} fill="rgba(0,0,0,0.35)" />
      <g transform={voltear ? 'translate(360 0) scale(-1 1)' : undefined}>
        <g transform={`translate(180 500) scale(1 ${respiracion}) translate(-180 -500)`}>
          {/* Cola */}
          <g transform={`rotate(${cola} 226 420)`}>
            <path d="M 226 440 Q 330 452 338 372 Q 306 424 226 404 Z" fill={colorPiel} />
            <path d="M 238 432 Q 318 438 330 390" stroke="rgba(0,0,0,0.12)" strokeWidth={6} fill="none" strokeLinecap="round" />
          </g>
          {/* Patas, cuerpo y panza */}
          <ellipse cx={146} cy={482} rx={28} ry={20} fill={colorPiel} />
          <ellipse cx={214} cy={482} rx={28} ry={20} fill={colorPiel} />
          <ellipse cx={180} cy={400} rx={76} ry={86} fill={colorPiel} />
          <ellipse cx={180} cy={418} rx={48} ry={58} fill="#fcdde6" />
          {/* Branquias (detrás de la cabeza), espejadas a la derecha */}
          {BRANQUIAS.map((b, i) => (
            <path
              key={`izq-${b.y}`}
              d={b.d}
              transform={`rotate(${-vaiven(i * 0.9)} ${b.x} ${b.y})`}
              stroke={colorBranquias}
              strokeWidth={20}
              strokeLinecap="round"
              fill="none"
            />
          ))}
          <g transform="translate(360 0) scale(-1 1)">
            {BRANQUIAS.map((b, i) => (
              <path
                key={`der-${b.y}`}
                d={b.d}
                transform={`rotate(${-vaiven(i * 0.9 + 0.5)} ${b.x} ${b.y})`}
                stroke={colorBranquias}
                strokeWidth={20}
                strokeLinecap="round"
                fill="none"
              />
            ))}
          </g>
          {/* Cabeza */}
          <ellipse cx={180} cy={232} rx={112} ry={90} fill={colorPiel} />
          <circle cx={158} cy={166} r={6} fill="rgba(0,0,0,0.08)" />
          <circle cx={194} cy={158} r={4} fill="rgba(0,0,0,0.08)" />
          <circle cx={216} cy={176} r={5} fill="rgba(0,0,0,0.08)" />
          <circle cx={106} cy={252} r={15} fill={MEJILLAS} opacity={0.6} />
          <circle cx={254} cy={252} r={15} fill={MEJILLAS} opacity={0.6} />
          <Cara expresion={expresion} abierto={abierto} />
          <Brazos pose={pose} color={colorPiel} saludo={saludo} />
        </g>
      </g>
    </svg>
  );
};

export const Ajo = Interactive.create({
  Component: AjoInner,
  layout: 'none',
  schema: {
    expresion: {
      type: 'enum',
      default: 'feliz',
      description: 'Expresión',
      variants: {feliz: {}, sorprendido: {}, pensativo: {}, asustado: {}, guino: {}, dudoso: {}},
    },
    pose: {
      type: 'enum',
      default: 'lupa',
      description: 'Pose de los brazos',
      variants: {reposo: {}, lupa: {}, saludo: {}, brazosArriba: {}, hombros: {}, taza: {}},
    },
    colorPiel: {type: 'color', default: '#f6a5c0', description: 'Color de la piel'},
    colorBranquias: {type: 'color', default: '#e05a8f', description: 'Color de las branquias'},
    voltear: {type: 'boolean', default: false, description: 'Mirar hacia el otro lado'},
    animado: {type: 'boolean', default: true, description: 'Respira, parpadea y se mueve solo'},
  },
});
