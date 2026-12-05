import {
  Interactive,
  interpolate,
  interpolateColors,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { MapaPlano, aPlano } from "../../../comun/espacio/MapaPlano";
import { Tierra } from "../../../comun/espacio/Tierra";
import { Texto } from "../../../comun/graficos/Texto";
import { Fondo } from "../../../comun/graficos/Fondo";
import { Termometro } from "../../../comun/objetos/Instrumentos";
import {
  Ajo002,
  aparece,
  Ciudad,
  Etiqueta,
  limite,
  Marco,
  Nube,
  Pez,
  useEscena,
} from "./Elementos";

const Mundo = () => {
  const { f, marca } = useEscena(13);
  const coral = f >= marca("bajo el agua");
  const blanco = interpolate(
    f,
    [marca("expulsan"), marca("blancos") + 25],
    [0, 1],
    limite,
  );
  return (
    <Marco
      numero={13}
      titulo={
        coral ? "Un arrecife que pierde su color" : "Del otro lado del mundo"
      }
      fuente={
        coral
          ? "NOAA Ocean Service · blanqueamiento: pérdida de las algas simbióticas"
          : "OMM · tendencias habituales; no todos los episodios tienen los mismos efectos"
      }
    >
      {!coral ? (
        <>
          <MapaPlano
            name="Impactos globales"
            colorOceano="#133c57"
            colorTierra="#4c8878"
            opacidadContinentes={1}
            style={{
              left: 160,
              top: 280,
              scale: 1.55,
              transformOrigin: "top left",
            }}
          >
            {[
              { lon: 117, lat: -3, t: "Indonesia" },
              { lon: 135, lat: -25, t: "Australia" },
              { lon: 25, lat: -27, t: "África austral" },
            ].map((r) => {
              const p = aPlano(r.lon, r.lat);
              return (
                <g key={r.t}>
                  <circle cx={p.x} cy={p.y} r={12} fill="#f4c430" />
                  <text
                    x={p.x}
                    y={p.y + 29}
                    textAnchor="middle"
                    fill="#fff4d2"
                    fontFamily="Nunito"
                    fontSize={17}
                  >
                    {r.t}
                  </text>
                </g>
              );
            })}
          </MapaPlano>
          <Etiqueta y={920}>
            Sequía en Indonesia, Australia y el sur de África
          </Etiqueta>
          <Texto
            name="Atlántico"
            style={{
              left: 630,
              top: 460,
              width: 500,
              textAlign: "center",
              fontSize: 42,
              color: "#fff4d2",
              opacity: aparece(f, marca("Atlántico")),
            }}
          >
            Atlántico:{"\n"}menos huracanes
          </Texto>
        </>
      ) : (
        <>
          <Interactive.Svg
            name="Arrecife vivo y blanqueado"
            width={1720}
            height={660}
            viewBox="0 0 1720 660"
            style={{ position: "absolute", left: 100, top: 260 }}
          >
            <rect width={1720} height={660} rx={30} fill="#103b57" />
            <path d="M0 570Q400 530 850 590T1720 565V660H0Z" fill="#566d70" />
            {Array.from({ length: 10 }, (_, i) => (
              <g
                key={i}
                transform={`translate(${90 + i * 170} ${570 + (i % 2) * 30})`}
              >
                <path
                  d="M0 0V-150M0-70Q-70-80-75-150M0-110Q70-110 70-200M0-145Q-30-170-20-230"
                  stroke={interpolateColors(
                    blanco,
                    [0, 1],
                    [i % 2 ? "#e05a8f" : "#f4a25f", "#eee9de"],
                  )}
                  strokeWidth={22}
                  fill="none"
                  strokeLinecap="round"
                />
                {Array.from({ length: 6 }, (_, j) => (
                  <circle
                    key={j}
                    cx={-35 + j * 16 + blanco * 40}
                    cy={-150 - j * 12 - blanco * 230}
                    r={6}
                    fill="#8bc38b"
                    opacity={1 - blanco}
                  />
                ))}
              </g>
            ))}
            <Pez x={300 + (f % 600)} y={150} escala={1} />
            <Pez x={1150 - (f % 500)} y={210} color="#e9b25a" escala={0.7} />
          </Interactive.Svg>
          <Etiqueta y={940}>
            Demasiado calor → pierde sus algas → se vuelve blanco
          </Etiqueta>
        </>
      )}
    </Marco>
  );
};

const Calor = () => {
  const { f, marca } = useEscena(14);
  const grafico = f >= marca("La NASA");
  return (
    <Marco
      numero={14}
      titulo="Un empujón extra al calor global"
      fuente="NASA, 18 ene 2017 · Copernicus, Global Climate Highlights 2024 · gráfico conceptual, no serie de mediciones"
    >
      {!grafico ? (
        <>
          <Tierra
            name="Calor del Pacífico"
            longitud={-145}
            inclinacion={10}
            colorOceano="#247a9a"
            colorTierra="#50a482"
            ecuador={false}
            sombra
            style={{ left: 660, top: 500, scale: 1.2 }}
          />
          <Interactive.Svg
            name="El océano como una olla"
            width={850}
            height={620}
            style={{ position: "absolute", left: 500, top: 250 }}
          >
            <path
              d="M180 240H660V400Q660 530 420 530Q180 530 180 400Z"
              fill="#577185"
            />
            <path
              d="M180 290H100V370H180M660 290H740V370H660"
              fill="none"
              stroke="#91a9b6"
              strokeWidth={22}
            />
            <g
              transform={`translate(0 ${-aparece(f, marca("destapas")) * 110})`}
            >
              <ellipse cx={420} cy={230} rx={265} ry={45} fill="#bacbd3" />
              <path
                d="M360 202v-38h120v38"
                stroke="#637988"
                strokeWidth={20}
                fill="none"
              />
            </g>
            {[0, 1, 2].map((i) => (
              <path
                key={i}
                d={`M${320 + i * 100} 220q-45-60 0-110t0-100`}
                fill="none"
                stroke="#fff4d2"
                strokeWidth={10}
                opacity={aparece(f, marca("destapas")) * 0.55}
              />
            ))}
          </Interactive.Svg>
          <Ajo002
            x={1430}
            y={430}
            escala={0.9}
            pose="brazosArriba"
            expresion="sorprendido"
          />
          <Etiqueta y={930}>Del mar a la atmósfera</Etiqueta>
        </>
      ) : (
        <>
          <Interactive.Svg
            name="Tendencia y empujones"
            width={1120}
            height={600}
            viewBox="0 0 1120 600"
            style={{ position: "absolute", left: 100, top: 300 }}
          >
            <path
              d="M60 40V510H1080"
              stroke="#6c879d"
              strokeWidth={5}
              fill="none"
            />
            <path
              d="M60 460L1060 230"
              stroke="#e63946"
              strokeWidth={8}
              fill="none"
            />
            <path
              d="M60 460L300 405L410 220L520 355L700 313L870 100L1060 230"
              stroke="#f4c430"
              strokeWidth={8}
              fill="none"
              strokeDasharray={1800}
              strokeDashoffset={1800 * (1 - aparece(f, marca("La NASA")))}
            />
            <text
              x={410}
              y={555}
              fill="#fff4d2"
              fontFamily="Nunito"
              fontSize={35}
              textAnchor="middle"
            >
              2016
            </text>
            <text
              x={870}
              y={555}
              fill="#fff4d2"
              fontFamily="Nunito"
              fontSize={35}
              textAnchor="middle"
            >
              2024
            </text>
          </Interactive.Svg>
          <Texto
            name="Aporte de El Niño en 2016"
            style={{
              left: 1280,
              top: 300,
              width: 530,
              fontSize: 42,
              color: "#f4c430",
            }}
          >
            2016: +0,12 °C{"\n"}por El Niño{"\n"}
            <span style={{ fontSize: 28 }}>Estimación NASA</span>
          </Texto>
          <Texto
            name="Récord de 2024"
            style={{
              left: 1280,
              top: 550,
              width: 530,
              fontSize: 42,
              color: "#fff4d2",
              opacity: aparece(f, marca("dos mil veinticuatro")),
            }}
          >
            2024: +1,60 °C{"\n"}sobre 1850–1900{"\n"}
            <span style={{ fontSize: 28 }}>Temperatura total · Copernicus</span>
          </Texto>
          <Etiqueta
            y={930}
            color="#e98c85"
            opacidad={aparece(f, marca("humanos"))}
          >
            El calentamiento de fondo es causado por los humanos.
          </Etiqueta>
        </>
      )}
    </Marco>
  );
};

const Incognita = () => {
  const { f, marca } = useEscena(15);
  const modelos = f >= marca("gran pregunta");
  const lluvia = f >= marca("Pero sí");
  return (
    <Marco
      numero={15}
      titulo={lluvia ? "Lo que sí sabemos" : "¿Habrá Niños más fuertes?"}
      fuente="OMM, 3 dic 2026 · IPCC AR6 WG1 · incertidumbre en ENSO; mayor variabilidad de lluvia"
    >
      {!modelos ? (
        <>
          <Interactive.Div
            name="Más calor en 2027"
            style={{position: 'absolute', left: 350, top: 370, width: 440, height: 410, borderRadius: 30, backgroundColor: '#fff4d2', overflow: 'hidden', textAlign: 'center'}}
          >
            <div style={{backgroundColor: '#e63946', padding: 22, fontFamily: 'Nunito', fontSize: 44, color: '#fff4d2'}}>CALOR GLOBAL</div>
            <div style={{paddingTop: 50, fontFamily: 'Fredoka', fontSize: 135, color: '#2b3160'}}>2027</div>
          </Interactive.Div>
          <Termometro
            name="Calor adicional"
            nivel={0.85}
            color="#e63946"
            style={{ left: 1110, top: 340, scale: 1.2 }}
          />
          <Etiqueta x={580} y={900}>
            El efecto puede durar más que el pico.
          </Etiqueta>
        </>
      ) : (
        <>
          <Interactive.Svg
            name="Modelos e incertidumbre"
            width={1120}
            height={600}
            style={{ position: "absolute", left: 100, top: 290 }}
          >
            <rect width={1120} height={600} rx={30} fill="#183e3c" />
            <path
              d="M80 70V510H1040"
              fill="none"
              stroke="#c1d5ca"
              strokeWidth={4}
            />
            {[0, 1, 2, 3, 4].map((i) => (
              <path
                key={i}
                d={`M80 440Q430 410 610 310T1030 ${lluvia ? 80 + i * 40 : 70 + i * 95}`}
                fill="none"
                stroke={i % 2 ? "#73dfd2" : "#f4c430"}
                strokeWidth={6}
                strokeDasharray="16 10"
                strokeDashoffset={-f / 3}
              />
            ))}
          </Interactive.Svg>
          <Ajo002
            x={1390}
            y={420}
            pose="hombros"
            expresion="dudoso"
            escala={0.85}
          />
          <Texto
            name="Pregunta abierta"
            style={{
              left: 1480,
              top: 250,
              fontFamily: "Fredoka",
              fontSize: 150,
              color: "#f4c430",
            }}
          >
            {lluvia ? "≈" : "?"}
          </Texto>
          <Etiqueta y={930}>
            {lluvia
              ? "Las lluvias sobre el Pacífico probablemente serán más extremas."
              : "Intensidad y frecuencia: los modelos no coinciden."}
          </Etiqueta>
        </>
      )}
    </Marco>
  );
};

const Duracion = () => {
  const { f, marca } = useEscena(16);
  const nina = f >= marca("La Niña");
  return (
    <Marco
      numero={16}
      titulo={nina ? "Y a veces llega La Niña" : "El pico no es el final"}
      fuente="NOAA, 12 nov 2026 · ENFEN citado el 1 dic · fechas de pronóstico sujetas a actualización"
    >
      {!nina ? (
        <>
          <Interactive.Svg
            name="Calendario del fenómeno"
            width={1700}
            height={590}
            viewBox="0 0 1700 590"
            style={{ position: "absolute", left: 100, top: 280 }}
          >
            <path d="M50 450H1650" stroke="#8fa9b4" strokeWidth={6} />
            <path
              d="M50 390Q210 100 460 100T850 270Q1100 400 1600 420"
              fill="none"
              stroke="#e63946"
              strokeWidth={12}
            />
            {[
              "NOV 2026",
              "DIC",
              "ENE 2027",
              "FEB",
              "MAR",
              "ABR",
              "MAY",
              "JUN",
              "JUL",
            ].map((m, i) => (
              <g key={m}>
                <path
                  d={`M${50 + i * 195} 435v30`}
                  stroke="#8fa9b4"
                  strokeWidth={5}
                />
                <text
                  x={50 + i * 195}
                  y={520}
                  fill="#fff4d2"
                  textAnchor={i === 0 ? "start" : i === 8 ? "end" : "middle"}
                  fontFamily="Nunito"
                  fontSize={27}
                >
                  {m}
                </text>
              </g>
            ))}
            <rect
              x={110}
              y={60}
              width={600}
              height={20}
              rx={15}
              fill="#f4c430"
            />
            <text
              x={170}
              y={35}
              fontFamily="Nunito"
              fontSize={32}
              fill="#f4c430"
            >
              Pico habitual: noviembre–febrero
            </text>
          </Interactive.Svg>
          <Etiqueta y={870} opacidad={aparece(f, marca("NOAA"))}>
            NOAA: debilitamiento a comienzos de 2027
          </Etiqueta>
          <Etiqueta
            y={940}
            color="#73dfd2"
            opacidad={aparece(f, marca("hasta julio"))}
          >
            ENFEN: efectos costeros posibles hasta julio
          </Etiqueta>
        </>
      ) : (
        <>
          <Interactive.Svg
            name="La Niña, fase fría"
            width={650}
            height={650}
            style={{ position: "absolute", left: 360, top: 270 }}
          >
            <path
              d="M325 30Q240 190 140 330Q60 560 325 600Q590 560 510 330Q410 190 325 30Z"
              fill="#57c8d4"
            />
            <circle cx={250} cy={380} r={17} fill="#14354c" />
            <circle cx={400} cy={380} r={17} fill="#14354c" />
            <path
              d="M260 460Q325 510 390 460"
              fill="none"
              stroke="#14354c"
              strokeWidth={12}
              strokeLinecap="round"
            />
            <path
              d="M140 325Q80 280 60 400M510 325Q570 280 590 400"
              fill="none"
              stroke="#279aaf"
              strokeWidth={35}
              strokeLinecap="round"
            />
          </Interactive.Svg>
          <Texto
            name="Fase fría"
            style={{
              left: 1120,
              top: 440,
              fontFamily: "Fredoka",
              fontSize: 100,
              color: "#73dfd2",
            }}
          >
            LA NIÑA
          </Texto>
          <Etiqueta x={1080} y={610}>
            El Pacífico se enfría.
          </Etiqueta>
        </>
      )}
    </Marco>
  );
};

const Cierre = () => {
  const { f, marca } = useEscena(17);
  return (
    <Marco
      numero={17}
      titulo="Un océano lejano. Tu clima."
      fuente="Los efectos varían: un evento local no se atribuye solo a El Niño."
    >
      <Ciudad />
      <Ajo002
        x={1250}
        y={425}
        escala={1}
        paraguas
        navidad
        pose="saludo"
        expresion="feliz"
      />
      <Texto
        name="Pregunta a la audiencia"
        style={{
          left: 120,
          top: 330,
          width: 1000,
          fontFamily: "Fredoka",
          fontSize: 90,
          color: "#f4c430",
          opacity: aparece(f, marca("Cómo se está")),
        }}
      >
        ¿Cómo se siente El Niño en tu país?
      </Texto>
      <Texto
        name="Comenta"
        style={{
          left: 130,
          top: 610,
          fontSize: 49,
          opacity: aparece(f, marca("Cuéntanos")),
        }}
      >
        Cuéntanos en los comentarios.
      </Texto>
      <Interactive.Svg
        name="Nube que saluda"
        width={300}
        height={180}
        style={{ position: "absolute", left: 500 + f / 3, top: 720 }}
      >
        <Nube x={20} y={50} />
        <circle cx={84} cy={90} r={6} fill="#2b3160" />
        <circle cx={133} cy={90} r={6} fill="#2b3160" />
        <path
          d="M90 110q18 20 35 0"
          stroke="#2b3160"
          strokeWidth={5}
          fill="none"
        />
      </Interactive.Svg>
    </Marco>
  );
};

const Final = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <>
      <Fondo name="Fondo final" colorCentro="#1a3049" colorBorde="#0b0d17" />
      <Interactive.Div
        name="Cierre con Ajo"
        style={{
          position: "absolute",
          inset: 0,
          opacity: interpolate(
            f,
            [0, 20, durationInFrames - 35, durationInFrames - 1],
            [0, 1, 1, 0],
            limite,
          ),
        }}
      >
        <Ajo002 x={160} y={330} escala={1.1} pose="saludo" expresion="feliz" />
        <Texto
          name="Sigue descubriendo"
          style={{
            left: 720,
            top: 190,
            fontFamily: "Fredoka",
            fontSize: 90,
            color: "#f4c430",
          }}
        >
          Sigue descubriendo.
        </Texto>
        <Texto
          name="Próximo video"
          style={{ left: 745, top: 345, fontSize: 44 }}
        >
          ¿Qué pasaría si la Tierra dejara de girar?
        </Texto>
        <Interactive.Div
          name="Espacio para video de YouTube"
          style={{
            position: "absolute",
            left: 780,
            top: 460,
            width: 820,
            height: 460,
            border: "4px solid #41647d",
            borderRadius: 26,
            backgroundColor: "#102539",
          }}
        />
        <Texto name="Suscripción" style={{ left: 120, top: 930, fontSize: 38 }}>
          Ciencia y curiosidades con Ajo
        </Texto>
      </Interactive.Div>
    </>
  );
};

export const Escena13 = Interactive.create({
  Component: Mundo,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
export const Escena14 = Interactive.create({
  Component: Calor,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
export const Escena15 = Interactive.create({
  Component: Incognita,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
export const Escena16 = Interactive.create({
  Component: Duracion,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
export const Escena17 = Interactive.create({
  Component: Cierre,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
export const PantallaFinal002 = Interactive.create({
  Component: Final,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
