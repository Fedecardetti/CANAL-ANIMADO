import { Interactive, interpolate } from "remotion";
import { Texto } from "../../../comun/graficos/Texto";
import { MapaPlano, aPlano } from "../../../comun/espacio/MapaPlano";
import {
  Ajo002,
  aparece,
  Etiqueta,
  limite,
  MapaAmerica,
  Marco,
  Nube,
  Pacifico,
  Pez,
  useEscena,
} from "./Elementos";

const Llega = () => {
  const { f, marca } = useEscena(7);
  const cambio = interpolate(
    f,
    [marca("vuelve"), marca("vuelve") + 100],
    [0, 1],
    limite,
  );
  return (
    <Marco
      numero={7}
      titulo="El Niño cambia el equilibrio"
      fuente="NOAA PMEL · recurrencia irregular: aproximadamente cada 2–7 años"
    >
      <Pacifico
        calor={cambio}
        viento={1 - cambio * 0.88}
        afloramiento={1 - cambio}
        nubes
      />
      <Texto
        name="Menos alisios"
        style={{
          left: 550,
          top: 225,
          fontSize: 42,
          color: "#f4c430",
          opacity: aparece(f, marca("se debilitan")),
        }}
      >
        LOS ALISIOS SE DEBILITAN
      </Texto>
      <Ajo002
        x={50}
        y={590}
        escala={0.62}
        pose="taza"
        expresion="sorprendido"
      />
      <Etiqueta x={400} y={930} opacidad={aparece(f, marca("las nubes"))}>
        El agua tibia y la lluvia se desplazan hacia el este →
      </Etiqueta>
      <Interactive.Svg
        name="Suelo seco de Asia"
        width={360}
        height={120}
        style={{
          position: "absolute",
          left: 250,
          top: 805,
          opacity: aparece(f, marca("se secan")),
        }}
      >
        <path
          d="M0 100L80 40L130 80L200 20M80 40L50 10M130 80L160 120M200 20L280 70L350 30"
          fill="none"
          stroke="#cba376"
          strokeWidth={7}
        />
      </Interactive.Svg>
    </Marco>
  );
};

const Circulo = () => {
  const { f, marca } = useEscena(8);
  const angulo = f / 90;
  return (
    <Marco
      numero={8}
      titulo="Un círculo que se alimenta solo"
      fuente="Jacob Bjerknes · Atmospheric teleconnections from the equatorial Pacific, 1969"
    >
      <Interactive.Svg
        name="Retroalimentación"
        width={1260}
        height={760}
        viewBox="0 0 1260 760"
        style={{ position: "absolute", left: 80, top: 230 }}
      >
        <circle
          cx={630}
          cy={380}
          r={260}
          fill="none"
          stroke="#29495b"
          strokeWidth={22}
        />
        <path
          d="M385 290A260 260 0 0 1 870 290l-55-25m55 25l4-60M870 480A260 260 0 0 1 500 610l35 50m-35-50l62-5M395 535A260 260 0 0 1 385 290l-45 30m45-30l15 58"
          fill="none"
          stroke="#f4c430"
          strokeWidth={9}
          strokeLinecap="round"
        />
        <circle
          cx={630 + Math.cos(angulo) * 260}
          cy={380 + Math.sin(angulo) * 260}
          r={13}
          fill="#fff4d2"
        />
        <rect x={430} y={45} width={400} height={110} rx={30} fill="#243e53" />
        <rect x={740} y={420} width={470} height={125} rx={30} fill="#243e53" />
        <rect x={15} y={420} width={465} height={125} rx={30} fill="#243e53" />
      </Interactive.Svg>
      <Texto
        name="Menos viento"
        style={{
          left: 515,
          top: 310,
          width: 390,
          textAlign: "center",
          fontSize: 48,
        }}
      >
        Menos viento
      </Texto>
      <Texto
        name="Más agua tibia"
        style={{
          left: 840,
          top: 665,
          width: 430,
          textAlign: "center",
          fontSize: 45,
          color: "#f4c430",
          opacity: aparece(f, marca("este se calienta")),
        }}
      >
        Más agua tibia en el este
      </Texto>
      <Texto
        name="Menor contraste"
        style={{
          left: 110,
          top: 665,
          width: 430,
          textAlign: "center",
          fontSize: 45,
          color: "#73dfd2",
          opacity: aparece(f, marca("diferencia se achica")),
        }}
      >
        Menor diferencia de temperatura
      </Texto>
      <Interactive.Div
        name="Ajo sigue el círculo"
        style={{
          position: "absolute",
          left: 1520 + Math.cos(f / 65) * 40,
          top: 430 + Math.sin(f / 65) * 45,
        }}
      >
        <Ajo002 x={0} y={0} escala={0.7} expresion="sorprendido" />
      </Interactive.Div>
      <Etiqueta
        x={1400}
        y={840}
        opacidad={aparece(f, marca("mil novecientos"))}
      >
        Bjerknes · 1969
      </Etiqueta>
    </Marco>
  );
};

const Medida = () => {
  const { f, marca } = useEscena(9);
  const punto = aPlano(-170, 5);
  return (
    <Marco
      numero={9}
      titulo="Un termómetro del tamaño de un océano"
      fuente="NOAA CPC · región Niño 3.4: 5° N–5° S, 170° O–120° O · también se evalúa la atmósfera"
    >
      <MapaPlano
        name="Región Niño 3.4"
        colorOceano="#123e5b"
        colorTierra="#548a79"
        opacidadContinentes={0.9}
        style={{ left: 180, top: 270, scale: 1.5, transformOrigin: "top left" }}
      >
        <rect
          x={punto.x}
          y={punto.y}
          width={111.11}
          height={22.22}
          fill="#e63946"
          opacity={0.8}
        />
        <rect
          x={punto.x - 3}
          y={punto.y - 3}
          width={117.11}
          height={28.22}
          fill="none"
          stroke="#f4c430"
          strokeWidth={2}
        />
      </MapaPlano>
      <Texto
        name="Medida de la franja"
        style={{
          left: 155,
          top: 700,
          width: 640,
          fontSize: 43,
          color: "#f4c430",
        }}
      >
        Niño 3.4 · ≈ 5.500 km
      </Texto>
      <Interactive.Div
        name="Umbral térmico"
        style={{
          position: "absolute",
          left: 1060,
          top: 630,
          backgroundColor: "#132332",
          borderRadius: 28,
          padding: "30px 44px",
          opacity: aparece(f, marca("medio grado")),
        }}
      >
        <div style={{ fontFamily: "Fredoka", fontSize: 92, color: "#f4c430" }}>
          +0,5 °C
        </div>
        <div style={{ fontFamily: "Nunito", fontSize: 33, color: "#fff4d2" }}>
          durante varios meses
        </div>
      </Interactive.Div>
      <Etiqueta y={930} opacidad={aparece(f, marca("cantidad enorme"))}>
        Medio grado × un océano = muchísimo calor
      </Etiqueta>
      <Ajo002 x={1600} y={600} escala={0.6} expresion="sorprendido" />
    </Marco>
  );
};

const Record = () => {
  const { f, marca } = useEscena(10);
  const fechas = ["1982–83", "1997–98", "2015–16", "2026–27"];
  const valores = [2.1, 2.4, 2.6, 2.7];
  const inicios = [
    marca("ochenta y dos"),
    marca("noventa y siete"),
    marca("dos mil quince"),
    marca("ya los superó"),
  ];
  return (
    <Marco
      numero={10}
      titulo="2026–27: un episodio excepcional"
      fuente="Comparación: ONI v6 (°C) · 2026 provisional · OMM, 3 dic 2026 · no confundir con el índice RONI"
    >
      <Interactive.Svg
        name="Comparación histórica ONI"
        width={1100}
        height={650}
        viewBox="0 0 1100 650"
        style={{ position: "absolute", left: 100, top: 280 }}
      >
        {[0, 1, 2, 3].map((v) => (
          <g key={v}>
            <line
              x1={40}
              x2={1080}
              y1={510 - v * 150}
              y2={510 - v * 150}
              stroke="#34516a"
              strokeWidth={2}
            />
            <text
              x={0}
              y={520 - v * 150}
              fill="#aabaca"
              fontFamily="Nunito"
              fontSize={28}
            >
              {v}
            </text>
          </g>
        ))}
        {valores.map((v, i) => {
          const alto = v * 150 * aparece(f, inicios[i]);
          return (
            <g key={fechas[i]}>
              <rect
                x={90 + i * 250}
                y={510 - alto}
                width={160}
                height={alto}
                rx={16}
                fill={i === 3 ? "#e63946" : "#2a9d8f"}
              />
              <text
                x={170 + i * 250}
                y={490 - alto}
                textAnchor="middle"
                fill="#fff4d2"
                fontFamily="Fredoka"
                fontSize={45}
                opacity={aparece(f, inicios[i])}
              >
                {v.toFixed(1).replace(".", ",")}
              </text>
              <text
                x={170 + i * 250}
                y={565}
                textAnchor="middle"
                fill="#fff4d2"
                fontFamily="Nunito"
                fontSize={33}
              >
                {fechas[i]}
              </text>
            </g>
          );
        })}
      </Interactive.Svg>
      <Texto
        name="Récord atribuido"
        style={{
          left: 1290,
          top: 285,
          width: 510,
          fontFamily: "Fredoka",
          fontSize: 54,
          color: "#f4c430",
          opacity: aparece(f, marca("Organización")),
        }}
      >
        El más fuerte desde 1950, según la OMM.
      </Texto>
      <Texto
        name="Mediciones semanales"
        style={{
          left: 1290,
          top: 530,
          width: 510,
          fontSize: 39,
          opacity: aparece(f, marca("últimas mediciones")),
        }}
      >
        NOAA · 12 nov 2026{"\n\n"}Niño 3.4: +2,5 °C{"\n"}Costa: +4,4 °C
      </Texto>
      <Etiqueta
        x={1290}
        y={830}
        color="#e98c85"
        opacidad={aparece(f, marca("muy fuerte"))}
      >
        MUY FUERTE
      </Etiqueta>
    </Marco>
  );
};

const Costa = () => {
  const { f, marca } = useEscena(11);
  const baja = aparece(f, marca("más abajo"));
  return (
    <Marco
      numero={11}
      titulo="Lluvia donde casi no llueve"
      fuente="ENFEN · comunicado citado por Andina, 1 dic 2026 · pronóstico, no certeza local"
    >
      <MapaAmerica>
        <path
          d="M-80 0L-81 5L-77 12L-71 17"
          fill="none"
          stroke="#f4c430"
          strokeWidth={2}
        />
        <circle cx={-79} cy={5} r={3} fill="#e63946" />
        <text x={-115} y={3} fill="#fff4d2" fontFamily="Nunito" fontSize={4}>
          ECUADOR
        </text>
        <text x={-110} y={14} fill="#fff4d2" fontFamily="Nunito" fontSize={5}>
          PERÚ
        </text>
      </MapaAmerica>
      <Interactive.Svg
        name="Lluvia sobre la costa"
        width={700}
        height={500}
        style={{ position: "absolute", left: 1040, top: 260 }}
      >
        <Nube x={80} y={40} lluvia escala={2} />
        <path d="M0 380Q150 250 400 340L700 390V500H0Z" fill="#b8a06a" />
        <path d="M0 440Q220 380 420 440L700 460V500H0Z" fill="#c7b57d" />
      </Interactive.Svg>
      <Texto
        name="Previsión de lluvia"
        style={{
          left: 1050,
          top: 770,
          width: 710,
          fontSize: 43,
          opacity: aparece(f, marca("por encima")),
        }}
      >
        Más lluvia en toda la costa.{"\n"}Posibles récords en el norte.
      </Texto>
      <Interactive.Svg
        name="Anchovetas buscan agua fría"
        width={700}
        height={220}
        style={{
          position: "absolute",
          left: 970,
          top: 530,
          opacity: aparece(f, marca("anchovetas")),
        }}
      >
        {Array.from({ length: 6 }, (_, i) => (
          <Pez
            key={i}
            x={80 + i * 80 + baja * 70}
            y={60 + (i % 2) * 45 + baja * 70}
            escala={0.45}
          />
        ))}
      </Interactive.Svg>
    </Marco>
  );
};

const Latinoamerica = () => {
  const { f, marca } = useEscena(12);
  const regiones = [
    {
      nombre: "Colombia",
      nota: "Menos lluvia · más calor",
      lon: -73,
      lat: 5,
      frase: "Colombia",
      color: "#f4c430",
    },
    {
      nombre: "Centroamérica",
      nota: "Canícula más larga",
      lon: -88,
      lat: 14,
      frase: "Corredor Seco",
      color: "#f4c430",
    },
    {
      nombre: "Amazonía",
      nota: "Sequía de 2023–24: también influyó el Atlántico",
      lon: -62,
      lat: -5,
      frase: "Amazonía",
      color: "#e98c85",
    },
    {
      nombre: "Sur de Brasil · Uruguay · NE argentino",
      nota: "Más lluvia en primavera y verano",
      lon: -55,
      lat: -29,
      frase: "sur de Brasil",
      color: "#73dfd2",
    },
    {
      nombre: "México",
      nota: "Invierno: más lluvia · verano: más seco",
      lon: -102,
      lat: 23,
      frase: "México",
      color: "#b7a4ff",
    },
  ];
  return (
    <Marco
      numero={12}
      titulo="En Latinoamérica, el efecto cambia"
      fuente="Patrones típicos, variables por región y estación · IDEAM · SMN · SINAE · NASA"
    >
      <MapaAmerica>
        {regiones.map((r) => (
          <g key={r.nombre} opacity={aparece(f, marca(r.frase))}>
            <circle cx={r.lon} cy={-r.lat} r={3.5} fill={r.color} />
            <circle
              cx={r.lon}
              cy={-r.lat}
              r={5 + Math.sin(f / 14) * 0.5}
              fill="none"
              stroke={r.color}
              strokeWidth={0.4}
            />
          </g>
        ))}
      </MapaAmerica>
      {regiones.map((r, i) => (
        <Interactive.Div
          key={r.nombre}
          name={r.nombre}
          style={{
            position: "absolute",
            left: 1000,
            top: 270 + i * 135,
            width: 780,
            opacity: aparece(f, marca(r.frase)),
            borderLeft: `6px solid ${r.color}`,
            paddingLeft: 25,
          }}
        >
          <div
            style={{
              fontFamily: "Fredoka",
              fontSize: i === 3 ? 35 : 43,
              color: r.color,
            }}
          >
            {r.nombre}
          </div>
          <div
            style={{
              fontFamily: "Nunito",
              fontSize: 29,
              color: "#fff4d2",
              lineHeight: 1.2,
              marginTop: 9,
            }}
          >
            {r.nota}
          </div>
        </Interactive.Div>
      ))}
    </Marco>
  );
};

export const Escena07 = Interactive.create({
  Component: Llega,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
export const Escena08 = Interactive.create({
  Component: Circulo,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
export const Escena09 = Interactive.create({
  Component: Medida,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
export const Escena10 = Interactive.create({
  Component: Record,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
export const Escena11 = Interactive.create({
  Component: Costa,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
export const Escena12 = Interactive.create({
  Component: Latinoamerica,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
