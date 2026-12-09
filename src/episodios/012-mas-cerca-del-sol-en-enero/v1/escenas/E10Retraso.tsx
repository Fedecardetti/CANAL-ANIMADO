import {Audio} from '@remotion/media';
import {Interactive, interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {ap, avance, centrar, entra} from '../animar';
import {IconoSol, Olla} from '../objetos/Objetos';
import {cueDe, vozEscena} from '../tiempos';

// Escena 10 · El día más largo no es el más caluroso. Máxima media de Buenos Aires (Observatorio Central,
// SMN, 1991–2020): diciembre 29,0 °C, enero 30,1 °C y febrero 28,9 °C; el eje va de 25 a 31 °C y lo dice.
// Después la olla (hierve un rato después de subir la llama) y el suelo y el mar que tardan en calentarse.
const c = cueDe(10);
const T = {
  detalle: c('detalle'),
  dia: c('día'),
  caluroso: c('caluroso'),
  en: c('En'),
  enero: c('enero'),
  caluroso2: c('caluroso', 2),
  diciembre: c('diciembre'),
  pasa: c('Pasa'),
  olla: c('olla'),
  subes: c('subes'),
  llama: c('llama'),
  rato: c('rato'),
  despues: c('después'),
  el: c('suelo') - 6,
  suelo: c('suelo'),
  mar: c('mar'),
  semanas: c('semanas'),
  siguen: c('siguen'),
  reciben: c('reciben'),
  pierden: c('pierden'),
};
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const MESES = [
  {mes: 'DIC', valor: 29.0, texto: '29,0 °C', x: 560},
  {mes: 'ENE', valor: 30.1, texto: '30,1 °C', x: 960},
  {mes: 'FEB', valor: 28.9, texto: '28,9 °C', x: 1360},
];
const BASE = 900; // y del eje (25 °C)
const ALTO = 520; // de 25 a 31 °C
const enY = (v: number) => BASE - ((v - 25) / 6) * ALTO;

const E10Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const parteA = ap(frame, 0, T.pasa - 4, 12);
  const parteB = ap(frame, T.pasa, T.el - 4, 12);
  const parteC = ap(frame, T.el, undefined, 12);
  const crece = avance(frame, T.en, T.en + 40);
  const solsticioX = 705; // 21 de diciembre: después de la barra de diciembre, antes de la de enero
  const calor = avance(frame, T.mar, T.pierden + 20);
  const colorSuelo = interpolateColors(avance(frame, T.suelo, T.suelo + 60), [0, 1], ['#5a7d4a', '#c98a3a']);
  const colorMar = interpolateColors(calor, [0, 1], ['#2b5d9e', '#3f8fb0']);
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Texto name="El más largo no es el más caluroso" style={{left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#fff4d2', opacity: ap(frame, T.dia - 10, T.pasa - 4)}}>
        {'El día más largo '}
        <span style={{color: '#f4c430', opacity: ap(frame, T.caluroso - 10)}}>no es el más caluroso</span>
      </Texto>

      {/* Parte A: máximas de Buenos Aires */}
      <Interactive.Svg name="Gráfico de máximas" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: parteA * ap(frame, T.en - 6)}}>
        <line x1={380} y1={BASE} x2={1540} y2={BASE} stroke="#fff4d2" strokeOpacity={0.5} strokeWidth={4} />
        {[25, 27, 29, 31].map((v) => (
          <g key={`marca-${v}`}>
            <line x1={380} y1={enY(v)} x2={1540} y2={enY(v)} stroke="#fff4d2" strokeOpacity={0.12} strokeWidth={2} />
            <text x={360} y={enY(v) + 12} textAnchor="end" fontFamily="Nunito" fontWeight={800} fontSize={32} fill="#d8d4ea">{`${v} °C`}</text>
          </g>
        ))}
        {MESES.map((m) => {
          const alto = (BASE - enY(m.valor)) * crece;
          const destacado = m.mes === 'ENE' && frame >= T.enero;
          return (
            <g key={m.mes}>
              <rect x={m.x - 90} y={BASE - alto} width={180} height={alto} rx={18} fill={destacado ? '#e63946' : '#f4a259'} />
              <text x={m.x} y={BASE + 56} textAnchor="middle" fontFamily="Fredoka" fontWeight={600} fontSize={48} fill="#fff4d2">{m.mes}</text>
              <text x={m.x} y={BASE - alto - 20} textAnchor="middle" fontFamily="Fredoka" fontWeight={600} fontSize={46} fill={destacado ? '#e63946' : '#fff4d2'} opacity={crece > 0.95 ? 1 : 0}>
                {m.texto}
              </text>
            </g>
          );
        })}
        <g opacity={ap(frame, T.diciembre)}>
          <line x1={solsticioX} y1={BASE} x2={solsticioX} y2={250} stroke="#f4c430" strokeWidth={5} strokeDasharray="10 10" />
          <text x={solsticioX + 14} y={240} fontFamily="Nunito" fontWeight={800} fontSize={34} fill="#f4c430">21 dic · día más largo</text>
        </g>
      </Interactive.Svg>
      <Texto name="Fuente del gráfico" style={{left: 0, right: 0, top: 1010, textAlign: 'center', fontSize: 28, color: '#9aa3c7', opacity: parteA * ap(frame, T.en)}}>
        Buenos Aires · máxima media mensual · Observatorio Central (SMN), 1991–2020
      </Texto>

      {/* Parte B: la olla */}
      <Olla name="Olla" llama={interpolate(frame, [T.subes, T.llama + 8], [0.25, 1], fijo)} hervor={avance(frame, T.rato, T.despues + 20)} fotograma={frame} style={{...centrar(820, 600, 420, 440, 1.2), opacity: parteB}} />
      <Texto name="Subes la llama" style={{left: 1180, top: 420, fontSize: 52, opacity: parteB * ap(frame, T.subes)}}>
        subes la llama…
      </Texto>
      <Texto name="Hierve después" style={{left: 1180, top: 520, fontSize: 52, color: '#f4c430', opacity: parteB * ap(frame, T.rato)}}>
        …y hierve un rato después
      </Texto>
      <Ajo name="Ajo esperando" expresion={frame < T.rato ? 'pensativo' : 'feliz'} pose="reposo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{...centrar(330, 740, 360, 520, 0.85), opacity: parteB}} />

      {/* Parte C: el suelo y el mar tardan en calentarse */}
      <Interactive.Div name="Suelo" style={{position: 'absolute', left: 0, top: 720, width: 760, height: 360, backgroundColor: colorSuelo, opacity: parteC}} />
      <Interactive.Div name="Mar" style={{position: 'absolute', left: 760, top: 740, width: 1160, height: 340, backgroundColor: colorMar, opacity: parteC}} />
      <IconoSol name="Sol" color="#f4c430" style={{left: 860, top: 150, scale: 1.6, opacity: parteC}} />
      <Interactive.Svg name="Flechas de calor" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: parteC * ap(frame, T.reciben)}}>
        <path d="M 1160 360 L 1160 640" stroke="#f4c430" strokeWidth={34} strokeLinecap="round" />
        <path d="M 1110 600 L 1160 680 L 1210 600" stroke="#f4c430" strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M 1460 660 L 1460 520" stroke="#e63946" strokeWidth={18} strokeLinecap="round" strokeOpacity={ap(frame, T.pierden)} />
        <path d="M 1430 550 L 1460 500 L 1490 550" stroke="#e63946" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" fill="none" strokeOpacity={ap(frame, T.pierden)} />
      </Interactive.Svg>
      <Texto name="Recibe más de lo que pierde" style={{left: 1220, top: 380, fontSize: 46, opacity: parteC * ap(frame, T.reciben)}}>
        {'recibe más…\n'}
        <span style={{color: '#e63946', opacity: ap(frame, T.pierden)}}>…de lo que pierde</span>
      </Texto>
      <Texto name="Suelo" style={{left: 40, top: 760, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 56, ...entra(frame, T.suelo), opacity: entra(frame, T.suelo).opacity * parteC}}>
        suelo
      </Texto>
      <Texto name="Mar" style={{left: 800, top: 780, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 56, ...entra(frame, T.mar), opacity: entra(frame, T.mar).opacity * parteC}}>
        mar
      </Texto>
      <Texto name="Tardan semanas" style={{left: 0, right: 0, top: 940, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#fff4d2', opacity: parteC * ap(frame, T.semanas)}}>
        tardan semanas en calentarse
      </Texto>
      <Audio name="Narración escena 10" src={vozEscena(10)} from={12} />
    </>
  );
};

export const Escena10 = Interactive.create({
  Component: E10Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
