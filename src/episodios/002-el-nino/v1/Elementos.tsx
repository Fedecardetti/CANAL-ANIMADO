import React from "react";
import { Audio } from "@remotion/media";
import {
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Ajo } from "../../../comun/ajo/Ajo";
import { Fondo } from "../../../comun/graficos/Fondo";
import { Texto } from "../../../comun/graficos/Texto";
import { CONTINENTES } from "../../../comun/espacio/continentes";
import sincronizacion from "../../../../public/002-el-nino/sincronia-v1.json";

export const limite = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;
export const aparece = (f: number, desde = 0) =>
  interpolate(f, [desde, desde + 18], [0, 1], limite);
const normalizar = (t: string) =>
  t
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, "");
const palabrasNormalizadas = sincronizacion.map((e) =>
  e.palabras.map((p) => normalizar(p.palabra)),
);

export function useEscena(numero: number) {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const datos = sincronizacion[numero - 1];
  const marca = (frase: string) => {
    const palabras = normalizar(frase).split(" ");
    const i = palabrasNormalizadas[numero - 1].findIndex((_, n) =>
      palabras.every((p, k) => palabrasNormalizadas[numero - 1][n + k] === p),
    );
    if (i < 0)
      throw new Error(
        `Escena ${numero}: no se encontró «${frase}» en la narración`,
      );
    return 12 + Math.round(datos.palabras[i].inicio * fps);
  };
  return { f, marca };
}

export const Marco: React.FC<{
  numero: number;
  titulo: string;
  fuente?: string;
  children: React.ReactNode;
}> = ({ numero, titulo, fuente, children }) => (
  <>
    <Fondo name="Fondo oceánico" colorCentro="#182f49" colorBorde="#0b0d17" />
    <Texto
      name="Capítulo"
      style={{
        left: 100,
        top: 48,
        fontSize: 25,
        color: "#72c9c3",
        letterSpacing: 4,
      }}
    >
      EL NIÑO · {String(numero).padStart(2, "0")} / 17
    </Texto>
    <Texto
      name="Título de escena"
      style={{
        left: 100,
        top: 106,
        fontFamily: "Fredoka",
        fontSize: 72,
        fontWeight: 600,
      }}
    >
      {titulo}
    </Texto>
    {children}
    {fuente ? (
      <Texto
        name="Fuente"
        style={{ left: 100, top: 1010, fontSize: 23, color: "#aabaca" }}
      >
        {fuente}
      </Texto>
    ) : null}
    <Audio
      name="Narración Santiago"
      from={12}
      src={staticFile(
        `002-el-nino/voz-v1/escena-${String(numero).padStart(2, "0")}.mp3`,
      )}
    />
  </>
);

export const Ajo002: React.FC<{
  x?: number;
  y?: number;
  escala?: number;
  pose?: "lupa" | "taza" | "hombros" | "saludo" | "brazosArriba" | "reposo";
  expresion?: "feliz" | "sorprendido" | "pensativo" | "dudoso";
  paraguas?: boolean;
  navidad?: boolean;
}> = ({
  x = 1430,
  y = 490,
  escala = 0.8,
  pose = "lupa",
  expresion = "pensativo",
  paraguas = false,
  navidad = false,
}) => (
  <Interactive.Div
    name="Ajo y accesorios"
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: 360,
      height: 520,
      scale: escala,
      transformOrigin: "top left",
    }}
  >
    {navidad ? (
      <svg width={360} height={160} style={{ position: "absolute", top: 12, zIndex: 1 }}>
        <path
          d="M90 140 Q130 35 240 10 L285 78 Q185 35 255 140Z"
          fill="#e63946"
        />
        <path
          d="M90 140 Q180 118 255 140"
          stroke="#fff4d2"
          strokeWidth={24}
          strokeLinecap="round"
        />
        <circle cx={286} cy={80} r={20} fill="#fff4d2" />
      </svg>
    ) : null}
    {paraguas ? (
      <svg
        width={540}
        height={460}
        viewBox="0 0 540 460"
        style={{
          position: "absolute",
          left: -80,
          top: -115,
          overflow: "visible",
        }}
      >
        <path
          d="M300 90V400q0 40-36 14"
          fill="none"
          stroke="#fff4d2"
          strokeWidth={12}
          strokeLinecap="round"
        />
        <path
          d="M20 130Q270-100 520 130Q460 100 410 130Q350 100 300 130Q240 100 190 130Q100 90 20 130Z"
          fill="#f4c430"
        />
        <path
          d="M300 15Q205 40 190 130M300 15Q390 60 410 130"
          stroke="#c58f24"
          strokeWidth={5}
          fill="none"
        />
      </svg>
    ) : null}
    <Ajo
      name="Ajo"
      expresion={expresion}
      pose={pose}
      colorPiel="#f6a5c0"
      colorBranquias="#e05a8f"
      voltear={false}
      animado
      style={{ left: 0, top: 0 }}
    />
  </Interactive.Div>
);

export const Nube: React.FC<{
  x: number;
  y: number;
  lluvia?: boolean;
  escala?: number;
}> = ({ x, y, lluvia = false, escala = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <path
        d="M0 65Q-18 20 35 20Q50-25 96 7Q145-10 158 36Q198 35 195 65Z"
        fill="#d7e7ee"
      />
      {lluvia
        ? Array.from({ length: 9 }, (_, i) => (
            <line
              key={i}
              x1={10 + i * 21}
              x2={2 + i * 21}
              y1={85 + ((f * 3 + i * 11) % 105)}
              y2={101 + ((f * 3 + i * 11) % 105)}
              stroke="#67cfef"
              strokeWidth={5}
              opacity={0.7}
            />
          ))
        : null}
    </g>
  );
};

export const Pez: React.FC<{
  x: number;
  y: number;
  escala?: number;
  color?: string;
}> = ({ x, y, escala = 1, color = "#a8e1de" }) => (
  <g transform={`translate(${x} ${y}) scale(${escala})`}>
    <path d="M-45 0L-78-28V28Z" fill={color} />
    <ellipse rx={51} ry={21} fill={color} />
    <path d="M-5-18L-25-36L20-19" fill="#58a5b9" />
    <circle cx={33} cy={-4} r={4} fill="#0b0d17" />
  </g>
);

export const Ciudad: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Interactive.Svg
      name="Ciudad bajo la lluvia"
      width={1920}
      height={800}
      viewBox="0 0 1920 800"
      style={{ position: "absolute", top: 240 }}
    >
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i}>
          <rect
            x={i * 170 - 30}
            y={300 - (i % 3) * 95}
            width={145}
            height={400}
            rx={8}
            fill={i % 2 ? "#263953" : "#324c63"}
          />
          {Array.from({ length: 9 }, (_, j) => (
            <rect
              key={j}
              x={i * 170 - 7 + (j % 3) * 38}
              y={325 - (i % 3) * 95 + Math.floor(j / 3) * 65}
              width={18}
              height={30}
              fill="#f4c430"
              opacity={0.25 + (j % 3) * 0.2}
            />
          ))}
        </g>
      ))}
      <path d="M0 680H1920V800H0Z" fill="#172237" />
      <path
        d="M0 745H1920"
        stroke="#b3a36e"
        strokeWidth={8}
        strokeDasharray="90 60"
      />
      {Array.from({ length: 50 }, (_, i) => (
        <path
          key={i}
          d={`M${(i * 139) % 1920} ${(i * 97 + f * 7) % 680}l-12 28`}
          stroke="#8cc3e0"
          strokeWidth={3}
          opacity={0.28}
        />
      ))}
    </Interactive.Svg>
  );
};

export const Pacifico: React.FC<{
  calor?: number;
  viento?: number;
  afloramiento?: number;
  nubes?: boolean;
  peces?: boolean;
}> = ({
  calor = 0,
  viento = 1,
  afloramiento = 1,
  nubes = false,
  peces = false,
}) => {
  const f = useCurrentFrame();
  return (
    <Interactive.Svg
      name="Corte del Pacífico"
      width={1720}
      height={690}
      viewBox="0 0 1720 690"
      style={{ position: "absolute", left: 100, top: 250 }}
    >
      <rect x={0} y={330} width={1720} height={320} rx={32} fill="#124e73" />
      <path
        d={`M100 ${300 + calor * 32}Q800 330 1610 350L1610 ${360 + calor * 100}Q900 ${390 + calor * 65} 100 ${520 - calor * 55}Z`}
        fill="#f4c430"
        opacity={0.92}
      />
      <path
        d={`M100 ${300 + calor * 32}Q800 330 1610 350`}
        stroke="#fff4d2"
        strokeWidth={5}
        fill="none"
      />
      <path d="M0 240L80 270L145 400L120 650H0Z" fill="#4e7561" />
      <path d="M1720 215L1630 250L1580 410L1595 650H1720Z" fill="#69806b" />
      {Array.from({ length: 6 }, (_, i) => (
        <g
          key={i}
          transform={`translate(${230 + i * 220 - ((f * 2 * viento) % 130)} 220)`}
          opacity={viento}
        >
          <path
            d="M140 0H0l30-20M0 0l30 20"
            fill="none"
            stroke="#fff4d2"
            strokeWidth={8}
            strokeLinecap="round"
          />
        </g>
      ))}
      <g opacity={afloramiento}>
        <path
          d="M1480 610V405l-30 40M1480 405l30 40"
          stroke="#64e0d1"
          strokeWidth={14}
          fill="none"
          strokeLinecap="round"
        />
        {Array.from({ length: 18 }, (_, i) => (
          <circle
            key={i}
            cx={1420 + (i % 4) * 30}
            cy={410 + ((i * 31 - f * 1.5 + 2000) % 210)}
            r={4}
            fill="#8de2b7"
          />
        ))}
      </g>
      {nubes ? (
        <>
          <Nube x={210 + calor * 1100} y={30} lluvia escala={1.5} />
          <path
            d={`M${320 + calor * 1100} 310v-70l-16 20m16-20l16 20`}
            stroke="#e6a54b"
            strokeWidth={8}
            fill="none"
          />
        </>
      ) : null}
      {peces
        ? Array.from({ length: 9 }, (_, i) => (
            <Pez
              key={i}
              x={1160 + (i % 3) * 105 + Math.sin(f / 28 + i) * 16}
              y={460 + Math.floor(i / 3) * 55}
              escala={0.6}
            />
          ))
        : null}
      <text x={10} y={185} fill="#fff4d2" fontFamily="Fredoka" fontSize={36}>
        ASIA · INDONESIA
      </text>
      <text x={1290} y={185} fill="#fff4d2" fontFamily="Fredoka" fontSize={36}>
        SUDAMÉRICA
      </text>
      <text x={600} y={600} fill="#83bbd1" fontFamily="Nunito" fontSize={31}>
        Océano Pacífico · corte esquemático
      </text>
    </Interactive.Svg>
  );
};

// El mapa hereda los contornos propios del canal; las coordenadas geográficas se mantienen.
export const MapaAmerica: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => (
  <Interactive.Svg
    name="Mapa de Latinoamérica"
    width={820}
    height={760}
    viewBox="-122 -38 94 104"
    style={{ position: "absolute", left: 100, top: 230 }}
  >
    <rect x={-122} y={-38} width={94} height={104} rx={6} fill="#13334e" />
    {CONTINENTES.map((p, i) => (
      <path
        key={i}
        d={`M${p.map(([lon, lat]) => `${lon},${-lat}`).join("L")}Z`}
        fill="#42756d"
        stroke="#8bb8a2"
        strokeWidth={0.3}
      />
    ))}
    <line
      x1={-122}
      x2={-28}
      y1={0}
      y2={0}
      stroke="#c1ddcb"
      strokeWidth={0.35}
      strokeDasharray="2 2"
    />
    {children}
  </Interactive.Svg>
);

export const Etiqueta: React.FC<{
  children: React.ReactNode;
  x?: number;
  y?: number;
  color?: string;
  opacidad?: number;
}> = ({ children, x = 100, y = 870, color = "#f4c430", opacidad = 1 }) => (
  <Texto
    name="Idea clave"
    style={{
      left: x,
      top: y,
      fontSize: 46,
      color,
      opacity: opacidad,
      maxWidth: 1600,
      translate: "-3.6px -28.6px",
    }}
  >
    {children}
  </Texto>
);
