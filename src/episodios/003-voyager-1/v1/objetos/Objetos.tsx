import type React from 'react';
import {Interactive, useCurrentFrame, useVideoConfig} from 'remotion';

// Objetos propios del 003 (dibujos planos hechos para el canal, sin copiar imágenes reales).
type ColorProps = {readonly color: string; readonly style?: React.CSSProperties};

const lienzo = (w: number, h: number, style?: React.CSSProperties) => ({
  width: w,
  height: h,
  viewBox: `0 0 ${w} ${h}`,
  style: {position: 'absolute' as const, overflow: 'visible' as const, ...style},
});

// Disco de oro (300 × 300) que gira despacio. Versión propia: surcos y etiqueta, sin los diagramas reales.
const DiscoDeOroInner: React.FC<ColorProps & {readonly giro: number}> = ({color, giro, style}) => (
  <svg {...lienzo(300, 300, style)}>
    <circle cx={150} cy={150} r={150} fill="#f4c430" opacity={0.15} />
    <circle cx={150} cy={150} r={138} fill={color} />
    {[124, 112, 100, 88, 76].map((r) => (
      <circle key={`surco-${r}`} cx={150} cy={150} r={r} fill="none" stroke="#8a6a12" strokeOpacity={0.35} strokeWidth={2} />
    ))}
    <g transform={`rotate(${giro} 150 150)`}>
      <path d="M 60 80 Q 90 50 130 44" stroke="#ffffff" strokeOpacity={0.55} strokeWidth={10} strokeLinecap="round" fill="none" />
      <path d="M 240 220 Q 210 250 170 256" stroke="#ffffff" strokeOpacity={0.3} strokeWidth={8} strokeLinecap="round" fill="none" />
    </g>
    <circle cx={150} cy={150} r={48} fill="#e8c158" />
    <circle cx={150} cy={150} r={48} fill="none" stroke="#8a6a12" strokeOpacity={0.4} strokeWidth={3} />
    <circle cx={150} cy={150} r={8} fill="#5a430b" />
  </svg>
);

export const DiscoDeOro = Interactive.create({
  Component: DiscoDeOroInner,
  layout: 'none',
  schema: {
    color: {type: 'color', default: '#d9a520', description: 'Color'},
    giro: {type: 'number', hiddenFromList: false, default: 0, step: 1, description: 'Giro del brillo (grados)'},
  },
});

// Tapa del disco (300 × 300): dibujos geométricos simples que "explican" cómo usarlo.
const TapaDiscoInner: React.FC<ColorProps> = ({color, style}) => (
  <svg {...lienzo(300, 300, style)}>
    <rect x={0} y={0} width={300} height={300} rx={18} fill={color} />
    <rect x={10} y={10} width={280} height={280} rx={12} fill="none" stroke="#fff4d2" strokeOpacity={0.5} strokeWidth={3} />
    <circle cx={86} cy={88} r={46} fill="none" stroke="#fff4d2" strokeWidth={4} />
    <circle cx={86} cy={88} r={8} fill="#fff4d2" />
    <line x1={86} y1={88} x2={150} y2={40} stroke="#fff4d2" strokeWidth={4} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <line key={`rayo-${i}`} x1={210} y1={210} x2={210 + 70 * Math.cos(i * 0.9)} y2={210 + 70 * Math.sin(i * 0.9)} stroke="#fff4d2" strokeWidth={3} />
    ))}
    <circle cx={210} cy={210} r={6} fill="#fff4d2" />
    <rect x={170} y={56} width={90} height={56} rx={6} fill="none" stroke="#fff4d2" strokeWidth={4} />
    <path d="M 180 96 Q 200 66 215 90 Q 230 110 250 70" stroke="#fff4d2" strokeWidth={3} fill="none" />
    <circle cx={60} cy={230} r={14} fill="none" stroke="#fff4d2" strokeWidth={4} />
    <circle cx={100} cy={230} r={14} fill="none" stroke="#fff4d2" strokeWidth={4} />
  </svg>
);

export const TapaDisco = Interactive.create({
  Component: TapaDiscoInner,
  layout: 'none',
  schema: {color: {type: 'color', default: '#b8860b', description: 'Color'}},
});

// Cohete (160 × 420): la punta arriba; `fuego` (0 a 1) enciende la llama.
const CoheteInner: React.FC<ColorProps & {readonly fuego: number}> = ({color, fuego, style}) => {
  const frame = useCurrentFrame();
  const parpadeo = 1 + 0.12 * Math.sin(frame * 1.7);
  return (
    <svg {...lienzo(160, 420, style)}>
      {fuego > 0 ? (
        <g transform={`translate(80 330) scale(1 ${fuego * parpadeo})`}>
          <path d="M -34 0 Q 0 150 34 0 Z" fill="#f4c430" />
          <path d="M -18 0 Q 0 90 18 0 Z" fill="#fff4d2" />
        </g>
      ) : null}
      <path d="M 50 290 L 20 340 L 50 330 Z" fill="#e63946" />
      <path d="M 110 290 L 140 340 L 110 330 Z" fill="#e63946" />
      <rect x={48} y={110} width={64} height={226} rx={14} fill={color} />
      <path d="M 48 120 Q 80 0 112 120 Z" fill="#e63946" />
      <rect x={48} y={200} width={64} height={14} fill="#2b3160" opacity={0.25} />
      <circle cx={80} cy={160} r={14} fill="#2a9d8f" stroke="#2b3160" strokeWidth={5} />
    </svg>
  );
};

export const Cohete = Interactive.create({
  Component: CoheteInner,
  layout: 'none',
  schema: {
    color: {type: 'color', default: '#fff4d2', description: 'Color'},
    fuego: {type: 'number', hiddenFromList: false, default: 0, min: 0, max: 1, step: 0.01, description: 'Llama (0 a 1)'},
  },
});

// Antena de la Red de Espacio Profundo (300 × 300), plato apuntando hacia arriba a la izquierda.
const AntenaInner: React.FC<ColorProps> = ({color, style}) => (
  <svg {...lienzo(300, 300, style)}>
    <path d="M 120 290 L 150 170 L 180 290 Z" fill="#8a8fa8" />
    <rect x={96} y={280} width={108} height={18} rx={6} fill="#5c6178" />
    <g transform="rotate(-28 150 150)">
      <path d="M 40 120 Q 150 220 260 120 Z" fill={color} />
      <path d="M 40 120 Q 150 160 260 120" stroke="#c9c4b4" strokeWidth={6} fill="none" />
      <line x1={150} y1={170} x2={150} y2={62} stroke="#5c6178" strokeWidth={5} />
      <circle cx={150} cy={58} r={10} fill="#5c6178" />
    </g>
  </svg>
);

export const AntenaEspacioProfundo = Interactive.create({
  Component: AntenaInner,
  layout: 'none',
  schema: {color: {type: 'color', default: '#f2eee0', description: 'Color del plato'}},
});

// Carrete de cinta magnética (260 × 160) que gira.
const CintaInner: React.FC<ColorProps> = ({color, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const giro = (frame / fps) * 120;
  const carrete = (cx: number) => (
    <g transform={`rotate(${giro} ${cx} 80)`}>
      <circle cx={cx} cy={80} r={52} fill="#3a2a1a" />
      <circle cx={cx} cy={80} r={20} fill="#d8d4ea" />
      {[0, 120, 240].map((a) => (
        <rect key={`radio-${a}`} x={cx - 4} y={40} width={8} height={28} fill="#d8d4ea" transform={`rotate(${a} ${cx} 80)`} />
      ))}
    </g>
  );
  return (
    <svg {...lienzo(260, 160, style)}>
      <rect x={0} y={0} width={260} height={160} rx={20} fill={color} />
      {carrete(70)}
      {carrete(190)}
      <line x1={70} y1={132} x2={190} y2={132} stroke="#3a2a1a" strokeWidth={6} />
    </svg>
  );
};

export const Cinta = Interactive.create({
  Component: CintaInner,
  layout: 'none',
  schema: {color: {type: 'color', default: '#2b3160', description: 'Color de la caja'}},
});

// Generador de plutonio (220 × 300): cilindro con aletas; `brillo` (0 a 1) lo pone al rojo.
const GeneradorInner: React.FC<ColorProps & {readonly brillo: number}> = ({color, brillo, style}) => (
  <svg {...lienzo(220, 300, style)}>
    <circle cx={110} cy={150} r={130} fill="#e63946" opacity={0.25 * brillo} />
    {[-80, -48, 48, 80].map((dx) => (
      <rect key={`aleta-${dx}`} x={110 + dx - 6} y={30} width={12} height={240} rx={6} fill="#8a8fa8" />
    ))}
    <rect x={56} y={20} width={108} height={260} rx={22} fill={color} />
    <rect x={56} y={20} width={108} height={260} rx={22} fill="#e63946" opacity={0.55 * brillo} />
    <rect x={70} y={34} width={18} height={232} rx={9} fill="#ffffff" opacity={0.2} />
  </svg>
);

export const Generador = Interactive.create({
  Component: GeneradorInner,
  layout: 'none',
  schema: {
    color: {type: 'color', default: '#5c6178', description: 'Color'},
    brillo: {type: 'number', hiddenFromList: false, default: 0, min: 0, max: 1, step: 0.01, description: 'Calor (0 a 1)'},
  },
});

// Refrigerador abierto (260 × 420) con su foco encendido.
const RefrigeradorInner: React.FC<ColorProps & {readonly luz: number}> = ({color, luz, style}) => (
  <svg {...lienzo(260, 420, style)}>
    <rect x={20} y={10} width={180} height={400} rx={18} fill={color} />
    <rect x={34} y={24} width={152} height={372} rx={10} fill="#fff4d2" opacity={0.25 + 0.6 * luz} />
    <line x1={34} y1={150} x2={186} y2={150} stroke="#d8d4ea" strokeWidth={6} />
    <line x1={34} y1={260} x2={186} y2={260} stroke="#d8d4ea" strokeWidth={6} />
    <circle cx={110} cy={52} r={60} fill="#f4c430" opacity={0.35 * luz} />
    <circle cx={110} cy={52} r={16} fill="#f4c430" opacity={0.4 + 0.6 * luz} />
    <path d="M 200 14 L 252 40 L 252 396 L 200 406 Z" fill={color} />
    <rect x={232} y={180} width={8} height={70} rx={4} fill="#8a8fa8" />
  </svg>
);

export const Refrigerador = Interactive.create({
  Component: RefrigeradorInner,
  layout: 'none',
  schema: {
    color: {type: 'color', default: '#d8d4ea', description: 'Color'},
    luz: {type: 'number', hiddenFromList: false, default: 1, min: 0, max: 1, step: 0.01, description: 'Foco (0 a 1)'},
  },
});

// Botella con un mensaje adentro (300 × 160), acostada.
const BotellaInner: React.FC<ColorProps> = ({color, style}) => (
  <svg {...lienzo(300, 160, style)}>
    <path d="M 20 50 Q 20 20 60 20 L 190 20 Q 220 20 236 56 L 268 62 L 268 98 L 236 104 Q 220 140 190 140 L 60 140 Q 20 140 20 110 Z" fill={color} opacity={0.55} />
    <rect x={268} y={58} width={22} height={44} rx={6} fill="#a8714d" />
    <rect x={70} y={56} width={110} height={48} rx={22} fill="#fff4d2" />
    <line x1={86} y1={80} x2={164} y2={80} stroke="#a8714d" strokeWidth={4} />
    <path d="M 44 40 Q 90 30 150 34" stroke="#ffffff" strokeOpacity={0.6} strokeWidth={8} strokeLinecap="round" fill="none" />
  </svg>
);

export const Botella = Interactive.create({
  Component: BotellaInner,
  layout: 'none',
  schema: {color: {type: 'color', default: '#2a9d8f', description: 'Color del vidrio'}},
});

// Íconos simples (120 × 120) para listas: olas, viento, trueno, pájaro, ballena, música, imán, ondas, foto.
type Icono = 'olas' | 'viento' | 'trueno' | 'pajaro' | 'ballena' | 'musica' | 'iman' | 'ondas' | 'foto' | 'idiomas';

const IconoInner: React.FC<ColorProps & {readonly icono: Icono}> = ({color, icono, style}) => {
  const trazo = {stroke: color, strokeWidth: 9, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none'};
  const dibujo = (() => {
    switch (icono) {
      case 'olas':
        return (
          <>
            <path d="M 10 50 Q 30 30 50 50 Q 70 70 90 50 Q 100 40 110 50" {...trazo} />
            <path d="M 10 80 Q 30 60 50 80 Q 70 100 90 80 Q 100 70 110 80" {...trazo} />
          </>
        );
      case 'viento':
        return (
          <>
            <path d="M 10 44 L 80 44 Q 100 44 100 28 Q 100 14 86 14" {...trazo} />
            <path d="M 10 70 L 96 70 Q 112 70 112 86 Q 112 100 98 100" {...trazo} />
          </>
        );
      case 'trueno':
        return <path d="M 70 6 L 30 64 L 60 64 L 46 114 L 92 50 L 62 50 Z" fill={color} />;
      case 'pajaro':
        return <path d="M 8 60 Q 34 30 60 60 Q 86 30 112 60" {...trazo} />;
      case 'ballena':
        return (
          <>
            <path d="M 10 70 Q 20 30 70 36 Q 100 40 104 70 Q 108 90 60 92 Q 20 92 10 70 Z" fill={color} />
            <path d="M 104 70 L 118 54 L 116 84 Z" fill={color} />
            <path d="M 54 30 Q 50 12 40 10 M 54 30 Q 58 12 68 10" {...trazo} strokeWidth={6} />
          </>
        );
      case 'musica':
        return (
          <>
            <path d="M 40 90 L 40 20 L 96 10 L 96 80" {...trazo} />
            <circle cx={30} cy={92} r={14} fill={color} />
            <circle cx={86} cy={82} r={14} fill={color} />
          </>
        );
      case 'iman':
        return (
          <>
            <path d="M 24 20 L 24 64 Q 24 104 60 104 Q 96 104 96 64 L 96 20" stroke={color} strokeWidth={22} fill="none" />
            <rect x={13} y={10} width={22} height={18} fill="#fff4d2" />
            <rect x={85} y={10} width={22} height={18} fill="#fff4d2" />
          </>
        );
      case 'ondas':
        return (
          <>
            <path d="M 6 60 Q 20 20 34 60 Q 48 100 62 60 Q 76 20 90 60 Q 104 100 116 60" {...trazo} />
          </>
        );
      case 'foto':
        return (
          <>
            <rect x={10} y={22} width={100} height={76} rx={10} fill="none" stroke={color} strokeWidth={8} />
            <path d="M 20 88 L 50 56 L 70 74 L 84 62 L 102 88 Z" fill={color} />
            <circle cx={84} cy={42} r={9} fill={color} />
          </>
        );
      case 'idiomas':
      default:
        return (
          <>
            <rect x={6} y={14} width={70} height={50} rx={12} fill={color} />
            <path d="M 20 64 L 16 84 L 36 64 Z" fill={color} />
            <rect x={46} y={46} width={68} height={46} rx={12} fill="none" stroke={color} strokeWidth={7} />
          </>
        );
    }
  })();
  return <svg {...lienzo(120, 120, style)}>{dibujo}</svg>;
};

export const IconoSimple = Interactive.create({
  Component: IconoInner,
  layout: 'none',
  schema: {
    color: {type: 'color', default: '#fff4d2', description: 'Color'},
    icono: {
      type: 'enum',
      default: 'olas',
      description: 'Ícono',
      variants: {olas: {}, viento: {}, trueno: {}, pajaro: {}, ballena: {}, musica: {}, iman: {}, ondas: {}, foto: {}, idiomas: {}},
    },
  },
});
