import type React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

// Fondos temáticos propios del episodio 025 (biología, Xochimilco, cuerpo humano y lámina editorial).
// Regla de fondos (2026-12-17): estética orgánica propia del tema en lugar del azul/violeta espacial.

export type TemaFondo025 = 'xochimilco' | 'xochimilcoTurbio' | 'editorial' | 'cuerpo' | 'biolab' | 'dividido';

const burbujas = [
  {x: 110, y: 920, r: 10, v: 1.1, f: 0},
  {x: 280, y: 780, r: 16, v: 0.85, f: 40},
  {x: 520, y: 960, r: 8, v: 1.3, f: 90},
  {x: 840, y: 860, r: 13, v: 0.95, f: 20},
  {x: 1190, y: 940, r: 18, v: 0.8, f: 60},
  {x: 1460, y: 820, r: 9, v: 1.25, f: 110},
  {x: 1710, y: 900, r: 14, v: 0.9, f: 15},
  {x: 1820, y: 760, r: 7, v: 1.35, f: 75},
];

const motas = [
  {x: 180, y: 220, r: 5, a: 0.28},
  {x: 420, y: 680, r: 8, a: 0.2},
  {x: 760, y: 180, r: 6, a: 0.25},
  {x: 1080, y: 540, r: 10, a: 0.16},
  {x: 1380, y: 260, r: 6, a: 0.24},
  {x: 1680, y: 640, r: 9, a: 0.18},
  {x: 920, y: 860, r: 7, a: 0.22},
];

export const Fondo025: React.FC<{
  tema: TemaFondo025;
  vertical?: boolean;
  turbidez?: number; // 0 = agua cristalina esmeralda, 1 = agua turbia oliva (para transiciones en 13 y 15)
}> = ({tema, vertical = false, turbidez = 0}) => {
  const frame = useCurrentFrame();
  const w = vertical ? 1080 : 1920;
  const h = vertical ? 1920 : 1080;
  const ola = Math.sin(frame / 28) * 18;

  if (tema === 'editorial') {
    return (
      <AbsoluteFill
        style={{
          background: 'radial-gradient(ellipse at 50% 38%, #faf5eb 0%, #f1e6d2 58%, #e2d2b7 100%)',
          overflow: 'hidden',
        }}
      >
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{position: 'absolute', inset: 0}}>
          {/* Cuadrícula editorial suave tipo cuaderno científico */}
          <defs>
            <pattern id="cuadricula025" width="72" height="72" patternUnits="userSpaceOnUse">
              <path d="M 72 0 L 0 0 0 72" fill="none" stroke="rgba(42,157,143,0.11)" strokeWidth="1.5" />
            </pattern>
          </defs>
          <rect width={w} height={h} fill="url(#cuadricula025)" />
          {/* Círculos orgánicos decorativos muy sutiles en esquinas */}
          <circle cx={w * 0.08} cy={h * 0.14} r={240} fill="rgba(244,196,48,0.12)" />
          <circle cx={w * 0.92} cy={h * 0.86} r={290} fill="rgba(42,157,143,0.1)" />
          {/* Marco editorial fino */}
          <rect
            x={26}
            y={26}
            width={w - 52}
            height={h - 52}
            rx={28}
            fill="none"
            stroke="rgba(30,52,46,0.12)"
            strokeWidth={2}
          />
        </svg>
      </AbsoluteFill>
    );
  }

  if (tema === 'cuerpo') {
    return (
      <AbsoluteFill
        style={{
          background: 'radial-gradient(ellipse at 50% 35%, #4d1f2a 0%, #2d1118 55%, #18080c 100%)',
          overflow: 'hidden',
        }}
      >
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{position: 'absolute', inset: 0}}>
          {/* Halos celulares cálidos flotando suavemente */}
          {motas.map((m, i) => {
            const cx = ((m.x * (w / 1920) + Math.sin((frame + i * 37) / 45) * 26) + w) % w;
            const cy = ((m.y * (h / 1080) + Math.cos((frame + i * 29) / 50) * 22) + h) % h;
            return (
              <g key={i} opacity={m.a}>
                <circle cx={cx} cy={cy} r={m.r * 11} fill="#e63946" opacity={0.18} />
                <circle cx={cx} cy={cy} r={m.r * 6} fill="none" stroke="#f4c430" strokeWidth={2.5} opacity={0.45} />
              </g>
            );
          })}
          {/* Ondas orgánicas sutiles en el fondo */}
          <path
            d={`M -60 ${h * 0.78 + ola} Q ${w * 0.33} ${h * 0.72 - ola} ${w * 0.66} ${h * 0.8 + ola} T ${w + 60} ${h * 0.75}`}
            fill="none"
            stroke="rgba(244,196,48,0.14)"
            strokeWidth={4}
          />
        </svg>
      </AbsoluteFill>
    );
  }

  if (tema === 'biolab') {
    return (
      <AbsoluteFill
        style={{
          background: 'radial-gradient(ellipse at 50% 32%, #1d4945 0%, #102a29 58%, #081717 100%)',
          overflow: 'hidden',
        }}
      >
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{position: 'absolute', inset: 0}}>
          <defs>
            <pattern id="hex025" width="96" height="83" patternUnits="userSpaceOnUse">
              <polygon
                points="48,2 94,25 94,58 48,81 2,58 2,25"
                fill="none"
                stroke="rgba(95,224,208,0.08)"
                strokeWidth="1.5"
              />
            </pattern>
          </defs>
          <rect width={w} height={h} fill="url(#hex025)" />
          {motas.map((m, i) => {
            const cx = m.x * (w / 1920) + Math.sin((frame + i * 31) / 36) * 20;
            const cy = m.y * (h / 1080) + Math.cos((frame + i * 23) / 42) * 18;
            return (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={m.r * 1.4}
                fill={i % 2 === 0 ? '#5fe0d0' : '#f4c430'}
                opacity={m.a + 0.14 * Math.sin((frame + i * 20) / 18)}
              />
            );
          })}
        </svg>
      </AbsoluteFill>
    );
  }

  if (tema === 'dividido') {
    return (
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: '50%',
            height: '100%',
            background: 'radial-gradient(ellipse at 45% 40%, #4d1f2a 0%, #281016 70%, #18080c 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            width: '50%',
            height: '100%',
            background: 'radial-gradient(ellipse at 55% 40%, #185148 0%, #0d2e29 70%, #071916 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            bottom: 0,
            width: 4,
            marginLeft: -2,
            background: 'linear-gradient(180deg, transparent, rgba(255,244,210,0.45), transparent)',
          }}
        />
      </AbsoluteFill>
    );
  }

  // Tema acuático Xochimilco (cristalino esmeralda o turbio oliva según prop `turbidez`)
  const t = tema === 'xochimilcoTurbio' ? Math.max(turbidez, 0.85) : turbidez;
  const opTurbio = interpolate(t, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(ellipse at 50% 18%, #1d6459 0%, #0d3630 55%, #061b18 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Capa de agua turbia oliva que se superpone suavemente en escenas 13–15 */}
      <AbsoluteFill
        style={{
          opacity: opTurbio,
          background: 'radial-gradient(ellipse at 50% 25%, #373c2a 0%, #202419 58%, #12150f 100%)',
        }}
      />
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{position: 'absolute', inset: 0}}>
        {/* Rayos de sol cálidos filtrando desde la superficie */}
        <g opacity={0.14 * (1 - opTurbio * 0.65)}>
          <polygon points={`${w * 0.14},0 ${w * 0.28},0 ${w * 0.42},${h} ${w * 0.22},${h}`} fill="#fff4d2" />
          <polygon points={`${w * 0.48},0 ${w * 0.62},0 ${w * 0.78},${h} ${w * 0.56},${h}`} fill="#f4c430" />
          <polygon points={`${w * 0.76},0 ${w * 0.86},0 ${w * 0.96},${h} ${w * 0.84},${h}`} fill="#5fe0d0" />
        </g>
        {/* Ondas suaves de agua en la parte superior */}
        <path
          d={`M -40 ${90 + ola * 0.4} Q ${w * 0.25} ${50 - ola * 0.4} ${w * 0.5} ${90 + ola * 0.4} T ${w + 40} ${85}`}
          fill="none"
          stroke="rgba(170,245,230,0.16)"
          strokeWidth={4}
        />
        {/* Juncos acuáticos suaves en esquinas inferiores */}
        <g opacity={0.34}>
          <path d={`M 42 ${h} Q ${70 + ola * 0.5} ${h - 190} 92 ${h - 310}`} stroke="#1f7a68" strokeWidth={14} strokeLinecap="round" fill="none" />
          <path d={`M 96 ${h} Q ${110 - ola * 0.4} ${h - 140} 152 ${h - 240}`} stroke="#2a9d8f" strokeWidth={10} strokeLinecap="round" fill="none" />
          <path d={`M ${w - 48} ${h} Q ${w - 75 - ola * 0.5} ${h - 200} ${w - 102} ${h - 320}`} stroke="#1f7a68" strokeWidth={14} strokeLinecap="round" fill="none" />
          <path d={`M ${w - 106} ${h} Q ${w - 122 + ola * 0.4} ${h - 130} ${w - 160} ${h - 230}`} stroke="#2a9d8f" strokeWidth={10} strokeLinecap="round" fill="none" />
        </g>
        {/* Burbujas que suben lento */}
        {burbujas.map((b, i) => {
          const bx = b.x * (w / 1920) + Math.sin((frame + b.f) / 22) * 14;
          const by = h - (((frame * b.v * 1.4 + b.f * 9) % (h + 120)) - 40);
          return (
            <circle
              key={i}
              cx={bx}
              cy={by}
              r={b.r}
              fill="rgba(190,250,240,0.14)"
              stroke="rgba(190,250,240,0.34)"
              strokeWidth={2}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
