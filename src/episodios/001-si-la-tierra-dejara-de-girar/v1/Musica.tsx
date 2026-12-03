import { Audio } from "@remotion/media";
import { interpolate, staticFile } from "remotion";
import narracion from "../../../../public/001-si-la-tierra-dejara-de-girar/voz-v1/narracion.json";

// Música de fondo del 001 v1 (estilo A, "electrónica curiosa"; generada con
// herramientas/musica.mjs a partir de public/001-…/musica/plan-v1.json).
//
// Volumen:
// - Cada tramo se nivela para que la música quede unos 13 dB por debajo de la voz
//   (la pista trae tramos más fuertes y más suaves; se midió su nivel medio).
// - Mientras habla el narrador va baja; en las pausas y en la pantalla final sube +5 dB.
// - En "¡DE GOLPE!" (escena 1, fotograma 271) se corta en seco y vuelve con la escena 2.

const FPS = 30;
const VOZ_DESDE = 12; // la narración de cada escena empieza en su fotograma 12
const RAMPA = 8; // fotogramas para bajar o subir alrededor de la voz
const REFUERZO_PAUSAS = 1.8; // ≈ +5 dB cuando no hay voz
const CORTE_DE_GOLPE = 271;

// Escena en la que empieza cada tramo de la pista y su volumen (lineal) bajo la voz.
const TRAMOS: { desdeEscena: number; volumen: number }[] = [
  { desdeEscena: 1, volumen: 0.22 },
  { desdeEscena: 2, volumen: 0.21 },
  { desdeEscena: 3, volumen: 0.14 },
  { desdeEscena: 5, volumen: 0.18 },
  { desdeEscena: 7, volumen: 0.24 },
  { desdeEscena: 9, volumen: 0.32 },
  { desdeEscena: 10, volumen: 0.28 },
  { desdeEscena: 13, volumen: 0.22 },
  { desdeEscena: 15, volumen: 0.24 },
  { desdeEscena: 18, volumen: 0.25 },
];

export const Musica001v1: React.FC<{
  inicios: number[];
  duracionTotal: number;
}> = ({ inicios, duracionTotal }) => {
  const voz = narracion.escenas.map((e, i) => {
    const desde = inicios[i] + VOZ_DESDE;
    return [desde, desde + Math.round(e.duracion * FPS)] as const;
  });
  const bordes = TRAMOS.map((t) => inicios[t.desdeEscena - 1]);

  const volumen = (f: number) => {
    // Nivel del tramo, con cambios suaves de 1 s entre tramos.
    const entradas = bordes.flatMap((b, i) =>
      i === 0 ? [b] : [b - 15, b + 15],
    );
    const salidas = TRAMOS.flatMap((t, i) =>
      i === 0 ? [t.volumen] : [TRAMOS[i - 1].volumen, t.volumen],
    );
    const nivel = interpolate(f, entradas, salidas, {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    // 1 mientras habla el narrador, 0 en las pausas.
    const hablando = Math.max(
      0,
      ...voz.map(([a, b]) =>
        interpolate(f, [a - RAMPA, a, b, b + RAMPA], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      ),
    );
    const pausas = 1 + (REFUERZO_PAUSAS - 1) * (1 - hablando);
    const deGolpe = interpolate(
      f,
      [CORTE_DE_GOLPE - 1, CORTE_DE_GOLPE + 1, inicios[1], inicios[1] + 30],
      [1, 0, 0, 1],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    );
    const bordesDelVideo = interpolate(
      f,
      [0, 10, duracionTotal - 60, duracionTotal],
      [0, 1, 1, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    );
    return nivel * pausas * deGolpe * bordesDelVideo;
  };

  return (
    <Audio
      name="Música de fondo"
      src={staticFile("001-si-la-tierra-dejara-de-girar/musica/musica-v1.mp3")}
      volume={volumen}
    />
  );
};
