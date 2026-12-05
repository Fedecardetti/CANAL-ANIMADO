import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import React from "react";
import "../../../comun/fuentes";
import { Escena01 } from "./escenas/E01Gancho";
import { Escena02 } from "./escenas/E02Promesa";
import { Escena03 } from "./escenas/E03NoLoSentimos";
import { Escena04 } from "./escenas/E04QueTanRapido";
import { Escena05 } from "./escenas/E05Frenazo";
import { Escena06 } from "./escenas/E06NoAlEspacio";
import { Escena07 } from "./escenas/E07Viento";
import { Escena08 } from "./escenas/E08Oceanos";
import { Escena09 } from "./escenas/E09Despacio";
import { Escena10 } from "./escenas/E10DiaDeUnAno";
import { Escena11 } from "./escenas/E11MarSeMuda";
import { Escena12 } from "./escenas/E12NuevoMapa";
import { Escena13 } from "./escenas/E13ClimaPeso";
import { Escena14 } from "./escenas/E14CampoMagnetico";
import { Escena15 } from "./escenas/E15YaEstaPasando";
import { Escena16 } from "./escenas/E16Dinosaurios";
import { Escena17 } from "./escenas/E17Futuro";
import { Escena18 } from "./escenas/E18Cierre";
import { PantallaFinal } from "./escenas/Final";
import { Musica001v1 } from "./Musica";
import { Efectos001v1 } from "./Efectos";

// Ep001 v1 · "¿Qué pasaría si la Tierra dejara de girar?" completo.
// Cada escena dura lo que su narración (public/001-…/voz-v1/narracion.json) + 12 fotogramas antes
// y una pausa después; entre escenas hay un fundido de 12 fotogramas que se superpone.
type EscenaComponente = React.FC<{ style?: React.CSSProperties }>;

export const ESCENAS_001_V1: {
  nombre: string;
  Componente: EscenaComponente;
  duracion: number;
}[] = [
  { nombre: "1 · Gancho", Componente: Escena01, duracion: 329 },
  { nombre: "2 · Promesa", Componente: Escena02, duracion: 551 },
  { nombre: "3 · No lo sentimos", Componente: Escena03, duracion: 861 },
  { nombre: "4 · Qué tan rápido", Componente: Escena04, duracion: 1119 },
  { nombre: "5 · El frenazo", Componente: Escena05, duracion: 906 },
  { nombre: "6 · No al espacio", Componente: Escena06, duracion: 522 },
  { nombre: "7 · El viento", Componente: Escena07, duracion: 741 },
  { nombre: "8 · Los océanos", Componente: Escena08, duracion: 802 },
  { nombre: "9 · Despacio", Componente: Escena09, duracion: 1211 },
  { nombre: "10 · Un día de un año", Componente: Escena10, duracion: 683 },
  { nombre: "11 · El mar se muda", Componente: Escena11, duracion: 875 },
  { nombre: "12 · El nuevo mapa", Componente: Escena12, duracion: 599 },
  { nombre: "13 · Clima y peso", Componente: Escena13, duracion: 1069 },
  { nombre: "14 · Campo magnético", Componente: Escena14, duracion: 956 },
  { nombre: "15 · Ya está pasando", Componente: Escena15, duracion: 1015 },
  { nombre: "16 · Dinosaurios", Componente: Escena16, duracion: 606 },
  { nombre: "17 · El futuro", Componente: Escena17, duracion: 938 },
  { nombre: "18 · Cierre", Componente: Escena18, duracion: 446 },
  { nombre: "Pantalla final", Componente: PantallaFinal, duracion: 420 },
];

const FUNDIDO = 12;

// 14.433 fotogramas = 8 min 1,1 s a 30 fps; el cierre termina con la música.
export const DURACION_001_V1 =
  ESCENAS_001_V1.reduce((total, e) => total + e.duracion, 0) -
  FUNDIDO * (ESCENAS_001_V1.length - 1);

// Fotograma del video completo en que empieza cada escena (los fundidos se superponen).
const INICIOS = ESCENAS_001_V1.map((_, i) =>
  ESCENAS_001_V1.slice(0, i).reduce((t, e) => t + e.duracion - FUNDIDO, 0),
);

export const Video001v1: React.FC = () => {
  return (
    <>
      <TransitionSeries style={{ backgroundColor: "#0b0d17" }}>
        {ESCENAS_001_V1.map(({ nombre, Componente, duracion }, i) => (
          <React.Fragment key={nombre}>
            {i > 0 ? (
              <TransitionSeries.Transition
                presentation={fade()}
                timing={linearTiming({ durationInFrames: FUNDIDO })}
              />
            ) : null}
            <TransitionSeries.Sequence
              name={nombre}
              durationInFrames={duracion}
            >
              <Componente style={{ backgroundColor: "#0b0d17" }} />
            </TransitionSeries.Sequence>
          </React.Fragment>
        ))}
      </TransitionSeries>
      <Musica001v1 inicios={INICIOS} duracionTotal={DURACION_001_V1} />
      <Efectos001v1 inicios={INICIOS} />
    </>
  );
};
