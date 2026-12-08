import type React from 'react';
import {AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';
import voz01 from '../../../../public/001-si-la-tierra-dejara-de-girar/voz-v1/escena-01.json';
import voz03 from '../../../../public/001-si-la-tierra-dejara-de-girar/voz-v1/escena-03.json';
import voz04 from '../../../../public/001-si-la-tierra-dejara-de-girar/voz-v1/escena-04.json';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Estrellas} from '../../../comun/espacio/Estrellas';
import {proyectarPunto} from '../../../comun/espacio/proyeccion';
import {Tierra} from '../../../comun/espacio/Tierra';
import {Barra} from '../../../comun/graficos/Barra';
import {Fondo} from '../../../comun/graficos/Fondo';
import {Texto} from '../../../comun/graficos/Texto';
import {ap, avance, entra} from '../../../comun/shorts/animar';
import {MusicaShort, PreguntaCierre, SubtitulosShort} from '../../../comun/shorts/MarcoShort';
import {armarTramos, type Tramo, VozTramos} from '../../../comun/shorts/tramos';
import {Auto, CabinaFondo, CabinaFrente} from '../v1/objetos/Vehiculos';
import '../../../comun/fuentes';

// Short 01 v2 del 001 · "no lo sientes" (1080 × 1920). Reemplaza al Short 01 v1, que repetía el título en la
// primera frase y mostraba la escena horizontal en una caja chica (ver canal/voz.md).
// Usa la narración aprobada del 001 en otro orden, para arrancar con el dato:
//   1 · "Ahora mismo te mueves a más de mil kilómetros por hora… y nunca lo sentiste." (escena 1)
//       → la Tierra gira y Ajo toma café encima, tranquilo.
//   2 · "En Quito vas a unos mil seiscientos setenta…  En Madrid, a unos mil doscientos setenta y cinco." (escena 4)
//       → la Tierra se achica y aparecen las ciudades con una barra cada una.
//   3 · "Si vamos tan rápido, ¿por qué no lo notamos?… sin dar un solo frenazo." (escena 3)
//       → la pregunta, el avión con el vaso de agua, los cambios de velocidad y la Tierra que gira sin frenar.
// Cierra con una pregunta para comentar y el último cuadro repite el primero (loop).
const TRAMOS: Tramo[] = [
  {voz: voz01, desde: 0, hasta: 5.3},
  {voz: voz04, desde: 14.22, hasta: 28.22, mayuscula: true},
  {voz: voz03, desde: 1.88, hasta: 27.48, mayuscula: true},
];
export const T01 = armarTramos(TRAMOS, {antes: 4, entre: 12, despues: 90});

const C = {
  mil: T01.cue(1, 'mil'),
  nunca: T01.cue(1, 'nunca'),
  e2: T01.inicios[1],
  quito: T01.cue(2, 'Quito'),
  mexico: T01.cue(2, 'México'),
  buenos: T01.cue(2, 'Buenos'),
  madrid: T01.cue(2, 'Madrid'),
  e3: T01.inicios[2],
  vamos: T01.cue(3, 'vamos'),
  porQue: T01.cue(3, 'por'),
  misma: T01.cue(3, 'misma'),
  novecientos: T01.cue(3, 'novecientos'),
  vaso: T01.cue(3, 'vaso'),
  gota: T01.cue(3, 'gota'),
  cuerpo: T01.cue(3, 'cuerpo'),
  siente2: T01.cue(3, 'siente', 2),
  arranques: T01.cue(3, 'arranques'),
  curvas: T01.cue(3, 'curvas'),
  frenazos: T01.cue(3, 'frenazos'),
  tierra: T01.cue(3, 'Tierra'),
  miles: T01.cue(3, 'miles'),
  sin: T01.cue(3, 'sin', 2),
  finVoz: T01.fin(3),
};
const FIN = T01.total;

const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const CREMA = '#fff4d2';
const AMBAR = '#f4c430';
const NOCHE = '#0b0d17';
const TURQUESA_CLARO = '#5fe0d0';
const PIEL = '#f6a5c0';
const BRANQUIAS = '#e05a8f';

// La Tierra grande (principio y final) y la chica (ciudades). El dibujo de la Tierra mide 400 × 400 (radio 190).
const GRANDE = {cx: 540, cy: 930, s: 1.5};
const CHICA = {cx: 540, cy: 640, s: 0.95};
const INCLINACION = 15;
// Velocidad de giro en pantalla (grados por fotograma). La longitud de frente vuelve al valor del primer
// cuadro en el último (−35 y −395 son el mismo meridiano), así el loop empalma.
const GIRO = 0.15;
const LON_0 = -35;

// Velocidad de rotación por ciudad (las mismas de la escena 4 del 001: circunferencia ecuatorial / día sidéreo
// × coseno de la latitud). Las barras son proporcionales a 1.700 km/h.
const CIUDADES = [
  {nombre: 'Quito', valor: '1.674 km/h', lon: -78.5, lat: -0.2, color: '#e63946', clave: 'quito'},
  {nombre: 'Ciudad de México', valor: '1.579 km/h', lon: -99.1, lat: 19.4, color: '#7b61ff', clave: 'mexico'},
  {nombre: 'Buenos Aires', valor: '1.378 km/h', lon: -58.4, lat: -34.6, color: '#2a9d8f', clave: 'buenos'},
  {nombre: 'Madrid', valor: '1.275 km/h', lon: -3.7, lat: 40.4, color: AMBAR, clave: 'madrid'},
] as const;
const KMH = {quito: 1674, mexico: 1579, buenos: 1378, madrid: 1275} as const;

const Pastilla: React.FC<{nombre: string; texto: React.ReactNode; color?: string; top: number; estilo?: React.CSSProperties}> = ({nombre, texto, color = CREMA, top, estilo}) => (
  <Texto
    name={nombre}
    style={{left: 0, right: 0, marginLeft: 'auto', marginRight: 'auto', width: 'fit-content', top, padding: '10px 30px 14px', borderRadius: 40, backgroundColor: 'rgba(11,13,23,0.72)', fontSize: 44, color, whiteSpace: 'nowrap', ...estilo}}
  >
    {texto}
  </Texto>
);

const Rotulo: React.FC<{texto: string}> = ({texto}) => (
  <Interactive.Div
    name="Rótulo"
    style={{position: 'absolute', left: 0, right: 0, top: 104, textAlign: 'center', color: TURQUESA_CLARO, fontFamily: 'Nunito', fontWeight: 800, fontSize: 36, letterSpacing: 6, textShadow: `0 3px 0 ${NOCHE}, 0 0 18px rgba(11,13,23,0.9)`}}
  >
    {texto}
  </Interactive.Div>
);

// Flecha de giro alrededor de la Tierra grande: la mitad de atrás va antes de la Tierra y la de adelante después.
const AnilloGiro: React.FC<{frame: number; mitad: 'atras' | 'adelante'; opacidad: number}> = ({frame, mitad, opacidad}) => {
  const {cx, cy} = GRANDE;
  const rx = 340;
  const ry = 78;
  const y = cy + 36;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, opacity: opacidad}}>
      {mitad === 'atras' ? (
        <path d={`M ${cx + rx} ${y} A ${rx} ${ry} 0 0 0 ${cx - rx} ${y}`} stroke={AMBAR} strokeOpacity={0.35} strokeWidth={6} fill="none" strokeDasharray="20 18" strokeDashoffset={frame * 1.5} />
      ) : (
        <>
          <path d={`M ${cx - rx} ${y} A ${rx} ${ry} 0 0 0 ${cx + rx} ${y}`} stroke={AMBAR} strokeOpacity={0.85} strokeWidth={8} fill="none" strokeDasharray="20 18" strokeDashoffset={-frame * 1.5} strokeLinecap="round" />
          <path d={`M ${cx + rx - 34} ${y + 6} L ${cx + rx + 2} ${y - 8} L ${cx + rx - 18} ${y - 40}`} stroke={AMBAR} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </svg>
  );
};

export const Short01v2: React.FC = () => {
  const frame = useCurrentFrame();

  // La Tierra: grande al principio y al final, chica con las ciudades; oculta durante el avión y los cambios.
  const achica = avance(frame, C.e2 - 10, C.e2 + 14) * (1 - avance(frame, C.e3 + 30, C.e3 + 40));
  const cx = interpolate(achica, [0, 1], [GRANDE.cx, CHICA.cx]);
  const cy = interpolate(achica, [0, 1], [GRANDE.cy, CHICA.cy]);
  const s = interpolate(achica, [0, 1], [GRANDE.s, CHICA.s]);
  const tierraVisible = Math.max(1 - avance(frame, C.e3 - 10, C.e3 + 4), avance(frame, C.tierra - 10, C.tierra + 6));
  const lonCiudades = LON_0 - GIRO * (C.e2 - 10);
  const longitud =
    frame < C.e3 + 20
      ? interpolate(frame, [0, C.e2 - 10, C.e3 + 20], [LON_0, lonCiudades, lonCiudades - 0.015 * (C.e3 + 30 - C.e2)], fijo)
      : LON_0 - 360 + GIRO * (FIN - frame);
  const vista = {lon0: longitud, lat0: INCLINACION, cx: 200, cy: 200, r: 190};
  const estiloTierra = {left: cx - 200, top: cy - 200, scale: String(s)};

  // Ajo con su café arriba de la Tierra grande (principio y final).
  const ajoArriba = Math.max(ap(frame, -8, C.e2 + 2), ap(frame, C.tierra - 4));
  const anillo = Math.max(ap(frame, -8, C.e2 - 4), ap(frame, C.tierra));

  // Textos de arriba.
  const gancho = Math.max(ap(frame, -8, C.e2 - 4), ap(frame, C.finVoz - 6));
  const pregunta = ap(frame, C.porQue - 4, C.misma - 6);

  // El avión: entra con "Por la misma razón" y sigue mientras dice "El cuerpo no siente la velocidad".
  const avion = ap(frame, C.misma - 8, C.siente2 - 2, 10);
  // Los cambios de velocidad: "Siente los cambios de velocidad: los arranques, las curvas, los frenazos".
  const cambios = ap(frame, C.siente2 - 8, C.tierra - 8, 10);

  return (
    <AbsoluteFill style={{backgroundColor: NOCHE, overflow: 'hidden'}}>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde={NOCHE} />
      <Estrellas name="Estrellas" cantidad={170} semilla={11} />

      {/* La Tierra, que gira todo el tiempo */}
      <Interactive.Div name="Anillo de giro (atrás)" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: anillo * tierraVisible}}>
        <AnilloGiro frame={frame} mitad="atras" opacidad={1 - achica} />
      </Interactive.Div>
      <Tierra name="Tierra" longitud={longitud} inclinacion={INCLINACION} colorOceano="#3159b8" colorTierra="#45b07a" ecuador={false} sombra style={{...estiloTierra, opacity: tierraVisible}} />
      <Interactive.Svg name="Ciudades en la Tierra" width={400} height={400} viewBox="0 0 400 400" style={{position: 'absolute', overflow: 'visible', ...estiloTierra, opacity: tierraVisible}}>
        {CIUDADES.map((c) => {
          const p = proyectarPunto(c.lon, c.lat, vista);
          const desde = C[c.clave];
          const aparece = ap(frame, desde - 4, C.e3 + 4);
          if (!p.visible || aparece === 0) {
            return null;
          }
          const onda = interpolate(frame, [desde - 4, desde + 20], [0, 1], fijo);
          return (
            <g key={c.nombre} opacity={aparece}>
              <circle cx={p.x} cy={p.y} r={10 + 34 * onda} fill="none" stroke={c.color} strokeWidth={5} opacity={1 - onda} />
              <circle cx={p.x} cy={p.y} r={11} fill={c.color} stroke={CREMA} strokeWidth={4} />
            </g>
          );
        })}
      </Interactive.Svg>
      <Interactive.Div name="Anillo de giro (adelante)" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: anillo * tierraVisible}}>
        <AnilloGiro frame={frame} mitad="adelante" opacidad={1 - achica} />
      </Interactive.Div>

      <Ajo
        name="Ajo con su café"
        expresion={frame >= C.nunca - 2 && frame < C.e2 + 4 ? 'guino' : 'feliz'}
        pose="taza"
        colorPiel={PIEL}
        colorBranquias={BRANQUIAS}
        voltear={false}
        animado
        style={{left: GRANDE.cx - 90, top: GRANDE.cy - 190 * GRANDE.s + 4 - 250, scale: 0.5, transformOrigin: '0 0', opacity: ajoArriba}}
      />
      <Pastilla nombre="Más de 1.000 km/h" texto="Más de 1.000 km/h" color={AMBAR} top={1150} estilo={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 64, ...entra(frame, C.mil - 2, C.e2 - 2)}} />

      {/* Ciudades: una barra por ciudad, proporcional a su velocidad */}
      <Pastilla nombre="Según dónde vives" texto="Tu velocidad, según dónde vives" top={376} estilo={{opacity: ap(frame, C.e2 + 4, C.e3 + 2)}} />
      <Interactive.Div name="Barras por ciudad" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: ap(frame, C.quito - 6, C.e3 + 4)}}>
        {CIUDADES.map((c, i) => {
          const desde = C[c.clave];
          return (
            <Barra
              key={c.nombre}
              name={`Barra ${c.nombre}`}
              etiqueta={c.nombre}
              valor={c.valor}
              largo={560}
              color={c.color}
              progreso={interpolate(frame, [desde, desde + 28], [0, KMH[c.clave] / 1700], {...fijo, easing: Easing.out(Easing.cubic)})}
              style={{left: 110, top: 860 + 100 * i, opacity: ap(frame, desde - 4)}}
            />
          );
        })}
      </Interactive.Div>

      {/* "Si vamos tan rápido, ¿por qué no lo notamos?" */}
      <Texto name="Si vamos tan rápido" style={{left: 0, right: 0, top: 380, textAlign: 'center', fontSize: 54, opacity: ap(frame, C.vamos - 4, C.misma - 6)}}>
        Si vamos tan rápido…
      </Texto>
      <Texto
        name="¿Por qué no lo notamos?"
        style={{left: 60, right: 60, top: 460, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 104, lineHeight: 1.04, color: AMBAR, textShadow: `0 6px 0 ${NOCHE}`, ...entra(frame, C.porQue - 4, C.misma - 6)}}
      >
        ¿por qué no lo notamos?
      </Texto>
      <Ajo
        name="Ajo dudando"
        expresion="dudoso"
        pose="hombros"
        colorPiel={PIEL}
        colorBranquias={BRANQUIAS}
        voltear={false}
        animado
        style={{left: 540 - 171, top: 700, transformOrigin: '0 0', ...entra(frame, C.e3 - 6, C.misma - 6, 0.95), opacity: Math.min(pregunta + ap(frame, C.e3 - 6, C.misma - 6), 1)}}
      />

      {/* El avión a 900 km/h: la cabina de la escena 3 del 001, recortada al ancho vertical */}
      <Interactive.Div name="Avión" style={{position: 'absolute', left: -407, top: 330, width: 1920, height: 1080, scale: 0.885, transformOrigin: '0 0', opacity: avion}}>
        <CabinaFondo name="Cabina (fondo)" desplazamiento={interpolate(frame, [C.misma - 8, C.siente2], [0, 3000], fijo)} agua={0} />
        <Ajo name="Ajo en el avión" expresion="feliz" pose="reposo" colorPiel={PIEL} colorBranquias={BRANQUIAS} voltear={false} animado style={{left: 567, top: 475, scale: 0.85, transformOrigin: '0 0'}} />
        <CabinaFrente name="Cabina (mesita y vaso)" desplazamiento={0} agua={interpolate(frame, [C.vaso - 6, C.gota], [0, 0.85], fijo)} />
        <Texto
          name="900 km/h"
          style={{left: 1230, top: 720, padding: '4px 26px 10px', borderRadius: 30, backgroundColor: 'rgba(11,13,23,0.75)', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 84, color: AMBAR, ...entra(frame, C.novecientos - 2)}}
        >
          900 km/h
        </Texto>
        <Texto name="Ni una gota" style={{left: 820, top: 560, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 60, color: TURQUESA_CLARO, textShadow: `0 4px 0 ${NOCHE}`, ...entra(frame, C.gota - 2)}}>
          ¡Ni una gota!
        </Texto>
      </Interactive.Div>
      <Pastilla nombre="No sentimos la velocidad" texto="No sentimos la velocidad" top={356} estilo={{opacity: ap(frame, C.cuerpo - 2, C.siente2 - 2)}} />

      {/* "El cuerpo no siente la velocidad. Siente los cambios": arranques, curvas, frenazos */}
      <Interactive.Div name="Los cambios" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: cambios}}>
        <Texto
          name="Sentimos los cambios"
          style={{left: 60, right: 60, top: 430, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 96, lineHeight: 1.04, color: AMBAR, textShadow: `0 6px 0 ${NOCHE}`, ...entra(frame, C.siente2 - 4)}}
        >
          Sentimos los cambios.
        </Texto>
        <Interactive.Svg
          name="Ícono: arranques"
          width={300}
          height={200}
          viewBox="0 0 300 200"
          style={{position: 'absolute', left: 40, top: 790, scale: '0.8', opacity: ap(frame, C.arranques - 4), translate: interpolate(frame, [C.arranques - 4, C.arranques + 12], ['-60px 0px', '0px 0px'], {...fijo, easing: Easing.out(Easing.cubic)})}}
        >
          <path d="M 20 60 L 90 60 M 0 100 L 90 100 M 20 140 L 90 140" stroke={CREMA} strokeOpacity={0.5} strokeWidth={10} strokeLinecap="round" />
          <path d="M 110 100 L 250 100 M 200 50 L 260 100 L 200 150" stroke="#2a9d8f" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </Interactive.Svg>
        <Interactive.Svg
          name="Ícono: curvas"
          width={300}
          height={220}
          viewBox="0 0 300 220"
          style={{position: 'absolute', left: 390, top: 780, scale: '0.8', opacity: ap(frame, C.curvas - 4), rotate: interpolate(frame, [C.curvas - 4, C.curvas + 12], ['-20deg', '0deg'], {...fijo, easing: Easing.out(Easing.cubic)})}}
        >
          <path d="M 40 190 Q 40 50 170 50 L 210 50" stroke="#7b61ff" strokeWidth={22} strokeLinecap="round" fill="none" />
          <path d="M 180 0 L 250 50 L 180 100" stroke="#7b61ff" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </Interactive.Svg>
        <Interactive.Div
          name="Auto que frena"
          style={{
            position: 'absolute',
            left: 760,
            top: 820,
            width: 330,
            height: 170,
            scale: '0.8',
            transformOrigin: '0 0',
            opacity: ap(frame, C.frenazos - 6),
            translate: interpolate(frame, [C.frenazos - 6, C.frenazos + 16, C.frenazos + 20, C.frenazos + 24], ['-560px 0px', '0px 0px', '8px 0px', '0px 0px'], {...fijo, easing: Easing.out(Easing.cubic)}),
          }}
        >
          <Ajo
            name="Ajo en el auto"
            expresion={frame < C.frenazos + 14 ? 'feliz' : 'sorprendido'}
            pose="reposo"
            colorPiel={PIEL}
            colorBranquias={BRANQUIAS}
            voltear={false}
            animado
            style={{left: -25, top: -399, scale: 0.21, transformOrigin: '180px 500px', rotate: interpolate(frame, [C.frenazos + 14, C.frenazos + 21, C.frenazos + 36], ['0deg', '16deg', '0deg'], fijo)}}
          />
          <Auto name="Auto" color="#7b61ff" ruedas={interpolate(frame, [C.frenazos - 6, C.frenazos + 16], [0, 900], {...fijo, easing: Easing.out(Easing.cubic)})} style={{left: 0, top: 0, scale: 0.5, transformOrigin: '0 0'}} />
        </Interactive.Div>
        <Interactive.Div name="Nombres: arranques, curvas, frenazos" style={{position: 'absolute', left: 0, top: 1010, width: 1080, display: 'flex', justifyContent: 'space-around', fontFamily: 'Nunito', fontWeight: 800, fontSize: 46, color: CREMA}}>
          <div style={{width: 320, textAlign: 'center', opacity: ap(frame, C.arranques - 4)}}>Arranques</div>
          <div style={{width: 320, textAlign: 'center', opacity: ap(frame, C.curvas - 4)}}>Curvas</div>
          <div style={{width: 320, textAlign: 'center', opacity: ap(frame, C.frenazos - 4)}}>Frenazos</div>
        </Interactive.Div>
      </Interactive.Div>

      {/* Final: la Tierra gira sin frenar */}
      <Pastilla nombre="Miles de millones de años" texto="Miles de millones de años girando…" top={1150} estilo={{opacity: ap(frame, C.miles - 4, C.sin - 2, 6)}} />
      <Pastilla
        nombre="Sin un solo frenazo"
        texto="…sin un solo frenazo"
        color={AMBAR}
        top={1150}
        estilo={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 60, ...entra(frame, C.sin - 2, C.finVoz + 12)}}
      />

      <Rotulo texto="SIN QUE LO NOTES" />
      <Texto
        name="Gancho: más rápido que un avión"
        style={{left: 70, right: 70, top: 162, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 88, lineHeight: 1.04, color: AMBAR, textShadow: `0 6px 0 ${NOCHE}`, opacity: gancho}}
      >
        Vas más rápido
        <br />
        que un avión
      </Texto>

      <SubtitulosShort tiempos={T01} />
      <PreguntaCierre pregunta="¿Desde qué ciudad giras tú?" tiempos={T01} />

      <VozTramos carpeta="001-si-la-tierra-dejara-de-girar/voz-v1" tramos={TRAMOS} tiempos={T01} />
      <MusicaShort src="001-si-la-tierra-dejara-de-girar/musica/musica-v1.mp3" desdeSegundos={20} volumen={0.16} tiempos={T01} />
    </AbsoluteFill>
  );
};
