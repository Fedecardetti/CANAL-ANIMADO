import type React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

// Cámara dinámica reutilizable para Shorts (026+) siguiendo principios de motion-design:
// zooms con desaceleración orgánica, sacudidas breves en impactos (squash/shake) y retorno exacto en bucle (cuadro 0 === FIN - 1).

export type PlanoShort = {
  f: number;
  zoom: number;
  x?: number;
  y?: number;
  rot?: number;
};

const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const CamaraShort: React.FC<{
  planos: PlanoShort[];
  sacudidas?: number[]; // fotogramas donde ocurre un impacto seco de 8 cuadros
  children: React.ReactNode;
}> = ({planos, sacudidas = [], children}) => {
  const frame = useCurrentFrame();
  const fs = planos.map((p) => p.f);
  const zoom = interpolate(frame, fs, planos.map((p) => p.zoom), {...fijo, easing: Easing.inOut(Easing.cubic)});
  const tx = interpolate(frame, fs, planos.map((p) => p.x ?? 0), {...fijo, easing: Easing.inOut(Easing.cubic)});
  const ty = interpolate(frame, fs, planos.map((p) => p.y ?? 0), {...fijo, easing: Easing.inOut(Easing.cubic)});
  const rot = interpolate(frame, fs, planos.map((p) => p.rot ?? 0), {...fijo, easing: Easing.inOut(Easing.cubic)});

  // Sacudida amortiguada al ocurrir impactos (se apaga a 0 exacto antes de 10 frames para no romper bucles)
  let shakeX = 0;
  let shakeY = 0;
  for (const s of sacudidas) {
    const dt = frame - s;
    if (dt >= 0 && dt <= 9) {
      const amp = (1 - dt / 9) * 14;
      shakeX += Math.sin(dt * 2.7) * amp;
      shakeY += Math.cos(dt * 3.1) * amp * 0.7;
    }
  }

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          transform: `translate(${(tx + shakeX).toFixed(1)}px, ${(ty + shakeY).toFixed(1)}px) scale(${zoom.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`,
          transformOrigin: '50% 50%',
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Gancho de choque limpio (2–4 palabras en 0–2,5 s, SIN píldora burocrática de serie arriba!)
export const GanchoChoque: React.FC<{
  texto: string;
  subtexto?: string;
  opacidad: number;
  fondo?: string;
  borde: string;
  colorTexto?: string;
  top?: number;
}> = ({texto, subtexto, opacidad, fondo = 'rgba(15,12,10,0.88)', borde, colorTexto = '#fff4d2', top = 128}) => (
  <div
    style={{
      position: 'absolute',
      left: 56,
      right: 56,
      top,
      display: 'flex',
      justifyContent: 'center',
      opacity: opacidad,
      pointerEvents: 'none',
    }}
  >
    <div
      style={{
        padding: '16px 38px 18px',
        borderRadius: 28,
        backgroundColor: fondo,
        border: `4px solid ${borde}`,
        boxShadow: '0 12px 30px rgba(0,0,0,0.38)',
        textAlign: 'center',
      }}
    >
      <div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 64, lineHeight: 1.04, color: colorTexto}}>
        {texto}
      </div>
      {subtexto ? (
        <div style={{marginTop: 4, fontFamily: 'Nunito', fontWeight: 800, fontSize: 28, letterSpacing: 2, color: borde}}>
          {subtexto}
        </div>
      ) : null}
    </div>
  </div>
);
