import React from "react";
import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { interpolate, staticFile } from "remotion";
import "../../../comun/fuentes";
import datos from "../../../../public/002-el-nino/sincronia-v1.json";
import {
  Escena01,
  Escena02,
  Escena03,
  Escena04,
  Escena05,
  Escena06,
} from "./EscenasA";
import {
  Escena07,
  Escena08,
  Escena09,
  Escena10,
  Escena11,
  Escena12,
} from "./EscenasB";
import {
  Escena13,
  Escena14,
  Escena15,
  Escena16,
  Escena17,
  PantallaFinal002,
} from "./EscenasC";
import { limite } from "./Elementos";

export const DURACION_002 =
  datos.reduce((n, e) => n + e.duracionFrames - 12, 0) + 600;
const fuente = staticFile(
  "001-si-la-tierra-dejara-de-girar/musica/musica-v1.mp3",
);
const entrada = datos[1].inicio;
const segunda = entrada + 390 * 30;

const nivel = (f: number) => {
  const hablando = Math.max(
    0,
    ...datos.map((e) =>
      interpolate(
        f,
        [
          e.inicio + 4,
          e.inicio + 12,
          e.inicio + 12 + e.duracion * 30,
          e.inicio + 20 + e.duracion * 30,
        ],
        [0, 1, 1, 0],
        limite,
      ),
    ),
  );
  return (
    (0.17 + (1 - hablando) * 0.12) *
    interpolate(f, [0, DURACION_002 - 90, DURACION_002 - 1], [1, 1, 0], limite)
  );
};

export const Video002v1: React.FC = () => (
  <>
    <TransitionSeries style={{ backgroundColor: "#0b0d17" }}>
      <TransitionSeries.Sequence
        name="01 · Gancho"
        durationInFrames={datos[0].duracionFrames}
      >
        <Escena01 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence
        name="02 · Promesa"
        durationInFrames={datos[1].duracionFrames}
      >
        <Escena02 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence
        name="03 · Navidad"
        durationInFrames={datos[2].duracionFrames}
      >
        <Escena03 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence
        name="04 · Pendiente"
        durationInFrames={datos[3].duracionFrames}
      >
        <Escena04 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence
        name="05 · Afloramiento"
        durationInFrames={datos[4].duracionFrames}
      >
        <Escena05 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence
        name="06 · Lluvia"
        durationInFrames={datos[5].duracionFrames}
      >
        <Escena06 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence
        name="07 · Llega El Niño"
        durationInFrames={datos[6].duracionFrames}
      >
        <Escena07 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence
        name="08 · Bjerknes"
        durationInFrames={datos[7].duracionFrames}
      >
        <Escena08 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence
        name="09 · Medición"
        durationInFrames={datos[8].duracionFrames}
      >
        <Escena09 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence
        name="10 · Récord"
        durationInFrames={datos[9].duracionFrames}
      >
        <Escena10 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence
        name="11 · Perú y Ecuador"
        durationInFrames={datos[10].duracionFrames}
      >
        <Escena11 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence
        name="12 · Latinoamérica"
        durationInFrames={datos[11].duracionFrames}
      >
        <Escena12 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence
        name="13 · Mundo y corales"
        durationInFrames={datos[12].duracionFrames}
      >
        <Escena13 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence
        name="14 · Calor global"
        durationInFrames={datos[13].duracionFrames}
      >
        <Escena14 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence
        name="15 · Incertidumbre"
        durationInFrames={datos[14].duracionFrames}
      >
        <Escena15 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence
        name="16 · Duración"
        durationInFrames={datos[15].duracionFrames}
      >
        <Escena16 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence
        name="17 · Cierre"
        durationInFrames={datos[16].duracionFrames}
      >
        <Escena17 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 12 })}
      />
      <TransitionSeries.Sequence name="Pantalla final" durationInFrames={600}>
        <PantallaFinal002 />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    {/* Dos cortes de la pista existente, fundidos durante 10 s; se evita su cierre original. */}
    <Audio
      name="Música del canal · primera parte"
      src={fuente}
      from={entrada}
      durationInFrames={400 * 30}
      volume={(f) =>
        nivel(f + entrada) *
        interpolate(f, [0, 60, 390 * 30, 400 * 30], [0, 1, 1, 0], limite)
      }
    />
    <Audio
      name="Música del canal · continuación"
      src={fuente}
      from={segunda}
      trimBefore={180 * 30}
      durationInFrames={DURACION_002 - segunda}
      volume={(f) =>
        nivel(f + segunda) * interpolate(f, [0, 300], [0, 1], limite)
      }
    />
  </>
);
