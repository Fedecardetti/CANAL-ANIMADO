import { Easing, interpolate } from "remotion";

// Unidades del dibujo original de Ajo (360 × 520); ángulos positivos, horario.
// El brazo derecho en pantalla nace en (244,378); la mano recibe la esfera.
export const curva = (f: number, tiempos: number[], valores: number[]) =>
  interpolate(f, tiempos, valores, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

export const actuacion = (f: number) => ({
  esferaX: curva(
    f,
    [0, 54, 132, 154, 182, 215, 240],
    [1240, 1000, 1000, 1130, 790, 1000, 970],
  ),
  esferaY: curva(
    f,
    [0, 132, 154, 182, 215, 240],
    [650, 650, 430, 270, 360, 579],
  ),
  manoX: curva(
    f,
    [0, 58, 108, 126, 155, 180, 230],
    [260, 260, 345, 345, 280, 280, 350],
  ),
  manoY: curva(
    f,
    [0, 58, 108, 126, 155, 180, 230],
    [446, 446, 329, 329, 427, 427, 307],
  ),
  cabeza: curva(
    f,
    [0, 25, 62, 108, 130, 147, 182, 240, 266],
    [0, 0, 8, 8, 0, -12, -8, 7, 0],
  ),
  salto: curva(f, [0, 132, 142, 155, 165], [0, 0, -34, 5, 0]),
  sorpresa: curva(f, [0, 114, 126, 185, 220], [0, 0, 1, 1, 0]),
  luz: curva(f, [0, 110, 118], [0, 0, 1]),
});

export const curvaBrazo = (x: number, y: number) => {
  const dx = x - 244;
  const dy = y - 378;
  const distancia = Math.hypot(dx, dy);
  if (!Number.isFinite(distancia) || distancia < 1 || distancia > 132) {
    throw new Error(`Mano fuera del alcance del brazo: ${distancia}`);
  }
  // Control de una curva continua: el codo acompaña por debajo del hombro.
  // La silueta blanda de Ajo no necesita dos barras rígidas de igual longitud.
  return {
    x: 258 + dx * 0.36,
    y: 422 + dy * 0.18,
  };
};

// Autocomprobación: alcance en todos los cuadros y contacto antes de encenderse.
for (let f = 0; f < 300; f++) {
  const pose = actuacion(f);
  const control = curvaBrazo(pose.manoX, pose.manoY);
  if (control.y <= 378) throw new Error("El codo no debe subir sobre el hombro");
  if (f > 0) {
    const anterior = actuacion(f - 1);
    // Como máximo media mano por cuadro, incluso durante la retirada rápida.
    if (Math.hypot(pose.manoX - anterior.manoX, pose.manoY - anterior.manoY) > 14)
      throw new Error("Salto de posición en la mano");
  }
  if (Object.values(pose).some((v) => !Number.isFinite(v)))
    throw new Error("Pose no finita");
}
const toque = actuacion(110);
const distanciaToque = Math.hypot(
  480 + toque.manoX * 1.4 - toque.esferaX,
  190 + toque.manoY * 1.4 - toque.esferaY,
);
if (Math.abs(distanciaToque - 36) > 3 || toque.luz !== 0)
  throw new Error("El encendido debe seguir al contacto");
