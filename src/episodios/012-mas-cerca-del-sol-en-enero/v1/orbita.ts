// Órbitas vistas en perspectiva (una elipse achatada) o desde arriba. Los ángulos van en grados:
// 0 = a la derecha del Sol, 90 = adelante (abajo en pantalla), 180 = a la izquierda, 270 = atrás.
export type Orbita = {cx: number; cy: number; rx: number; ry: number};

export const enOrbita = (o: Orbita, grados: number) => {
  const a = (grados * Math.PI) / 180;
  return {x: o.cx + o.rx * Math.cos(a), y: o.cy + o.ry * Math.sin(a)};
};

// Dirección (grados de pantalla) desde un punto hacia el Sol, para el lado de noche de la Tierra.
export const haciaElSol = (sol: {x: number; y: number}, p: {x: number; y: number}) =>
  (Math.atan2(sol.y - p.y, sol.x - p.x) * 180) / Math.PI;

// ¿Está detrás del Sol? (en la mitad de atrás de la órbita: se dibuja antes que el Sol)
export const atras = (o: Orbita, p: {y: number}) => p.y < o.cy;
