import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Tierra} from '../../../../comun/espacio/Tierra';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {Auto, CabinaFondo, CabinaFrente} from '../objetos/Vehiculos';

// Escena 3 · ¿Por qué no lo sentimos? (861 fotogramas; voz desde el 12).
// Pregunta (70–168) · avión a 900 km/h, el vaso se llena sin derramar (170–438) ·
// "Sentimos los cambios" con arranques, curvas y frenazos (434–676) · la Tierra gira sin frenazos (676–861).
const E03Inner: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      {/* 1 · La pregunta */}
      <Ajo
        name="Ajo dudando"
        expresion="dudoso"
        pose="hombros"
        colorPiel="#f6a5c0"
        colorBranquias="#e05a8f"
        voltear={false}
        animado
        style={{left: 780, top: 450, transformOrigin: '0 0', opacity: interpolate(frame, [0, 8, 160, 168], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}
      />
      <Texto name="Si vamos tan rápido" style={{left: 0, right: 0, top: 110, textAlign: 'center', fontSize: 70, opacity: interpolate(frame, [70, 78, 160, 168], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Si vamos tan rápido…
      </Texto>
      <Texto
        name="¿Por qué no lo notamos?"
        style={{left: 0, right: 0, top: 200, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 96, color: '#f4c430', opacity: interpolate(frame, [119, 127, 160, 168], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}
      >
        ¿por qué no lo notamos?
      </Texto>
      {/* 2 · El avión */}
      <Interactive.Div name="Avión" style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: interpolate(frame, [166, 178, 428, 440], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <CabinaFondo name="Cabina (fondo)" desplazamiento={interpolate(frame, [166, 440], [0, 2600], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} agua={0} />
        <Ajo name="Ajo en el avión" expresion="feliz" pose="reposo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={{left: 567, top: 475, scale: 0.85, transformOrigin: '0 0'}} />
        <CabinaFrente name="Cabina (mesita y vaso)" desplazamiento={0} agua={interpolate(frame, [335, 400], [0, 0.85], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
        <Texto
          name="900 km/h"
          style={{
            left: 1260,
            top: 730,
            fontFamily: 'Fredoka',
            fontWeight: 600,
            fontSize: 76,
            color: '#f4c430',
            opacity: interpolate(frame, [266, 274], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
            scale: interpolate(frame, [266, 278], [0.6, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({damping: 12}), output: 'perceptual-scale'}),
          }}
        >
          900 km/h
        </Texto>
        <Texto name="Ni una gota" style={{left: 860, top: 560, fontSize: 44, color: '#5fe0d0', opacity: interpolate(frame, [404, 412], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          ¡Ni una gota!
        </Texto>
      </Interactive.Div>
      {/* 3 · Sentimos los cambios */}
      <Texto name="No sentimos la velocidad" style={{left: 0, right: 0, top: 150, textAlign: 'center', fontSize: 76, opacity: interpolate(frame, [434, 442, 668, 676], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        No sentimos la velocidad.
      </Texto>
      <Texto
        name="Sentimos los cambios"
        style={{
          left: 0,
          right: 0,
          top: 250,
          textAlign: 'center',
          fontFamily: 'Fredoka',
          fontWeight: 600,
          fontSize: 100,
          color: '#f4c430',
          opacity: interpolate(frame, [509, 517, 668, 676], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          scale: interpolate(frame, [509, 521], [0.7, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({damping: 12}), output: 'perceptual-scale'}),
        }}
      >
        Sentimos los cambios.
      </Texto>
      <Interactive.Svg
        name="Ícono: arranques"
        width={300}
        height={200}
        viewBox="0 0 300 200"
        style={{position: 'absolute', left: 190, top: 520, opacity: interpolate(frame, [581, 589, 668, 676], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), translate: interpolate(frame, [581, 596], ['-60px 0px', '0px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)})}}
      >
        <path d="M 20 60 L 90 60 M 0 100 L 90 100 M 20 140 L 90 140" stroke="#fff4d2" strokeOpacity={0.5} strokeWidth={10} strokeLinecap="round" />
        <path d="M 110 100 L 250 100 M 200 50 L 260 100 L 200 150" stroke="#2a9d8f" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </Interactive.Svg>
      <Interactive.Svg
        name="Ícono: curvas"
        width={300}
        height={220}
        viewBox="0 0 300 220"
        style={{position: 'absolute', left: 810, top: 510, opacity: interpolate(frame, [618, 626, 668, 676], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), rotate: interpolate(frame, [618, 634], ['-20deg', '0deg'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)})}}
      >
        <path d="M 40 190 Q 40 50 170 50 L 210 50" stroke="#7b61ff" strokeWidth={22} strokeLinecap="round" fill="none" />
        <path d="M 180 0 L 250 50 L 180 100" stroke="#7b61ff" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </Interactive.Svg>
      <Interactive.Div
        name="Auto que frena"
        style={{
          position: 'absolute',
          left: 1440,
          top: 560,
          width: 330,
          height: 170,
          opacity: interpolate(frame, [618, 626, 668, 676], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          translate: interpolate(frame, [620, 648, 652, 656], ['-520px 0px', '0px 0px', '8px 0px', '0px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}),
        }}
      >
        <Ajo
          name="Ajo en el auto"
          expresion={frame < 646 ? 'feliz' : 'sorprendido'}
          pose="reposo"
          colorPiel="#f6a5c0"
          colorBranquias="#e05a8f"
          voltear={false}
          animado
          style={{left: -25, top: -399, scale: 0.21, transformOrigin: '180px 500px', rotate: interpolate(frame, [646, 653, 668], ['0deg', '16deg', '0deg'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}
        />
        <Auto name="Auto" color="#7b61ff" ruedas={interpolate(frame, [620, 648], [0, 900], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)})} style={{left: 0, top: 0, scale: 0.5, transformOrigin: '0 0'}} />
      </Interactive.Div>
      <Interactive.Div
        name="Nombres: arranques, curvas, frenazos"
        style={{position: 'absolute', left: 0, top: 790, width: 1920, display: 'flex', justifyContent: 'space-around', fontFamily: 'Nunito', fontWeight: 800, fontSize: 48, color: '#fff4d2'}}
      >
        <div style={{width: 400, textAlign: 'center', opacity: interpolate(frame, [581, 589, 668, 676], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>Arranques</div>
        <div style={{width: 400, textAlign: 'center', opacity: interpolate(frame, [618, 626, 668, 676], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>Curvas</div>
        <div style={{width: 400, textAlign: 'center', opacity: interpolate(frame, [644, 650, 668, 676], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>Frenazos</div>
      </Interactive.Div>
      {/* 4 · La Tierra gira sin frenazos */}
      <Interactive.Div name="Espacio" style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: interpolate(frame, [672, 686], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <Estrellas name="Estrellas" cantidad={150} semilla={3} />
        <Tierra
          name="Tierra"
          longitud={interpolate(frame, [672, 861], [10, -90], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
          inclinacion={18}
          colorOceano="#3159b8"
          colorTierra="#45b07a"
          ecuador={false}
          sombra
          style={{left: 760, top: 330, scale: 1.25}}
        />
        <Texto name="Miles de millones de años" style={{left: 0, right: 0, top: 80, textAlign: 'center', fontSize: 70, opacity: interpolate(frame, [708, 716], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          Miles de millones de años girando…
        </Texto>
        <Texto
          name="Sin un solo frenazo"
          style={{left: 0, right: 0, top: 900, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 84, color: '#f4c430', opacity: interpolate(frame, [790, 798], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}
        >
          …sin un solo frenazo.
        </Texto>
      </Interactive.Div>
      <Audio name="Narración escena 3" src={staticFile('001-si-la-tierra-dejara-de-girar/voz-v1/escena-03.mp3')} from={12} />
    </>
  );
};

export const Escena03 = Interactive.create({
  Component: E03Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
