import type React from 'react';
import {AbsoluteFill, Interactive, interpolate, useCurrentFrame} from 'remotion';
import voz15 from '../../../../public/001-si-la-tierra-dejara-de-girar/voz-v1/escena-15.json';
import voz16 from '../../../../public/001-si-la-tierra-dejara-de-girar/voz-v1/escena-16.json';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Estrellas} from '../../../comun/espacio/Estrellas';
import {Luna} from '../../../comun/espacio/Luna';
import {Tierra} from '../../../comun/espacio/Tierra';
import {Fondo} from '../../../comun/graficos/Fondo';
import {Texto} from '../../../comun/graficos/Texto';
import {Calendario} from '../../../comun/objetos/Instrumentos';
import {ap, avance, entra} from '../../../comun/shorts/animar';
import {MusicaShort, SubtitulosShort} from '../../../comun/shorts/MarcoShort';
import {armarTramos, type Tramo, VozTramos} from '../../../comun/shorts/tramos';
import {Concha, Dinosaurio} from '../v1/objetos/Naturaleza';
import '../../../comun/fuentes';

// Short 03 v2 del 001 · "la Luna alarga tus días" (1080 × 1920). Reemplaza al Short 03 v1, que arrancaba
// a mitad de frase, repetía el título y mostraba la escena horizontal en una caja chica (ver canal/voz.md).
// Usa la narración aprobada del 001 en otro orden, para arrancar con el dato que sorprende:
//   1 · "Hace setenta millones de años… una capa por cada día que vivió." → paisaje con el dinosaurio
//       desde el primer cuadro, día de 23 h 30 min, año de 372 días y la almeja fósil.
//   2 · "Pero lo curioso es que la Tierra sí se está frenando… lo que crecen tus uñas." → la Tierra y la
//       Luna culpable: mareas que frenan, +1,7 milésimas por siglo, la Luna se aleja 3,8 cm por año.
//   3 · "Parece nada, pero se acumula." → bloques que se apilan y vuelta al paisaje: empalma con el principio.
// Objetos del 001 v1 (dinosaurio y concha) importados sin cambiarlos.
const TRAMOS: Tramo[] = [
  {voz: voz16, desde: 2.56, hasta: 18.97},
  {voz: voz15, desde: 6.62, hasta: 32.58},
  {voz: voz16, desde: 0, hasta: 2.5},
];
export const T03 = armarTramos(TRAMOS, {antes: 4, entre: 12, despues: 90});

const C = {
  dinosaurios: T03.cue(1, 'dinosaurios'),
  veintitres: T03.cue(1, 'veintitrés'),
  ano: T03.cue(1, 'año'),
  trescientos: T03.cue(1, 'trescientos'),
  dias: T03.cue(1, 'días'),
  sabemos: T03.cue(1, 'sabemos'),
  almeja: T03.cue(1, 'almeja'),
  concha: T03.cue(1, 'concha'),
  capa: T03.cue(1, 'capa'),
  vivio: T03.cue(1, 'vivió'),
  e2: T03.inicios[1],
  frenando: T03.cue(2, 'frenando'),
  ahora: T03.cue(2, 'ahora'),
  principal: T03.cue(2, 'principal'),
  culpable: T03.cue(2, 'culpable'),
  gravedad: T03.cue(2, 'gravedad'),
  mareas: T03.cue(2, 'mareas'),
  roce: T03.cue(2, 'roce'),
  freno: T03.cue(2, 'freno'),
  cada: T03.cue(2, 'cada'),
  dos: T03.cue(2, 'dos'),
  cambio: T03.cue(2, 'cambio'),
  aleja: T03.cue(2, 'aleja'),
  cuatro: T03.cue(2, 'cuatro'),
  crecen: T03.cue(2, 'crecen'),
  e3: T03.inicios[2],
  pero: T03.cue(3, 'pero'),
  finVoz: T03.fin(3),
};
const FIN = T03.total;

const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const CREMA = '#fff4d2';
const AMBAR = '#f4c430';
const NOCHE = '#0b0d17';
const CORAL = '#e63946';
const AGUA = '#7fc8ff';

// Rótulo de arriba (mismo estilo que el de la serie "¿Qué pasaría si…?").
const Rotulo: React.FC<{texto: string}> = ({texto}) => (
  <Interactive.Div
    name="Rótulo"
    style={{position: 'absolute', left: 0, right: 0, top: 104, textAlign: 'center', color: '#5fe0d0', fontFamily: 'Nunito', fontWeight: 800, fontSize: 36, letterSpacing: 6, textShadow: `0 3px 0 ${NOCHE}, 0 0 18px rgba(11,13,23,0.9)`}}
  >
    {texto}
  </Interactive.Div>
);

const Pastilla: React.FC<{nombre: string; texto: React.ReactNode; color?: string; top: number; estilo?: React.CSSProperties}> = ({nombre, texto, color = CREMA, top, estilo}) => (
  <Texto
    name={nombre}
    style={{left: 0, right: 0, marginLeft: 'auto', marginRight: 'auto', width: 'fit-content', top, padding: '10px 30px 14px', borderRadius: 40, backgroundColor: 'rgba(11,13,23,0.72)', fontSize: 44, color, whiteSpace: 'nowrap', ...estilo}}
  >
    {texto}
  </Texto>
);

// Paisaje de hace 70 millones de años (pantalla completa). El pterosaurio da una vuelta exacta en
// todo el Short, así el último cuadro coincide con el primero.
const Paisaje: React.FC<{frame: number}> = ({frame}) => {
  const vuelo = (frame / FIN + 0.26) % 1;
  const px = -150 + 1380 * vuelo;
  const py = 560 + 30 * Math.sin(vuelo * 2 * Math.PI * 2);
  const aleteo = 26 * Math.sin(frame / 3);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <linearGradient id="cielo-prehistorico" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#141a3a" />
          <stop offset="45%" stopColor="#2b3160" />
          <stop offset="75%" stopColor="#5b4a9a" />
          <stop offset="100%" stopColor="#e08a6a" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1080} height={1200} fill="url(#cielo-prehistorico)" />
      <circle cx={300} cy={1130} r={180} fill={AMBAR} opacity={0.18} />
      <circle cx={300} cy={1130} r={110} fill={AMBAR} opacity={0.92} />
      {/* Volcán con humo que sube */}
      {[0, 1, 2, 3].map((k) => {
        const t = ((frame / 90 + k / 4) % 1 + 1) % 1;
        return <ellipse key={`humo-${k}`} cx={860 + 60 * t} cy={830 - 330 * t} rx={50 + 70 * t} ry={24 + 30 * t} fill="#8f8bb3" opacity={0.5 * (1 - t)} />;
      })}
      <path d="M 560 1200 L 800 860 L 900 860 L 1120 1200 Z" fill="#232a55" />
      <path d="M 800 860 Q 850 826 900 860 Z" fill={CORAL} />
      <path d="M 830 868 L 812 960 M 872 866 L 892 990" stroke={CORAL} strokeWidth={10} strokeLinecap="round" opacity={0.7} />
      <path d="M 0 1110 Q 180 1060 360 1120 Q 520 1160 700 1110 Q 900 1060 1080 1120 L 1080 1200 L 0 1200 Z" fill="#1d2a4a" />
      <rect x={0} y={1180} width={1080} height={740} fill="#1f5c45" />
      <rect x={0} y={1180} width={1080} height={14} fill="#2a9d8f" opacity={0.5} />
      {[60, 140, 950, 1030].map((x) => (
        <g key={`helecho-${x}`}>
          <path d={`M ${x} 1196 Q ${x - 60} 1106 ${x - 90} 1066`} stroke="#2a9d8f" strokeWidth={14} fill="none" strokeLinecap="round" />
          <path d={`M ${x} 1196 Q ${x + 10} 1086 ${x + 60} 1046`} stroke="#45b07a" strokeWidth={14} fill="none" strokeLinecap="round" />
          <path d={`M ${x} 1196 Q ${x - 10} 1116 ${x - 10} 1036`} stroke="#2a9d8f" strokeWidth={14} fill="none" strokeLinecap="round" />
        </g>
      ))}
      {/* Pterosaurio que cruza el cielo */}
      <g transform={`translate(${px} ${py})`}>
        <path d={`M 0 0 L -70 ${-aleteo} L -40 6 Z`} fill="#1a1d38" />
        <path d={`M 0 0 L 70 ${-aleteo} L 40 6 Z`} fill="#1a1d38" />
        <ellipse cx={0} cy={4} rx={22} ry={10} fill="#1a1d38" />
        <path d="M 18 0 L 44 -6 L 22 8 Z" fill="#1a1d38" />
      </g>
    </svg>
  );
};

// Dedo con uña que crece (copia de la escena 15 del 001, que no se toca).
const Dedo: React.FC<{crece: number}> = ({crece}) => (
  <svg width={240} height={320} viewBox="0 0 240 320" style={{position: 'absolute', overflow: 'visible'}}>
    <rect x={50} y={40} width={140} height={300} rx={70} fill="#f2c29b" />
    <rect x={74} y={58} width={92} height={110} rx={40} fill="#fde6ea" />
    <rect x={74} y={58} width={92} height={24 + 10 * crece} rx={12} fill="#ffffff" />
  </svg>
);

export const Short03v2: React.FC = () => {
  const frame = useCurrentFrame();

  // Qué se ve: paisaje → almeja fósil → espacio → bloques → paisaje otra vez (loop).
  const paisaje = Math.max(1 - avance(frame, C.sabemos - 14, C.sabemos + 2), avance(frame, FIN - 26, FIN - 4));
  const fosil = avance(frame, C.sabemos - 14, C.sabemos + 2) * (1 - avance(frame, C.e2 - 12, C.e2 + 4));
  const espacio = avance(frame, C.e2 - 12, C.e2 + 4) * (1 - avance(frame, C.e3 - 8, C.e3 + 8));
  const bloques = ap(frame, C.e3 - 6, FIN - 18);

  // Espacio: la Tierra al centro; cuando aparece la Luna, se corre a la izquierda.
  const lado = avance(frame, C.principal - 6, C.principal + 16);
  const tierraX = 540 - 210 * lado;
  const tierraS = 1.3 - 0.3 * lado;
  const lunaX = 830 + 70 * avance(frame, C.aleja - 4, C.aleja + 50);
  const lunaEntra = avance(frame, C.principal + 2, C.culpable + 14);
  const marea = ap(frame, C.gravedad - 6, C.cada - 6);
  const crecimiento = avance(frame, C.crecen - 8, C.e3 - 10);
  const atenua = 1 - 0.75 * avance(frame, C.crecen - 10, C.crecen + 6);
  const capas = avance(frame, C.capa - 14, C.vivio + 8);
  const pilaDe = Math.floor(interpolate(frame, [C.e3 + 4, C.pero + 16], [0, 16], fijo));

  const gancho = Math.max(ap(frame, -8, C.sabemos - 12), ap(frame, FIN - 24));
  const hace70 = Math.max(ap(frame, -8, C.sabemos - 12), ap(frame, FIN - 22));
  const pregunta = ap(frame, C.finVoz + 16, FIN - 10, 10);

  return (
    <AbsoluteFill style={{backgroundColor: NOCHE, overflow: 'hidden'}}>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde={NOCHE} />
      <Estrellas name="Estrellas" cantidad={170} semilla={33} />

      {/* Espacio: la Tierra se frena y la Luna se aleja */}
      <Interactive.Div name="Espacio" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: espacio}}>
        <Interactive.Svg name="Mareas" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: marea * atenua}}>
          <ellipse cx={tierraX} cy={820} rx={interpolate(frame, [C.gravedad, C.mareas + 10], [195, 250], fijo)} ry={198} fill={AGUA} opacity={0.3} transform={`rotate(-10 ${tierraX} 820)`} />
          <path d={`M ${tierraX - 150} 600 Q ${tierraX} 540 ${tierraX + 150} 600`} stroke={CREMA} strokeWidth={8} fill="none" strokeLinecap="round" opacity={ap(frame, C.roce - 4)} />
          <path d={`M ${tierraX + 128} 574 L ${tierraX + 154} 604 L ${tierraX + 116} 616`} stroke={CREMA} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={ap(frame, C.roce - 4)} />
        </Interactive.Svg>
        <Tierra
          name="Tierra"
          longitud={-40 - frame * 0.3}
          inclinacion={15}
          colorOceano="#3159b8"
          colorTierra="#45b07a"
          ecuador={false}
          sombra
          style={{left: tierraX - 200, top: 620, scale: String(tierraS), opacity: atenua}}
        />
        <Luna
          name="Luna culpable"
          cara="culpable"
          color="#d8d4ea"
          style={{left: lunaX - 100, top: 720, scale: 1.25, opacity: lunaEntra * atenua, translate: `${300 * (1 - lunaEntra)}px 0px`}}
        />
        <Interactive.Svg name="Regla Tierra–Luna" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, C.aleja - 6, C.crecen - 6)}}>
          <rect x={tierraX + 200} y={1000} width={lunaX - tierraX - 200} height={34} rx={8} fill={AMBAR} />
          {new Array(Math.max(0, Math.floor((lunaX - tierraX - 200) / 30)) + 1).fill(true).map((_, i) => (
            <line key={`marca-${i}`} x1={tierraX + 200 + i * 30} y1={1000} x2={tierraX + 200 + i * 30} y2={i % 5 === 0 ? 1026 : 1016} stroke="#2b3160" strokeWidth={4} />
          ))}
        </Interactive.Svg>
        <Texto name="Se está frenando" style={{left: 0, right: 0, top: 330, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 100, color: AMBAR, textShadow: `0 6px 0 ${NOCHE}`, ...entra(frame, C.frenando - 6, C.principal - 2)}}>
          Se está frenando
        </Texto>
        <Pastilla nombre="Ahora mismo" texto="Ahora mismo" top={470} estilo={{opacity: ap(frame, C.ahora - 4, C.principal - 2)}} />
        <Pastilla nombre="La culpable" texto="La culpable" color={CREMA} top={636} estilo={{left: lunaX - 150, right: 'auto', marginLeft: 0, backgroundColor: CORAL, opacity: ap(frame, C.culpable - 2, C.cada - 6)}} />
        <Pastilla nombre="Roce = freno" texto="El roce de las mareas frena" top={380} estilo={{opacity: ap(frame, C.roce - 2, C.cada - 6)}} />
        <Interactive.Div name="Cada siglo" style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', opacity: ap(frame, C.cada - 4, C.cambio - 4)}}>
          <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 46, color: CREMA}}>Cada siglo, el día dura</div>
          <div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 104, lineHeight: 1.05, color: AMBAR, textShadow: `0 6px 0 ${NOCHE}`, opacity: ap(frame, C.dos - 4)}}>+1,7 milésimas</div>
          <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 46, color: CREMA, opacity: ap(frame, C.dos + 10)}}>de segundo más</div>
        </Interactive.Div>
        <Texto name="+3,8 cm por año" style={{left: 0, right: 0, top: 330, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 104, color: AMBAR, textShadow: `0 6px 0 ${NOCHE}`, ...entra(frame, C.cuatro - 4, C.e3 - 8)}}>
          +3,8 cm por año
        </Texto>
        <Pastilla nombre="La Luna se aleja" texto="La Luna se aleja" color={CREMA} top={470} estilo={{opacity: ap(frame, C.aleja - 4, C.crecen - 8)}} />
        <Pastilla nombre="Como tus uñas" texto="≈ lo que crecen tus uñas" top={470} estilo={{opacity: ap(frame, C.crecen - 4, C.e3 - 8)}} />
        <Interactive.Div name="Dedo con uña" style={{position: 'absolute', left: 420, top: 640, width: 240, height: 320, ...entra(frame, C.crecen - 6, C.e3 - 8, 1.25)}}>
          <Dedo crece={crecimiento} />
        </Interactive.Div>
      </Interactive.Div>

      {/* Parece nada, pero se acumula */}
      <Interactive.Div name="Se acumula" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: bloques}}>
        <Texto name="Parece nada" style={{left: 0, right: 0, top: 380, textAlign: 'center', fontSize: 64}}>
          Parece nada…
        </Texto>
        <Texto name="Pero se acumula" style={{left: 0, right: 0, top: 470, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 92, color: AMBAR, opacity: ap(frame, C.pero - 4)}}>
          …pero se acumula
        </Texto>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
          {new Array(pilaDe).fill(true).map((_, i) => (
            <rect key={`bloque-${i}`} x={450 + ((i % 2) * 2 - 1) * 5} y={1200 - (i + 1) * 34} width={180} height={28} rx={7} fill={i % 2 === 0 ? AMBAR : '#e0a91f'} />
          ))}
        </svg>
      </Interactive.Div>

      {/* La almeja fósil: una capa por día */}
      <Interactive.Div name="Almeja fósil" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: fosil, background: 'radial-gradient(ellipse 80% 60% at 50% 45%, #3a3150 0%, #120f1d 80%)'}}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
          <rect x={140} y={500} width={800} height={640} rx={60} fill="#3a3552" />
          {[
            [220, 560],
            [880, 620],
            [260, 1080],
            [820, 1060],
            [540, 1100],
          ].map(([x, y]) => (
            <circle key={`grano-${x}`} cx={x} cy={y} r={10} fill="#4c466a" />
          ))}
        </svg>
        <Concha name="Concha" capas={capas} style={{left: 236, top: 560, scale: 1.45, transformOrigin: '0 0'}} />
        <Interactive.Div name="Contador de capas" style={{position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center', opacity: ap(frame, C.capa - 14)}}>
          <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 46, color: CREMA}}>Una capa por día</div>
          <div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 150, lineHeight: 1.05, color: AMBAR, textShadow: `0 6px 0 ${NOCHE}`}}>{Math.round(capas * 372)}</div>
          <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 40, color: CREMA, opacity: ap(frame, C.vivio)}}>capas en un año</div>
        </Interactive.Div>
        <Ajo name="Ajo con lupa" expresion="sorprendido" pose="lupa" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear animado style={{left: 740, top: 930, transformOrigin: '0 0', ...entra(frame, C.almeja - 6, undefined, 0.58)}} />
      </Interactive.Div>

      {/* Hace 70 millones de años: el paisaje, el dinosaurio, el día y el año */}
      <Interactive.Div name="Prehistoria" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: paisaje}}>
        <Paisaje frame={frame} />
        <Dinosaurio name="Dinosaurio" color="#2a9d8f" style={{left: 40, top: 760, transformOrigin: '0 0', translate: `0px ${-6 * Math.abs(Math.sin(frame / 9))}px`}} />
        <Interactive.Svg name="Del reloj al cartel" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, C.veintitres - 4, C.sabemos - 12)}}>
          <path d="M 420 960 Q 470 800 540 690" stroke={CREMA} strokeWidth={5} strokeDasharray="10 10" fill="none" strokeLinecap="round" />
          <circle cx={415} cy={983} r={26} fill="none" stroke={AMBAR} strokeWidth={5} />
        </Interactive.Svg>
        <Interactive.Div name="Un día duraba" style={{position: 'absolute', left: 0, right: 0, top: 486, textAlign: 'center', ...entra(frame, C.veintitres - 4, C.sabemos - 12)}}>
          <div style={{display: 'inline-block', padding: '14px 40px 20px', borderRadius: 36, backgroundColor: 'rgba(11,13,23,0.75)'}}>
            <div style={{fontFamily: 'Nunito', fontWeight: 800, fontSize: 44, color: CREMA}}>Un día duraba</div>
            <div style={{fontFamily: 'Fredoka', fontWeight: 700, fontSize: 100, lineHeight: 1.05, color: AMBAR}}>23 h 30 min</div>
          </div>
        </Interactive.Div>
        <Calendario
          name="Calendario del año"
          dia={interpolate(frame, [C.trescientos - 4, C.dias + 4], [365, 372], fijo)}
          etiqueta="DÍA"
          style={{left: 690, top: 720, transformOrigin: '0 0', ...entra(frame, C.ano - 6, C.sabemos - 12, 0.85)}}
        />
        <Texto name="Año de 372 días" style={{left: 610, width: 340, top: 980, textAlign: 'center', padding: '8px 0 12px', borderRadius: 30, backgroundColor: 'rgba(11,13,23,0.72)', fontSize: 40, opacity: ap(frame, C.dias - 2, C.sabemos - 12)}}>
          1 año = 372 días
        </Texto>
      </Interactive.Div>

      <Rotulo texto="YA ESTÁ PASANDO" />
      <Texto name="Gancho: la Luna alarga tus días" style={{left: 70, right: 70, top: 162, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 88, lineHeight: 1.04, color: AMBAR, textShadow: `0 6px 0 ${NOCHE}`, opacity: gancho}}>
        La Luna alarga tus días
      </Texto>
      <Pastilla nombre="Hace 70 millones de años" texto="Hace 70 millones de años" top={376} estilo={{opacity: hace70}} />

      <SubtitulosShort tiempos={T03} />

      {/* Cierre: pregunta para comentar (va donde estaban los subtítulos) */}
      <Interactive.Div name="Pregunta del cierre" style={{position: 'absolute', left: 60, width: 960, top: 1270, opacity: pregunta}}>
        <div style={{padding: '18px 36px 24px', borderRadius: 36, backgroundColor: 'rgba(11,13,23,0.8)', textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 60, lineHeight: 1.1, color: CREMA}}>
          ¿Qué harías con media hora más de día?
          <div style={{marginTop: 10, fontFamily: 'Nunito', fontWeight: 800, fontSize: 36, color: '#5fe0d0'}}>Cuéntaselo a Ajo en los comentarios</div>
        </div>
      </Interactive.Div>

      <VozTramos carpeta="001-si-la-tierra-dejara-de-girar/voz-v1" tramos={TRAMOS} tiempos={T03} />
      <MusicaShort src="001-si-la-tierra-dejara-de-girar/musica/musica-v1.mp3" desdeSegundos={330} volumen={0.16} tiempos={T03} />
    </AbsoluteFill>
  );
};
