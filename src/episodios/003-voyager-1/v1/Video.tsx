import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import React from 'react';
import '../../../comun/fuentes';
import {Escena01} from './escenas/E01Gancho';
import {Escena02} from './escenas/E02Promesa';
import {Escena03} from './escenas/E03DiaLuz';
import {Escena04} from './escenas/E04Alineacion';
import {Escena05} from './escenas/E05Gemelas';
import {Escena06} from './escenas/E06Volcan';
import {Escena07} from './escenas/E07Saturno';
import {Escena08} from './escenas/E08PuntoAzul';
import {Escena09} from './escenas/E09Disco';
import {Escena10} from './escenas/E10Burbuja';
import {Escena11} from './escenas/E11Computadora';
import {Escena12} from './escenas/E12Energia';
import {Escena13} from './escenas/E13Reparacion';
import {Escena14} from './escenas/E14Ahora';
import {Escena15} from './escenas/E15Perderla';
import {Escena16} from './escenas/E16Embajador';
import {Escena17} from './escenas/E17Cierre';
import {PantallaFinal} from './escenas/Final';

// Ep003 v1 · "Voyager 1" completo (todavía sin música ni efectos).
// Cada escena dura lo que su narración (public/003-voyager-1/voz-v1/narracion.json) + 12 fotogramas antes
// y 24 después (un poco más en las escenas que piden una pausa); entre escenas hay un fundido de 12
// fotogramas que se superpone.
type EscenaComponente = React.FC<{style?: React.CSSProperties}>;

export const ESCENAS_003_V1: {nombre: string; id: string; Componente: EscenaComponente; duracion: number}[] = [
  {nombre: '1 · Gancho', id: 'E01', Componente: Escena01, duracion: 359},
  {nombre: '2 · La promesa', id: 'E02', Componente: Escena02, duracion: 635},
  {nombre: '3 · Un día luz', id: 'E03', Componente: Escena03, duracion: 981},
  {nombre: '4 · Cada 175 años', id: 'E04', Componente: Escena04, duracion: 1005},
  {nombre: '5 · Naves gemelas', id: 'E05', Componente: Escena05, duracion: 916},
  {nombre: '6 · Un volcán en Ío', id: 'E06', Componente: Escena06, duracion: 1010},
  {nombre: '7 · Saturno', id: 'E07', Componente: Escena07, duracion: 1069},
  {nombre: '8 · Punto azul pálido', id: 'E08', Componente: Escena08, duracion: 1087},
  {nombre: '9 · El disco de oro', id: 'E09', Componente: Escena09, duracion: 1080},
  {nombre: '10 · Fuera de la burbuja', id: 'E10', Componente: Escena10, duracion: 1039},
  {nombre: '11 · Computadora de los 70', id: 'E11', Componente: Escena11, duracion: 1112},
  {nombre: '12 · La energía', id: 'E12', Componente: Escena12, duracion: 1228},
  {nombre: '13 · La reparación', id: 'E13', Componente: Escena13, duracion: 1053},
  {nombre: '14 · Lo que pasa ahora', id: 'E14', Componente: Escena14, duracion: 1054},
  {nombre: '15 · ¿Podemos perderla?', id: 'E15', Componente: Escena15, duracion: 765},
  {nombre: '16 · Embajador silencioso', id: 'E16', Componente: Escena16, duracion: 852},
  {nombre: '17 · Cierre', id: 'E17', Componente: Escena17, duracion: 479},
  {nombre: 'Pantalla final', id: 'Final', Componente: PantallaFinal, duracion: 600},
];

export const FUNDIDO_003 = 12;

// 16.120 fotogramas = 8 min 57 s a 30 fps.
export const DURACION_003_V1 = ESCENAS_003_V1.reduce((total, e) => total + e.duracion, 0) - FUNDIDO_003 * (ESCENAS_003_V1.length - 1);

// Fotograma del video completo en que empieza cada escena (los fundidos se superponen).
// Sirve para ubicar la música y los efectos cuando se agreguen.
export const INICIOS_003_V1 = ESCENAS_003_V1.map((_, i) => ESCENAS_003_V1.slice(0, i).reduce((t, e) => t + e.duracion - FUNDIDO_003, 0));

export const Video003v1: React.FC = () => (
  <TransitionSeries style={{backgroundColor: '#0b0d17'}}>
    {ESCENAS_003_V1.map(({nombre, Componente, duracion}, i) => (
      <React.Fragment key={nombre}>
        {i > 0 ? <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: FUNDIDO_003})} /> : null}
        <TransitionSeries.Sequence name={nombre} durationInFrames={duracion}>
          <Componente style={{backgroundColor: '#0b0d17'}} />
        </TransitionSeries.Sequence>
      </React.Fragment>
    ))}
  </TransitionSeries>
);
