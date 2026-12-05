import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Planeta} from '../../../../comun/espacio/Planeta';
import {Voyager} from '../../../../comun/espacio/Voyager';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {ap, bezier, entra} from '../animar';

// Escena 7 · La decisión de Saturno (1069 fotogramas; voz desde el 12).
// "noviembre" 19 · "Saturno" 96 · "elegir" 179 · "Plutón" 254 · "Titán" 332 · "luna más grande" 359 ·
// "atmósfera espesa" 436 · "Eligió Titán" 487 · "seis mil quinientos" 574 · "gravedad" 643 · "norte" 706 ·
// "fuera del plano" 727 · "planetas" 778 · "Desde ese día" 816 · "ningún planeta" 931 · "hacia afuera" 1006.
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Parte B: vista de costado. Todos los planetas giran en un mismo plano (línea horizontal).
const PLANO_Y = 720;
const SATURNO_B = {x: 1000, y: PLANO_Y};
const DESVIO = {c1: {x: 1180, y: PLANO_Y}, c2: {x: 1300, y: 560}, fin: {x: 1820, y: 150}};
const EN_EL_PLANO = [
  {nombre: 'Júpiter', x: 720, r: 22, color: '#d9a77a'},
  {nombre: 'Saturno', x: SATURNO_B.x, r: 19, color: '#e3c78f'},
  {nombre: 'Urano', x: 1340, r: 14, color: '#9fd8e0'},
  {nombre: 'Neptuno', x: 1640, r: 14, color: '#4a6fd8'},
];

const Cartel: React.FC<{name: string; texto: string; y: number; desde: number; elegido: boolean; frame: number}> = ({name, texto, y, desde, elegido, frame}) => {
  const resalta = interpolate(frame, [487, 504], [0, 1], fijo);
  const color = elegido ? (resalta > 0.5 ? '#f4c430' : '#2b3160') : '#2b3160';
  return (
    <Interactive.Div
      name={name}
      style={{
        position: 'absolute',
        left: 1140,
        top: y,
        width: 460,
        height: 120,
        borderRadius: 24,
        backgroundColor: '#151937',
        border: `7px solid ${color}`,
        clipPath: 'polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%)',
        fontFamily: 'Fredoka',
        fontWeight: 600,
        fontSize: 64,
        color: '#fff4d2',
        lineHeight: '106px',
        paddingLeft: 40,
        ...entra(frame, desde, 540),
        ...(elegido ? {} : {opacity: ap(frame, desde, 540) * (1 - 0.6 * resalta)}),
      }}
    >
      {texto}
    </Interactive.Div>
  );
};

const E07Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const parteA = ap(frame, 0, 540, 12);
  const parteB = ap(frame, 532);
  const tramo1 = interpolate(frame, [540, 600], [0, 1], fijo);
  const tramo2 = interpolate(frame, [643, 770], [0, 1], {...fijo, easing: Easing.inOut(Easing.quad)});
  const sonda =
    tramo2 > 0
      ? {x: bezier(tramo2, SATURNO_B.x, DESVIO.c1.x, DESVIO.c2.x, DESVIO.fin.x), y: bezier(tramo2, SATURNO_B.y, DESVIO.c1.y, DESVIO.c2.y, DESVIO.fin.y)}
      : {x: 200 + (SATURNO_B.x - 200) * tramo1, y: PLANO_Y};
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={150} semilla={37} />

      {/* Parte A: Saturno y la elección */}
      <Planeta name="Saturno" color="#e3c78f" colorBandas="#b99a5e" bandas mancha={false} anillos colorAnillos="#e8d6a8" bruma={false} style={{left: 160, top: 260, scale: 1.1, transformOrigin: '0 0', opacity: parteA}} />
      <Texto name="Nov 1980" style={{left: 140, top: 80, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 84, color: '#f4c430', ...entra(frame, 19, 540)}}>
        nov 1980 · Saturno
      </Texto>
      <Texto name="Hay que elegir" style={{left: 1140, top: 200, fontSize: 56, opacity: ap(frame, 179, 540)}}>
        hay que elegir:
      </Texto>
      <Cartel name="Cartel Plutón" texto="Plutón" y={300} desde={254} elegido={false} frame={frame} />
      <Cartel name="Cartel Titán" texto="Titán" y={470} desde={332} elegido frame={frame} />
      <Planeta name="Titán" color="#e09a3e" colorBandas="#c27a2a" bandas={false} mancha={false} anillos={false} colorAnillos="#e8d6a8" bruma style={{left: 1600, top: 440, transformOrigin: '0 0', ...entra(frame, 359, 540, 0.45)}} />
      <Texto name="Luna más grande" style={{left: 1140, top: 640, fontSize: 40, opacity: ap(frame, 370, 540)}}>
        la luna más grande de Saturno
      </Texto>
      <Texto name="Atmósfera espesa" style={{left: 1140, top: 700, fontSize: 40, color: '#e09a3e', opacity: ap(frame, 436, 540)}}>
        con atmósfera espesa
      </Texto>
      <Ajo name="Ajo elige" expresion={frame < 487 ? 'pensativo' : 'feliz'} pose={frame < 487 ? 'lupa' : 'brazosArriba'} colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: 1180, top: 760, scale: 0.6, transformOrigin: '0 0', opacity: ap(frame, 200, 540)}} />
      <Texto name="Eligió Titán" style={{left: 1420, top: 820, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#f4c430', ...entra(frame, 490, 540)}}>
        ¡Titán!
      </Texto>

      {/* Parte B: vista de costado; la gravedad de Saturno la saca del plano */}
      <Interactive.Svg name="Plano de los planetas" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: parteB}}>
        <ellipse cx={960} cy={PLANO_Y} rx={900} ry={46} fill="#2a9d8f" fillOpacity={0.14} stroke="#2a9d8f" strokeOpacity={0.5} strokeWidth={3} strokeDasharray="8 10" />
        <circle cx={200} cy={PLANO_Y} r={40} fill="#f4c430" />
        {EN_EL_PLANO.map((p) => (
          <g key={p.nombre}>
            <circle cx={p.x} cy={PLANO_Y} r={p.r} fill={p.color} />
            <text x={p.x} y={PLANO_Y + 90} textAnchor="middle" fontFamily="Nunito" fontWeight={800} fontSize={30} fill="#fff4d2">
              {p.nombre}
            </text>
          </g>
        ))}
        <line x1={200} y1={PLANO_Y} x2={sonda.x} y2={PLANO_Y} stroke="#f4c430" strokeWidth={7} strokeLinecap="round" opacity={tramo2 > 0 ? 1 : tramo1 > 0 ? 1 : 0} />
        {tramo2 > 0 ? (
          <path
            d={`M ${SATURNO_B.x} ${SATURNO_B.y} C ${DESVIO.c1.x} ${DESVIO.c1.y} ${DESVIO.c2.x} ${DESVIO.c2.y} ${DESVIO.fin.x} ${DESVIO.fin.y}`}
            pathLength={1}
            stroke="#f4c430"
            strokeWidth={7}
            strokeLinecap="round"
            fill="none"
            strokeDasharray="1 1"
            strokeDashoffset={1 - tramo2}
          />
        ) : null}
        {/* Flecha "norte" */}
        <g opacity={ap(frame, 700)}>
          <line x1={1180} y1={420} x2={1180} y2={250} stroke="#fff4d2" strokeWidth={8} strokeLinecap="round" />
          <path d="M 1150 280 L 1180 240 L 1210 280" stroke="#fff4d2" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      </Interactive.Svg>
      <Voyager
        name="Voyager en el plano"
        colorAntena="#f2eee0"
        colorCuerpo="#c9cfe0"
        senal={0}
        disco
        camaraEncendida={false}
        style={{left: sonda.x - 52, top: sonda.y - 70, scale: 0.25, transformOrigin: '0 0', opacity: frame >= 540 ? parteB : 0}}
      />
      <Texto name="Vista de costado" style={{left: 120, top: 80, fontSize: 44, opacity: 0.8 * parteB}}>
        visto de costado
      </Texto>
      <Texto name="6.490 km de Titán" style={{left: 820, top: 870, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 56, color: '#e09a3e', ...entra(frame, 588, 820)}}>
        a 6.490 km de Titán
      </Texto>
      <Texto name="Hacia el norte" style={{left: 1230, top: 260, fontSize: 52, ...entra(frame, 706)}}>
        hacia el norte
      </Texto>
      <Texto name="Fuera del plano" style={{left: 1420, top: 600, fontSize: 52, color: '#2a9d8f', ...entra(frame, 727)}}>
        fuera del plano
      </Texto>
      <Texto name="Plano de los planetas" style={{left: 220, top: 600, fontSize: 38, color: '#2a9d8f', opacity: ap(frame, 760)}}>
        el plano donde giran los planetas
      </Texto>
      <Texto name="Ningún planeta más" style={{left: 0, right: 0, top: 860, textAlign: 'center', fontSize: 52, opacity: ap(frame, 881)}}>
        desde ese día, ningún planeta más
      </Texto>
      <Texto name="Hacia afuera" style={{left: 120, top: 160, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 96, color: '#f4c430', ...entra(frame, 1004)}}>
        su viaje: hacia afuera
      </Texto>
      <Audio name="Narración escena 7" src={staticFile('003-voyager-1/voz-v1/escena-07.mp3')} from={12} />
    </>
  );
};

export const Escena07 = Interactive.create({
  Component: E07Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
