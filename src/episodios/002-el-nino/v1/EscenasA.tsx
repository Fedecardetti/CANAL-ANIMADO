import { Interactive, interpolate } from "remotion";
import { Tierra } from "../../../comun/espacio/Tierra";
import { Texto } from "../../../comun/graficos/Texto";
import { Calendario, Termometro } from "../../../comun/objetos/Instrumentos";
import { Taza } from "../../../comun/objetos/Hogar";
import {
  Ajo002,
  aparece,
  Ciudad,
  Etiqueta,
  limite,
  Marco,
  Nube,
  Pacifico,
  Pez,
  useEscena,
} from "./Elementos";

const Gancho = () => {
  const { f, marca } = useEscena(1);
  const cambio = marca("Y ahora mismo");
  return (
    <Marco
      numero={1}
      titulo="¿Quién mueve tu lluvia?"
      fuente="Anomalías del Pacífico · NOAA, 12 nov 2026"
    >
      <Interactive.Div
        name="De tu calle al océano"
        style={{
          position: "absolute",
          inset: 0,
          opacity: interpolate(f, [cambio, cambio + 24], [1, 0], limite),
          scale: interpolate(f, [cambio - 20, cambio + 24], [1, 0.55], limite),
        }}
      >
        <Ciudad />
        <Ajo002 x={740} y={430} escala={1} paraguas expresion="sorprendido" />
      </Interactive.Div>
      <Interactive.Div
        name="El mar lejano"
        style={{ position: "absolute", inset: 0, opacity: aparece(f, cambio) }}
      >
        <Tierra
          name="El Pacífico"
          longitud={-150}
          inclinacion={0}
          colorOceano="#1f6d91"
          colorTierra="#52a082"
          ecuador
          sombra
          style={{
            left: 350,
            top: 350,
            scale: 1.5,
            transformOrigin: "top left",
          }}
        />
        <Interactive.Svg
          name="Franja cálida ecuatorial"
          width={600}
          height={600}
          style={{
            position: "absolute",
            left: 350,
            top: 350,
            opacity: aparece(f, marca("más de tres")),
          }}
        >
          <ellipse
            cx={380}
            cy={305}
            rx={195}
            ry={20}
            fill="#e63946"
            opacity={0.65}
          />
          <ellipse
            cx={390}
            cy={305}
            rx={150}
            ry={9}
            fill="#f4c430"
            opacity={0.85}
          />
        </Interactive.Svg>
        <Termometro
          name="Anomalía cálida"
          nivel={interpolate(f, [cambio, cambio + 100], [0.1, 0.9], limite)}
          color="#e63946"
          style={{ left: 1280, top: 330 }}
        />
        <Texto
          name="Más de tres grados"
          style={{
            left: 1460,
            top: 430,
            fontFamily: "Fredoka",
            fontSize: 100,
            color: "#f4c430",
            opacity: aparece(f, marca("más de tres")),
          }}
        >
          +3 °C
        </Texto>
        <Etiqueta x={1130} y={800} opacidad={aparece(f, marca("más de tres"))}>
          Por encima de lo normal
        </Etiqueta>
      </Interactive.Div>
    </Marco>
  );
};

const Promesa = () => {
  const { f, marca } = useEscena(2);
  return (
    <Marco
      numero={2}
      titulo="EL NIÑO"
      fuente="Un fenómeno del océano y la atmósfera · 2026–27"
    >
      <Pacifico calor={0.95} viento={0.2} afloramiento={0.15} nubes />
      <Texto
        name="Pacífico ecuatorial"
        style={{
          left: 610,
          top: 465,
          fontFamily: "Fredoka",
          fontSize: 58,
          color: "#f4c430",
        }}
      >
        OCÉANO PACÍFICO
      </Texto>
      <Etiqueta x={110} y={920} opacidad={aparece(f, marca("cómo funciona"))}>
        01 · Cómo funciona
      </Etiqueta>
      <Etiqueta x={685} y={920} opacidad={aparece(f, marca("qué le hace"))}>
        02 · Tu país
      </Etiqueta>
      <Etiqueta x={1190} y={920} opacidad={aparece(f, marca("por qué"))}>
        03 · El récord de 2026
      </Etiqueta>
    </Marco>
  );
};

const Nombre = () => {
  const { f, marca } = useEscena(3);
  return (
    <Marco
      numero={3}
      titulo="Un nombre de Navidad"
      fuente="Paita, Perú · relato de Camilo Carrillo ante la Sociedad Geográfica de Lima, 1892"
    >
      <Interactive.Svg
        name="Puerto de Paita"
        width={1200}
        height={660}
        viewBox="0 0 1200 660"
        style={{ position: "absolute", left: 100, top: 260 }}
      >
        <rect width={1200} height={660} rx={35} fill="#273a43" />
        <circle cx={920} cy={115} r={65} fill="#e8c874" opacity={0.7} />
        <path d="M0 340L130 170L240 320L420 220L650 345Z" fill="#6d7563" />
        <path d="M0 370H1200V660H0Z" fill="#235773" />
        {Array.from({ length: 8 }, (_, i) => (
          <path
            key={i}
            d={`M${(i * 180 + f / 2) % 1100} ${420 + (i % 3) * 85}q45-18 90 0t90 0`}
            fill="none"
            stroke="#b4d4d7"
            strokeWidth={3}
            opacity={0.3}
          />
        ))}
        <path
          d="M0 390H310V420H0M80 420V610M250 420V610"
          fill="none"
          stroke="#aa8050"
          strokeWidth={25}
        />
        <g transform={`translate(480 ${440 + Math.sin(f / 32) * 7})`}>
          <path d="M-130 0H170L110 85H-70Z" fill="#bd915e" />
          <path d="M-90 18H135" stroke="#ebca8b" strokeWidth={10} />
          <path
            d="M10 0V-200L135-20H10"
            fill="#eee0b5"
            stroke="#aa8050"
            strokeWidth={7}
          />
        </g>
        <path
          d={`M870 330Q750 ${500 - aparece(f, marca("escasa")) * 130} 1070 350`}
          fill="none"
          stroke="#d3bf98"
          strokeWidth={6}
        />
        {Array.from({ length: 4 }, (_, i) => (
          <g key={i} opacity={1 - aparece(f, marca("escasa"))}>
            <Pez x={810 + i * 60} y={500 + (i % 2) * 50} escala={0.5} />
          </g>
        ))}
        <Nube x={170} y={70} escala={1.1} />
      </Interactive.Svg>
      <Calendario
        name="Navidad"
        dia={25}
        etiqueta="DICIEMBRE"
        style={{ left: 1440, top: 270, opacity: aparece(f, marca("Navidad")) }}
      />
      <Texto
        name="La corriente del Niño"
        style={{
          left: 1350,
          top: 620,
          width: 450,
          fontFamily: "Fredoka",
          fontSize: 56,
          textAlign: "center",
          color: "#f4c430",
          opacity: aparece(f, marca("corriente del Niño")),
        }}
      >
        La corriente del Niño
      </Texto>
      <Etiqueta y={940} opacidad={aparece(f, marca("mil ochocientos noventa"))}>
        1892 · Capitán Camilo Carrillo
      </Etiqueta>
    </Marco>
  );
};

const Pendiente = () => {
  const { f, marca } = useEscena(4);
  const taza = f >= marca("Como cuando") && f < marca("Tanto la empujan");
  return (
    <Marco
      numero={4}
      titulo="El océano tiene una pendiente"
      fuente="NOAA PMEL · condiciones normales · alturas y temperaturas esquemáticas"
    >
      {!taza ? (
        <>
          <Pacifico />
          <Etiqueta x={700} y={235}>
            ALISIOS ←
          </Etiqueta>
          <Etiqueta x={250} y={770} opacidad={aparece(f, marca("ocho grados"))}>
            ≈ 28–30 °C
          </Etiqueta>
          <Etiqueta
            x={1190}
            y={770}
            color="#73dfd2"
            opacidad={aparece(f, marca("ocho grados"))}
          >
            ≈ 20 °C
          </Etiqueta>
          <Etiqueta y={930} opacidad={aparece(f, marca("medio metro"))}>
            +0,5 m en Indonesia · inclinación exagerada para verla
          </Etiqueta>
        </>
      ) : (
        <>
          <Ajo002 x={340} y={300} escala={1.15} pose="taza" expresion="feliz" />
          <Taza
            name="El océano en una taza"
            color="#e63946"
            style={{ left: 1120, top: 475, scale: 2.4 }}
          />
          <Interactive.Svg
            name="Soplar empuja el agua"
            width={600}
            height={220}
            style={{ position: "absolute", left: 750, top: 320 }}
          >
            <path
              d="M0 140Q220 70 410 140l-40-30M410 140l-40 20"
              fill="none"
              stroke="#fff4d2"
              strokeWidth={9}
              strokeDasharray="26 15"
              strokeDashoffset={-f * 3}
            />
          </Interactive.Svg>
          <Etiqueta x={590} y={880}>
            El viento empuja el agua superficial.
          </Etiqueta>
        </>
      )}
    </Marco>
  );
};

const Afloramiento = () => {
  const { f, marca } = useEscena(5);
  const lima = f >= marca("Lima");
  return (
    <Marco
      numero={5}
      titulo={lima ? "Lima: junto a un mar frío" : "El regalo del agua fría"}
      fuente="NOAA Ocean Service · SENAMHI, normales 1991–2020 (aeropuerto de Lima)"
    >
      {!lima ? (
        <>
          <Pacifico peces={f >= marca("anchovetas")} />
          <Etiqueta
            x={1180}
            y={235}
            color="#73dfd2"
            opacidad={aparece(f, marca("afloramiento"))}
          >
            AFLORAMIENTO ↑
          </Etiqueta>
          <Etiqueta y={925} opacidad={aparece(f, marca("nutrientes"))}>
            Agua fría + nutrientes → vida marina
          </Etiqueta>
          <Interactive.Svg
            name="Pelícano y lobo marino"
            width={600}
            height={300}
            style={{
              position: "absolute",
              left: 240,
              top: 500,
              opacity: aparece(f, marca("aves")),
            }}
          >
            <ellipse cx={130} cy={155} rx={80} ry={50} fill="#eee7d2" />
            <path d="M100 145Q50 35 10 130Q60 160 100 145" fill="#8a9fa6" />
            <path d="M165 130Q150 30 210 45L280 75L214 85V137" fill="#eee7d2" />
            <path d="M210 58L290 77L210 92Z" fill="#e5b657" />
            <circle cx={203} cy={55} r={5} fill="#0b0d17" />
            <path
              d="M360 240Q320 130 400 125Q445 130 440 180L535 240Z"
              fill="#8b9da7"
            />
            <circle cx={403} cy={146} r={5} fill="#0b0d17" />
            <path d="M410 180L480 260L405 240" fill="#657d8a" />
          </Interactive.Svg>
        </>
      ) : (
        <>
          <Interactive.Svg
            name="Lima y pluviómetro"
            width={1500}
            height={650}
            style={{ position: "absolute", left: 160, top: 260 }}
          >
            <Nube x={140} y={60} escala={2} />
            <Nube x={540} y={100} escala={1.5} />
            {Array.from({ length: 6 }, (_, i) => (
              <rect
                key={i}
                x={i * 145}
                y={350 - (i % 2) * 110}
                width={115}
                height={240 + (i % 2) * 110}
                fill="#658387"
              />
            ))}
            <path
              d="M1100 180V590H1290V180"
              fill="#243f56"
              stroke="#fff4d2"
              strokeWidth={8}
            />
            <rect x={1105} y={580} width={180} height={10} fill="#54c9e5" />
            {Array.from({ length: 6 }, (_, i) => (
              <path
                key={i}
                d={`M1260 ${230 + i * 60}h30`}
                stroke="#fff4d2"
                strokeWidth={4}
              />
            ))}
          </Interactive.Svg>
          <Texto
            name="Menos de un centímetro"
            style={{
              left: 980,
              top: 335,
              width: 760,
              textAlign: "center",
              fontFamily: "Fredoka",
              fontSize: 100,
              color: "#f4c430",
            }}
          >
            &lt; 1 cm / año
          </Texto>
          <Etiqueta y={940}>Cielo gris no siempre significa lluvia.</Etiqueta>
        </>
      )}
    </Marco>
  );
};

const Lluvia = () => {
  const { f, marca } = useEscena(6);
  return (
    <Marco
      numero={6}
      titulo="La lluvia sigue al calor"
      fuente="Circulación de Walker · esquema simplificado del Pacífico ecuatorial"
    >
      <Pacifico nubes />
      <Interactive.Svg
        name="Circulación del aire"
        width={1720}
        height={460}
        style={{
          position: "absolute",
          left: 100,
          top: 240,
          opacity: aparece(f, marca("sube")),
        }}
      >
        <path
          d="M460 300C450-50 1250-50 1250 310l-25-30m25 30l25-30"
          fill="none"
          stroke="#e8b554"
          strokeWidth={7}
          strokeDasharray="22 15"
          strokeDashoffset={-f * 1.8}
        />
        <path
          d="M1420 330H450l35-25m-35 25l35 25"
          fill="none"
          stroke="#90bed2"
          strokeWidth={7}
        />
      </Interactive.Svg>
      <Etiqueta x={190} y={920}>
        ASIA · Lado lluvioso
      </Etiqueta>
      <Etiqueta
        x={1110}
        y={920}
        color="#74dcd2"
        opacidad={aparece(f, marca("aire baja"))}
      >
        SUDAMÉRICA · Lado seco
      </Etiqueta>
    </Marco>
  );
};

export const Escena01 = Interactive.create({
  Component: Gancho,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
export const Escena02 = Interactive.create({
  Component: Promesa,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
export const Escena03 = Interactive.create({
  Component: Nombre,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
export const Escena04 = Interactive.create({
  Component: Pendiente,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
export const Escena05 = Interactive.create({
  Component: Afloramiento,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
export const Escena06 = Interactive.create({
  Component: Lluvia,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
