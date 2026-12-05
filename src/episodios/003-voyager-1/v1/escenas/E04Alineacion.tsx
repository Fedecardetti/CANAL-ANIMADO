import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Planeta} from '../../../../comun/espacio/Planeta';
import {Sol} from '../../../../comun/espacio/Sol';
import {Ficha} from '../../../../comun/graficos/Ficha';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {ap, entra} from '../animar';

// Escena 4 · Una oportunidad cada 175 años (1005 fotogramas; voz desde el 12).
// "cómo llegó" 17 · "cálculo" 74 · "suerte" 108 · "mil novecientos sesenta y cinco" 149 ·
// "Gary Flandro" 281 · "notó" 316 · "Júpiter" 396 · "Saturno" 418 · "Urano" 442 · "Neptuno" 458 ·
// "ciento setenta y cinco" 598 · "Una nave" 662 · "siguiente" 814 · "como cuando" 842 ·
// "corre" 905 · "suelta" 929 · "velocidad" 958.
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const SOL = {x: 960, y: 560};

const enOrbita = (radio: number, grados: number) => {
  const a = (grados * Math.PI) / 180;
  return {x: SOL.x + radio * Math.cos(a), y: SOL.y + radio * Math.sin(a)};
};

// Cada planeta avanza por su órbita (los de adentro, más rápido) hasta quedar en una curva.
const PLANETAS = [
  {nombre: 'Júpiter', radio: 140, inicio: 60, fin: 230, desde: 396, escala: 0.24, color: '#d9a77a', bandas: '#a8714d', anillos: false},
  {nombre: 'Saturno', radio: 220, inicio: 150, fin: 270, desde: 418, escala: 0.2, color: '#e3c78f', bandas: '#b99a5e', anillos: true},
  {nombre: 'Urano', radio: 310, inicio: 240, fin: 310, desde: 442, escala: 0.15, color: '#9fd8e0', bandas: '#7fc0c9', anillos: false},
  {nombre: 'Neptuno', radio: 400, inicio: 305, fin: 345, desde: 458, escala: 0.15, color: '#4a6fd8', bandas: '#3a58b0', anillos: false},
];
const TIERRA = enOrbita(70, 180);

// Curva suave que pasa por todos los puntos (Catmull-Rom convertida a Bézier).
const curva = (p: {x: number; y: number}[]) => {
  let d = `M ${p[0].x} ${p[0].y}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[Math.max(0, i - 1)];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[Math.min(p.length - 1, i + 2)];
    d += ` C ${p1.x + (p2.x - p0.x) / 6} ${p1.y + (p2.y - p0.y) / 6} ${p2.x - (p3.x - p1.x) / 6} ${p2.y - (p3.y - p1.y) / 6} ${p2.x} ${p2.y}`;
  }
  return d;
};
const TRAYECTORIA = curva([TIERRA, ...PLANETAS.map((p) => enOrbita(p.radio, p.fin)), {x: 1900, y: 520}]);

const E04Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const parteA = ap(frame, 0, 385, 12);
  const esquema = interpolate(frame, [380, 392, 842, 856], [0, 1, 1, 0], fijo);
  const trazo = interpolate(frame, [662, 830], [0, 1], {...fijo, easing: Easing.in(Easing.quad)});
  // Parte C: Ajo grande corre de la mano de Ajo chico y lo suelta en "suelta".
  const corre = interpolate(frame, [842, 929], [160, 760], {...fijo, easing: Easing.out(Easing.quad)});
  const salto = frame > 929 ? 0.55 * (frame - 929) ** 2 + 6 * (frame - 929) : 0;
  const parteC = ap(frame, 842);
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={150} semilla={34} />

      {/* Parte A: cálculo y suerte, 1965, Gary Flandro */}
      <Texto name="¿Cómo llegó?" style={{left: 0, right: 0, top: 90, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 100, color: '#f4c430', opacity: ap(frame, 14, 385)}}>
        ¿Cómo llegó hasta ahí?
      </Texto>
      <Texto name="Cálculo" style={{left: 520, top: 260, fontSize: 60, color: '#2a9d8f', ...entra(frame, 74, 385)}}>
        cálculo
      </Texto>
      <Texto name="Más" style={{left: 870, top: 255, fontSize: 64, opacity: ap(frame, 96, 385)}}>
        +
      </Texto>
      <Texto name="Suerte" style={{left: 1000, top: 260, fontSize: 60, color: '#7b61ff', ...entra(frame, 108, 385)}}>
        suerte
      </Texto>
      <Texto name="1965" style={{left: 700, top: 440, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 150, color: '#fff4d2', ...entra(frame, 149, 385)}}>
        1965
      </Texto>
      <Ficha name="Gary Flandro" etiqueta="Estudiante · NASA" titulo="Gary Flandro" color="#f4c430" style={{left: 1080, top: 460, ...entra(frame, 281, 385)}} />
      <Ajo name="Ajo pensando" expresion={frame < 316 ? 'pensativo' : 'sorprendido'} pose="lupa" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: 160, top: 470, scale: 1, transformOrigin: '0 0', opacity: parteA}} />

      {/* Parte B: los planetas se alinean y la trayectoria salta de uno a otro */}
      <Interactive.Svg name="Órbitas y trayectoria" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: esquema}}>
        <circle cx={SOL.x} cy={SOL.y} r={70} stroke="#3159b8" strokeOpacity={0.5} strokeWidth={3} fill="none" />
        {PLANETAS.map((p) => (
          <circle key={`orbita-${p.nombre}`} cx={SOL.x} cy={SOL.y} r={p.radio} stroke="#fff4d2" strokeOpacity={0.2 * ap(frame, p.desde)} strokeWidth={3} strokeDasharray="5 12" fill="none" />
        ))}
        <path d={TRAYECTORIA} pathLength={1} stroke="#f4c430" strokeWidth={8} strokeLinecap="round" fill="none" strokeDasharray="1 1" strokeDashoffset={1 - trazo} opacity={trazo > 0 ? 1 : 0} />
        <circle cx={TIERRA.x} cy={TIERRA.y} r={13} fill="#3159b8" stroke="#8fb3ff" strokeWidth={3} />
        <text x={TIERRA.x} y={TIERRA.y + 48} textAnchor="middle" fontFamily="Nunito" fontWeight={800} fontSize={28} fill="#fff4d2">
          Tierra
        </text>
      </Interactive.Svg>
      <Sol name="Sol" color="#f4c430" halo="#ffb347" style={{left: SOL.x - 150 * 0.3, top: SOL.y - 150 * 0.3, scale: 0.3, transformOrigin: '0 0', opacity: esquema}} />
      {PLANETAS.map((p) => {
        const grados = interpolate(frame, [396, 620], [p.inicio, p.fin], {...fijo, easing: Easing.inOut(Easing.cubic)});
        const pos = enOrbita(p.radio, grados);
        const visible = ap(frame, p.desde) * esquema;
        return (
          <div key={p.nombre}>
            <Planeta
              name={p.nombre}
              color={p.color}
              colorBandas={p.bandas}
              bandas={p.nombre !== 'Urano'}
              mancha={p.nombre === 'Júpiter'}
              anillos={p.anillos}
              colorAnillos="#e8d6a8"
              bruma={false}
              style={{left: pos.x - 200 * p.escala, top: pos.y - 200 * p.escala, scale: p.escala, transformOrigin: '0 0', opacity: visible}}
            />
            <Texto name={`Nombre ${p.nombre}`} style={{left: pos.x - 120, width: 240, top: pos.y + 150 * p.escala + 10, textAlign: 'center', fontSize: 30, opacity: visible}}>
              {p.nombre}
            </Texto>
          </div>
        );
      })}
      <Texto name="Fines de los 70" style={{left: 0, right: 0, top: 60, textAlign: 'center', fontSize: 50, opacity: ap(frame, 373, 590) * esquema}}>
        a fines de los años setenta…
      </Texto>
      <Texto name="Cada 175 años" style={{left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 84, color: '#f4c430', ...entra(frame, 598, 842)}}>
        se repite ≈ cada 175 años
      </Texto>

      {/* Parte C: te agarras de la mano de alguien que corre y te suelta */}
      <Interactive.Svg name="Líneas de velocidad" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: frame > 929 ? ap(frame, 930) : 0}}>
        {[0, 1, 2, 3].map((i) => (
          <line key={`vel-${i}`} x1={1040 + salto - 240} y1={720 + i * 46} x2={1040 + salto} y2={720 + i * 46} stroke="#fff4d2" strokeOpacity={0.5} strokeWidth={8} strokeLinecap="round" />
        ))}
      </Interactive.Svg>
      <Ajo name="Ajo que corre" expresion="feliz" pose="reposo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: corre, top: 520 - 14 * Math.abs(Math.sin(frame / 4)) * (frame < 935 ? 1 : 0), scale: 0.95, transformOrigin: '0 0', opacity: parteC}} />
      <Ajo name="Ajo que sale disparado" expresion={frame < 929 ? 'feliz' : 'sorprendido'} pose="brazosArriba" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: corre + 300 + salto, top: 660, scale: 0.6, transformOrigin: '0 0', opacity: parteC}} />
      <Texto name="Más velocidad" style={{left: 1260, top: 470, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 84, color: '#f4c430', ...entra(frame, 950)}}>
        ¡+ velocidad!
      </Texto>
      <Audio name="Narración escena 4" src={staticFile('003-voyager-1/voz-v1/escena-04.mp3')} from={12} />
    </>
  );
};

export const Escena04 = Interactive.create({
  Component: E04Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
