import type React from 'react';
import {AbsoluteFill, Interactive, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import indice from '../../../../public/004-si-el-sol-desapareciera/voz-v1/narracion.json';
import voz1 from '../../../../public/004-si-el-sol-desapareciera/voz-v1/escena-01.json';
import voz2 from '../../../../public/004-si-el-sol-desapareciera/voz-v1/escena-02.json';
import voz3 from '../../../../public/004-si-el-sol-desapareciera/voz-v1/escena-03.json';
import {Ajo} from '../../../comun/ajo/Ajo';
import {Estrellas} from '../../../comun/espacio/Estrellas';
import {Sol} from '../../../comun/espacio/Sol';
import {Tierra} from '../../../comun/espacio/Tierra';
import {Fondo} from '../../../comun/graficos/Fondo';
import {Texto} from '../../../comun/graficos/Texto';
import {ap, avance, entra} from '../../../comun/shorts/animar';
import {MusicaShort, PreguntaCierre, RotuloSerie, SubtitulosShort, VozShort} from '../../../comun/shorts/MarcoShort';
import {armarTiempos} from '../../../comun/shorts/tiempos';
import '../../../comun/fuentes';

// Short 004 v1 · "¿Y si el Sol desapareciera?" (1080 × 1920, guion y narración v1 aprobados).
// El Sol se esfuma, pero la Tierra sigue girando alrededor de la nada hasta que le llegan, a la vez,
// la oscuridad y el fin de la gravedad (8 min 20 s, en una cuenta regresiva). Ahí sale derecho,
// como la piedra de una honda. Al final se "rebobina" todo y el último cuadro empalma con el primero.
// El final dura 96 fotogramas para que entre la pregunta del cierre antes de volver al primer cuadro.
export const T004 = armarTiempos(indice, [voz1, voz2, voz3], {despues: 96});

const C = {
  desaparece: T004.cue(1, 'desapareciera'),
  ocho: T004.cue(1, 'ocho'),
  notarlo: T004.cue(1, 'notarlo'),
  luz: T004.cue(2, 'luz'),
  gravedad: T004.cue(2, 'gravedad'),
  rapido: T004.cue(2, 'rápido'),
  alrededor: T004.cue(2, 'alrededor'),
  nada: T004.cue(2, 'nada'),
  oscuras: T004.cue(2, 'oscuras'),
  recta: T004.cue(2, 'recta'),
  como: T004.cue(2, 'como'),
  soltar: T004.cue(2, 'soltar'),
  tranquilidad: T004.cue(3, 'Tranquilidad'),
  sol: T004.cue(3, 'Sol'),
  desaparecer: T004.cue(3, 'desaparecer'),
  ahora: T004.cue(3, 'ahora'),
  sabrias: T004.cue(3, 'sabrías'),
};
const FIN = T004.total;

// Geometría: la órbita se ve inclinada (una elipse), con el Sol en el centro. La Tierra (400 px)
// se agranda cuando pasa por delante y queda detrás del Sol cuando pasa por atrás.
const SOL = {x: 540, y: 820};
const ORBITA = {rx: 380, ry: 200};
const ACHATADO = ORBITA.ry / ORBITA.rx;
// La Tierra arranca a la derecha (0°) y, cuando llega la oscuridad, está a la izquierda (180°):
// desde ahí sale derecho hacia arriba, por una zona libre de la pantalla.
const ANGULO_0 = 0;
const SALIDA = 180;
const GRADOS_POR_FOTOGRAMA = (SALIDA + 360 - ANGULO_0) / C.oscuras;
const rad = (g: number) => (g * Math.PI) / 180;
const enOrbita = (angulo: number) => ({
  x: SOL.x + ORBITA.rx * Math.cos(rad(angulo)),
  y: SOL.y + ORBITA.ry * Math.sin(rad(angulo)),
  escala: 0.32 + 0.07 * Math.sin(rad(angulo)),
  detras: Math.sin(rad(angulo)) < 0,
});
const VELOCIDAD = ORBITA.rx * rad(GRADOS_POR_FOTOGRAMA); // px por fotograma, como en la órbita

const posicionTierra = (frame: number) => {
  const salida = enOrbita(SALIDA);
  const lejos = (f: number) => ({...salida, y: salida.y - VELOCIDAD * (f - C.oscuras), detras: false});
  if (frame < C.oscuras) return enOrbita(ANGULO_0 + GRADOS_POR_FOTOGRAMA * frame);
  if (frame < C.tranquilidad) return lejos(frame);
  // Rebobinado: vuelve de donde quedó a la órbita, que termina en el ángulo del primer cuadro.
  const desde = lejos(C.tranquilidad);
  const hasta = enOrbita(ANGULO_0 + GRADOS_POR_FOTOGRAMA * (frame - FIN));
  const t = avance(frame, C.tranquilidad, C.tranquilidad + 40);
  return {x: desde.x + (hasta.x - desde.x) * t, y: desde.y + (hasta.y - desde.y) * t, escala: desde.escala + (hasta.escala - desde.escala) * t, detras: t > 0.9 && hasta.detras};
};

// Radio del frente de "noticias" (luz y gravedad) que sale del lugar del Sol; llega a la órbita
// justo cuando se hace de noche. En perspectiva se ve como una elipse, igual que la órbita.
const radioFrente = (frame: number) => interpolate(frame, [C.desaparece, C.oscuras], [0, ORBITA.rx], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

const reloj = (frame: number) => {
  const quedan = Math.max(0, Math.round(500 * (1 - (frame - C.desaparece) / (C.oscuras - C.desaparece))));
  return `${Math.floor(quedan / 60)}:${String(quedan % 60).padStart(2, '0')}`;
};

const Short004Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tierra = posicionTierra(frame);
  const estiloTierra = {left: tierra.x - 200, top: tierra.y - 200, transformOrigin: '200px 200px', scale: String(tierra.escala)};
  const r = radioFrente(frame);

  // El Sol: se encoge al desaparecer y vuelve con un rebote cuando el narrador dice "el Sol".
  const vuelve = spring({frame: frame - C.sol, fps, config: {damping: 11}});
  const escalaSol = frame < C.desaparece ? 1.4 : frame < C.sol ? 1.4 * interpolate(frame, [C.desaparece, C.desaparece + 8], [1, 0], {extrapolateRight: 'clamp'}) : 1.4 * vuelve;
  const brilloSol = frame < C.desaparece ? 1 : frame < C.sol ? interpolate(frame, [C.desaparece, C.desaparece + 10], [1, 0], {extrapolateRight: 'clamp'}) : vuelve;
  const puf = frame - C.desaparece;

  // Oscuridad: llega con el frente y se va al "rebobinar".
  const oscuridad = interpolate(frame, [C.oscuras, C.oscuras + 10, C.tranquilidad, C.tranquilidad + 24], [0, 0.62, 0.62, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // Honda: la piedra gira y sale por la tangente al soltarla.
  const giro = (frame - C.como) * 22;
  const anguloSuelta = (C.soltar - C.como) * 22;
  const piedra =
    frame < C.soltar
      ? {x: 130 * Math.cos(rad(giro)), y: 130 * Math.sin(rad(giro))}
      : {
          x: 130 * Math.cos(rad(anguloSuelta)) - 18 * (frame - C.soltar) * Math.sin(rad(anguloSuelta)),
          y: 130 * Math.sin(rad(anguloSuelta)) + 18 * (frame - C.soltar) * Math.cos(rad(anguloSuelta)),
        };

  const expresion =
    frame < C.desaparece
      ? 'feliz'
      : frame < C.notarlo
        ? 'sorprendido'
        : frame < C.nada
          ? 'pensativo'
          : frame < C.oscuras
            ? 'dudoso'
            : frame < C.tranquilidad
              ? 'asustado'
              : frame < C.sabrias
                ? 'feliz'
                : frame < FIN - 16
                  ? 'guino'
                  : 'feliz';

  // El gancho se ve en la escena 1 y vuelve al final para que el loop empalme.
  const gancho = Math.max(ap(frame, -8, T004.fin(1) + 4), ap(frame, FIN - 14));

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Fondo name="Fondo espacio" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Interactive.Div
        name="Resplandor del Sol"
        style={{position: 'absolute', left: SOL.x - 620, top: SOL.y - 620, width: 1240, height: 1240, borderRadius: '50%', background: 'radial-gradient(circle, rgba(244,196,48,0.34) 0%, rgba(244,150,48,0.12) 38%, rgba(11,13,23,0) 70%)', opacity: brilloSol}}
      />
      <Estrellas name="Estrellas" cantidad={220} semilla={4} />

      {/* Órbita, lugar vacío del Sol y frente de luz y gravedad */}
      <Interactive.Svg name="Órbita y frentes" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
        <ellipse cx={SOL.x} cy={SOL.y} rx={ORBITA.rx} ry={ORBITA.ry} fill="none" stroke="#fff4d2" strokeOpacity={0.22 * (1 - ap(frame, C.oscuras, undefined, 20)) + 0.22 * ap(frame, C.tranquilidad + 20)} strokeWidth={4} strokeDasharray="6 16" />
        {frame >= C.desaparece + 4 && frame < C.sol + 6 ? (
          <circle cx={SOL.x} cy={SOL.y} r={133} fill="none" stroke="#fff4d2" strokeOpacity={0.4 * ap(frame, C.desaparece + 4, C.sol + 6)} strokeWidth={5} strokeDasharray="10 14" />
        ) : null}
        {frame >= C.desaparece && frame < C.oscuras + 24 ? (
          <g opacity={ap(frame, C.desaparece, C.oscuras + 24)}>
            <ellipse cx={SOL.x} cy={SOL.y} rx={r} ry={r * ACHATADO} fill="none" stroke="#f4c430" strokeWidth={12} />
            <ellipse cx={SOL.x} cy={SOL.y} rx={Math.max(0, r - 18)} ry={Math.max(0, r - 18) * ACHATADO} fill="none" stroke="#7b61ff" strokeWidth={12} />
          </g>
        ) : null}
        {/* Destello y partículas del "puf" */}
        {puf >= 0 && puf < 22 ? (
          <g>
            <circle cx={SOL.x} cy={SOL.y} r={30 + puf * 12} fill="none" stroke="#fff4d2" strokeWidth={10} opacity={1 - puf / 22} />
            {new Array(14).fill(true).map((_, i) => {
              const a = (i / 14) * Math.PI * 2 + random(`a${i}`) * 0.3;
              const d = 40 + puf * (8 + random(`v${i}`) * 6);
              return <circle key={`chispa-${i}`} cx={SOL.x + d * Math.cos(a)} cy={SOL.y + d * Math.sin(a)} r={9} fill="#f4c430" opacity={1 - puf / 22} />;
            })}
          </g>
        ) : null}
        {/* "¿Alrededor de nada?": línea de la Tierra al centro vacío */}
        {frame >= C.alrededor && frame < C.oscuras ? (
          <line x1={tierra.x} y1={tierra.y} x2={SOL.x} y2={SOL.y} stroke="#fff4d2" strokeOpacity={0.6 * ap(frame, C.alrededor, C.oscuras)} strokeWidth={5} strokeDasharray="4 14" strokeLinecap="round" />
        ) : null}
        {/* Camino recto al salir de la órbita */}
        {frame >= C.oscuras && frame < C.tranquilidad + 10 ? (
          <line x1={enOrbita(SALIDA).x} y1={enOrbita(SALIDA).y} x2={enOrbita(SALIDA).x} y2={Math.max(0, tierra.y)} stroke="#fff4d2" strokeOpacity={0.55 * ap(frame, C.oscuras, C.tranquilidad + 10)} strokeWidth={6} strokeDasharray="6 16" strokeLinecap="round" />
        ) : null}
      </Interactive.Svg>

      {tierra.detras ? <Tierra name="Tierra (detrás del Sol)" longitud={-60 - frame * 1.2} inclinacion={15} colorOceano="#3159b8" colorTierra="#45b07a" ecuador={false} sombra style={estiloTierra} /> : null}
      <Sol name="Sol" color="#f4c430" halo="#ffb347" style={{left: SOL.x - 150, top: SOL.y - 150, transformOrigin: '150px 150px', scale: String(escalaSol), opacity: brilloSol}} />
      {tierra.detras ? null : <Tierra name="Tierra" longitud={-60 - frame * 1.2} inclinacion={15} colorOceano="#3159b8" colorTierra="#45b07a" ecuador={false} sombra style={estiloTierra} />}

      <Texto name="¡PUF!" style={{left: 650, top: 600, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 96, color: '#fff4d2', rotate: '-10deg', textShadow: '0 5px 0 #0b0d17', ...entra(frame, C.desaparece, C.desaparece + 40)}}>
        ¡PUF!
      </Texto>
      <Texto name="Luz" style={{left: SOL.x + r * 0.5 + 10, top: SOL.y - r * ACHATADO * 0.87 - 66, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 52, color: '#f4c430', textShadow: '0 4px 0 #0b0d17', ...entra(frame, C.luz, C.oscuras)}}>
        luz
      </Texto>
      <Texto name="Gravedad" style={{left: SOL.x - r * 0.5 - 250, top: SOL.y + r * ACHATADO * 0.87 + 4, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 52, color: '#a796ff', textShadow: '0 4px 0 #0b0d17', ...entra(frame, C.gravedad, C.oscuras)}}>
        gravedad
      </Texto>
      <Interactive.Div
        name="Las dos a 300.000 km/s"
        style={{position: 'absolute', left: 190, width: 700, top: 462, textAlign: 'center', padding: '8px 0 12px', borderRadius: 26, backgroundColor: '#7b61ff', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 50, color: '#fff4d2', ...entra(frame, C.rapido, C.alrededor)}}
      >
        las dos a 300.000 km/s
      </Interactive.Div>
      <Texto name="¿Nada?" style={{left: 0, right: 0, top: SOL.y - 46, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 70, color: '#fff4d2', textShadow: '0 4px 0 #0b0d17', ...entra(frame, C.nada, C.oscuras)}}>
        ¿…nada?
      </Texto>

      {/* Oscuridad general (las estrellas y los textos importantes quedan encima) */}
      <Interactive.Div name="Oscuridad" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, backgroundColor: '#05060c', opacity: oscuridad}} />
      <Estrellas name="Estrellas sobre la oscuridad" cantidad={90} semilla={12} style={{opacity: oscuridad * 1.4}} />
      <Texto name="Velocidad al salir" style={{left: 220, top: 560, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 50, color: '#f4c430', textShadow: '0 4px 0 #0b0d17', ...entra(frame, C.recta, C.tranquilidad)}}>
        ≈ 107.000 km/h
      </Texto>

      {/* Honda: "como una piedra al soltar la honda" */}
      <Interactive.Svg name="Honda" width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, C.como, C.tranquilidad)}}>
        <circle cx={SOL.x} cy={SOL.y} r={190} fill="#2b3160" fillOpacity={0.7} stroke="#fff4d2" strokeOpacity={0.35} strokeWidth={4} />
        <circle cx={SOL.x} cy={SOL.y} r={14} fill="#f6a5c0" />
        {frame < C.soltar ? <line x1={SOL.x} y1={SOL.y} x2={SOL.x + piedra.x} y2={SOL.y + piedra.y} stroke="#e8d9b0" strokeWidth={6} strokeLinecap="round" /> : null}
        <circle cx={SOL.x + piedra.x} cy={SOL.y + piedra.y} r={26} fill="#9a9aae" stroke="#0b0d17" strokeWidth={3} />
      </Interactive.Svg>
      <Texto name="Honda (rótulo)" style={{left: 0, right: 0, top: SOL.y + 206, textAlign: 'center', fontSize: 48, color: '#fff4d2', textShadow: '0 3px 0 #0b0d17', opacity: ap(frame, C.como + 6, C.tranquilidad)}}>
        honda
      </Texto>

      {/* Rebobinado */}
      <Texto name="Rebobinar" style={{left: 0, right: 0, top: 560, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 110, color: '#fff4d2', textShadow: '0 5px 0 #0b0d17', opacity: ap(frame, C.tranquilidad, C.tranquilidad + 44) * (0.6 + 0.4 * Math.sin(frame * 0.6))}}>
        ◀◀
      </Texto>

      {/* Cuenta regresiva de 8:20 */}
      <Interactive.Div
        name="Cuenta regresiva"
        style={{
          position: 'absolute',
          left: 340,
          width: 400,
          top: 300,
          textAlign: 'center',
          padding: '6px 0 10px',
          borderRadius: 30,
          backgroundColor: frame >= C.oscuras - 4 && frame < C.tranquilidad ? '#e63946' : '#151937',
          border: '4px solid #fff4d2',
          fontFamily: 'Fredoka',
          fontWeight: 600,
          fontSize: 104,
          color: '#fff4d2',
          opacity: Math.max(ap(frame, C.desaparece, C.recta), ap(frame, C.ahora, FIN - 12)),
          scale: String(1 + 0.12 * Math.exp(-Math.abs(frame - C.ocho) / 5)),
        }}
      >
        {frame >= C.ahora ? '8:20' : reloj(frame)}
      </Interactive.Div>
      <Interactive.Div
        name="Le quedan 5.000 millones de años"
        style={{position: 'absolute', left: 90, width: 900, top: 300, textAlign: 'center', padding: '14px 20px', borderRadius: 30, backgroundColor: '#2a9d8f', fontFamily: 'Nunito', fontWeight: 800, fontSize: 56, lineHeight: 1.15, color: '#fff4d2', ...entra(frame, C.desaparecer, C.ahora - 4)}}
      >
        Al Sol le quedan
        <br />≈ 5.000 millones de años
      </Interactive.Div>

      <Ajo name="Ajo con lupa" expresion={expresion} pose="lupa" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: 0, top: 952, scale: 0.62, transformOrigin: '0 0'}} />

      <Texto name="Gancho: 8:20 sin saberlo" style={{left: 0, right: 0, top: 160, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 104, color: '#f4c430', textShadow: '0 6px 0 #0b0d17', opacity: gancho}}>
        8:20 sin saberlo
      </Texto>
      <RotuloSerie />
      <SubtitulosShort tiempos={T004} />
      <PreguntaCierre pregunta="¿Qué harías en esos 8 minutos?" tiempos={T004} />
      <VozShort slug="004-si-el-sol-desapareciera" version="v1" tiempos={T004} />
      <MusicaShort src="001-si-la-tierra-dejara-de-girar/musica/musica-v1.mp3" desdeSegundos={303} volumen={0.2} tiempos={T004} />
    </AbsoluteFill>
  );
};

export const Short004v1 = Interactive.create({
  Component: Short004Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
