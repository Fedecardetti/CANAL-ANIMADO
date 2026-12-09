import type React from 'react';
import {useId} from 'react';
import {Interactive, random} from 'remotion';
import {Tierra} from '../../../../comun/espacio/Tierra';

// Objetos propios del 012 ("Más cerca del Sol en enero… ¿y hace frío?").

const CREMA = '#fff4d2';
const AMBAR = '#f4c430';
const INDIGO = '#2b3160';
const NOCHE = '#0b0d17';

const svgBase = (w: number, h: number, style?: React.CSSProperties): React.SVGProps<SVGSVGElement> => ({
  width: w,
  height: h,
  viewBox: `0 0 ${w} ${h}`,
  style: {position: 'absolute', overflow: 'visible', ...style},
});

// ---------------------------------------------------------------------------------------------
// La Tierra con su eje (400 × 400, centro en 200, 200, radio 190).
// `eje`: cuánto se inclina el eje en pantalla (grados; negativo = el polo norte va a la izquierda).
// `luz`: dirección en la que está el Sol, en grados de pantalla (0 = derecha, 90 = abajo, 180 = izquierda).
// `noche`: opacidad de la mitad que no mira al Sol. `tinteNorte` y `tinteSur` pintan cada hemisferio
// (nieve y sol) y giran con el eje.
type TierraEjeProps = {
  readonly eje: number;
  readonly luz: number;
  readonly noche: number;
  readonly tinteNorte: number;
  readonly tinteSur: number;
  readonly ejeVisible: number;
  readonly brilloEje: number;
  readonly longitud: number;
  readonly style?: React.CSSProperties;
};

const TierraEjeInner: React.FC<TierraEjeProps> = ({eje, luz, noche, tinteNorte, tinteSur, ejeVisible, brilloEje, longitud, style}) => {
  const id = useId().replace(/:/g, '');
  return (
    <div style={{position: 'absolute', width: 400, height: 400, ...style}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 400, height: 400, transform: `rotate(${eje}deg)`}}>
        <Tierra name="Globo" longitud={longitud} inclinacion={0} colorOceano="#3159b8" colorTierra="#45b07a" ecuador={false} sombra style={{left: 0, top: 0}} />
        {tinteNorte > 0 ? (
          <div style={{position: 'absolute', left: 0, top: 0, width: 400, height: 400, clipPath: 'inset(0 0 50% 0)', opacity: tinteNorte}}>
            <Tierra name="Globo en invierno" longitud={longitud} inclinacion={0} colorOceano="#8fb3e0" colorTierra="#f4f7ff" ecuador={false} sombra style={{left: 0, top: 0}} />
          </div>
        ) : null}
        {tinteSur > 0 ? (
          <div style={{position: 'absolute', left: 0, top: 0, width: 400, height: 400, clipPath: 'inset(50% 0 0 0)', opacity: tinteSur}}>
            <Tierra name="Globo en verano" longitud={longitud} inclinacion={0} colorOceano="#f4a259" colorTierra={AMBAR} ecuador={false} sombra style={{left: 0, top: 0}} />
          </div>
        ) : null}
        <svg {...svgBase(400, 400, {left: 0, top: 0})}>
          {brilloEje > 0 ? <line x1={200} y1={-70} x2={200} y2={470} stroke={AMBAR} strokeWidth={26} strokeLinecap="round" opacity={0.35 * brilloEje} /> : null}
          <line x1={200} y1={-70} x2={200} y2={470} stroke={brilloEje > 0.5 ? AMBAR : CREMA} strokeWidth={8} strokeLinecap="round" opacity={ejeVisible} />
          <circle cx={200} cy={-70} r={11} fill={brilloEje > 0.5 ? AMBAR : CREMA} opacity={ejeVisible} />
          <text x={200} y={-92} textAnchor="middle" fontFamily="Fredoka" fontWeight={600} fontSize={40} fill={CREMA} opacity={ejeVisible}>
            N
          </text>
        </svg>
      </div>
      <svg {...svgBase(400, 400, {left: 0, top: 0})}>
        <defs>
          <clipPath id={`noche-${id}`}>
            <circle cx={200} cy={200} r={191} />
          </clipPath>
          <linearGradient id={`sombra-${id}`} gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={400} y2={0}>
            <stop offset="0%" stopColor="#050818" stopOpacity={0.85} />
            <stop offset="44%" stopColor="#050818" stopOpacity={0.8} />
            <stop offset="54%" stopColor="#050818" stopOpacity={0} />
          </linearGradient>
        </defs>
        <g clipPath={`url(#noche-${id})`}>
          <rect x={-10} y={-10} width={420} height={420} fill={`url(#sombra-${id})`} opacity={noche} transform={`rotate(${luz} 200 200)`} />
        </g>
      </svg>
    </div>
  );
};

export const TierraEje = Interactive.create({
  Component: TierraEjeInner,
  layout: 'none',
  schema: {
    eje: {type: 'number', hiddenFromList: false, default: -23.4, min: -120, max: 120, step: 0.1, description: 'Inclinación del eje en pantalla (grados)'},
    luz: {type: 'number', hiddenFromList: false, default: 180, min: -360, max: 360, step: 1, description: 'Dirección del Sol (grados de pantalla)'},
    noche: {type: 'number', hiddenFromList: false, default: 0, min: 0, max: 1, step: 0.01, description: 'Opacidad del lado de noche'},
    tinteNorte: {type: 'number', hiddenFromList: false, default: 0, min: 0, max: 1, step: 0.01, description: 'Nieve en el hemisferio norte'},
    tinteSur: {type: 'number', hiddenFromList: false, default: 0, min: 0, max: 1, step: 0.01, description: 'Sol en el hemisferio sur'},
    ejeVisible: {type: 'number', hiddenFromList: false, default: 1, min: 0, max: 1, step: 0.01, description: 'Opacidad del eje'},
    brilloEje: {type: 'number', hiddenFromList: false, default: 0, min: 0, max: 1, step: 0.01, description: 'Brillo ámbar del eje'},
    longitud: {type: 'number', hiddenFromList: false, default: -60, step: 1, description: 'Meridiano de frente (grados)'},
  },
});

// ---------------------------------------------------------------------------------------------
// Reloj de día y noche de 24 horas (360 × 440): el sector ámbar es el día (centrado en el mediodía, arriba)
// y el resto la noche. `progreso` (0 a 1) abre el sector; `texto` va abajo y `etiqueta` arriba.
type RelojDiaProps = {
  readonly horas: number;
  readonly progreso: number;
  readonly etiqueta: string;
  readonly texto: string;
  readonly style?: React.CSSProperties;
};

const RelojDiaInner: React.FC<RelojDiaProps> = ({horas, progreso, etiqueta, texto, style}) => {
  const mitad = Math.max(0.001, (horas / 24) * Math.PI * Math.min(1, Math.max(0, progreso)));
  const cx = 180;
  const cy = 210;
  const r = 140;
  const a0 = -Math.PI / 2 - mitad;
  const a1 = -Math.PI / 2 + mitad;
  const sector = `M ${cx} ${cy} L ${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)} A ${r} ${r} 0 ${mitad > Math.PI / 2 ? 1 : 0} 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)} Z`;
  return (
    <svg {...svgBase(360, 440, style)}>
      <text x={cx} y={36} textAnchor="middle" fontFamily="Nunito" fontWeight={800} fontSize={36} fill={CREMA}>
        {etiqueta}
      </text>
      <circle cx={cx} cy={cy} r={r + 12} fill="#151937" />
      <circle cx={cx} cy={cy} r={r} fill={INDIGO} />
      {new Array(30).fill(true).map((_, i) => (
        <circle key={`estrella-${i}`} cx={cx + (random(`rx${i}`) - 0.5) * 220} cy={cy + 40 + random(`ry${i}`) * 90} r={2 + random(`rr${i}`) * 2} fill={CREMA} opacity={0.5} />
      ))}
      <path d={sector} fill={AMBAR} />
      {new Array(24).fill(true).map((_, i) => (
        <line
          key={`hora-${i}`}
          x1={cx}
          y1={cy - r}
          x2={cx}
          y2={cy - r + (i % 6 === 0 ? 22 : 12)}
          stroke={NOCHE}
          strokeOpacity={0.45}
          strokeWidth={i % 6 === 0 ? 5 : 3}
          transform={`rotate(${i * 15} ${cx} ${cy})`}
        />
      ))}
      <circle cx={cx} cy={cy - 74} r={26} fill="#fff1a8" opacity={progreso > 0.05 ? 1 : 0} />
      <path d={`M ${cx + 16} ${cy + 52} A 26 26 0 1 1 ${cx - 6} ${cy + 96} A 20 20 0 1 0 ${cx + 16} ${cy + 52} Z`} fill={CREMA} opacity={0.9} />
      <text x={cx} y={418} textAnchor="middle" fontFamily="Fredoka" fontWeight={600} fontSize={54} fill={AMBAR}>
        {texto}
      </text>
    </svg>
  );
};

export const RelojDia = Interactive.create({
  Component: RelojDiaInner,
  layout: 'none',
  schema: {
    horas: {type: 'number', hiddenFromList: false, default: 12, min: 0, max: 24, step: 0.01, description: 'Horas de luz'},
    progreso: {type: 'number', hiddenFromList: false, default: 1, min: 0, max: 1, step: 0.01, description: 'Cuánto se abrió el sector'},
    etiqueta: {type: 'string', default: 'DICIEMBRE', description: 'Texto de arriba'},
    texto: {type: 'string', default: '12 h', description: 'Texto de abajo'},
  },
});

// ---------------------------------------------------------------------------------------------
// Altura del Sol al mediodía (560 × 360): suelo, arco del cielo y el Sol a `altura` grados del horizonte,
// con su rayo hasta quien mira y el ángulo marcado.
type SolAlturaProps = {
  readonly altura: number;
  readonly etiqueta: string;
  readonly colorCielo: string;
  readonly style?: React.CSSProperties;
};

const SolAlturaInner: React.FC<SolAlturaProps> = ({altura, etiqueta, colorCielo, style}) => {
  const ox = 340;
  const oy = 300;
  const r = 250;
  const a = (altura * Math.PI) / 180;
  const sx = ox - r * Math.cos(a);
  const sy = oy - r * Math.sin(a);
  const ra = 90;
  const marca = `M ${ox - ra} ${oy} A ${ra} ${ra} 0 0 1 ${ox - ra * Math.cos(a)} ${oy - ra * Math.sin(a)}`;
  return (
    <svg {...svgBase(560, 360, style)}>
      <rect x={0} y={0} width={560} height={300} rx={30} fill={colorCielo} opacity={0.55} />
      <path d={`M ${ox - r} ${oy} A ${r} ${r} 0 0 1 ${ox + r} ${oy}`} fill="none" stroke={CREMA} strokeOpacity={0.35} strokeWidth={4} strokeDasharray="8 12" />
      <rect x={0} y={oy} width={560} height={60} rx={14} fill="#3f8f5a" />
      <line x1={sx} y1={sy} x2={ox} y2={oy} stroke={AMBAR} strokeWidth={7} strokeLinecap="round" />
      <path d={marca} fill="none" stroke={CREMA} strokeWidth={5} />
      <text x={ox - ra - 18} y={oy - 26} textAnchor="end" fontFamily="Fredoka" fontWeight={600} fontSize={46} fill={CREMA}>
        {etiqueta}
      </text>
      <circle cx={sx} cy={sy} r={40} fill="#ffb347" opacity={0.35} />
      <circle cx={sx} cy={sy} r={30} fill={AMBAR} />
      <circle cx={ox} cy={oy} r={10} fill={CREMA} />
    </svg>
  );
};

export const SolAltura = Interactive.create({
  Component: SolAlturaInner,
  layout: 'none',
  schema: {
    altura: {type: 'number', hiddenFromList: false, default: 60, min: 0, max: 90, step: 0.1, description: 'Altura del Sol (grados)'},
    etiqueta: {type: 'string', default: '60°', description: 'Ángulo escrito'},
    colorCielo: {type: 'color', default: '#2a9d8f', description: 'Color del cielo'},
  },
});

// ---------------------------------------------------------------------------------------------
// Linterna (240 × 110), apuntando a la derecha. La luz sale de x = 240, y = 55.
type ColorProps = {readonly color: string; readonly style?: React.CSSProperties};

const LinternaInner: React.FC<ColorProps> = ({color, style}) => (
  <svg {...svgBase(240, 110, style)}>
    <rect x={0} y={33} width={150} height={44} rx={16} fill={color} />
    <rect x={44} y={24} width={30} height={14} rx={6} fill={CREMA} opacity={0.8} />
    <path d="M 146 28 L 214 8 L 214 102 L 146 82 Z" fill={color} />
    <rect x={208} y={4} width={32} height={102} rx={10} fill="#d8d4ea" />
    <rect x={214} y={14} width={20} height={82} rx={8} fill="#fff1a8" />
  </svg>
);

export const Linterna = Interactive.create({
  Component: LinternaInner,
  layout: 'none',
  schema: {color: {type: 'color', default: '#7b61ff', description: 'Color'}},
});

// ---------------------------------------------------------------------------------------------
// Olla en una hornalla (420 × 440). `llama` (0 a 1) es el tamaño del fuego y `hervor` (0 a 1) las burbujas.
type OllaProps = {
  readonly llama: number;
  readonly hervor: number;
  readonly fotograma: number;
  readonly style?: React.CSSProperties;
};

const OllaInner: React.FC<OllaProps> = ({llama, hervor, fotograma, style}) => (
  <svg {...svgBase(420, 440, style)}>
    {/* Hornalla */}
    <rect x={40} y={370} width={340} height={60} rx={18} fill="#3a3f63" />
    {[110, 160, 210, 260, 310].map((x, i) => {
      const alto = (30 + 30 * llama) * (0.85 + 0.15 * Math.sin(fotograma / 3 + i * 1.7));
      return (
        <g key={`llama-${x}`} opacity={llama > 0.02 ? 1 : 0}>
          <path d={`M ${x - 16} 372 Q ${x} ${372 - alto * 1.3} ${x + 16} 372 Z`} fill="#e63946" />
          <path d={`M ${x - 9} 372 Q ${x} ${372 - alto * 0.8} ${x + 9} 372 Z`} fill={AMBAR} />
        </g>
      );
    })}
    {/* Olla */}
    <rect x={20} y={176} width={40} height={22} rx={10} fill="#9aa3c7" />
    <rect x={360} y={176} width={40} height={22} rx={10} fill="#9aa3c7" />
    <path d="M 50 160 L 370 160 L 350 350 Q 348 366 330 366 L 90 366 Q 72 366 70 350 Z" fill="#c9cfe0" />
    <rect x={44} y={146} width={332} height={26} rx={13} fill="#e6e9f5" />
    <path d="M 90 190 L 100 330" stroke="#ffffff" strokeOpacity={0.4} strokeWidth={10} strokeLinecap="round" />
    {/* Agua (vista por arriba) y burbujas */}
    <ellipse cx={210} cy={152} rx={150} ry={12} fill="#5fb7e6" />
    {new Array(7).fill(true).map((_, i) => {
      const fase = (fotograma * (0.03 + 0.01 * (i % 3)) + i * 0.37) % 1;
      return (
        <circle
          key={`burbuja-${i}`}
          cx={90 + i * 40 + 8 * Math.sin(fotograma / 5 + i)}
          cy={150 - fase * 70}
          r={7 + 6 * (1 - fase)}
          fill="none"
          stroke="#d9f1ff"
          strokeWidth={4}
          opacity={hervor * (1 - fase)}
        />
      );
    })}
  </svg>
);

export const Olla = Interactive.create({
  Component: OllaInner,
  layout: 'none',
  schema: {
    llama: {type: 'number', hiddenFromList: false, default: 0.5, min: 0, max: 1, step: 0.01, description: 'Tamaño del fuego'},
    hervor: {type: 'number', hiddenFromList: false, default: 0, min: 0, max: 1, step: 0.01, description: 'Burbujas'},
    fotograma: {type: 'number', hiddenFromList: false, default: 0, step: 1, description: 'Fotograma (para el movimiento)'},
  },
});

// ---------------------------------------------------------------------------------------------
// Accesorios para Ajo: mismo lienzo (360 × 520) y mismo `style` que la instancia de Ajo.
const Lienzo: React.FC<{voltear: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({voltear, style, children}) => (
  <svg width={360} height={520} viewBox="0 0 360 520" style={{position: 'absolute', overflow: 'visible', ...style}}>
    <g transform={voltear ? 'translate(360 0) scale(-1 1)' : undefined}>{children}</g>
  </svg>
);

type AccesorioProps = {readonly color: string; readonly voltear: boolean; readonly style?: React.CSSProperties};

const schemaAccesorio = (color: string) =>
  ({
    color: {type: 'color', default: color, description: 'Color'},
    voltear: {type: 'boolean', default: false, description: 'Mirar hacia el otro lado (igual que Ajo)'},
  }) as const;

// Anteojos de sol sobre los ojos.
const AnteojosSolInner: React.FC<AccesorioProps> = ({color, voltear, style}) => (
  <Lienzo voltear={voltear} style={style}>
    <path d="M 82 196 Q 82 186 92 186 L 146 186 Q 156 186 154 198 L 148 226 Q 144 244 124 244 L 110 244 Q 88 244 84 226 Z" fill={color} />
    <path d="M 206 198 Q 204 186 214 186 L 268 186 Q 278 186 278 196 L 276 226 Q 272 244 250 244 L 236 244 Q 216 244 212 226 Z" fill={color} />
    <path d="M 154 196 Q 180 184 206 196" stroke={color} strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M 96 196 L 120 196" stroke="#ffffff" strokeOpacity={0.45} strokeWidth={6} strokeLinecap="round" />
    <path d="M 220 196 L 244 196" stroke="#ffffff" strokeOpacity={0.45} strokeWidth={6} strokeLinecap="round" />
  </Lienzo>
);

export const AnteojosSol = Interactive.create({
  Component: AnteojosSolInner,
  layout: 'none',
  schema: schemaAccesorio('#151937'),
});

// Bufanda alrededor del cuello, con una punta que cuelga.
const BufandaInner: React.FC<AccesorioProps> = ({color, voltear, style}) => (
  <Lienzo voltear={voltear} style={style}>
    <path d="M 232 320 L 262 324 L 258 410 L 226 406 Z" fill={color} />
    <path d="M 230 392 L 262 396" stroke={CREMA} strokeWidth={8} />
    <path d="M 104 302 Q 180 340 256 302 L 260 336 Q 180 370 100 336 Z" fill={color} />
    <path d="M 120 318 Q 180 344 242 318" stroke={CREMA} strokeOpacity={0.7} strokeWidth={8} fill="none" />
  </Lienzo>
);

export const Bufanda = Interactive.create({
  Component: BufandaInner,
  layout: 'none',
  schema: schemaAccesorio('#2a9d8f'),
});

// Gorro de dormir: cono largo y caído, con pompón.
const GorroDormirInner: React.FC<AccesorioProps> = ({color, voltear, style}) => (
  <Lienzo voltear={voltear} style={style}>
    <path d="M 100 172 Q 120 96 200 92 Q 270 96 300 150 Q 330 210 318 262 Q 300 200 262 172 Z" fill={color} />
    <circle cx={150} cy={130} r={5} fill={CREMA} opacity={0.8} />
    <circle cx={214} cy={118} r={4} fill={CREMA} opacity={0.8} />
    <circle cx={270} cy={160} r={5} fill={CREMA} opacity={0.8} />
    <rect x={94} y={160} width={176} height={30} rx={15} fill={CREMA} />
    <circle cx={320} cy={268} r={20} fill={CREMA} />
  </Lienzo>
);

export const GorroDormir = Interactive.create({
  Component: GorroDormirInner,
  layout: 'none',
  schema: schemaAccesorio('#7b61ff'),
});

// Paraguas abierto, a la izquierda de Ajo (el mango baja hasta su mano).
const ParaguasInner: React.FC<AccesorioProps> = ({color, voltear, style}) => (
  <Lienzo voltear={voltear} style={style}>
    <path d="M 60 360 L 60 70" stroke="#3a3f63" strokeWidth={8} strokeLinecap="round" />
    <path d="M 60 360 Q 60 384 80 384" stroke="#3a3f63" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M -90 80 Q 60 -60 210 80 Q 172 62 136 80 Q 98 62 60 80 Q 22 62 -16 80 Q -52 62 -90 80 Z" fill={color} />
    <path d="M 60 80 Q 60 0 60 -2" stroke="#ffffff" strokeOpacity={0.25} strokeWidth={6} />
  </Lienzo>
);

export const Paraguas = Interactive.create({
  Component: ParaguasInner,
  layout: 'none',
  schema: schemaAccesorio('#7b61ff'),
});

// ---------------------------------------------------------------------------------------------
// Sombrilla de playa clavada en el suelo (420 × 520): el palo llega hasta y = 520.
const SombrillaInner: React.FC<ColorProps> = ({color, style}) => (
  <svg {...svgBase(420, 520, style)}>
    <path d="M 210 120 L 230 520" stroke="#d8d4ea" strokeWidth={10} strokeLinecap="round" />
    <path d="M 0 150 Q 210 -30 420 150 Z" fill={color} />
    <path d="M 140 150 Q 170 20 210 34 Q 250 20 280 150 Z" fill={CREMA} />
    <path d="M 0 150 Q 35 170 70 150 Q 105 170 140 150 Q 175 170 210 150 Q 245 170 280 150 Q 315 170 350 150 Q 385 170 420 150" fill={color} stroke={color} strokeWidth={4} />
  </svg>
);

export const Sombrilla = Interactive.create({
  Component: SombrillaInner,
  layout: 'none',
  schema: {color: {type: 'color', default: '#e63946', description: 'Color'}},
});

// Despertador (180 × 190).
const DespertadorInner: React.FC<ColorProps> = ({color, style}) => (
  <svg {...svgBase(180, 190, style)}>
    <circle cx={44} cy={34} r={26} fill={color} />
    <circle cx={136} cy={34} r={26} fill={color} />
    <path d="M 44 168 L 30 186 M 136 168 L 150 186" stroke={color} strokeWidth={10} strokeLinecap="round" />
    <circle cx={90} cy={104} r={78} fill={color} />
    <circle cx={90} cy={104} r={62} fill={CREMA} />
    <path d="M 90 104 L 90 64 M 90 104 L 118 116" stroke={INDIGO} strokeWidth={8} strokeLinecap="round" />
    <circle cx={90} cy={104} r={7} fill={INDIGO} />
  </svg>
);

export const Despertador = Interactive.create({
  Component: DespertadorInner,
  layout: 'none',
  schema: {color: {type: 'color', default: '#e63946', description: 'Color'}},
});

// ---------------------------------------------------------------------------------------------
// Íconos chicos (120 × 120): sol y copo de nieve.
const IconoSolInner: React.FC<ColorProps> = ({color, style}) => (
  <svg {...svgBase(120, 120, style)}>
    {new Array(8).fill(true).map((_, i) => (
      <line key={`rayo-${i}`} x1={60} y1={8} x2={60} y2={24} stroke={color} strokeWidth={8} strokeLinecap="round" transform={`rotate(${i * 45} 60 60)`} />
    ))}
    <circle cx={60} cy={60} r={28} fill={color} />
  </svg>
);

export const IconoSol = Interactive.create({
  Component: IconoSolInner,
  layout: 'none',
  schema: {color: {type: 'color', default: '#f4c430', description: 'Color'}},
});

const IconoCopoInner: React.FC<ColorProps> = ({color, style}) => (
  <svg {...svgBase(120, 120, style)}>
    {[0, 60, 120].map((g) => (
      <g key={`brazo-${g}`} transform={`rotate(${g} 60 60)`}>
        <line x1={60} y1={10} x2={60} y2={110} stroke={color} strokeWidth={8} strokeLinecap="round" />
        <path d="M 46 22 L 60 34 L 74 22 M 46 98 L 60 86 L 74 98" stroke={color} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ))}
  </svg>
);

export const IconoCopo = Interactive.create({
  Component: IconoCopoInner,
  layout: 'none',
  schema: {color: {type: 'color', default: '#d9f1ff', description: 'Color'}},
});

// ---------------------------------------------------------------------------------------------
// Lado de noche para un planeta dibujado en un lienzo de 400 × 400 con radio `radio` (Planeta usa 150).
type LadoNocheProps = {readonly radio: number; readonly luz: number; readonly opacidad: number; readonly style?: React.CSSProperties};

const LadoNocheInner: React.FC<LadoNocheProps> = ({radio, luz, opacidad, style}) => {
  const id = useId().replace(/:/g, '');
  return (
    <svg {...svgBase(400, 400, style)}>
      <defs>
        <clipPath id={`ln-${id}`}>
          <circle cx={200} cy={200} r={radio + 1} />
        </clipPath>
        <linearGradient id={`lg-${id}`} gradientUnits="userSpaceOnUse" x1={200 - radio} y1={0} x2={200 + radio} y2={0}>
          <stop offset="0%" stopColor="#050818" stopOpacity={0.88} />
          <stop offset="44%" stopColor="#050818" stopOpacity={0.82} />
          <stop offset="56%" stopColor="#050818" stopOpacity={0} />
        </linearGradient>
      </defs>
      <g clipPath={`url(#ln-${id})`}>
        <rect x={0} y={0} width={400} height={400} fill={`url(#lg-${id})`} opacity={opacidad} transform={`rotate(${luz} 200 200)`} />
      </g>
    </svg>
  );
};

export const LadoNoche = Interactive.create({
  Component: LadoNocheInner,
  layout: 'none',
  schema: {
    radio: {type: 'number', hiddenFromList: false, default: 150, min: 1, max: 200, step: 1, description: 'Radio del planeta'},
    luz: {type: 'number', hiddenFromList: false, default: 0, min: -360, max: 360, step: 1, description: 'Dirección del Sol (grados de pantalla)'},
    opacidad: {type: 'number', hiddenFromList: false, default: 1, min: 0, max: 1, step: 0.01, description: 'Opacidad'},
  },
});
