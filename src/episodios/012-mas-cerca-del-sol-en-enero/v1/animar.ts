import type React from 'react';
import {Easing, interpolate} from 'remotion';

// Ayudas de animación del 012 (copiadas del 003). Los números de fotograma de cada escena salen del tiempo de cada
// palabra (public/012-mas-cerca-del-sol-en-enero/voz-v1/escena-NN.json) más los 12 fotogramas que la voz espera al empezar.
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Opacidad que aparece en `desde` (en 8 fotogramas) y, si se da `hasta`, desaparece ahí.
export const ap = (frame: number, desde: number, hasta?: number, fundido = 8): number =>
  hasta === undefined
    ? interpolate(frame, [desde, desde + fundido], [0, 1], fijo)
    : interpolate(frame, [desde, desde + fundido, hasta - fundido, hasta], [0, 1, 1, 0], fijo);

// Entrada con rebote suave: opacidad + escala de 0,8 a 1 (multiplicada por `escala` si la pieza va achicada).
export const entra = (frame: number, desde: number, hasta?: number, escala = 1) => ({
  opacity: ap(frame, desde, hasta),
  scale: escala * interpolate(frame, [desde, desde + 16], [0.8, 1], {...fijo, easing: Easing.out(Easing.back(1.6))}),
});

// Avance de 0 a 1 entre dos fotogramas, con aceleración y frenado suaves.
export const avance = (frame: number, desde: number, hasta: number): number =>
  interpolate(frame, [desde, hasta], [0, 1], {...fijo, easing: Easing.inOut(Easing.cubic)});

// Igual que avance, pero sin suavizado.
export const lineal = (frame: number, desde: number, hasta: number): number => interpolate(frame, [desde, hasta], [0, 1], fijo);

// Punto de una curva Bézier cúbica en t (0 a 1), coordenada por coordenada (para mover algo por una curva).
export const bezier = (t: number, p0: number, p1: number, p2: number, p3: number): number =>
  (1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3 * p3;

// Estilo para ubicar una pieza dibujada en un lienzo de `ancho` × `alto` con su centro en (cx, cy), a escala `escala`.
export const centrar = (cx: number, cy: number, ancho: number, alto: number, escala = 1): React.CSSProperties => ({
  left: cx - (ancho / 2) * escala,
  top: cy - (alto / 2) * escala,
  scale: escala,
  transformOrigin: '0 0',
});
