import type React from 'react';
import {Easing, interpolate} from 'remotion';

// Ayudas de animación para el episodio 025 v1 (largo + 3 Shorts puente).
export const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const ap = (frame: number, desde: number, hasta?: number, fundido = 8): number =>
  hasta === undefined
    ? interpolate(frame, [desde, desde + fundido], [0, 1], fijo)
    : interpolate(frame, [desde, desde + fundido, hasta - fundido, hasta], [0, 1, 1, 0], fijo);

export const entra = (frame: number, desde: number, hasta?: number, escala = 1) => ({
  opacity: ap(frame, desde, hasta),
  transform: `scale(${(escala * interpolate(frame, [desde, desde + 16], [0.84, 1], {...fijo, easing: Easing.out(Easing.back(1.5))})).toFixed(3)})`,
});

export const avance = (frame: number, desde: number, hasta: number): number =>
  interpolate(frame, [desde, hasta], [0, 1], {...fijo, easing: Easing.inOut(Easing.cubic)});

export const lineal = (frame: number, desde: number, hasta: number): number =>
  interpolate(frame, [desde, hasta], [0, 1], fijo);

export const arcoSalto = (f: number, a: number, b: number, h: number): number =>
  f < a || f > b ? 0 : -Math.sin(((f - a) / (b - a)) * Math.PI) * h;

export const TarjetaDato: React.FC<{
  titulo: string;
  subtitulo?: string;
  claro?: boolean;
  colorAcento?: string;
  style?: React.CSSProperties;
}> = ({titulo, subtitulo, claro = false, colorAcento = '#2a9d8f', style}) => (
  <div
    style={{
      padding: '16px 32px 18px',
      borderRadius: 24,
      backgroundColor: claro ? 'rgba(255,252,245,0.92)' : 'rgba(8,22,20,0.82)',
      border: `3px solid ${colorAcento}`,
      boxShadow: claro ? '0 10px 28px rgba(30,40,36,0.14)' : '0 10px 28px rgba(0,0,0,0.35)',
      textAlign: 'center',
      ...style,
    }}
  >
    <div
      style={{
        fontFamily: 'Fredoka',
        fontWeight: 700,
        fontSize: 44,
        lineHeight: 1.08,
        color: claro ? '#182421' : '#fff4d2',
      }}
    >
      {titulo}
    </div>
    {subtitulo ? (
      <div
        style={{
          marginTop: 6,
          fontFamily: 'Nunito',
          fontWeight: 800,
          fontSize: 24,
          letterSpacing: 1.2,
          color: colorAcento,
        }}
      >
        {subtitulo}
      </div>
    ) : null}
  </div>
);
