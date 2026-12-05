import {Audio} from '@remotion/media';
import {Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Luna} from '../../../../comun/espacio/Luna';
import {Sol} from '../../../../comun/espacio/Sol';
import {Tierra} from '../../../../comun/espacio/Tierra';
import {Voyager} from '../../../../comun/espacio/Voyager';
import {Ficha} from '../../../../comun/graficos/Ficha';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {ap, entra, lineal} from '../animar';

// Escena 3 · ¿Qué tan lejos es un día luz? (981 fotogramas; voz desde el 12).
// "luz" 83 · "rápido" 118 · "segundo" 179 · "siete vueltas" 204–252 · "Luna" 294 · "Sol" 413 ·
// "Voyager" 491 · "día luz" 605 · "veinticinco mil" 643 · "dieciocho" 757 · "primero" 866.
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Parte A: la luz da 7,5 vueltas a la Tierra en un segundo.
const CENTRO = {x: 760, y: 500};
const RADIO = 250;

// Parte B: regla con la distancia (no está a escala).
const REGLA_Y = 640;
const MARCAS = [
  {nombre: 'Luna', x: 360, tiempo: '1,3 s', desde: 294},
  {nombre: 'Sol', x: 660, tiempo: '≈ 8 min', desde: 413},
  {nombre: 'Voyager 1', x: 1700, tiempo: '24 h', desde: 491},
];

const E03Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const vueltas = 7.5 * lineal(frame, 204, 252);
  const angulo = vueltas * 2 * Math.PI - Math.PI / 2;
  const finRegla = interpolate(frame, [281, 300, 400, 420, 480, 545], [200, 360, 360, 660, 660, 1700], fijo);
  const parteA = ap(frame, 0, 272, 12);
  const parteB = ap(frame, 272);
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={140} semilla={33} />

      {/* Parte A */}
      <Tierra name="Tierra" longitud={-60 + frame * 0.3} inclinacion={15} colorOceano="#3159b8" colorTierra="#45b07a" ecuador={false} sombra style={{left: CENTRO.x - 200, top: CENTRO.y - 200, opacity: parteA}} />
      <Interactive.Svg name="Vueltas de la luz" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: parteA}}>
        <circle cx={CENTRO.x} cy={CENTRO.y} r={RADIO} stroke="#f4c430" strokeOpacity={0.18} strokeWidth={4} strokeDasharray="6 14" fill="none" />
        {frame >= 200 && frame <= 262
          ? new Array(14).fill(true).map((_, k) => {
              const a = angulo - k * 0.14;
              return (
                <circle
                  key={`rastro-${k}`}
                  cx={CENTRO.x + RADIO * Math.cos(a)}
                  cy={CENTRO.y + RADIO * Math.sin(a)}
                  r={16 - k}
                  fill="#fff4d2"
                  opacity={(1 - k / 14) * (k === 0 ? 1 : 0.6)}
                />
              );
            })
          : null}
      </Interactive.Svg>
      <Texto name="300.000 km/s" style={{left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 92, color: '#f4c430', ...entra(frame, 96, 272)}}>
        luz: 300.000 km/s
      </Texto>
      <Texto name="Lo más rápido que existe" style={{left: 0, right: 0, top: 190, textAlign: 'center', fontSize: 46, opacity: ap(frame, 118, 272)}}>
        lo más rápido que existe
      </Texto>
      <Texto name="Contador de vueltas" style={{left: 1110, top: 380, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 84, color: '#fff4d2', opacity: ap(frame, 179, 272)}}>
        {`1 s = ${vueltas.toFixed(1).replace('.', ',')} vueltas`}
      </Texto>
      <Ajo name="Ajo" expresion={frame < 204 ? 'feliz' : 'sorprendido'} pose="lupa" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear animado style={{left: 1420, top: 520, scale: 0.95, transformOrigin: '0 0', opacity: parteA}} />

      {/* Parte B */}
      <Interactive.Svg name="Regla" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: parteB}}>
        <line x1={200} y1={REGLA_Y} x2={finRegla} y2={REGLA_Y} stroke="#f4c430" strokeWidth={10} strokeLinecap="round" />
        {MARCAS.map((m) => (
          <g key={m.nombre} opacity={ap(frame, m.desde)}>
            <line x1={m.x} y1={REGLA_Y - 26} x2={m.x} y2={REGLA_Y + 26} stroke="#fff4d2" strokeWidth={6} strokeLinecap="round" />
          </g>
        ))}
      </Interactive.Svg>
      <Tierra name="Tierra chica" longitud={-60} inclinacion={15} colorOceano="#3159b8" colorTierra="#45b07a" ecuador={false} sombra style={{left: 200 - 200 * 0.3, top: REGLA_Y - 200 * 0.3, scale: 0.3, transformOrigin: '0 0', opacity: parteB}} />
      <Luna name="Luna" cara="ninguna" color="#d8d4ea" style={{left: 360 - 30, top: REGLA_Y - 140, scale: 0.3, transformOrigin: '0 0', opacity: ap(frame, 294)}} />
      <Sol name="Sol" color="#f4c430" halo="#ffb347" style={{left: 660 - 45, top: REGLA_Y - 150, scale: 0.3, transformOrigin: '0 0', opacity: ap(frame, 413)}} />
      <Voyager name="Voyager" colorAntena="#f2eee0" colorCuerpo="#c9cfe0" senal={0.4} disco camaraEncendida={false} style={{left: 1700 - 63, top: REGLA_Y - 150, scale: 0.3, transformOrigin: '0 0', opacity: ap(frame, 491)}} />
      {MARCAS.map((m) => (
        <Texto key={m.nombre} name={`Tiempo ${m.nombre}`} style={{left: m.x - 160, width: 320, top: REGLA_Y + 44, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 56, color: '#f4c430', ...entra(frame, m.desde)}}>
          {m.tiempo}
        </Texto>
      ))}
      <Texto name="No está a escala" style={{right: 120, top: 762, fontSize: 30, opacity: 0.6 * parteB}}>
        (no está a escala)
      </Texto>
      <Texto name="1 día luz" style={{left: 0, right: 0, top: 110, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 130, color: '#f4c430', ...entra(frame, 605)}}>
        1 día luz
      </Texto>
      <Texto name="25.900 millones de km" style={{left: 0, right: 0, top: 270, textAlign: 'center', fontSize: 64, ...entra(frame, 643)}}>
        ≈ 25.900 millones de km
      </Texto>
      <Texto name="18 nov 2026" style={{left: 1560, width: 280, top: REGLA_Y - 250, textAlign: 'center', fontSize: 46, color: '#2a9d8f', ...entra(frame, 757)}}>
        18 nov 2026
      </Texto>
      <Ficha name="Primera vez" etiqueta="Por primera vez" titulo="Nada nuestro llegó tan lejos" color="#2a9d8f" style={{left: '50%', translate: '-50% 0', top: 810, ...entra(frame, 866)}} />
      <Audio name="Narración escena 3" src={staticFile('003-voyager-1/voz-v1/escena-03.mp3')} from={12} />
    </>
  );
};

export const Escena03 = Interactive.create({
  Component: E03Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
