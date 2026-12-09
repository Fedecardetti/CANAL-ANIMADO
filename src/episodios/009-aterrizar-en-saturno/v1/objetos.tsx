import type React from 'react';
import {random} from 'remotion';

// Dibujos propios del Short 009 (nubes de Saturno, la nave de Ajo, la balanza de las 95 Tierras, el corte del
// planeta con la lluvia de diamantes, la Tierra y Saturno a escala). Son grupos SVG: el Short los mete dentro de
// capas `Interactive.Svg` y les pasa todo lo que se mueve (nada lee el fotograma acá adentro).

export const COLORES = {
  noche: '#0b0d17',
  indigo: '#2b3160',
  ambar: '#f4c430',
  turquesa: '#2a9d8f',
  coral: '#e63946',
  violeta: '#7b61ff',
  crema: '#fff4d2',
  aguaClara: '#5fe0d0',
  violetaClaro: '#a796ff',
};

// ---------- Nubes de Saturno: franjas onduladas, cada una con su viento ----------
const FRANJAS = [
  {alto: 0, color: '#f3e2b6'},
  {alto: 90, color: '#e9cf8f'},
  {alto: 120, color: '#f0d9a3'},
  {alto: 100, color: '#dcb46e'},
  {alto: 150, color: '#e6c793'},
  {alto: 120, color: '#c99a5b'},
  {alto: 170, color: '#d8b27a'},
  {alto: 130, color: '#b98552'},
  {alto: 190, color: '#a8744a'},
  {alto: 150, color: '#94623f'},
  {alto: 210, color: '#7d5136'},
  {alto: 180, color: '#66412d'},
  {alto: 240, color: '#523426'},
  {alto: 260, color: '#3f281e'},
];
export const PERIODO_NUBES = 360;
// Vueltas (de un período) que da cada franja en todo el Short: números enteros, así el loop empalma.
export const VUELTAS_NUBES = [5, -4, 6, -3, 7, -5, 4, -6, 5, -4, 6, -3, 4, -5];

const borde = (y: number, amplitud: number, desplazamiento: number, semilla: number) => {
  const puntos: string[] = [];
  for (let x = -20; x <= 1100; x += 20) {
    const u = ((x + desplazamiento) / PERIODO_NUBES) * 2 * Math.PI;
    const yy = y + amplitud * Math.sin(u + semilla) + amplitud * 0.45 * Math.sin(2 * u + semilla * 1.7);
    puntos.push(`${x} ${yy.toFixed(1)}`);
  }
  return puntos.join(' L ');
};

// `y0`: dónde empieza la capa de nubes en pantalla. `desplazamientos`: cuánto corrió cada franja (px).
export const Nubes: React.FC<{y0: number; desplazamientos: number[]}> = ({y0, desplazamientos}) => {
  let y = y0;
  return (
    <g>
      {FRANJAS.map((f, i) => {
        y += f.alto;
        if (y > 2000 || y + (FRANJAS[i + 1]?.alto ?? 400) < -200) return null;
        const d = `M -20 2100 L ${borde(y, i === 0 ? 26 : 14 + (i % 3) * 6, desplazamientos[i], i * 1.3)} L 1100 2100 Z`;
        return (
          <g key={`franja-${i}`}>
            <path d={d} fill={f.color} />
            <path d={`M ${borde(y + 18 + (i % 2) * 10, 8, desplazamientos[i], i * 2.1)}`} stroke="#ffffff" strokeOpacity={0.12} strokeWidth={6} fill="none" />
          </g>
        );
      })}
    </g>
  );
};

// ---------- Anillos de Saturno vistos desde arriba de las nubes: un arco enorme en el cielo ----------
export const AnillosEnElCielo: React.FC = () => (
  <g transform="rotate(-8 540 420)">
    <ellipse cx={540} cy={1500} rx={1500} ry={1180} fill="none" stroke={COLORES.crema} strokeOpacity={0.28} strokeWidth={60} />
    <ellipse cx={540} cy={1500} rx={1440} ry={1120} fill="none" stroke="#e8d6a8" strokeOpacity={0.2} strokeWidth={28} />
    <ellipse cx={540} cy={1500} rx={1395} ry={1078} fill="none" stroke={COLORES.ambar} strokeOpacity={0.14} strokeWidth={14} />
  </g>
);

// Estrellas que titilan en loop: cada una da un número entero de vueltas en todo el Short (`fase` de 0 a 2π·1).
export const EstrellasBucle: React.FC<{cantidad: number; semilla: number; fase: number; alto: number}> = ({cantidad, semilla, fase, alto}) => (
  <g>
    {new Array(cantidad).fill(0).map((_, i) => {
      const x = random(`ex-${semilla}-${i}`) * 1080;
      const y = random(`ey-${semilla}-${i}`) * alto;
      const r = 0.9 + random(`er-${semilla}-${i}`) * 2.2;
      const vueltas = 8 + Math.floor(random(`ev-${semilla}-${i}`) * 14);
      const brillo = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(fase * vueltas + random(`ef-${semilla}-${i}`) * 6.28));
      return <circle key={`estrella-${i}`} cx={x} cy={y} r={r} fill={COLORES.crema} opacity={brillo} />;
    })}
  </g>
);

// ---------- Viento: rayas con punta de flecha que cruzan de izquierda a derecha ----------
export const Viento: React.FC<{recorrido: number; opacidad: number}> = ({recorrido, opacidad}) => (
  <g opacity={opacidad}>
    {new Array(12).fill(0).map((_, i) => {
      const largo = 140 + ((i * 83) % 160);
      const y = 480 + ((i * 271) % 780);
      const vuelta = 1080 + largo + 300;
      const x = ((recorrido * (1 + (i % 3) * 0.35) + i * 317) % vuelta) - largo - 150;
      return (
        <g key={`viento-${i}`}>
          <path d={`M ${x} ${y} Q ${x + largo / 2} ${y - 18} ${x + largo} ${y}`} stroke={COLORES.crema} strokeOpacity={0.55} strokeWidth={8} strokeLinecap="round" fill="none" />
          <path d={`M ${x + largo - 22} ${y - 16} L ${x + largo + 4} ${y} L ${x + largo - 24} ${y + 12}`} stroke={COLORES.crema} strokeOpacity={0.55} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      );
    })}
  </g>
);

// ---------- La nave de Ajo (coordenadas locales: el centro del casco en 0, 0) ----------
// Se dibuja en dos partes para que Ajo quede adentro: `NaveAtras` (patas y antena) antes de Ajo y `NaveAdelante`
// (casco y cúpula de vidrio) después. `patas`: 1 = bajadas; más de 1 = estiradas, buscando el suelo.
export const NaveAtras: React.FC<{patas: number; luz: boolean; alarma: number; paraguas: number}> = ({patas, luz, alarma, paraguas}) => {
  const pata = (x0: number, y0: number, x1: number) => {
    const y1 = y0 + 70 * patas;
    return (
      <g key={`pata-${x0}`}>
        <path d={`M ${x0} ${y0} L ${x1} ${y1}`} stroke="#9aa3c7" strokeWidth={16} strokeLinecap="round" />
        <path d={`M ${x0} ${y0} L ${x1} ${y1}`} stroke="#c9cfe0" strokeWidth={8} strokeLinecap="round" />
        <ellipse cx={x1} cy={y1 + 8} rx={30} ry={10} fill="#c9cfe0" stroke={COLORES.indigo} strokeWidth={5} />
      </g>
    );
  };
  const abierto = Math.max(0, Math.min(1, paraguas));
  return (
    <g>
      {pata(-110, 60, -170)}
      {pata(110, 60, 170)}
      {pata(0, 80, 0)}
      {/* Antena */}
      <line x1={0} y1={-168} x2={0} y2={-212} stroke="#c9cfe0" strokeWidth={8} strokeLinecap="round" />
      <circle cx={0} cy={-218} r={12} fill={alarma > 0.5 ? COLORES.coral : luz ? COLORES.ambar : '#7a6420'} />
      {luz || alarma > 0.5 ? <circle cx={0} cy={-218} r={28} fill={alarma > 0.5 ? COLORES.coral : COLORES.ambar} opacity={0.3} /> : null}
      {/* Paraguas que sale de la antena */}
      {abierto > 0.01 ? (
        <g transform={`translate(0 -226) scale(${abierto} ${0.3 + 0.7 * abierto})`}>
          <line x1={0} y1={0} x2={0} y2={-120} stroke="#c9cfe0" strokeWidth={8} strokeLinecap="round" />
          <path d="M -230 -80 Q -230 -250 0 -262 Q 230 -250 230 -80 Q 192 -104 153 -80 Q 115 -104 77 -80 Q 38 -104 0 -80 Q -38 -104 -77 -80 Q -115 -104 -153 -80 Q -192 -104 -230 -80 Z" fill={COLORES.coral} />
          <path d="M 0 -262 Q -60 -200 -77 -80 M 0 -262 Q 60 -200 77 -80 M 0 -262 Q -170 -220 -230 -80 M 0 -262 Q 170 -220 230 -80" stroke={COLORES.crema} strokeOpacity={0.55} strokeWidth={6} fill="none" />
          <circle cx={0} cy={-266} r={10} fill={COLORES.crema} />
        </g>
      ) : null}
    </g>
  );
};

export const NaveAdelante: React.FC<{abolladura: number; alarma: number}> = ({abolladura, alarma}) => (
  <g>
    {alarma > 0 ? <ellipse cx={0} cy={30} rx={260} ry={150} fill={COLORES.coral} opacity={0.22 * alarma} /> : null}
    {/* Casco */}
    <ellipse cx={0} cy={44} rx={175} ry={64} fill={COLORES.indigo} stroke="#151937" strokeWidth={6} />
    <path d="M -168 30 Q 0 -10 168 30" stroke="#4a55a0" strokeWidth={14} strokeLinecap="round" fill="none" />
    {[-120, -60, 0, 60, 120].map((x, i) => (
      <circle key={`luz-${x}`} cx={x} cy={58} r={10} fill={i % 2 ? COLORES.aguaClara : COLORES.ambar} opacity={0.9} />
    ))}
    {/* Abolladura: se hunde un costado del casco y salen dos grietas */}
    {abolladura > 0.01 ? (
      <g opacity={Math.min(1, abolladura * 1.5)}>
        <path d={`M -170 24 Q ${-130 + 30 * abolladura} ${44} -150 ${84}`} stroke="#151937" strokeWidth={8} fill="#1f2550" />
        <path d="M -128 40 L -108 30 L -96 44" stroke={COLORES.crema} strokeOpacity={0.6} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M -132 66 L -112 74" stroke={COLORES.crema} strokeOpacity={0.6} strokeWidth={4} strokeLinecap="round" />
      </g>
    ) : null}
    {/* Cúpula de vidrio */}
    <circle cx={0} cy={-45} r={125} fill="#bfe6ff" opacity={0.16} />
    <circle cx={0} cy={-45} r={125} fill="none" stroke="#e8f4ff" strokeOpacity={0.85} strokeWidth={7} />
    <path d="M -86 -120 Q -60 -150 -20 -158" stroke="#ffffff" strokeOpacity={0.75} strokeWidth={9} strokeLinecap="round" fill="none" />
    <path d="M -100 -86 Q -104 -96 -98 -108" stroke="#ffffff" strokeOpacity={0.6} strokeWidth={7} strokeLinecap="round" fill="none" />
  </g>
);

// ---------- Balanza: Saturno de un lado y 95 Tierras chiquitas del otro, parejas ----------
export const BalanzaTierras: React.FC<{tierras: number}> = ({tierras}) => {
  const pila: {x: number; y: number}[] = [];
  let fila = 0;
  while (pila.length < 95) {
    const enFila = 14 - fila;
    for (let k = 0; k < enFila && pila.length < 95; k++) pila.push({x: (k - (enFila - 1) / 2) * 15, y: -fila * 13});
    fila++;
  }
  return (
    <g>
      <path d="M -30 150 L 0 88 L 30 150 Z" fill={COLORES.violeta} />
      <rect x={-300} y={80} width={600} height={14} rx={7} fill={COLORES.crema} />
      {/* Saturno sobre el brazo izquierdo */}
      <circle cx={-200} cy={26} r={52} fill="#d9a35c" />
      <path d="M -248 14 Q -200 4 -152 14 L -152 26 Q -200 16 -248 26 Z" fill="#a8744a" opacity={0.6} />
      <ellipse cx={-200} cy={30} rx={92} ry={18} fill="none" stroke="#e8d6a8" strokeWidth={9} transform="rotate(-12 -200 30)" />
      {/* Pila de Tierras */}
      {pila.slice(0, Math.round(tierras)).map((p, i) => (
        <g key={`t-${i}`} transform={`translate(${185 + p.x} ${72 + p.y})`}>
          <circle r={6.5} fill="#3159b8" />
          <circle r={3} cx={-1.5} cy={-1} fill="#45b07a" />
        </g>
      ))}
    </g>
  );
};

// ---------- Burbuja con un símbolo químico ----------
export const Burbuja: React.FC<{simbolo: string; color: string}> = ({simbolo, color}) => (
  <g>
    <circle r={92} fill={color} opacity={0.25} />
    <circle r={92} fill="none" stroke={color} strokeWidth={8} />
    <path d="M -54 -44 Q -40 -64 -14 -70" stroke="#ffffff" strokeOpacity={0.7} strokeWidth={9} strokeLinecap="round" fill="none" />
    <text y={30} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={96} fill={COLORES.crema}>
      {simbolo}
    </text>
  </g>
);

// ---------- Indicador vertical (presión o temperatura): `nivel` de 0 a 1 ----------
export const Indicador: React.FC<{nivel: number; color: string}> = ({nivel, color}) => (
  <g>
    <rect x={-26} y={0} width={52} height={300} rx={26} fill="#151937" stroke={COLORES.crema} strokeWidth={6} />
    <rect x={-16} y={10 + 280 * (1 - nivel)} width={32} height={280 * nivel} rx={16} fill={color} />
    <circle cx={0} cy={330} r={40} fill={color} stroke={COLORES.crema} strokeWidth={6} />
  </g>
);

// ---------- Corte de Saturno: un cuarto abierto con sus capas (esquema, no a escala exacta) ----------
// Centro en (0, 0), radio R. La cuña abierta es el cuarto de arriba a la derecha.
export const CAPAS = [
  {r: 1, color: '#f3e2b6', nombre: 'nubes'},
  {r: 0.95, color: '#d9a35c', nombre: 'hidrógeno gaseoso'},
  {r: 0.78, color: '#a66a3f', nombre: 'hidrógeno líquido'},
  {r: 0.5, color: '#5c4a8a', nombre: 'hidrógeno metálico'},
  {r: 0.22, color: COLORES.coral, nombre: 'núcleo de roca y metal'},
];
const cuna = (r: number) => `M 0 0 L 0 ${-r} A ${r} ${r} 0 0 1 ${r} 0 Z`;

export const CorteSaturno: React.FC<{R: number; id: string}> = ({R, id}) => (
  <g>
    <defs>
      <clipPath id={`disco-${id}`}>
        <circle r={R} />
      </clipPath>
      <radialGradient id={`sombra-${id}`} cx="35%" cy="32%" r="80%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity={0.22} />
        <stop offset="55%" stopColor="#ffffff" stopOpacity={0} />
        <stop offset="100%" stopColor={COLORES.noche} stopOpacity={0.55} />
      </radialGradient>
    </defs>
    <circle r={R} fill="#d9a35c" />
    <g clipPath={`url(#disco-${id})`}>
      {[-0.7, -0.45, -0.15, 0.2, 0.5, 0.75].map((y, i) => (
        <rect key={`b-${y}`} x={-R} y={y * R} width={2 * R} height={R * (0.08 + (i % 3) * 0.04)} fill={i % 2 ? '#c99a5b' : '#f0d9a3'} opacity={0.8} />
      ))}
      <circle r={R} fill={`url(#sombra-${id})`} />
    </g>
    {CAPAS.map((c) => (
      <path key={c.nombre} d={cuna(R * c.r)} fill={c.color} />
    ))}
    <path d={`M 0 ${-R} L 0 0 L ${R} 0`} stroke={COLORES.noche} strokeOpacity={0.35} strokeWidth={4} fill="none" />
  </g>
);

// Etiquetas de las capas: una raya desde la mitad de cada capa (a 35° sobre la horizontal) hasta su nombre.
export const EtiquetasCapas: React.FC<{R: number; xTexto: number; aparecen: number[]}> = ({R, xTexto, aparecen}) => {
  const angulo = (-35 * Math.PI) / 180;
  return (
    <g>
      {CAPAS.map((c, i) => {
        const siguiente = CAPAS[i + 1]?.r ?? 0;
        const rm = (R * (c.r + siguiente)) / 2;
        const px = rm * Math.cos(angulo);
        const py = rm * Math.sin(angulo);
        const ty = -R * 0.92 + i * R * 0.36;
        return (
          <g key={c.nombre} opacity={aparecen[i]}>
            <circle cx={px} cy={py} r={7} fill={COLORES.crema} />
            <path d={`M ${px} ${py} L ${xTexto - 14} ${ty - 10}`} stroke={COLORES.crema} strokeWidth={4} strokeOpacity={0.8} fill="none" />
            <text x={xTexto} y={ty} fontFamily="Nunito" fontWeight={800} fontSize={38} fill={COLORES.crema}>
              <tspan x={xTexto}>{c.nombre.split(' ')[0]}</tspan>
              <tspan x={xTexto} dy={42} fill="#f3e2b6">
                {c.nombre.split(' ').slice(1).join(' ')}
              </tspan>
            </text>
          </g>
        );
      })}
    </g>
  );
};

// Lluvia de diamantes dentro de la cuña: cada partícula cae hacia el centro. Arriba es hollín (puntito negro);
// cuando pasa de 0,72 R se vuelve un diamante que brilla; más abajo de 0,4 R se apaga (ahí se derretiría).
export const LluviaDiamantes: React.FC<{R: number; t: number; cantidad: number}> = ({R, t, cantidad}) => (
  <g>
    {new Array(cantidad).fill(0).map((_, i) => {
      const angulo = ((-84 + random(`la-${i}`) * 78) * Math.PI) / 180;
      const periodo = 70 + random(`lp-${i}`) * 40;
      const espera = random(`lo-${i}`) * periodo;
      if (t < espera) return null;
      const u = ((t - espera) % periodo) / periodo;
      const r = R * (0.96 - 0.62 * u);
      const x = r * Math.cos(angulo);
      const y = r * Math.sin(angulo);
      const diamante = r < R * 0.72;
      const apagado = Math.max(0, Math.min(1, (r - R * 0.34) / (R * 0.08)));
      if (!diamante) return <circle key={`p-${i}`} cx={x} cy={y} r={6} fill="#1a1208" opacity={0.9} />;
      const lado = 13;
      return (
        <g key={`p-${i}`} transform={`translate(${x} ${y})`} opacity={apagado}>
          <path d={`M 0 ${-lado} L ${lado * 0.75} 0 L 0 ${lado} L ${-lado * 0.75} 0 Z`} fill="#e8fbff" stroke="#9fe8ff" strokeWidth={3} />
          <path d={`M ${-lado * 0.75} 0 L ${lado * 0.75} 0`} stroke="#9fe8ff" strokeWidth={2} />
          {(i + Math.floor(t / 6)) % 4 === 0 ? <circle r={lado * 1.6} fill="#ffffff" opacity={0.25} /> : null}
        </g>
      );
    })}
  </g>
);

// Rayo en zigzag (coordenadas locales: arranca en 0, 0 y baja).
export const Rayo: React.FC<{intensidad: number}> = ({intensidad}) =>
  intensidad > 0.01 ? (
    <g opacity={intensidad}>
      <circle cx={10} cy={40} r={70} fill={COLORES.ambar} opacity={0.3} />
      <path d="M 0 0 L 26 38 L 8 44 L 34 90 L 14 94 L 40 140" stroke="#fff7c2" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" fill="none" />
    </g>
  ) : null;

// Diamante de dibujo animado (para el chiste del paraguas).
export const DiamanteDibujo: React.FC<{lado: number}> = ({lado}) => (
  <g>
    <path d={`M ${-lado} ${-lado * 0.35} L ${-lado * 0.5} ${-lado} L ${lado * 0.5} ${-lado} L ${lado} ${-lado * 0.35} L 0 ${lado} Z`} fill="#e8fbff" stroke="#5fc9e8" strokeWidth={4} strokeLinejoin="round" />
    <path d={`M ${-lado} ${-lado * 0.35} L ${lado} ${-lado * 0.35} M ${-lado * 0.5} ${-lado} L ${-lado * 0.2} ${-lado * 0.35} L 0 ${lado} L ${lado * 0.2} ${-lado * 0.35} L ${lado * 0.5} ${-lado}`} stroke="#5fc9e8" strokeWidth={3} fill="none" strokeLinejoin="round" />
  </g>
);

// ---------- La Tierra y Saturno a escala, con la distancia de la superficie al centro ----------
export const TierraYSaturno: React.FC<{radioSaturno: number; flechas: number; xSaturno: number; xTierra: number; y: number; id: string}> = ({radioSaturno, flechas, xSaturno, xTierra, y, id}) => {
  const rT = radioSaturno / 9.45;
  return (
    <g>
      <defs>
        <clipPath id={`saturno-${id}`}>
          <circle cx={xSaturno} cy={y} r={radioSaturno} />
        </clipPath>
      </defs>
      <circle cx={xSaturno} cy={y} r={radioSaturno} fill="#d9a35c" />
      <g clipPath={`url(#saturno-${id})`}>
        {[-0.6, -0.3, 0.05, 0.4, 0.7].map((k, i) => (
          <rect key={`bs-${k}`} x={xSaturno - radioSaturno} y={y + k * radioSaturno} width={2 * radioSaturno} height={radioSaturno * 0.09} fill={i % 2 ? '#c99a5b' : '#f0d9a3'} opacity={0.8} />
        ))}
      </g>
      <circle cx={xTierra} cy={y} r={rT} fill="#3159b8" />
      <circle cx={xTierra - rT * 0.25} cy={y - rT * 0.2} r={rT * 0.45} fill="#45b07a" />
      <g opacity={flechas}>
        <circle cx={xSaturno} cy={y} r={9} fill={COLORES.noche} />
        <line x1={xSaturno} y1={y} x2={xSaturno + radioSaturno - 14} y2={y} stroke={COLORES.noche} strokeWidth={9} strokeLinecap="round" />
        <path d={`M ${xSaturno + radioSaturno - 34} ${y - 16} L ${xSaturno + radioSaturno - 8} ${y} L ${xSaturno + radioSaturno - 34} ${y + 16}`} stroke={COLORES.noche} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </g>
  );
};
