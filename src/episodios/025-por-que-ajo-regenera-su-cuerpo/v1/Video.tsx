import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import React from 'react';
import '../../../comun/fuentes';
import {
  Escena01,
  Escena02,
  Escena03,
  Escena04,
  Escena05,
  Escena06,
  Escena07,
  Escena08,
} from './escenas/EscenasA';
import {
  Escena09,
  Escena10,
  Escena11,
  Escena12,
  Escena13,
  Escena14,
  Escena15,
  Escena16,
  PantallaFinal,
} from './escenas/EscenasB';
import {Musica025} from './Musica';
import {largoEscena} from './tiempos';

type EscenaComponente = React.FC<{style?: React.CSSProperties}>;

export const ESCENAS_025_V1: {
  nombre: string;
  id: string;
  Componente: EscenaComponente;
  duracion: number;
}[] = [
  {nombre: '1 · Gancho', id: 'E01', Componente: Escena01, duracion: largoEscena(1)},
  {nombre: '2 · Los planos siguen en tu ADN', id: 'E02', Componente: Escena02, duracion: largoEscena(2)},
  {nombre: '3 · Emergencia contra calma', id: 'E03', Componente: Escena03, duracion: largoEscena(3)},
  {nombre: '4 · El blastema', id: 'E04', Componente: Escena04, duracion: largoEscena(4)},
  {nombre: '5 · El GPS químico 2025', id: 'E05', Componente: Escena05, duracion: largoEscena(5)},
  {nombre: '6 · Un manual 10× más grande', id: 'E06', Componente: Escena06, duracion: largoEscena(6)},
  {nombre: '7 · Corazón, médula y cerebro', id: 'E07', Componente: Escena07, duracion: largoEscena(7)},
  {nombre: '8 · Velocidad contra perfección', id: 'E08', Componente: Escena08, duracion: largoEscena(8)},
  {nombre: '9 · El freno contra el cáncer', id: 'E09', Componente: Escena09, duracion: largoEscena(9)},
  {nombre: '10 · Tu hígado sí lo hace', id: 'E10', Componente: Escena10, duracion: largoEscena(10)},
  {nombre: '11 · El superpoder de los bebés', id: 'E11', Componente: Escena11, duracion: largoEscena(11)},
  {nombre: '12 · Medicina del futuro', id: 'E12', Componente: Escena12, duracion: largoEscena(12)},
  {nombre: '13 · La paradoja de Xochimilco', id: 'E13', Componente: Escena13, duracion: largoEscena(13)},
  {nombre: '14 · Lo que Ajo no puede regenerar', id: 'E14', Componente: Escena14, duracion: largoEscena(14)},
  {nombre: '15 · Las chinampas', id: 'E15', Componente: Escena15, duracion: largoEscena(15)},
  {nombre: '16 · Cierre', id: 'E16', Componente: Escena16, duracion: largoEscena(16, 18)},
  {nombre: 'Pantalla final', id: 'Final', Componente: PantallaFinal, duracion: 450},
];

export const FUNDIDO_025 = 12;

export const DURACION_025_V1 =
  ESCENAS_025_V1.reduce((total, e) => total + e.duracion, 0) - FUNDIDO_025 * (ESCENAS_025_V1.length - 1);

export const INICIOS_025_V1 = ESCENAS_025_V1.map((_, i) =>
  ESCENAS_025_V1.slice(0, i).reduce((t, e) => t + e.duracion - FUNDIDO_025, 0),
);

export const Video025v1: React.FC = () => (
  <>
    <TransitionSeries style={{backgroundColor: '#071e1b'}}>
      {ESCENAS_025_V1.map(({nombre, Componente, duracion}, i) => (
        <React.Fragment key={nombre}>
          {i > 0 ? (
            <TransitionSeries.Transition
              presentation={fade()}
              timing={linearTiming({durationInFrames: FUNDIDO_025})}
            />
          ) : null}
          <TransitionSeries.Sequence name={nombre} durationInFrames={duracion}>
            <Componente />
          </TransitionSeries.Sequence>
        </React.Fragment>
      ))}
    </TransitionSeries>
    <Musica025 inicios={INICIOS_025_V1} duracion={DURACION_025_V1} />
  </>
);
