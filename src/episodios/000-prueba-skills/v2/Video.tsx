import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import "../../../comun/fuentes";
import { AjoActuado } from "./AjoActuado";
import { actuacion, curva } from "./actuacion";

export const PruebaSkills: React.FC = () => {
  const f = useCurrentFrame();
  const p = actuacion(f);
  const pulso = curva(f, [110, 118, 138], [0, 1, 0]);
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0d17", overflow: "hidden" }}>
      <Interactive.Div
        name="Laboratorio nocturno"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 52% 42%, #283457 0%, #11172d 48%, #0b0d17 85%)",
        }}
      />
      <Interactive.Div
        name="Curiosolote"
        style={{
          position: "absolute",
          left: 100,
          top: 72,
          fontFamily: "Nunito",
          fontWeight: 800,
          letterSpacing: 8,
          fontSize: 25,
          color: "#fff4d2",
          opacity: 0.65,
        }}
      >
        CURIOSOLOTE
      </Interactive.Div>
      <Interactive.Div
        name="Escenario y acción"
        style={{
          position: "absolute",
          inset: 0,
          scale: interpolate(
            f,
            [0, 110, 155, 260, 299],
            [1, 1.04, 1, 1.04, 1.04],
          ),
          transformOrigin: "50% 60%",
        }}
      >
        <Interactive.Svg
          name="Laboratorio"
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute" }}
        >
          <defs>
            <linearGradient id="suelo-skills" x2="0" y2="1">
              <stop stopColor="#25324c" />
              <stop offset="1" stopColor="#0b0d17" />
            </linearGradient>
          </defs>
          <path
            d="M 0 880 Q 960 820 1920 880 V 1080 H 0 Z"
            fill="url(#suelo-skills)"
          />
          <path
            d="M 210 220 H 440 M 210 490 H 430 M 1410 250 H 1700 M 1460 520 H 1740"
            stroke="#2b3851"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <g fill="none" stroke="#3e5366" strokeWidth="5" opacity="0.5">
            <path d="M 280 220 V 175 L 260 145 V 90 H 300 V 145 L 320 175 V 220 Z" />
            <path d="M 1510 250 V 210 L 1550 150 V 95 H 1600 V 150 L 1640 210 V 250 Z" />
            <circle cx="328" cy="414" r="70" />
            <ellipse cx="328" cy="414" rx="28" ry="70" />
            <path d="M 258 414 H 398" />
          </g>
          <path
            d="M 1518 224 L 1558 170 H 1592 L 1632 224 Z"
            fill="#2a9d8f"
            opacity="0.23"
          />
          <ellipse
            cx="1185"
            cy="925"
            rx="390"
            ry="36"
            fill="#040610"
            opacity="0.45"
          />
          <path
            d="M 940 710 L 910 914 M 1425 710 L 1460 914"
            stroke="#293754"
            strokeWidth="26"
            strokeLinecap="round"
          />
          <rect
            x="885"
            y="687"
            width="590"
            height="34"
            rx="17"
            fill="#526080"
          />
          <rect x="885" y="687" width="590" height="8" rx="4" fill="#7d8ba5" />
          <ellipse
            cx={p.esferaX}
            cy="684"
            rx={40 - curva(f, [132, 180, 240], [0, 25, 15])}
            ry="7"
            fill="#060a16"
            opacity={curva(f, [132, 165, 240], [0.5, 0.1, 0.2])}
          />
        </Interactive.Svg>
        <Interactive.Div
          name="Ajo · actuación experimental"
          style={{
            position: "absolute",
            left: 480,
            top: 190,
            width: 504,
            height: 728,
          }}
        >
          <AjoActuado />
        </Interactive.Div>
        <Interactive.Svg
          name="Esfera y luz"
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: "absolute" }}
        >
          <defs>
            <radialGradient id="halo-skills">
              <stop stopColor="#f4c430" stopOpacity="0.4" />
              <stop offset="1" stopColor="#f4c430" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="esfera-skills" cx="32%" cy="28%">
              <stop stopColor={p.luz > 0 ? "#fffbea" : "#91aecc"} />
              <stop
                offset="0.45"
                stopColor={p.luz > 0 ? "#ffe187" : "#537794"}
              />
              <stop offset="1" stopColor={p.luz > 0 ? "#e9a618" : "#2b425e"} />
            </radialGradient>
          </defs>
          <g transform={`translate(${p.esferaX} ${p.esferaY})`}>
            <circle
              r={140 + 15 * Math.sin(f / 9)}
              fill="url(#halo-skills)"
              opacity={p.luz}
            />
            <circle
              r={36 + curva(f, [112, 140], [0, 110])}
              fill="none"
              stroke="#fff4d2"
              strokeWidth="4"
              opacity={pulso}
            />
            <circle r="36" fill="url(#esfera-skills)" />
            <ellipse
              cx="-10"
              cy="-13"
              rx="10"
              ry="7"
              fill="white"
              opacity="0.65"
            />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <path
                key={i}
                d="M 53 0 H 70"
                transform={`rotate(${i * 60 + f * 0.3})`}
                stroke="#ffe187"
                strokeWidth="3"
                strokeLinecap="round"
                opacity={p.luz * (0.45 + 0.25 * Math.sin(f / 9 + i))}
              />
            ))}
          </g>
        </Interactive.Svg>
      </Interactive.Div>
      <Interactive.Div
        name="Cierre"
        style={{
          position: "absolute",
          left: 1100,
          top: 390,
          width: 650,
          fontFamily: "Fredoka",
          fontSize: 73,
          lineHeight: 1.08,
          color: "#fff4d2",
          opacity: interpolate(f, [248, 270], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(f, [248, 270], ["0px 20px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Todo empieza
        <br />
        con curiosidad.
      </Interactive.Div>
      <Audio
        name="Música del canal"
        src={staticFile(
          "001-si-la-tierra-dejara-de-girar/musica/musica-v1.mp3",
        )}
        trimBefore={1800}
        volume={(frame) =>
          interpolate(frame, [0, 12, 265, 299], [0, 0.45, 0.45, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        }
      />
    </AbsoluteFill>
  );
};
