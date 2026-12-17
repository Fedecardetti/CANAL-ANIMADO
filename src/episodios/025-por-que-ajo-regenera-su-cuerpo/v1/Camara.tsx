import type React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

// Cámara cinematográfica dinámica para evitar planos fijos estáticos.
// Toma puntos clave `{f, zoom, x, y, rot}` y realiza zooms/paneos suaves y continuos sincronizados con la narración.
export type PlanoCamara = {
  f: number;
  zoom: number;
  x?: number; // desplazamiento horizontal en px
  y?: number; // desplazamiento vertical en px
  rot?: number; // rotación sutil en grados
};

const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const CamaraDinamica: React.FC<{
  planos: PlanoCamara[];
  children: React.ReactNode;
}> = ({planos, children}) => {
  const frame = useCurrentFrame();
  const fs = planos.map((p) => p.f);
  const zoom = interpolate(frame, fs, planos.map((p) => p.zoom), {...fijo, easing: Easing.inOut(Easing.sin)});
  const tx = interpolate(frame, fs, planos.map((p) => p.x ?? 0), {...fijo, easing: Easing.inOut(Easing.sin)});
  const ty = interpolate(frame, fs, planos.map((p) => p.y ?? 0), {...fijo, easing: Easing.inOut(Easing.sin)});
  const rot = interpolate(frame, fs, planos.map((p) => p.rot ?? 0), {...fijo, easing: Easing.inOut(Easing.sin)});
  // Respiración muy sutil de cámara viva para que ningún cuadro parezca congelado
  const vivoY = Math.sin(frame / 36) * 4;

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          transform: `translate(${tx.toFixed(1)}px, ${(ty + vivoY).toFixed(1)}px) scale(${zoom.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`,
          transformOrigin: '50% 50%',
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
