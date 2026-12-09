import {staticFile} from 'remotion';
import indice from '../../../../public/012-mas-cerca-del-sol-en-enero/voz-v1/narracion.json';
import v01 from '../../../../public/012-mas-cerca-del-sol-en-enero/voz-v1/escena-01.json';
import v02 from '../../../../public/012-mas-cerca-del-sol-en-enero/voz-v1/escena-02.json';
import v03 from '../../../../public/012-mas-cerca-del-sol-en-enero/voz-v1/escena-03.json';
import v04 from '../../../../public/012-mas-cerca-del-sol-en-enero/voz-v1/escena-04.json';
import v05 from '../../../../public/012-mas-cerca-del-sol-en-enero/voz-v1/escena-05.json';
import v06 from '../../../../public/012-mas-cerca-del-sol-en-enero/voz-v1/escena-06.json';
import v07 from '../../../../public/012-mas-cerca-del-sol-en-enero/voz-v1/escena-07.json';
import v08 from '../../../../public/012-mas-cerca-del-sol-en-enero/voz-v1/escena-08.json';
import v09 from '../../../../public/012-mas-cerca-del-sol-en-enero/voz-v1/escena-09.json';
import v10 from '../../../../public/012-mas-cerca-del-sol-en-enero/voz-v1/escena-10.json';
import v11 from '../../../../public/012-mas-cerca-del-sol-en-enero/voz-v1/escena-11.json';
import v12 from '../../../../public/012-mas-cerca-del-sol-en-enero/voz-v1/escena-12.json';
import v13 from '../../../../public/012-mas-cerca-del-sol-en-enero/voz-v1/escena-13.json';
import v14 from '../../../../public/012-mas-cerca-del-sol-en-enero/voz-v1/escena-14.json';
import v15 from '../../../../public/012-mas-cerca-del-sol-en-enero/voz-v1/escena-15.json';
import v16 from '../../../../public/012-mas-cerca-del-sol-en-enero/voz-v1/escena-16.json';

// Tiempos del 012 a partir de la narración aprobada (public/012-mas-cerca-del-sol-en-enero/voz-v1/).
// Cada escena empieza con 12 fotogramas de silencio, sigue su voz y termina con 24 de respiro.
// `cueDe(n)('palabra')` da el fotograma de la escena n en que la voz empieza a decir esa palabra.

type Palabra = {palabra: string; inicio: number; fin: number};

const VOCES: {palabras: Palabra[]}[] = [v01, v02, v03, v04, v05, v06, v07, v08, v09, v10, v11, v12, v13, v14, v15, v16];

export const FPS = 30;
export const ANTES = 12;
const DESPUES = 24;

// Minúsculas, sin tildes ni signos: "¿Tendrías" → "tendrias".
const normal = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');

export const cueDe =
  (escena: number) =>
  (palabra: string, vez = 1): number => {
    const buscada = normal(palabra);
    const halladas = VOCES[escena - 1].palabras.filter((p) => normal(p.palabra) === buscada);
    const p = halladas[vez - 1];
    if (!p) {
      throw new Error(`No está la palabra "${palabra}" (vez ${vez}) en la escena ${escena} del 012`);
    }
    return ANTES + Math.round(p.inicio * FPS);
  };

// Duración de una escena en fotogramas: silencio inicial + voz + respiro (+ una pausa extra si se pide).
export const largoEscena = (escena: number, extra = 0): number =>
  ANTES + Math.ceil(indice.escenas[escena - 1].duracion * FPS) + DESPUES + extra;

// Duración de la voz de una escena, en segundos.
export const duracionVoz = (escena: number): number => indice.escenas[escena - 1].duracion;

export const vozEscena = (escena: number): string =>
  staticFile(`012-mas-cerca-del-sol-en-enero/voz-v1/escena-${String(escena).padStart(2, '0')}.mp3`);
