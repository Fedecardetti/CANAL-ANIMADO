import {Audio} from '@remotion/media';
import {Interactive, random, staticFile, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Voyager} from '../../../../comun/espacio/Voyager';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {Reloj} from '../../../../comun/objetos/Instrumentos';
import {ap, avance, entra} from '../animar';

// Escena 13 · Arreglar una computadora a 24 mil millones de km (1053 fotogramas; voz desde el 12).
// "nadie puede ir" 62 · "noviembre de dos mil veintitrés" 139 · "sin sentido" 266 · "meses" 349 ·
// "chip de memoria" 440 · "no podían cambiarlo" 540 · "reescribieron" 578 · "funcionaba" 708 ·
// "Cada prueba" 743 · "dos días" 794 · "abril" 871 · "se podían leer" 989.
const FILAS = ['TEMP  0012  OK', 'MAG   0431  OK', 'PWS   1270  OK', 'POT   0221  OK', 'ANT   0070  OK'];
const SIMBOLOS = '#%&@$*!?<>{}[]~^=+/|';

// Pantalla de control: datos ordenados o símbolos sin sentido.
const Pantalla: React.FC<{frame: number; basura: boolean; opacidad: number; marca: boolean}> = ({frame, basura, opacidad, marca}) => (
  <Interactive.Div
    name="Pantalla de control"
    style={{position: 'absolute', left: 560, top: 230, width: 800, height: 520, boxSizing: 'border-box', borderRadius: 30, backgroundColor: '#0f2a26', border: '14px solid #2b3160', opacity: opacidad, padding: '50px 60px', fontFamily: 'monospace', fontWeight: 700, fontSize: 52, lineHeight: '78px', color: '#7ee0a3'}}
  >
    {FILAS.map((fila, i) => (
      <div key={fila} style={{whiteSpace: 'pre', color: basura ? '#e63946' : '#7ee0a3'}}>
        {basura
          ? new Array(14)
              .fill(true)
              .map((_, j) => SIMBOLOS[Math.floor(random(`s-${i}-${j}-${Math.floor(frame / 4)}`) * SIMBOLOS.length)])
              .join('')
          : fila}
      </div>
    ))}
    {marca ? <div style={{position: 'absolute', right: 40, top: 30, fontFamily: 'Fredoka', fontSize: 120, color: '#7ee0a3'}}>✓</div> : null}
  </Interactive.Div>
);

// Memoria: 8 × 4 casilleros, uno roto.
const COLS = 8;
const CELDA = {ancho: 120, alto: 80, paso: 134, pasoY: 94};
const GRILLA = {x: 431, y: 400};
const ROTA = {fila: 1, col: 5};
const celda = (fila: number, col: number) => ({x: GRILLA.x + col * CELDA.paso, y: GRILLA.y + fila * CELDA.pasoY});
const PIEZAS = [
  {fila: 1, col: 3},
  {fila: 1, col: 4},
  {fila: 1, col: 6},
  {fila: 1, col: 7},
  {fila: 2, col: 4},
  {fila: 2, col: 5},
];

const E13Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const parteA = ap(frame, 0, 136, 10);
  const pantallaB = ap(frame, 130, 404, 12);
  const parteC = ap(frame, 400, 730, 12);
  const parteD = ap(frame, 724);
  const espera = avance(frame, 764, 832);
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={120} semilla={43} />

      {/* Parte A: nadie puede ir a arreglarla */}
      <Voyager name="Voyager lejana" colorAntena="#f2eee0" colorCuerpo="#c9cfe0" senal={0.3} disco camaraEncendida={false} style={{left: 1450, top: 160, scale: 0.4, transformOrigin: '0 0', opacity: parteA}} />
      <Ajo name="Ajo sin poder ir" expresion="dudoso" pose="hombros" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: 260, top: 440, scale: 1, transformOrigin: '0 0', opacity: parteA}} />
      <Texto name="Nadie puede ir" style={{left: 760, top: 520, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 76, color: '#f4c430', ...entra(frame, 62, 136)}}>
        {'nadie puede ir\na arreglarla'}
      </Texto>

      {/* Parte B: datos sin sentido */}
      <Pantalla frame={frame} basura={frame >= 244 && frame < 860} opacidad={Math.max(pantallaB, ap(frame, 856))} marca={frame >= 871} />
      <Texto name="Nov 2023" style={{left: 560, top: 110, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 84, color: '#f4c430', ...entra(frame, 139, 404)}}>
        nov 2023
      </Texto>
      <Texto name="Datos sin sentido" style={{left: 0, right: 0, top: 800, textAlign: 'center', fontSize: 56, color: '#e63946', ...entra(frame, 266, 404)}}>
        datos sin sentido
      </Texto>
      <Texto name="Meses" style={{left: 0, right: 0, top: 880, textAlign: 'center', fontSize: 46, opacity: ap(frame, 340, 404)}}>
        meses buscando por qué…
      </Texto>

      {/* Parte C: un chip roto y el programa reacomodado */}
      <Texto name="Chip de memoria dañado" style={{left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 76, color: '#e63946', opacity: ap(frame, 420, 570) * parteC}}>
        un chip de memoria dañado
      </Texto>
      <Texto name="Programa en pedacitos" style={{left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 76, color: '#7b61ff', opacity: ap(frame, 578) * parteC}}>
        el programa, en pedacitos
      </Texto>
      <Interactive.Svg name="Memoria" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: parteC}}>
        {new Array(4 * COLS).fill(true).map((_, k) => {
          const fila = Math.floor(k / COLS);
          const col = k % COLS;
          const p = celda(fila, col);
          const rota = fila === ROTA.fila && col === ROTA.col && frame >= 420;
          return (
            <g key={`celda-${k}`}>
              <rect x={p.x} y={p.y} width={CELDA.ancho} height={CELDA.alto} rx={12} fill={rota ? '#e63946' : '#2b3160'} />
              {rota ? <path d={`M ${p.x + 30} ${p.y + 10} L ${p.x + 58} ${p.y + 40} L ${p.x + 44} ${p.y + 46} L ${p.x + 80} ${p.y + 72}`} stroke="#0b0d17" strokeWidth={6} fill="none" strokeLinejoin="round" /> : null}
            </g>
          );
        })}
        {PIEZAS.map((destino, i) => {
          const t = avance(frame, 578 + i * 20, 618 + i * 20);
          const origen = {x: 520 + i * 150, y: 250};
          const fin = celda(destino.fila, destino.col);
          const x = origen.x + (fin.x - origen.x) * t;
          const y = origen.y + (fin.y - origen.y) * t - Math.sin(Math.PI * t) * 60;
          return <rect key={`pieza-${i}`} x={x + 6} y={y + 6} width={CELDA.ancho - 12} height={CELDA.alto - 12} rx={10} fill="#7b61ff" stroke="#fff4d2" strokeWidth={3} opacity={ap(frame, 560)} />;
        })}
      </Interactive.Svg>
      <Texto name="No se podía cambiar" style={{left: 0, right: 0, top: 820, textAlign: 'center', fontSize: 50, opacity: ap(frame, 526, 650) * parteC}}>
        no lo podían cambiar…
      </Texto>
      <Texto name="Memoria que funciona" style={{left: 0, right: 0, top: 820, textAlign: 'center', fontSize: 50, color: '#7ee0a3', opacity: ap(frame, 670) * parteC}}>
        …así que usaron la memoria que sí funcionaba
      </Texto>

      {/* Parte D: cada prueba, casi dos días; abril de 2024, datos legibles */}
      <Ajo name="Ajo espera" expresion="dudoso" pose="taza" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: 120, top: 480, scale: 0.95, transformOrigin: '0 0', opacity: ap(frame, 724, 862)}} />
      <Reloj name="Reloj de la espera" hora={12 + 3.75 * espera} color="#2a9d8f" style={{left: 820, top: 300, scale: 1.4, transformOrigin: '0 0', opacity: ap(frame, 724, 862)}} />
      <Texto name="Contador 45 h" style={{left: 1300, top: 380, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 110, color: '#f4c430', opacity: ap(frame, 756, 862)}}>
        {`≈ ${Math.round(45 * espera)} h`}
      </Texto>
      <Texto name="Cada prueba" style={{left: 1300, top: 540, fontSize: 46, opacity: ap(frame, 743, 862) * parteD}}>
        {'cada prueba:\nida y vuelta'}
      </Texto>
      <Texto name="Abril 2024" style={{left: 560, top: 110, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 84, color: '#7ee0a3', ...entra(frame, 871)}}>
        abril 2024
      </Texto>
      <Texto name="Datos legibles" style={{left: 0, right: 0, top: 800, textAlign: 'center', fontSize: 56, color: '#7ee0a3', ...entra(frame, 960)}}>
        ¡datos que se pueden leer!
      </Texto>
      <Audio name="Narración escena 13" src={staticFile('003-voyager-1/voz-v1/escena-13.mp3')} from={12} />
    </>
  );
};

export const Escena13 = Interactive.create({
  Component: E13Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
