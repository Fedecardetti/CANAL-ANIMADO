import type React from 'react';
import {random} from 'remotion';

// Dibujos propios del Short 008 (pueblo de noche, bolsa, regalos, lista, sonda Parker, husos horarios).
// Son grupos SVG en coordenadas de la pantalla (1080 × 1920) o locales, según se indica; el Short los mete
// dentro de capas `Interactive.Svg`. Todo se mueve a partir de `frame`, que llega como prop.

export const COLORES = {
  noche: '#0b0d17',
  indigo: '#2b3160',
  ambar: '#f4c430',
  turquesa: '#2a9d8f',
  coral: '#e63946',
  violeta: '#7b61ff',
  crema: '#fff4d2',
};
const FOCOS = [COLORES.coral, COLORES.ambar, '#5fe0d0', '#a796ff'];

// Guirnalda de foquitos de colores que titilan, colgada entre dos puntos con una comba. `fase` (radianes) mueve el
// titileo: el Short la calcula para que dé un número entero de vueltas en toda su duración y el loop no salte.
export const Guirnalda: React.FC<{x1: number; y1: number; x2: number; y2: number; comba: number; foco: number; fase: number; semilla: number}> = ({
  x1,
  y1,
  x2,
  y2,
  comba,
  foco,
  fase,
  semilla,
}) => {
  const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / (foco * 3.2)));
  const punto = (t: number) => ({x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t + comba * 4 * t * (1 - t)});
  const cable = new Array(21).fill(0).map((_, i) => punto(i / 20));
  return (
    <g>
      <path d={`M ${cable.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L ')}`} stroke="#0b0d17" strokeOpacity={0.7} strokeWidth={Math.max(1.5, foco * 0.25)} fill="none" />
      {new Array(n + 1).fill(0).map((_, i) => {
        const p = punto(i / n);
        const brillo = 0.55 + 0.45 * Math.sin(fase + i * 1.9 + semilla * 3.1);
        const color = FOCOS[(i + semilla) % FOCOS.length];
        return (
          <g key={`foco-${semilla}-${i}`}>
            <circle cx={p.x} cy={p.y + foco * 0.6} r={foco * 1.6} fill={color} opacity={0.22 * brillo} />
            <circle cx={p.x} cy={p.y + foco * 0.6} r={foco * 0.62} fill={color} opacity={0.5 + 0.5 * brillo} />
          </g>
        );
      })}
    </g>
  );
};

// Casita de 200 × 200 (base en y = 200). `x`, `y` = esquina superior izquierda; `luz` de 0 a 1 enciende las ventanas.
export const Casa: React.FC<{x: number; y: number; escala: number; pared: string; techo: string; luz: number; guirnalda: boolean; fase: number; semilla: number}> = ({
  x,
  y,
  escala,
  pared,
  techo,
  luz,
  guirnalda,
  fase,
  semilla,
}) => {
  const ventana = (vx: number, vy: number) => (
    <g key={`v-${vx}`}>
      <rect x={vx} y={vy} width={34} height={32} rx={4} fill="#151937" />
      <rect x={vx} y={vy} width={34} height={32} rx={4} fill={COLORES.ambar} opacity={luz} />
      <rect x={vx + 15} y={vy} width={4} height={32} fill={pared} opacity={0.8} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <rect x={-20} y={80} width={240} height={140} fill={COLORES.ambar} opacity={0.07 * luz} rx={60} />
      <rect x={136} y={34} width={24} height={46} fill={techo} />
      <rect x={24} y={88} width={152} height={112} fill={pared} />
      <path d="M 8 94 L 100 22 L 192 94 Z" fill={techo} />
      <path d="M 8 94 L 100 22 L 192 94" stroke="#000000" strokeOpacity={0.12} strokeWidth={6} fill="none" />
      {ventana(40, 112)}
      {ventana(126, 112)}
      <rect x={84} y={146} width={32} height={54} rx={4} fill="#151937" />
      <rect x={84} y={146} width={32} height={54} rx={4} fill={COLORES.ambar} opacity={luz * 0.55} />
      {guirnalda ? <Guirnalda x1={12} y1={94} x2={100} y2={26} comba={6} foco={5} fase={fase} semilla={semilla} /> : null}
      {guirnalda ? <Guirnalda x1={100} y1={26} x2={188} y2={94} comba={6} foco={5} fase={fase} semilla={semilla + 1} /> : null}
    </g>
  );
};

// Pueblo de fondo: una loma con casitas encendidas (de y ≈ 1090 hacia abajo).
const CASAS_PUEBLO = [
  {x: -40, base: 1236, escala: 0.62, pared: '#2b3160', techo: '#5b3a7a'},
  {x: 92, base: 1212, escala: 0.74, pared: '#33407a', techo: '#7a2f45'},
  {x: 250, base: 1214, escala: 0.52, pared: '#2b3160', techo: '#3e4a8a'},
  {x: 380, base: 1226, escala: 0.66, pared: '#34306b', techo: '#7a2f45'},
  {x: 540, base: 1240, escala: 0.56, pared: '#2b3160', techo: '#5b3a7a'},
  {x: 668, base: 1228, escala: 0.72, pared: '#33407a', techo: '#3e4a8a'},
  {x: 830, base: 1204, escala: 0.56, pared: '#34306b', techo: '#7a2f45'},
  {x: 946, base: 1192, escala: 0.68, pared: '#2b3160', techo: '#5b3a7a'},
];

export const Pueblo: React.FC<{fase: number; luz: number}> = ({fase, luz}) => (
  <g>
    <path d="M 0 1236 Q 200 1186 420 1218 Q 700 1262 900 1200 Q 1000 1172 1080 1188 L 1080 1920 L 0 1920 Z" fill="#161b38" />
    {CASAS_PUEBLO.map((c, i) => (
      <Casa key={`casa-${c.x}`} x={c.x} y={c.base - 200 * c.escala} escala={c.escala} pared={c.pared} techo={c.techo} luz={luz * (0.75 + 0.25 * random(`luz-${i}`))} guirnalda={i % 2 === 0} fase={fase} semilla={i * 2} />
    ))}
    <path d="M 0 1300 Q 260 1262 540 1296 Q 820 1330 1080 1286 L 1080 1920 L 0 1920 Z" fill="#11152c" />
  </g>
);

// Casa de adelante, donde está parado Ajo: la cumbrera del techo va de x = 300 a 780 en y = 1252; el techo baja
// hasta el alero (y = 1640) y debajo se ve la pared con dos ventanas encendidas. Las tejas son filas de arcos.
export const CUMBRERA = 1252;
const ALERO = 1640;
const bordeTecho = (y: number) => {
  const t = (y - CUMBRERA) / (ALERO - CUMBRERA);
  return {izq: 300 - 190 * t, der: 780 + 190 * t};
};
export const Techo: React.FC<{fase: number}> = ({fase}) => {
  const filas: React.ReactNode[] = [];
  for (let y = CUMBRERA + 40; y < ALERO; y += 42) {
    const {izq, der} = bordeTecho(y);
    const n = Math.round((der - izq) / 52);
    const paso = (der - izq) / n;
    const arcos = new Array(n).fill(0).map((_, i) => `M ${(izq + i * paso).toFixed(1)} ${y} a ${(paso / 2).toFixed(1)} 20 0 0 0 ${paso.toFixed(1)} 0`).join(' ');
    filas.push(<path key={`tejas-${y}`} d={arcos} stroke="#000000" strokeOpacity={0.2} strokeWidth={5} fill="none" />);
  }
  return (
    <g>
      <defs>
        <linearGradient id="techo-008" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#4a3a92" />
          <stop offset="1" stopColor="#2a2160" />
        </linearGradient>
      </defs>
      <rect x={150} y={ALERO} width={780} height={1920 - ALERO} fill="#2b3160" />
      {[260, 640].map((x) => (
        <g key={`ventana-${x}`}>
          <rect x={x - 30} y={1700} width={240} height={170} rx={14} fill={COLORES.ambar} opacity={0.12} />
          <rect x={x} y={1726} width={180} height={130} rx={10} fill={COLORES.ambar} />
          <rect x={x + 84} y={1726} width={12} height={130} fill="#2b3160" />
          <rect x={x} y={1784} width={180} height={10} fill="#2b3160" />
        </g>
      ))}
      <path d={`M 110 ${ALERO} L 300 ${CUMBRERA} L 780 ${CUMBRERA} L 970 ${ALERO} Z`} fill="url(#techo-008)" />
      {filas}
      <path d={`M 110 ${ALERO} L 300 ${CUMBRERA} L 350 ${CUMBRERA} L 180 ${ALERO} Z`} fill="#ffffff" opacity={0.05} />
      <rect x={96} y={ALERO - 6} width={888} height={26} rx={10} fill="#1c1740" />
      <rect x={288} y={CUMBRERA - 12} width={504} height={22} rx={11} fill="#5a49a8" />
      <Guirnalda x1={300} y1={CUMBRERA + 12} x2={540} y2={CUMBRERA + 12} comba={18} foco={8} fase={fase} semilla={5} />
      <Guirnalda x1={540} y1={CUMBRERA + 12} x2={780} y2={CUMBRERA + 12} comba={18} foco={8} fase={fase} semilla={7} />
      <Guirnalda x1={110} y1={ALERO + 16} x2={540} y2={ALERO + 16} comba={26} foco={9} fase={fase} semilla={2} />
      <Guirnalda x1={540} y1={ALERO + 16} x2={970} y2={ALERO + 16} comba={26} foco={9} fase={fase} semilla={4} />
    </g>
  );
};

// Regalo de lado `lado`, centrado en (0, 0).
export const Regalo: React.FC<{lado: number; color: string; cinta: string}> = ({lado, color, cinta}) => {
  const m = lado / 2;
  return (
    <g>
      <ellipse cx={-lado * 0.17} cy={-m - lado * 0.06} rx={lado * 0.2} ry={lado * 0.12} fill="none" stroke={cinta} strokeWidth={lado * 0.08} transform={`rotate(-20 ${-lado * 0.17} ${-m})`} />
      <ellipse cx={lado * 0.17} cy={-m - lado * 0.06} rx={lado * 0.2} ry={lado * 0.12} fill="none" stroke={cinta} strokeWidth={lado * 0.08} transform={`rotate(20 ${lado * 0.17} ${-m})`} />
      <rect x={-m} y={-m} width={lado} height={lado} rx={lado * 0.08} fill={color} />
      <rect x={-m} y={-m} width={lado} height={lado * 0.22} rx={lado * 0.08} fill="#ffffff" opacity={0.12} />
      <rect x={-lado * 0.09} y={-m} width={lado * 0.18} height={lado} fill={cinta} />
      <rect x={-m} y={-lado * 0.09} width={lado} height={lado * 0.18} fill={cinta} />
    </g>
  );
};

// Bolsa de regalos (300 × 340, base al centro en (150, 340)). Se dibuja con transform desde el Short.
export const Bolsa: React.FC = () => (
  <g>
    <ellipse cx={150} cy={342} rx={120} ry={12} fill="#000000" opacity={0.3} />
    <ellipse cx={150} cy={100} rx={84} ry={20} fill="#1b6e64" />
    <g transform="translate(112 70) rotate(-12)">
      <Regalo lado={64} color={COLORES.coral} cinta={COLORES.crema} />
    </g>
    <g transform="translate(190 76) rotate(14)">
      <Regalo lado={58} color={COLORES.ambar} cinta={COLORES.coral} />
    </g>
    <g transform="translate(150 46) rotate(4)">
      <Regalo lado={46} color={COLORES.violeta} cinta={COLORES.crema} />
    </g>
    <path d="M 70 104 Q 8 190 34 290 Q 46 336 150 338 Q 254 336 266 290 Q 292 190 230 104 Q 150 124 70 104 Z" fill={COLORES.turquesa} />
    <path d="M 214 120 Q 266 200 246 300" stroke="#000000" strokeOpacity={0.14} strokeWidth={14} strokeLinecap="round" fill="none" />
    <path d="M 84 130 Q 52 200 64 270" stroke="#ffffff" strokeOpacity={0.16} strokeWidth={10} strokeLinecap="round" fill="none" />
    <path d="M 66 104 Q 150 128 234 104" stroke="#5fe0d0" strokeWidth={12} strokeLinecap="round" fill="none" />
    <circle cx={150} cy={226} r={30} fill={COLORES.ambar} opacity={0.9} />
    <path d="M 150 206 L 156 220 L 171 220 L 159 229 L 164 244 L 150 235 L 136 244 L 141 229 L 129 220 L 144 220 Z" fill={COLORES.crema} />
  </g>
);

// Lista de direcciones: una tira de papel que sale de (x0, y0) y sube ondulando hasta `yTope`.
// Los renglones suben con el tiempo (la lista corre y no se termina).
export const Lista: React.FC<{x0: number; y0: number; yTope: number; frame: number}> = ({x0, y0, yTope, frame}) => {
  if (yTope >= y0 - 2) return null;
  const ancho = 116;
  const centro = (y: number) => x0 + 46 * Math.sin((y0 - y) / 170 + frame * 0.07) * Math.min(1, (y0 - y) / 220);
  const ys: number[] = [];
  for (let y = y0; y > yTope; y -= 16) ys.push(y);
  ys.push(yTope);
  const izq = ys.map((y) => `${(centro(y) - ancho / 2).toFixed(1)} ${y.toFixed(1)}`);
  const der = [...ys].reverse().map((y) => `${(centro(y) + ancho / 2).toFixed(1)} ${y.toFixed(1)}`);
  const desplazamiento = frame * 9;
  const renglones: React.ReactNode[] = [];
  const primero = Math.ceil((yTope - desplazamiento) / 22);
  for (let k = primero; k * 22 + desplazamiento < y0 - 10; k++) {
    const y = k * 22 + desplazamiento;
    const largo = 40 + 50 * random(`renglon-${k}`);
    const cx = centro(y);
    renglones.push(<line key={`r-${k}`} x1={cx - ancho / 2 + 14} y1={y} x2={cx - ancho / 2 + 14 + largo} y2={y} stroke="#2b3160" strokeOpacity={0.55} strokeWidth={5} strokeLinecap="round" />);
  }
  // Arriba la tira se desvanece en el cielo, así no tapa el rótulo de la serie.
  return (
    <g>
      <defs>
        <linearGradient id="lista-desvanece" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="150" y2="330">
          <stop offset="0" stopColor="#ffffff" stopOpacity={0} />
          <stop offset="1" stopColor="#ffffff" stopOpacity={1} />
        </linearGradient>
        <mask id="lista-mascara" maskUnits="userSpaceOnUse" x="0" y="-200" width="1080" height="2200">
          <rect x={0} y={-200} width={1080} height={2200} fill="url(#lista-desvanece)" />
        </mask>
      </defs>
      <g mask="url(#lista-mascara)">
        <path d={`M ${izq.join(' L ')} L ${der.join(' L ')} Z`} fill={COLORES.crema} />
        <path d={`M ${der.join(' L ')}`} stroke="#000000" strokeOpacity={0.1} strokeWidth={8} fill="none" />
        {renglones}
      </g>
    </g>
  );
};

// Sonda Parker de perfil, mirando a la derecha, centrada en (0, 0), ≈ 220 × 170: escudo térmico blanco
// adelante (su rasgo más reconocible), cuerpo oscuro, dos paneles solares y la antena atrás.
export const Sonda: React.FC = () => (
  <g>
    <rect x={-72} y={-80} width={34} height={48} rx={4} fill="#3159b8" transform="rotate(-18 -55 -32)" />
    <rect x={-72} y={32} width={34} height={48} rx={4} fill="#3159b8" transform="rotate(18 -55 32)" />
    <line x1={-55} y1={-30} x2={-55} y2={-4} stroke="#9aa3c7" strokeWidth={5} />
    <line x1={-55} y1={30} x2={-55} y2={4} stroke="#9aa3c7" strokeWidth={5} />
    <circle cx={-92} cy={0} r={16} fill="#c9c9d6" />
    <rect x={-84} y={-30} width={100} height={60} rx={6} fill="#4a4f6e" />
    <rect x={-84} y={-30} width={100} height={14} rx={6} fill="#ffffff" opacity={0.12} />
    <line x1={16} y1={0} x2={40} y2={0} stroke="#9aa3c7" strokeWidth={8} />
    <rect x={40} y={-84} width={22} height={168} rx={11} fill="#f2efe6" />
    <rect x={56} y={-84} width={6} height={168} rx={3} fill="#c9c2b0" />
  </g>
);

// Cuadrícula de 100 × 97 casitas (9.700): `encendidas` de 0 a 9.700, fila por fila.
// Para no dibujar miles de figuras, usa dos patrones (casita apagada y encendida) y un recorte.
export const CuadriculaCasas: React.FC<{x: number; y: number; celda: number; encendidas: number; id: string}> = ({x, y, celda, encendidas, id}) => {
  const columnas = 100;
  const filas = 97;
  const llenas = Math.floor(encendidas / columnas);
  const resto = encendidas - llenas * columnas;
  const casita = (color: string) => (
    <>
      <path d={`M ${celda * 0.1} ${celda * 0.5} L ${celda * 0.5} ${celda * 0.12} L ${celda * 0.9} ${celda * 0.5} Z`} fill={color} />
      <rect x={celda * 0.2} y={celda * 0.48} width={celda * 0.6} height={celda * 0.42} fill={color} />
    </>
  );
  return (
    <g>
      <defs>
        <pattern id={`apagada-${id}`} x={x} y={y} width={celda} height={celda} patternUnits="userSpaceOnUse">
          {casita('#2b3160')}
        </pattern>
        <pattern id={`encendida-${id}`} x={x} y={y} width={celda} height={celda} patternUnits="userSpaceOnUse">
          {casita(COLORES.ambar)}
        </pattern>
        <clipPath id={`recorte-${id}`}>
          <rect x={x} y={y} width={columnas * celda} height={llenas * celda} />
          <rect x={x} y={y + llenas * celda} width={resto * celda} height={celda} />
        </clipPath>
      </defs>
      <rect x={x} y={y} width={columnas * celda} height={filas * celda} fill={`url(#apagada-${id})`} />
      <rect x={x} y={y} width={columnas * celda} height={filas * celda} fill={`url(#encendida-${id})`} clipPath={`url(#recorte-${id})`} />
    </g>
  );
};

// Franja de husos horarios: 26 casilleros, de UTC+14 (izquierda) a UTC−11 (derecha). `horas` (0 a 33) mueve
// la noche: cada huso está de noche 8 horas, de 22 a 6, empezando una hora después que el de su izquierda.
export const HUSOS = 26;
export const Franja: React.FC<{x: number; y: number; ancho: number; alto: number; horas: number}> = ({x, y, ancho, alto, horas}) => {
  const celda = ancho / HUSOS;
  const desde = Math.max(0, horas - 7.5);
  const hasta = Math.min(HUSOS, horas + 0.5);
  return (
    <g>
      {new Array(HUSOS).fill(0).map((_, k) => (
        <rect key={`huso-${k}`} x={x + k * celda + 2} y={y} width={celda - 4} height={alto} rx={6} fill={k % 2 ? '#2b3160' : '#343b72'} />
      ))}
      {hasta > desde ? <rect x={x + desde * celda} y={y - 6} width={(hasta - desde) * celda} height={alto + 12} rx={10} fill="#0b0d17" stroke="#a796ff" strokeWidth={4} /> : null}
      {hasta > desde
        ? new Array(HUSOS).fill(0).map((_, k) =>
            k + 0.5 > desde && k + 0.5 < hasta ? (
              <g key={`estrella-${k}`}>
                <circle cx={x + (k + 0.5) * celda} cy={y + alto * 0.35} r={3} fill={COLORES.crema} opacity={0.8} />
                <circle cx={x + (k + 0.5) * celda} cy={y + alto * 0.72} r={celda * 0.18} fill={COLORES.ambar} opacity={0.9} />
              </g>
            ) : null,
          )
        : null}
    </g>
  );
};
