import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Planeta} from '../../../../comun/espacio/Planeta';
import {Tierra} from '../../../../comun/espacio/Tierra';
import {Voyager} from '../../../../comun/espacio/Voyager';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {Velocimetro} from '../../../../comun/graficos/Velocimetro';
import {Reloj} from '../../../../comun/objetos/Instrumentos';
import {Cohete} from '../objetos/Objetos';
import {ap, avance, bezier, entra} from '../animar';

// Escena 5 · Dos naves gemelas (916 fotogramas; voz desde el 12).
// "dos naves gemelas" 56 · "Voyager 2" 113 · "despegó" 142 · "veinte de agosto" 186 · "Voyager 1" 288 ·
// "salió" 316 · "cinco de septiembre" 378 · "camino más corto" 432 · "llegó primero" 571 · "Júpiter" 601 ·
// "Hoy viaja" 631 · "sesenta y un mil" 666 · "vuelta entera" 793 · "Tierra" 823 · "cuarenta minutos" 848.
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Parte B: dos caminos de la Tierra a Júpiter (no están a escala).
const TIERRA_B = {x: 300, y: 640};
const JUPITER_B = {x: 1560, y: 500};
const CAMINO_V2 = `M ${TIERRA_B.x} ${TIERRA_B.y} C 700 1040 1300 980 ${JUPITER_B.x} ${JUPITER_B.y}`;
const CAMINO_V1 = `M ${TIERRA_B.x} ${TIERRA_B.y} C 700 520 1200 420 ${JUPITER_B.x} ${JUPITER_B.y}`;

const Despegue: React.FC<{nombre: string; x: number; desde: number; frame: number}> = ({nombre, x, desde, frame}) => {
  const sube = interpolate(frame, [desde, desde + 110], [0, 1], {...fijo, easing: Easing.in(Easing.cubic)});
  return (
    <Cohete
      name={`Cohete ${nombre}`}
      color="#fff4d2"
      fuego={frame >= desde ? 1 : 0}
      style={{left: x - 80, top: 470 - 1100 * sube + (frame >= desde && frame < desde + 20 ? Math.sin(frame * 3) * 3 : 0), opacity: ap(frame, 112, 425)}}
    />
  );
};

const E05Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const t2 = avance(frame, 420, 640);
  const t1 = avance(frame, 440, 583);
  const parteB = ap(frame, 420, 628);
  const parteC = ap(frame, 625);
  const vuelta = avance(frame, 790, 864);
  const a = vuelta * 2 * Math.PI - Math.PI / 2;
  const centroTierra = {x: 1330, y: 560};
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={150} semilla={35} />

      {/* Parte A: gemelas y despegues */}
      <Voyager name="Voyager 1 gemela" colorAntena="#f2eee0" colorCuerpo="#c9cfe0" senal={0} disco camaraEncendida={false} style={{left: 430, top: 300, transformOrigin: '0 0', ...entra(frame, 50, 116, 0.8)}} />
      <Voyager name="Voyager 2 gemela" colorAntena="#f2eee0" colorCuerpo="#c9cfe0" senal={0} disco camaraEncendida={false} style={{left: 1150, top: 300, transformOrigin: '0 0', ...entra(frame, 60, 116, 0.8)}} />
      <Texto name="Dos naves gemelas" style={{left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 96, color: '#f4c430', opacity: ap(frame, 56, 120)}}>
        dos naves gemelas
      </Texto>
      <Interactive.Svg name="Plataformas" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, 112, 425)}}>
        <rect x={0} y={900} width={1920} height={180} fill="#151937" />
        <rect x={520} y={890} width={240} height={24} rx={8} fill="#2b3160" />
        <rect x={1100} y={890} width={240} height={24} rx={8} fill="#2b3160" />
      </Interactive.Svg>
      <Despegue nombre="Voyager 2" x={640} desde={142} frame={frame} />
      <Despegue nombre="Voyager 1" x={1220} desde={316} frame={frame} />
      <Texto name="Voyager 2 · 20 ago 1977" style={{left: 440, width: 400, top: 940, textAlign: 'center', fontSize: 44, color: '#7b61ff', ...entra(frame, 186, 425)}}>
        {'Voyager 2\n20 ago 1977'}
      </Texto>
      <Texto name="Voyager 1 · 5 sep 1977" style={{left: 1020, width: 400, top: 940, textAlign: 'center', fontSize: 44, color: '#f4c430', ...entra(frame, 378, 425)}}>
        {'Voyager 1\n5 sep 1977'}
      </Texto>
      <Texto name="Primero" style={{left: 420, width: 440, top: 150, textAlign: 'center', fontSize: 48, opacity: ap(frame, 158, 425)}}>
        sale primero
      </Texto>
      <Texto name="Dos semanas después" style={{left: 1000, width: 440, top: 150, textAlign: 'center', fontSize: 48, opacity: ap(frame, 336, 425)}}>
        dos semanas después
      </Texto>
      <Ajo name="Ajo mirando" expresion={frame < 142 ? 'feliz' : 'sorprendido'} pose="lupa" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: 1480, top: 470, scale: 0.85, transformOrigin: '0 0', opacity: ap(frame, 112, 425)}} />

      {/* Parte B: carrera hacia Júpiter */}
      <Interactive.Svg name="Caminos a Júpiter" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: parteB}}>
        <path d={CAMINO_V2} stroke="#7b61ff" strokeOpacity={0.6} strokeWidth={6} strokeDasharray="10 14" fill="none" />
        <path d={CAMINO_V1} stroke="#f4c430" strokeOpacity={0.6} strokeWidth={6} strokeDasharray="10 14" fill="none" />
        {[
          {t: t2, c: '#7b61ff', n: 'V2', p: [700, 1040, 1300, 980]},
          {t: t1, c: '#f4c430', n: 'V1', p: [700, 520, 1200, 420]},
        ].map((nave) => {
          const x = bezier(nave.t, TIERRA_B.x, nave.p[0], nave.p[2], JUPITER_B.x);
          const y = bezier(nave.t, TIERRA_B.y, nave.p[1], nave.p[3], JUPITER_B.y);
          return (
            <g key={nave.n}>
              <circle cx={x} cy={y} r={18} fill={nave.c} />
              <text x={x} y={y - 30} textAnchor="middle" fontFamily="Fredoka" fontWeight={600} fontSize={36} fill={nave.c}>
                {nave.n}
              </text>
            </g>
          );
        })}
      </Interactive.Svg>
      <Tierra name="Tierra de salida" longitud={-60} inclinacion={15} colorOceano="#3159b8" colorTierra="#45b07a" ecuador={false} sombra style={{left: TIERRA_B.x - 200 * 0.3, top: TIERRA_B.y - 200 * 0.3, scale: 0.3, transformOrigin: '0 0', opacity: parteB}} />
      <Planeta name="Júpiter" color="#d9a77a" colorBandas="#a8714d" bandas mancha anillos={false} colorAnillos="#e8d6a8" bruma={false} style={{left: JUPITER_B.x - 200 * 0.5, top: JUPITER_B.y - 200 * 0.5, scale: 0.5, transformOrigin: '0 0', opacity: parteB}} />
      <Texto name="Camino más corto" style={{left: 660, top: 300, fontSize: 48, color: '#f4c430', opacity: ap(frame, 432, 628)}}>
        camino más corto y más rápido
      </Texto>
      <Texto name="Llegó primero" style={{left: 1380, top: 220, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#f4c430', ...entra(frame, 583, 628)}}>
        ¡Primera!
      </Texto>

      {/* Parte C: velocidad de hoy y vuelta a la Tierra */}
      <Texto name="Hoy viaja a" style={{left: 200, width: 520, top: 240, textAlign: 'center', fontSize: 52, opacity: ap(frame, 631) * parteC}}>
        hoy viaja a
      </Texto>
      <Velocimetro name="Velocímetro" valor={interpolate(frame, [650, 700], [0, 61000], {...fijo, easing: Easing.out(Easing.cubic)})} maximo={70000} prefijo="≈ " style={{left: 226, top: 340, scale: 1.3, transformOrigin: '0 0', opacity: parteC}} />
      <Tierra name="Tierra de la vuelta" longitud={-60 + frame * 0.2} inclinacion={15} colorOceano="#3159b8" colorTierra="#45b07a" ecuador={false} sombra style={{left: centroTierra.x - 180, top: centroTierra.y - 180, scale: 0.9, transformOrigin: '0 0', opacity: ap(frame, 760) * parteC}} />
      <Interactive.Svg name="Vuelta a la Tierra" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, 780)}}>
        <circle cx={centroTierra.x} cy={centroTierra.y} r={220} stroke="#f4c430" strokeOpacity={0.25} strokeWidth={4} strokeDasharray="6 12" fill="none" />
        <circle cx={centroTierra.x + 220 * Math.cos(a)} cy={centroTierra.y + 220 * Math.sin(a)} r={16} fill="#f4c430" />
      </Interactive.Svg>
      <Reloj name="Reloj 40 minutos" hora={12 + 0.667 * vuelta} color="#2a9d8f" style={{left: 1620, top: 110, scale: 0.8, transformOrigin: '0 0', opacity: ap(frame, 780)}} />
      <Texto name="40 minutos" style={{left: 1540, width: 360, top: 320, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#2a9d8f', ...entra(frame, 848)}}>
        ≈ 40 min
      </Texto>
      <Audio name="Narración escena 5" src={staticFile('003-voyager-1/voz-v1/escena-05.mp3')} from={12} />
    </>
  );
};

export const Escena05 = Interactive.create({
  Component: E05Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
