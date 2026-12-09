import type React from 'react';
import {random} from 'remotion';

// Dibujos propios del Short 010 (la cabina-esfera, el vaso de espuma, el manómetro, la fosa con el Everest, el dedo
// con el auto, los anfípodos). Son grupos SVG: el Short los mete dentro de capas `Interactive.Svg` y les pasa todo lo
// que se mueve (nada lee el fotograma acá adentro).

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

// ---------- La cabina: una esfera de acero con una ventanilla redonda (centro en 0, 0) ----------
export const RADIO_CABINA = 210;
export const RADIO_VENTANA = 125;

// Parte de atrás: haces de luz de los faroles, cable, cuerpo de acero e interior que se ve por la ventanilla.
export const CabinaAtras: React.FC<{luces: number; id: string}> = ({luces, id}) => (
  <g>
    <defs>
      <radialGradient id={`acero-${id}`} cx="35%" cy="30%" r="75%">
        <stop offset="0%" stopColor="#c3cbe0" />
        <stop offset="60%" stopColor="#7d88a8" />
        <stop offset="100%" stopColor="#4a5274" />
      </radialGradient>
      <radialGradient id={`interior-${id}`} cx="50%" cy="40%" r="70%">
        <stop offset="0%" stopColor="#5a5f8f" />
        <stop offset="100%" stopColor="#1d2142" />
      </radialGradient>
      <linearGradient id={`haz-${id}`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stopColor="#fff2b8" stopOpacity={0.55} />
        <stop offset="100%" stopColor="#fff2b8" stopOpacity={0} />
      </linearGradient>
    </defs>
    {luces > 0.01 ? (
      <g opacity={luces}>
        <path d="M -150 150 L -330 620 L -20 620 Z" fill={`url(#haz-${id})`} />
        <path d="M 150 150 L 20 620 L 330 620 Z" fill={`url(#haz-${id})`} />
      </g>
    ) : null}
    <line x1={0} y1={-RADIO_CABINA - 26} x2={0} y2={-2000} stroke="#1a1d33" strokeWidth={10} />
    <rect x={-44} y={-RADIO_CABINA - 34} width={88} height={48} rx={12} fill="#5d6888" stroke="#2a3050" strokeWidth={6} />
    <circle cx={0} cy={-RADIO_CABINA - 38} r={14} fill="none" stroke="#2a3050" strokeWidth={8} />
    <circle r={RADIO_CABINA} fill={`url(#acero-${id})`} stroke="#2a3050" strokeWidth={6} />
    {new Array(16).fill(0).map((_, i) => {
      const a = (i / 16) * 2 * Math.PI;
      return <circle key={`perno-${i}`} cx={168 * Math.cos(a)} cy={168 * Math.sin(a)} r={7} fill="#3c4466" />;
    })}
    {/* Faroles */}
    {[-1, 1].map((lado) => (
      <g key={`farol-${lado}`} transform={`translate(${150 * lado} 150) rotate(${-30 * lado})`}>
        <rect x={-26} y={-18} width={52} height={36} rx={10} fill="#3c4466" stroke="#2a3050" strokeWidth={5} />
        <ellipse cx={0} cy={18} rx={20} ry={8} fill={luces > 0.3 ? '#fff2b8' : '#8a8f9f'} />
      </g>
    ))}
    <circle r={RADIO_VENTANA} fill={`url(#interior-${id})`} />
  </g>
);

// Parte de adelante: el aro grueso de la ventanilla, los reflejos del vidrio y, si `corte` > 0, una cuña de la pared
// cortada que deja ver su grosor (a escala con el radio: 13 cm de acero en una esfera de unos 2,2 m por dentro).
export const CabinaAdelante: React.FC<{corte: number}> = ({corte}) => {
  const R = RADIO_CABINA;
  const r = R - 26;
  const a0 = (-82 * Math.PI) / 180;
  const a1 = (-22 * Math.PI) / 180;
  const punto = (radio: number, a: number) => `${(radio * Math.cos(a)).toFixed(1)} ${(radio * Math.sin(a)).toFixed(1)}`;
  return (
    <g>
      <circle r={RADIO_VENTANA} fill="#bfe6ff" opacity={0.1} />
      <circle r={RADIO_VENTANA + 6} fill="none" stroke="#2a3050" strokeWidth={30} />
      <circle r={RADIO_VENTANA + 6} fill="none" stroke="#c9cfe0" strokeWidth={18} />
      <path d="M -88 -60 Q -70 -96 -30 -110" stroke="#ffffff" strokeOpacity={0.7} strokeWidth={10} strokeLinecap="round" fill="none" />
      <path d="M -100 -22 Q -104 -36 -98 -50" stroke="#ffffff" strokeOpacity={0.55} strokeWidth={8} strokeLinecap="round" fill="none" />
      {corte > 0.01 ? (
        <g opacity={corte}>
          <defs>
            <pattern id="rayado-acero" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width={14} height={14} fill="#9aa3c7" />
              <line x1={0} y1={0} x2={0} y2={14} stroke="#5d6888" strokeWidth={6} />
            </pattern>
          </defs>
          <path d={`M ${punto(R + 3, a0)} A ${R + 3} ${R + 3} 0 0 1 ${punto(R + 3, a1)} L ${punto(r, a1)} A ${r} ${r} 0 0 0 ${punto(r, a0)} Z`} fill="url(#rayado-acero)" stroke={COLORES.crema} strokeWidth={4} />
          <path d={`M ${punto(r, a0)} A ${r} ${r} 0 0 1 ${punto(r, a1)} L ${punto(RADIO_VENTANA + 22, a1)} A ${RADIO_VENTANA + 22} ${RADIO_VENTANA + 22} 0 0 0 ${punto(RADIO_VENTANA + 22, a0)} Z`} fill="#1d2142" />
        </g>
      ) : null}
    </g>
  );
};

// ---------- Vaso de espuma con carita, atado afuera. `encogido` 0 = normal, 1 = del tamaño de un dedal ----------
export const Vaso: React.FC<{encogido: number}> = ({encogido}) => {
  const e = Math.max(0, Math.min(1, encogido));
  return (
    <g transform={`scale(${1 - 0.68 * e})`}>
      <path d="M -36 0 L 36 0 L 27 92 L -27 92 Z" fill="#f7f3ea" stroke="#c9c2b0" strokeWidth={4} strokeLinejoin="round" />
      <rect x={-40} y={-8} width={80} height={14} rx={7} fill="#ffffff" stroke="#c9c2b0" strokeWidth={4} />
      {e > 0.3 ? (
        <g stroke="#b8ae96" strokeWidth={3} strokeLinecap="round" fill="none" opacity={Math.min(1, (e - 0.3) * 2)}>
          <path d="M -30 20 L -22 30 L -30 40" />
          <path d="M 28 52 L 20 62 L 27 74" />
          <path d="M -18 78 L -8 72 L 2 80" />
        </g>
      ) : null}
      {e < 0.5 ? (
        <g>
          <circle cx={-12} cy={38} r={4.5} fill="#2b3160" />
          <circle cx={12} cy={38} r={4.5} fill="#2b3160" />
          <path d="M -12 54 Q 0 64 12 54" stroke="#2b3160" strokeWidth={4} strokeLinecap="round" fill="none" />
        </g>
      ) : (
        <g stroke="#2b3160" strokeWidth={4} strokeLinecap="round" fill="none">
          <path d="M -17 33 L -8 38 L -17 43" />
          <path d="M 17 33 L 8 38 L 17 43" />
          <path d="M -13 58 Q -7 52 0 58 Q 7 64 13 58" />
        </g>
      )}
    </g>
  );
};

// ---------- Manómetro: aguja de −120° a +120° (`aguja` de 0 a 1) ----------
export const Manometro: React.FC<{aguja: number}> = ({aguja}) => {
  const a = ((-120 + 240 * aguja) * Math.PI) / 180;
  return (
    <g>
      <circle r={118} fill="#2a3050" />
      <circle r={104} fill={COLORES.crema} />
      {new Array(13).fill(0).map((_, i) => {
        const t = ((-120 + 20 * i - 90) * Math.PI) / 180;
        const largo = i % 3 === 0 ? 20 : 11;
        return <line key={`marca-${i}`} x1={88 * Math.cos(t)} y1={88 * Math.sin(t)} x2={(88 - largo) * Math.cos(t)} y2={(88 - largo) * Math.sin(t)} stroke={i > 9 ? COLORES.coral : COLORES.indigo} strokeWidth={6} strokeLinecap="round" />;
      })}
      <path d={`M ${-8 * Math.cos(a)} ${-8 * Math.sin(a)} L ${76 * Math.sin(a)} ${-76 * Math.cos(a)} L ${8 * Math.cos(a)} ${8 * Math.sin(a)} Z`} fill={COLORES.coral} />
      <circle r={13} fill={COLORES.indigo} />
    </g>
  );
};

// ---------- Corte de la fosa de las Marianas con el Everest adentro (coordenadas de pantalla) ----------
// Superficie del mar en y = 400; el fondo de la fosa (10.935 m) en y = 1240: 0,0768 px por metro.
export const MAR = {superficie: 400, fondo: 1240, metros: 10935};
export const yProfundidad = (m: number) => MAR.superficie + ((MAR.fondo - MAR.superficie) * m) / MAR.metros;

export const Fosa: React.FC<{everest: number}> = ({everest}) => {
  const cima = yProfundidad(10935 - 8849);
  const base = MAR.fondo;
  const alto = (base - cima) * everest;
  return (
    <g>
      <defs>
        <linearGradient id="mar-010" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={COLORES.turquesa} />
          <stop offset="12%" stopColor={COLORES.indigo} />
          <stop offset="40%" stopColor="#070912" />
          <stop offset="100%" stopColor="#020306" />
        </linearGradient>
      </defs>
      <rect x={0} y={MAR.superficie} width={1080} height={1520} fill="url(#mar-010)" />
      {/* Fondo del mar y la fosa */}
      <path
        d={`M -20 ${yProfundidad(5600)} L 160 ${yProfundidad(5500)} Q 250 ${yProfundidad(5700)} 300 ${yProfundidad(7000)} L 390 ${base} L 790 ${base} L 880 ${yProfundidad(7000)} Q 930 ${yProfundidad(5700)} 1000 ${yProfundidad(5500)} L 1100 ${yProfundidad(5600)} L 1100 1920 L -20 1920 Z`}
        fill="#3b2f4a"
      />
      <path d={`M -20 ${yProfundidad(5600)} L 160 ${yProfundidad(5500)} Q 250 ${yProfundidad(5700)} 300 ${yProfundidad(7000)} L 390 ${base} L 790 ${base} L 880 ${yProfundidad(7000)} Q 930 ${yProfundidad(5700)} 1000 ${yProfundidad(5500)} L 1100 ${yProfundidad(5600)}`} stroke="#5c4a8a" strokeWidth={8} fill="none" />
      {/* Superficie con olitas */}
      <path d={`M 0 ${MAR.superficie} ${new Array(28).fill(0).map((_, i) => `Q ${20 + i * 40} ${MAR.superficie - 12} ${40 + i * 40} ${MAR.superficie}`).join(' ')}`} stroke={COLORES.aguaClara} strokeWidth={6} fill="none" />
      {/* Everest, que crece desde el fondo de la fosa */}
      {everest > 0.01 ? (
        <g>
          <path d={`M 400 ${base} L 545 ${base - alto} L 590 ${base - alto * 0.93} L 640 ${base - alto * 0.97} L 780 ${base} Z`} fill="#8a8fb0" stroke="#4a5274" strokeWidth={6} strokeLinejoin="round" />
          <path d={`M ${545 - 34 * everest} ${base - alto * 0.9} L 545 ${base - alto} L 590 ${base - alto * 0.93} L 640 ${base - alto * 0.97} L ${640 + 34 * everest} ${base - alto * 0.88} L 600 ${base - alto * 0.86} L 570 ${base - alto * 0.9} Z`} fill={COLORES.crema} />
        </g>
      ) : null}
    </g>
  );
};

// ---------- Un dedo enorme (de abajo hacia arriba) con la uña arriba, y un auto chico ----------
export const Dedo: React.FC<{aplaste: number}> = ({aplaste}) => (
  <g transform={`translate(0 ${10 * aplaste})`}>
    <path d="M 392 1940 L 392 990 Q 392 790 540 790 Q 688 790 688 990 L 688 1940 Z" fill="#f0c4a0" />
    <path d="M 640 860 Q 688 900 688 990 L 688 1940 L 640 1940 Z" fill="#dba57f" opacity={0.7} />
    <path d="M 440 1180 Q 540 1200 640 1180 M 452 1220 Q 540 1236 628 1220" stroke="#c98d68" strokeWidth={6} strokeLinecap="round" fill="none" />
    <path d="M 452 1000 L 452 900 Q 452 830 540 830 Q 628 830 628 900 L 628 1000 Q 540 1024 452 1000 Z" fill="#f8dccd" stroke="#e0b39a" strokeWidth={5} />
    <path d="M 478 900 Q 482 856 520 850" stroke="#ffffff" strokeOpacity={0.8} strokeWidth={10} strokeLinecap="round" fill="none" />
  </g>
);

// Auto chico visto desde arriba (sin marca), con el frente hacia arriba. Centro en 0, 0; mide 110 × 170.
export const AutoDesdeArriba: React.FC = () => (
  <g>
    {[-1, 1].flatMap((lado) =>
      [-50, 50].map((y) => <rect key={`rueda-${lado}-${y}`} x={lado > 0 ? 44 : -60} y={y - 20} width={16} height={40} rx={6} fill="#1a1d33" />),
    )}
    <rect x={-55} y={-85} width={110} height={170} rx={34} fill={COLORES.coral} stroke="#9a1f2b" strokeWidth={5} />
    <path d="M -40 -40 Q 0 -54 40 -40 L 34 -14 Q 0 -22 -34 -14 Z" fill="#bfe6ff" />
    <rect x={-34} y={-10} width={68} height={60} rx={14} fill="#c22f3b" />
    <path d="M -34 56 Q 0 64 34 56 L 30 70 Q 0 76 -30 70 Z" fill="#bfe6ff" />
    <circle cx={-34} cy={-74} r={8} fill={COLORES.ambar} />
    <circle cx={34} cy={-74} r={8} fill={COLORES.ambar} />
  </g>
);

// ---------- Anfípodo: un crustáceo chiquito, pariente de los camarones (mira hacia la derecha) ----------
export const Anfipodo: React.FC<{patas: number}> = ({patas}) => (
  <g>
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const t = i / 5;
      const x = 18 - 34 * t;
      const y = -10 * Math.sin(Math.PI * t);
      return <ellipse key={`seg-${i}`} cx={x} cy={y} rx={9 - 3 * t} ry={8 - 3 * t} fill="#f4e6dc" stroke="#d9b9a8" strokeWidth={2} />;
    })}
    <path d="M 24 -4 Q 40 -22 52 -18 M 24 -2 Q 42 -12 54 -4" stroke="#f4e6dc" strokeWidth={2.5} strokeLinecap="round" fill="none" />
    <circle cx={22} cy={-4} r={2.5} fill={COLORES.noche} />
    {[0, 1, 2, 3].map((i) => (
      <line key={`pata-${i}`} x1={12 - 9 * i} y1={4} x2={8 - 9 * i + 4 * Math.sin(patas + i)} y2={14} stroke="#e8d2c4" strokeWidth={2.5} strokeLinecap="round" />
    ))}
    <path d="M -16 -2 Q -24 8 -20 14" stroke="#f4e6dc" strokeWidth={3} strokeLinecap="round" fill="none" />
  </g>
);

// ---------- Puntitos que brillan en lo oscuro (bioluminiscencia) ----------
export const Brillitos: React.FC<{cantidad: number; t: number; opacidad: number}> = ({cantidad, t, opacidad}) => (
  <g opacity={opacidad}>
    {new Array(cantidad).fill(0).map((_, i) => {
      const x = random(`bx-${i}`) * 1080;
      const y = 380 + random(`by-${i}`) * 900 - 20 * Math.sin(t * 0.02 + i);
      const brillo = 0.4 + 0.6 * Math.max(0, Math.sin(t * (0.05 + random(`bv-${i}`) * 0.08) + i * 2));
      const color = i % 3 === 0 ? COLORES.violetaClaro : COLORES.aguaClara;
      return (
        <g key={`brillo-${i}`} opacity={brillo}>
          <circle cx={x} cy={y} r={14} fill={color} opacity={0.25} />
          <circle cx={x} cy={y} r={4} fill={color} />
        </g>
      );
    })}
  </g>
);
