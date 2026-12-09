import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import React from "react";
import "../../../comun/fuentes";
import { Escena01 } from "./escenas/E01Gancho";
import { Escena02 } from "./escenas/E02Respuesta";
import { Escena03 } from "./escenas/E03Orbita";
import { Escena04 } from "./escenas/E04Prueba";
import { Escena05 } from "./escenas/E05Inclinacion";
import { Escena06 } from "./escenas/E06Linterna";
import { Escena07 } from "./escenas/E07DiasLargos";
import { Escena08 } from "./escenas/E08Solsticios";
import { Escena09 } from "./escenas/E09Resumen";
import { Escena10 } from "./escenas/E10Retraso";
import { Escena11 } from "./escenas/E11Ecuador";
import { Escena12 } from "./escenas/E12Distancia";
import { Escena13 } from "./escenas/E13Urano";
import { Escena14 } from "./escenas/E14Derecha";
import { Escena15 } from "./escenas/E15DosDeEnero";
import { Escena16 } from "./escenas/E16Cierre";
import { Musica012 } from "./Musica";
import { PantallaFinal } from "./escenas/Final";
import { largoEscena } from "./tiempos";

// Ep012 v1 · "2 de enero: más cerca del Sol… ¿y hace frío?" completo (todavía sin música ni efectos).
// Cada escena dura lo que su narración (public/012-mas-cerca-del-sol-en-enero/voz-v1/narracion.json) + 12
// fotogramas antes y 24 después; entre escenas hay un fundido de 12 fotogramas que se superpone.
type EscenaComponente = React.FC<{ style?: React.CSSProperties }>;

export const ESCENAS_012_V1: {
  nombre: string;
  id: string;
  Componente: EscenaComponente;
  duracion: number;
}[] = [
  {
    nombre: "1 · Gancho",
    id: "E01",
    Componente: Escena01,
    duracion: largoEscena(1),
  },
  {
    nombre: "2 · La respuesta de siempre",
    id: "E02",
    Componente: Escena02,
    duracion: largoEscena(2),
  },
  {
    nombre: "3 · Una órbita casi redonda",
    id: "E03",
    Componente: Escena03,
    duracion: largoEscena(3),
  },
  {
    nombre: "4 · La prueba",
    id: "E04",
    Componente: Escena04,
    duracion: largoEscena(4),
  },
  {
    nombre: "5 · La Tierra está torcida",
    id: "E05",
    Componente: Escena05,
    duracion: largoEscena(5),
  },
  {
    nombre: "6 · La linterna",
    id: "E06",
    Componente: Escena06,
    duracion: largoEscena(6),
  },
  {
    nombre: "7 · Días largos, días cortos",
    id: "E07",
    Componente: Escena07,
    duracion: largoEscena(7),
  },
  {
    nombre: "8 · Solsticios y equinoccios",
    id: "E08",
    Componente: Escena08,
    duracion: largoEscena(8),
  },
  {
    nombre: "9 · Lo que decide de verdad",
    id: "E09",
    Componente: Escena09,
    duracion: largoEscena(9),
  },
  {
    nombre: "10 · El día más largo no es el más caluroso",
    id: "E10",
    Componente: Escena10,
    duracion: largoEscena(10),
  },
  {
    nombre: "11 · ¿Y si vives cerca del ecuador?",
    id: "E11",
    Componente: Escena11,
    duracion: largoEscena(11),
  },
  {
    nombre: "12 · ¿La distancia no hace nada?",
    id: "E12",
    Componente: Escena12,
    duracion: largoEscena(12),
  },
  {
    nombre: "13 · Un planeta acostado",
    id: "E13",
    Componente: Escena13,
    duracion: largoEscena(13),
  },
  {
    nombre: "14 · ¿Y si la Tierra estuviera derecha?",
    id: "E14",
    Componente: Escena14,
    duracion: largoEscena(14),
  },
  {
    nombre: "15 · El 2 de enero",
    id: "E15",
    Componente: Escena15,
    duracion: largoEscena(15),
  },
  {
    nombre: "16 · Cierre",
    id: "E16",
    Componente: Escena16,
    duracion: largoEscena(16, 18),
  },
  {
    nombre: "Pantalla final",
    id: "Final",
    Componente: PantallaFinal,
    duracion: 600,
  },
];

export const FUNDIDO_012 = 12;

export const DURACION_012_V1 =
  ESCENAS_012_V1.reduce((total, e) => total + e.duracion, 0) -
  FUNDIDO_012 * (ESCENAS_012_V1.length - 1);

// Fotograma del video completo en que empieza cada escena (los fundidos se superponen).
// Sirve para ubicar la música (Musica.tsx) y los efectos.
export const INICIOS_012_V1 = ESCENAS_012_V1.map((_, i) =>
  ESCENAS_012_V1.slice(0, i).reduce((t, e) => t + e.duracion - FUNDIDO_012, 0),
);

export const Video012v1: React.FC = () => (
  <>
    <TransitionSeries style={{ backgroundColor: "#0b0d17" }}>
      {ESCENAS_012_V1.map(({ nombre, Componente, duracion }, i) => (
        <React.Fragment key={nombre}>
          {i > 0 ? (
            <TransitionSeries.Transition
              presentation={fade()}
              timing={linearTiming({ durationInFrames: FUNDIDO_012 })}
            />
          ) : null}
          <TransitionSeries.Sequence name={nombre} durationInFrames={duracion}>
            <Componente style={{ backgroundColor: "#0b0d17" }} />
          </TransitionSeries.Sequence>
        </React.Fragment>
      ))}
    </TransitionSeries>
    <Musica012 inicios={INICIOS_012_V1} duracion={DURACION_012_V1} />
  </>
);
