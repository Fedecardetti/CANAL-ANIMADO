import type {Punto} from './continentes';

// Proyección ortográfica: cómo se ve la superficie de una esfera desde lejos.
// La vista mira al punto (lon0, lat0); el globo tiene centro (cx, cy) y radio r en píxeles.
export type Vista = {
  readonly lon0: number;
  readonly lat0: number;
  readonly cx: number;
  readonly cy: number;
  readonly r: number;
};

type V3 = {x: number; y: number; z: number};

const RAD = Math.PI / 180;

// Vector unitario del punto, girado para que la vista mire a +z (z > 0: cara visible).
const aVector = (lon: number, lat: number, v: Vista): V3 => {
  const l = (lon - v.lon0) * RAD;
  const p = lat * RAD;
  const c = v.lat0 * RAD;
  const x = Math.cos(p) * Math.sin(l);
  const y = Math.sin(p);
  const z = Math.cos(p) * Math.cos(l);
  return {x, y: y * Math.cos(c) - z * Math.sin(c), z: y * Math.sin(c) + z * Math.cos(c)};
};

const enPantalla = (p: V3, v: Vista) => `${(v.cx + v.r * p.x).toFixed(1)} ${(v.cy - v.r * p.y).toFixed(1)}`;

// Punto del borde del disco por donde el contorno pasa de la cara visible a la oculta.
const cruce = (a: V3, b: V3): V3 => {
  const t = a.z / (a.z - b.z);
  const x = a.x + t * (b.x - a.x);
  const y = a.y + t * (b.y - a.y);
  const largo = Math.hypot(x, y) || 1;
  return {x: x / largo, y: y / largo, z: 0};
};

// Agrega puntos intermedios para que los bordes largos se curven bien sobre la esfera.
const densificar = (puntos: readonly Punto[], paso = 3): Punto[] => {
  const salida: Punto[] = [];
  for (let i = 0; i < puntos.length; i++) {
    const a = puntos[i];
    const b = puntos[(i + 1) % puntos.length];
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) / paso));
    for (let k = 0; k < n; k++) {
      salida.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]);
    }
  }
  return salida;
};

export const proyectarPunto = (lon: number, lat: number, v: Vista) => {
  const p = aVector(lon, lat, v);
  return {x: v.cx + v.r * p.x, y: v.cy - v.r * p.y, visible: p.z > 0, profundidad: p.z};
};

// Contorno cerrado (continente, mancha de hielo…) recortado a la cara visible.
// Las partes ocultas se reemplazan por arcos del borde del disco.
export const proyectarPoligono = (puntos: readonly Punto[], v: Vista): string => {
  const pts = densificar(puntos).map((p) => aVector(p[0], p[1], v));
  const n = pts.length;
  const vis = pts.map((p) => p.z > 0);
  if (!vis.some(Boolean)) {
    return '';
  }
  if (vis.every(Boolean)) {
    return `M ${pts.map((p) => enPantalla(p, v)).join(' L ')} Z`;
  }
  const inicio = vis.findIndex((b, i) => b && !vis[(i - 1 + n) % n]);
  let d = '';
  let salida: V3 | null = null;
  for (let k = 0; k < n; k++) {
    const i = (inicio + k) % n;
    const j = (i + 1) % n;
    if (vis[i]) {
      d += `${d ? ' L ' : 'M '}${enPantalla(pts[i], v)}`;
      if (!vis[j]) {
        salida = cruce(pts[i], pts[j]);
        d += ` L ${enPantalla(salida, v)}`;
      }
    } else if (vis[j] && salida) {
      const entrada = cruce(pts[i], pts[j]);
      const a1 = Math.atan2(-salida.y, salida.x);
      const a2 = Math.atan2(-entrada.y, entrada.x);
      let delta = a2 - a1;
      while (delta > Math.PI) delta -= 2 * Math.PI;
      while (delta <= -Math.PI) delta += 2 * Math.PI;
      d += ` A ${v.r} ${v.r} 0 0 ${delta > 0 ? 1 : 0} ${enPantalla(entrada, v)}`;
    }
  }
  return `${d} Z`;
};

// Línea abierta (ecuador, paralelos, rutas) que solo se dibuja en la cara visible.
export const proyectarLinea = (puntos: readonly Punto[], v: Vista): string => {
  const pts = densificar(puntos, 2).slice(0, -1).map((p) => aVector(p[0], p[1], v));
  let d = '';
  let dibujando = false;
  for (const p of pts) {
    if (p.z > 0) {
      d += `${dibujando ? ' L ' : ' M '}${enPantalla(p, v)}`;
      dibujando = true;
    } else {
      dibujando = false;
    }
  }
  return d.trim();
};

// Paralelo completo (por ejemplo, el ecuador con lat = 0).
export const paralelo = (lat: number): Punto[] => {
  const puntos: Punto[] = [];
  for (let lon = -180; lon <= 180; lon += 5) {
    puntos.push([lon, lat]);
  }
  return puntos;
};
