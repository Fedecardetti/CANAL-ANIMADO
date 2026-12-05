import {Audio} from '@remotion/media';
import type React from 'react';
import {useMemo} from 'react';
import {Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import '../fuentes';
import type {TiemposShort} from './tiempos';

// Piezas comunes de los Shorts verticales (1080 × 1920) de la serie "¿Qué pasaría si…?":
// rótulo de la serie, subtítulos palabra por palabra, voz por escenas y un tramo de música.
// Zonas: arriba (110–330) rótulo y gancho; centro (330–1270) la animación; 1290–1480 subtítulos;
// abajo y a la derecha YouTube pone sus botones y el título, así que ahí no va nada importante.

const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const RotuloSerie: React.FC = () => (
  <Interactive.Div
    name="Rótulo de la serie"
    style={{
      position: 'absolute',
      left: 0,
      right: 0,
      top: 104,
      textAlign: 'center',
      color: '#5fe0d0',
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 36,
      letterSpacing: 6,
      textShadow: '0 3px 0 #0b0d17, 0 0 18px rgba(11,13,23,0.9)',
    }}
  >
    ¿QUÉ PASARÍA SI…?
  </Interactive.Div>
);

type PalabraEnPantalla = {texto: string; desde: number; hasta: number};
type Grupo = {palabras: PalabraEnPantalla[]; desde: number; hasta: number};

// Junta las palabras en renglones cortos: corta en cada signo de puntuación o a las 4 palabras.
const agrupar = (t: TiemposShort): Grupo[] => {
  const grupos: PalabraEnPantalla[][] = [];
  t.escenas.forEach((e, i) => {
    let actual: PalabraEnPantalla[] = [];
    for (const p of e.palabras) {
      actual.push({
        texto: p.palabra,
        desde: t.inicios[i] + Math.round(p.inicio * t.fps),
        hasta: t.inicios[i] + Math.round(p.fin * t.fps),
      });
      const largo = actual.map((w) => w.texto).join(' ').length;
      if (/[.,:;?!…]$/.test(p.palabra) || actual.length >= 4 || largo >= 19) {
        grupos.push(actual);
        actual = [];
      }
    }
    if (actual.length) grupos.push(actual);
  });
  return grupos.map((g, i) => {
    const siguiente = grupos[i + 1];
    const finVoz = g[g.length - 1].hasta + 18;
    return {palabras: g, desde: g[0].desde - 2, hasta: siguiente ? Math.min(siguiente[0].desde - 2, finVoz) : finVoz};
  });
};

// Subtítulos grandes: la palabra que se está diciendo va en Ámbar.
export const SubtitulosShort: React.FC<{tiempos: TiemposShort; top?: number}> = ({tiempos, top = 1300}) => {
  const frame = useCurrentFrame();
  const grupos = useMemo(() => agrupar(tiempos), [tiempos]);
  const grupo = grupos.find((g) => frame >= g.desde && frame < g.hasta);
  const dicha = grupo ? grupo.palabras.filter((w) => frame >= w.desde).length - 1 : -1;
  const entrada = grupo ? interpolate(frame, [grupo.desde, grupo.desde + 5], [0.86, 1], fijo) : 1;
  return (
    <Interactive.Div
      name="Subtítulos"
      style={{position: 'absolute', left: 70, width: 940, top, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 74, lineHeight: 1.12, color: '#fff4d2'}}
    >
      {grupo ? (
        <span
          style={{
            display: 'inline-block',
            padding: '12px 34px 18px',
            borderRadius: 32,
            backgroundColor: 'rgba(11,13,23,0.64)',
            scale: String(entrada),
            textShadow: '0 4px 0 #0b0d17',
          }}
        >
          {grupo.palabras.map((w, i) => (
            <span key={`${w.desde}-${w.texto}`} style={{color: i === dicha ? '#f4c430' : '#fff4d2', opacity: i <= dicha ? 1 : 0.55}}>
              {i ? ' ' : ''}
              {w.texto}
            </span>
          ))}
        </span>
      ) : null}
    </Interactive.Div>
  );
};

// La voz de cada escena, en su lugar del Short.
export const VozShort: React.FC<{slug: string; version: string; tiempos: TiemposShort}> = ({slug, version, tiempos}) => (
  <>
    {tiempos.inicios.map((inicio, i) => (
      <Audio
        key={`voz-${i + 1}`}
        name={`Narración escena ${i + 1}`}
        src={staticFile(`${slug}/voz-${version}/escena-${String(i + 1).padStart(2, '0')}.mp3`)}
        from={inicio}
      />
    ))}
  </>
);

// Un tramo de una música del canal ya generada (con licencia del plan Starter), bajo la voz.
export const MusicaShort: React.FC<{src: string; desdeSegundos: number; volumen: number; tiempos: TiemposShort}> = ({
  src,
  desdeSegundos,
  volumen,
  tiempos,
}) => (
  <Audio
    name="Música"
    src={staticFile(src)}
    trimBefore={Math.round(desdeSegundos * tiempos.fps)}
    volume={(f) => interpolate(f, [0, 12, tiempos.total - 30, tiempos.total - 1], [0, volumen, volumen, 0], fijo)}
  />
);
