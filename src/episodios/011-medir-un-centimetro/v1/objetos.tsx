import type React from 'react';
import {random} from 'remotion';

// Dibujos propios del Short 011 (la hoja, la gota, la regla de 1 cm, el edificio, la miga, el ratón y su ración, la
// persona y su montaña de comida, la mosca). Son grupos SVG: el Short los mete dentro de capas `Interactive.Svg` y
// les pasa todo lo que se mueve (nada lee el fotograma acá adentro).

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

// ---------- Jardín de fondo: luces desenfocadas y tallos de pasto gigantes ----------
export const Jardin: React.FC<{fase: number}> = ({fase}) => (
  <g>
    {new Array(16).fill(0).map((_, i) => {
      const x = random(`jx-${i}`) * 1080;
      const y = 300 + random(`jy-${i}`) * 700;
      const r = 40 + random(`jr-${i}`) * 90;
      const color = i % 3 === 0 ? COLORES.ambar : i % 3 === 1 ? COLORES.aguaClara : '#ffb37a';
      const brillo = 0.1 + 0.07 * Math.sin(fase * (1 + (i % 4)) + i);
      return <circle key={`luz-${i}`} cx={x} cy={y} r={r} fill={color} opacity={brillo} />;
    })}
    {[
      {x: 40, ancho: 90, alto: 980, giro: -6, color: '#1f4a3a'},
      {x: 210, ancho: 60, alto: 760, giro: 5, color: '#24563f'},
      {x: 900, ancho: 110, alto: 1060, giro: 7, color: '#1f4a3a'},
      {x: 1020, ancho: 70, alto: 820, giro: -4, color: '#24563f'},
      {x: 640, ancho: 50, alto: 640, giro: -3, color: '#2a6148'},
    ].map((t, i) => (
      <path
        key={`tallo-${i}`}
        d={`M ${t.x - t.ancho / 2} 1120 Q ${t.x - t.ancho / 3} ${1120 - t.alto * 0.6} ${t.x + 30 * Math.sin(fase * 2 + i)} ${1120 - t.alto} Q ${t.x + t.ancho / 3} ${1120 - t.alto * 0.6} ${t.x + t.ancho / 2} 1120 Z`}
        fill={t.color}
        transform={`rotate(${t.giro} ${t.x} 1120)`}
      />
    ))}
  </g>
);

// ---------- La hoja enorme donde está parado Ajo (la superficie arranca en y = 1060) ----------
export const Hoja: React.FC = () => (
  <g>
    <path d="M -60 1100 Q 300 1030 700 1050 Q 1000 1060 1160 1120 L 1160 1960 L -60 1960 Z" fill="#3f9e5a" />
    <path d="M -60 1100 Q 300 1030 700 1050 Q 1000 1060 1160 1120" stroke="#7fd08f" strokeWidth={10} fill="none" />
    <path d="M 540 1960 Q 560 1500 600 1052" stroke="#6cc47f" strokeWidth={22} fill="none" opacity={0.7} />
    {[
      [560, 1700, 120, 1460],
      [560, 1700, 1000, 1430],
      [575, 1420, 160, 1220],
      [575, 1420, 960, 1210],
      [590, 1200, 260, 1110],
      [590, 1200, 880, 1110],
    ].map(([x1, y1, x2, y2]) => (
      <path key={`vena-${x2}-${y2}`} d={`M ${x1} ${y1} Q ${(x1 + x2) / 2} ${y2 + 40} ${x2} ${y2}`} stroke="#6cc47f" strokeWidth={9} fill="none" opacity={0.55} />
    ))}
  </g>
);

// ---------- La gota: un domo de agua apoyado en la hoja ----------
// `temblor` deforma un poco el domo; `piel` resalta el borde como una tela tensa (tensión superficial).
export const Gota: React.FC<{cx: number; base: number; rx: number; alto: number; temblor: number; piel: number; brillo: number}> = ({cx, base, rx, alto, temblor, piel, brillo}) => {
  const a = alto * (1 + 0.04 * temblor);
  const w = rx * (1 - 0.025 * temblor);
  const d = `M ${cx - w} ${base} C ${cx - w - 24} ${base - a * 0.6} ${cx - w * 0.55} ${base - a} ${cx} ${base - a} C ${cx + w * 0.55} ${base - a} ${cx + w + 24} ${base - a * 0.6} ${cx + w} ${base} Q ${cx} ${base + 22} ${cx - w} ${base} Z`;
  return (
    <g>
      <ellipse cx={cx} cy={base + 10} rx={w * 0.95} ry={20} fill="#1f4a3a" opacity={0.35} />
      <path d={d} fill={COLORES.aguaClara} opacity={0.42} />
      <path d={d} fill="none" stroke="#d9fbff" strokeWidth={6 + 8 * piel} opacity={0.75 + 0.25 * piel} />
      {piel > 0.01 ? <path d={d} fill="none" stroke={COLORES.aguaClara} strokeWidth={22} opacity={0.35 * piel} /> : null}
      <path d={`M ${cx - w * 0.55} ${base - a * 0.62} Q ${cx - w * 0.4} ${base - a * 0.9} ${cx - w * 0.05} ${base - a * 0.95}`} stroke="#ffffff" strokeWidth={16} strokeLinecap="round" fill="none" opacity={0.8} />
      <circle cx={cx + w * 0.42} cy={base - a * 0.7} r={12} fill="#ffffff" opacity={0.5 + 0.4 * brillo} />
      <circle cx={cx + w * 0.42} cy={base - a * 0.7} r={34} fill="#ffffff" opacity={0.15 * brillo} />
    </g>
  );
};

// ---------- Regla vertical parada en la hoja: `cm` px por centímetro, con milímetros ----------
export const ReglaCm: React.FC<{x: number; base: number; cm: number}> = ({x, base, cm}) => (
  <g>
    <rect x={x - 30} y={base - cm - 60} width={60} height={cm + 60} rx={8} fill="#e9c46a" stroke="#b08a2e" strokeWidth={4} />
    {new Array(11).fill(0).map((_, i) => (
      <line key={`mm-${i}`} x1={x + 30} y1={base - (cm * i) / 10} x2={x + 30 - (i % 10 === 0 ? 34 : i % 5 === 0 ? 24 : 14)} y2={base - (cm * i) / 10} stroke="#5a4210" strokeWidth={4} />
    ))}
  </g>
);

// ---------- Fachada de un edificio con ventanas; `subida` corre las ventanas hacia arriba (parece que algo cae) ----------
export const Edificio: React.FC<{x: number; y: number; ancho: number; alto: number; subida: number; id: string}> = ({x, y, ancho, alto, subida, id}) => {
  const filas = Math.ceil(alto / 150) + 2;
  const desfase = ((subida % 150) + 150) % 150;
  return (
    <g>
      <defs>
        <clipPath id={`fachada-${id}`}>
          <rect x={x} y={y} width={ancho} height={alto} />
        </clipPath>
      </defs>
      <rect x={x} y={y} width={ancho} height={alto} fill="#33407a" />
      <g clipPath={`url(#fachada-${id})`}>
        {new Array(filas).fill(0).map((_, fila) =>
          new Array(Math.floor(ancho / 130)).fill(0).map((__, col) => {
            const encendida = random(`ventana-${id}-${col}-${fila + Math.floor(subida / 150)}`) > 0.45;
            return <rect key={`v-${fila}-${col}`} x={x + 30 + col * 130} y={y - 150 + fila * 150 - desfase + 40} width={74} height={90} rx={6} fill={encendida ? COLORES.ambar : '#1d2240'} opacity={encendida ? 0.85 : 1} />;
          }),
        )}
      </g>
    </g>
  );
};

// Flecha de aire que empuja hacia arriba (frena la caída).
export const FlechaAire: React.FC<{largo: number}> = ({largo}) => (
  <g stroke={COLORES.crema} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.8}>
    <path d={`M 0 0 Q 10 ${-largo / 2} 0 ${-largo}`} />
    <path d={`M -14 ${-largo + 16} L 0 ${-largo} L 14 ${-largo + 16}`} />
  </g>
);

// ---------- Miga de pan (centro en 0, 0); `queda` de 1 a 0 a medida que Ajo se la come ----------
export const Miga: React.FC<{queda: number}> = ({queda}) =>
  queda > 0.01 ? (
    <g transform={`scale(${Math.sqrt(queda)})`}>
      <path d="M -90 -40 Q -70 -96 -6 -92 Q 60 -104 92 -50 Q 112 10 80 60 Q 20 96 -50 80 Q -104 56 -98 0 Z" fill="#d9a35c" stroke="#a8744a" strokeWidth={6} />
      <path d="M -66 -26 Q -50 -70 -4 -66 Q 50 -76 70 -36 Q 84 10 58 42 Q 14 66 -36 56 Q -76 38 -70 0 Z" fill="#f3e2b6" />
      {[
        [-30, -30, 9],
        [20, -40, 7],
        [30, 10, 10],
        [-20, 24, 8],
        [-50, -4, 5],
      ].map(([x, y, r]) => (
        <circle key={`hueco-${x}-${y}`} cx={x} cy={y} r={r} fill="#e3c98f" />
      ))}
    </g>
  ) : null;

// ---------- Ratón visto de costado (mira a la derecha; las patas apoyan en y = 0) ----------
export const Raton: React.FC<{mordida: number}> = ({mordida}) => (
  <g>
    <path d="M -120 -40 Q -220 -30 -250 -110 Q -262 -150 -236 -168" stroke="#c98d9a" strokeWidth={10} strokeLinecap="round" fill="none" />
    <ellipse cx={-30} cy={-80} rx={120} ry={80} fill="#9aa3c7" />
    <ellipse cx={-10} cy={-50} rx={70} ry={42} fill="#c9cfe0" />
    <g transform={`rotate(${8 * mordida} 70 -100)`}>
      <ellipse cx={90} cy={-110} rx={70} ry={58} fill="#9aa3c7" />
      <circle cx={52} cy={-178} r={42} fill="#9aa3c7" />
      <circle cx={52} cy={-178} r={26} fill="#f6a5c0" />
      <circle cx={112} cy={-126} r={9} fill={COLORES.noche} />
      <circle cx={115} cy={-129} r={3} fill="#ffffff" />
      <circle cx={158} cy={-100} r={11} fill="#f6a5c0" />
      <path d="M 140 -96 L 196 -110 M 140 -92 L 198 -92 M 140 -88 L 194 -74" stroke="#5d6888" strokeWidth={3} strokeLinecap="round" />
    </g>
    {[-90, -40, 30, 70].map((x) => (
      <ellipse key={`pata-${x}`} cx={x} cy={-6} rx={18} ry={8} fill="#f6a5c0" />
    ))}
  </g>
);

// Montoncito de semillas (la ración del día del ratón). Base en y = 0.
export const Semillas: React.FC<{cantidad: number}> = ({cantidad}) => (
  <g>
    {new Array(cantidad).fill(0).map((_, i) => {
      const fila = Math.floor(Math.sqrt(i * 2));
      const x = (random(`sx-${i}`) - 0.5) * (150 - fila * 22);
      const y = -8 - fila * 13 - random(`sy-${i}`) * 4;
      return <ellipse key={`semilla-${i}`} cx={x} cy={y} rx={10} ry={6} fill={i % 3 ? '#e9c46a' : '#c99a5b'} transform={`rotate(${random(`sr-${i}`) * 180} ${x} ${y})`} />;
    })}
  </g>
);

// ---------- Una persona (silueta simple, sin rasgos de nadie). Pies en y = 0, mide unos 560 ----------
export const Persona: React.FC = () => (
  <g fill={COLORES.violetaClaro}>
    <circle cx={0} cy={-500} r={62} />
    <rect x={-80} y={-420} width={160} height={250} rx={60} />
    <rect x={-128} y={-404} width={44} height={200} rx={22} transform="rotate(8 -106 -404)" />
    <rect x={84} y={-404} width={44} height={200} rx={22} transform="rotate(-8 106 -404)" />
    <rect x={-66} y={-200} width={56} height={200} rx={26} />
    <rect x={10} y={-200} width={56} height={200} rx={26} />
  </g>
);

// Montaña de comida (10 kg): panes, manzanas, zanahorias y quesos. Base en y = 0, centro en x = 0.
export const PilaComida: React.FC<{cuanta: number}> = ({cuanta}) => {
  const piezas: {x: number; y: number; tipo: number; i: number}[] = [];
  for (let fila = 0; fila < 7; fila++) {
    const n = 8 - fila;
    for (let k = 0; k < n; k++) {
      const i = piezas.length;
      piezas.push({x: (k - (n - 1) / 2) * 62 + (random(`px-${i}`) - 0.5) * 14, y: -34 - fila * 46, tipo: (k + fila) % 4, i});
    }
  }
  return (
    <g>
      {piezas
        .filter((p) => p.i < Math.round(piezas.length * cuanta))
        .map((p) => {
          return (
            <g key={`comida-${p.i}`} transform={`translate(${p.x} ${p.y}) rotate(${(random(`pr-${p.i}`) - 0.5) * 40})`}>
              {p.tipo === 0 ? <ellipse rx={40} ry={24} fill="#d9a35c" stroke="#a8744a" strokeWidth={4} /> : null}
              {p.tipo === 1 ? (
                <g>
                  <circle r={26} fill={COLORES.coral} />
                  <path d="M 0 -24 Q 10 -38 22 -34" stroke="#45b07a" strokeWidth={6} fill="none" strokeLinecap="round" />
                </g>
              ) : null}
              {p.tipo === 2 ? <path d="M -38 -12 L 40 0 L -38 12 Z" fill="#f28c38" stroke="#c96a1f" strokeWidth={4} strokeLinejoin="round" /> : null}
              {p.tipo === 3 ? <path d="M -34 18 L 34 18 L 0 -26 Z" fill={COLORES.ambar} stroke="#c99a1f" strokeWidth={4} strokeLinejoin="round" /> : null}
            </g>
          );
        })}
    </g>
  );
};

// ---------- Mosca atrapada (centro en 0, 0); `patas` mueve las patas ----------
export const Mosca: React.FC<{patas: number}> = ({patas}) => (
  <g>
    <ellipse cx={-14} cy={-18} rx={22} ry={12} fill="#d9fbff" opacity={0.7} transform="rotate(-30 -14 -18)" />
    <ellipse cx={14} cy={-18} rx={22} ry={12} fill="#d9fbff" opacity={0.7} transform="rotate(30 14 -18)" />
    <ellipse cx={0} cy={4} rx={16} ry={22} fill="#2b3160" />
    <circle cx={0} cy={-20} r={13} fill="#2b3160" />
    <circle cx={-7} cy={-23} r={6} fill={COLORES.coral} />
    <circle cx={7} cy={-23} r={6} fill={COLORES.coral} />
    {[-1, 1].flatMap((lado) =>
      [0, 1, 2].map((k) => (
        <line key={`pata-${lado}-${k}`} x1={lado * 10} y1={-2 + k * 9} x2={lado * (28 + 4 * Math.sin(patas + k))} y2={-8 + k * 12 + 4 * Math.cos(patas * 1.3 + k)} stroke="#2b3160" strokeWidth={3} strokeLinecap="round" />
      )),
    )}
  </g>
);
