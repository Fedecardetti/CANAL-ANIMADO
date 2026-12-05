import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {aPlano, MapaPlano} from '../../../../comun/espacio/MapaPlano';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Barra} from '../../../../comun/graficos/Barra';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {AntenaEspacioProfundo, Cinta, Refrigerador} from '../objetos/Objetos';
import {ap, entra} from '../animar';

// Escena 11 · Una computadora de los setenta (1112 fotogramas; voz desde el 12).
// "computadora" 124 · "setenta kilobytes" 168 · "foto de tu celular" 252 · "mucho más" 301 · "cinta" 371 ·
// "casete" 424 · "ciento sesenta bits" 480 · "mensaje de texto" 562 · "ocho segundos" 629 · "transmisor" 691 ·
// "refrigerador" 767 · "señal llega" 818 · "débil" 869 · "setenta metros" 941 · California 1000 ·
// Australia 1020 · España 1058.
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const MENSAJE = 'Hola, ¿me escuchas?';
const MAPA = {x: 200, y: 330, escala: 1.6};
const ANTENAS = [
  {nombre: 'California', lon: -116.9, lat: 35.4, desde: 1000},
  {nombre: 'Australia', lon: 149, lat: -35.4, desde: 1020},
  {nombre: 'España', lon: -4.2, lat: 40.4, desde: 1058},
];

const E11Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const parteA = ap(frame, 0, 345, 12);
  const parteB = ap(frame, 340, 690, 12);
  const parteC = ap(frame, 686, 812, 12);
  const parteD = ap(frame, 806);
  const letras = Math.floor(interpolate(frame, [562, 680], [0, MENSAJE.length], fijo));
  const segundos = interpolate(frame, [562, 680], [0, 8], fijo);
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={120} semilla={41} />

      {/* Parte A: memoria de la nave vs. una foto de celular */}
      <Texto name="Con qué hace todo esto" style={{left: 0, right: 0, top: 110, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 84, color: '#f4c430', opacity: ap(frame, 40, 345)}}>
        ¿con qué hace todo esto?
      </Texto>
      <Barra name="Memoria de la Voyager" etiqueta="memoria de su computadora" valor="< 70 KB" progreso={interpolate(frame, [168, 200], [0, 0.023], fijo)} largo={1300} color="#e63946" style={{left: 260, top: 400, opacity: ap(frame, 140) * parteA}} />
      <Barra name="Foto de celular" etiqueta="una sola foto de tu celular" valor="≈ 3 MB" progreso={interpolate(frame, [252, 300], [0, 1], {...fijo, easing: Easing.out(Easing.cubic)})} largo={1300} color="#2a9d8f" style={{left: 260, top: 560, opacity: ap(frame, 240) * parteA}} />
      <Texto name="Mucho más" style={{left: 260, top: 720, fontSize: 52, opacity: ap(frame, 301, 345)}}>
        ¡ocupa mucho más!
      </Texto>

      {/* Parte B: cinta magnética y 160 bits por segundo */}
      <Cinta name="Cinta" color="#2b3160" style={{left: 140, top: 330, scale: 1.6, transformOrigin: '0 0', opacity: parteB}} />
      <Texto name="Cinta magnética" style={{left: 140, top: 160, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#f4c430', ...entra(frame, 371, 690)}}>
        guarda todo en una cinta
      </Texto>
      <Texto name="Como un casete" style={{left: 140, top: 640, fontSize: 48, opacity: ap(frame, 424, 690)}}>
        como la de un casete
      </Texto>
      <Texto name="160 bits por segundo" style={{left: 1000, top: 200, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 84, color: '#2a9d8f', ...entra(frame, 480, 690)}}>
        160 bits/s
      </Texto>
      <Interactive.Div
        name="Mensaje que se escribe"
        style={{position: 'absolute', left: 1000, top: 380, width: 760, height: 170, borderRadius: 40, backgroundColor: '#7b61ff', padding: '42px 46px', fontFamily: 'Nunito', fontWeight: 800, fontSize: 64, color: '#fff4d2', ...entra(frame, 556, 690)}}
      >
        {MENSAJE.slice(0, letras)}
        <span style={{opacity: Math.floor(frame / 8) % 2 === 0 && letras < MENSAJE.length ? 1 : 0}}>|</span>
      </Interactive.Div>
      <Texto name="Contador 8 s" style={{left: 1000, top: 600, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#f4c430', opacity: ap(frame, 562, 690)}}>
        {`${segundos.toFixed(1).replace('.', ',')} s`}
      </Texto>
      <Texto name="Tardaría 8 segundos" style={{left: 1220, top: 616, fontSize: 46, opacity: ap(frame, 629, 690)}}>
        en salir (≈ 8 s)
      </Texto>

      {/* Parte C: el transmisor tiene la potencia del foco de un refrigerador */}
      <Refrigerador name="Refrigerador" color="#d8d4ea" luz={interpolate(frame, [767, 780], [0.3, 1], fijo)} style={{left: 520, top: 360, scale: 1.4, transformOrigin: '0 0', opacity: parteC}} />
      <Texto name="Su transmisor" style={{left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 80, color: '#f4c430', opacity: parteC}}>
        su transmisor
      </Texto>
      <Texto name="22 W" style={{left: 1000, top: 520, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 110, color: '#fff4d2', ...entra(frame, 745, 812)}}>
        ≈ 22 W
      </Texto>
      <Texto name="Como el foco de un refrigerador" style={{left: 1000, top: 660, fontSize: 46, opacity: ap(frame, 767, 812)}}>
        como el foco de un refrigerador
      </Texto>

      {/* Parte D: antenas gigantes en tres continentes */}
      <Texto name="Señal muy débil" style={{left: 0, right: 0, top: 60, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#f4c430', opacity: ap(frame, 830)}}>
        llega tan débil que hacen falta…
      </Texto>
      <MapaPlano name="Mapa de antenas" colorOceano="#3159b8" colorTierra="#45b07a" opacidadContinentes={1} style={{left: MAPA.x, top: MAPA.y, scale: MAPA.escala, transformOrigin: '0 0', opacity: parteD}}>
        {ANTENAS.map((a) => {
          const p = aPlano(a.lon, a.lat);
          return (
            <g key={a.nombre} opacity={ap(frame, a.desde)}>
              <circle cx={p.x} cy={p.y} r={18} fill="#f4c430" opacity={0.35} />
              <circle cx={p.x} cy={p.y} r={8} fill="#f4c430" stroke="#0b0d17" strokeWidth={2} />
            </g>
          );
        })}
      </MapaPlano>
      {ANTENAS.map((a) => {
        const p = aPlano(a.lon, a.lat);
        return (
          <Texto key={a.nombre} name={`Nombre ${a.nombre}`} style={{left: MAPA.x + p.x * MAPA.escala - 150, width: 300, top: MAPA.y + p.y * MAPA.escala + 22, textAlign: 'center', fontSize: 36, ...entra(frame, a.desde)}}>
            {a.nombre}
          </Texto>
        );
      })}
      <AntenaEspacioProfundo name="Antena de 70 m" color="#f2eee0" style={{left: 1560, top: 150, scale: 0.9, transformOrigin: '0 0', opacity: ap(frame, 922)}} />
      <Texto name="70 m" style={{left: 1520, width: 360, top: 430, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 60, color: '#f4c430', ...entra(frame, 941)}}>
        antenas de 70 m
      </Texto>
      <Ajo name="Ajo escucha" expresion="pensativo" pose="reposo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: 1580, top: 640, scale: 0.75, transformOrigin: '0 0', opacity: ap(frame, 840)}} />
      <Audio name="Narración escena 11" src={staticFile('003-voyager-1/voz-v1/escena-11.mp3')} from={12} />
    </>
  );
};

export const Escena11 = Interactive.create({
  Component: E11Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
