import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Luna} from '../../../../comun/espacio/Luna';
import {Tierra} from '../../../../comun/espacio/Tierra';
import {Ficha} from '../../../../comun/graficos/Ficha';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';

// Escena 2 · La promesa (551 fotogramas; voz desde el 12).
// "dos veces" (65) · fichas en "Primero" (101) y "Después" (182) · Ajo y la pregunta en
// "al final" (305) · la Luna culpable asoma en "ya está pasando" (475).
const E02Inner: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={150} semilla={2} />
      <Tierra
        name="Tierra"
        longitud={interpolate(frame, [0, 551], [-30, -90], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
        inclinacion={18}
        colorOceano="#3159b8"
        colorTierra="#45b07a"
        ecuador={false}
        sombra
        style={{
          left: 760,
          top: 300,
          scale: interpolate(frame, [0, 14, 92, 112], [0.8, 1, 1, 0.55], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.4, 0, 0.2, 1), output: 'perceptual-scale'}),
          translate: interpolate(frame, [92, 112], ['0px 0px', '0px -250px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.4, 0, 0.2, 1)}),
        }}
      />
      <Texto name="Hoy vamos a detener la Tierra" style={{left: 0, right: 0, top: 90, textAlign: 'center', fontSize: 76, opacity: interpolate(frame, [12, 20, 90, 98], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Hoy vamos a detener la Tierra
      </Texto>
      <Texto
        name="Dos veces"
        style={{
          left: 1210,
          top: 400,
          fontFamily: 'Fredoka',
          fontWeight: 700,
          fontSize: 170,
          color: '#f4c430',
          opacity: interpolate(frame, [64, 70, 90, 98], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          scale: interpolate(frame, [64, 76], [0.4, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({damping: 11}), output: 'perceptual-scale'}),
        }}
      >
        ×2
      </Texto>
      <Ficha
        name="Ficha escenario 1"
        etiqueta="Escenario 1"
        titulo="De golpe"
        color="#e63946"
        style={{
          left: 230,
          top: 470,
          opacity: interpolate(frame, [101, 109, 296, 306], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          translate: interpolate(frame, [101, 118], ['-260px 0px', '0px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({damping: 14})}),
        }}
      />
      <Interactive.Svg
        name="Ícono: frenazo"
        width={520}
        height={220}
        viewBox="0 0 520 220"
        style={{position: 'absolute', left: 250, top: 740, opacity: interpolate(frame, [110, 118, 296, 306], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}
      >
        <path d="M 40 150 L 250 150" stroke="#e63946" strokeWidth={12} strokeLinecap="round" opacity={0.7} />
        <path d="M 80 180 L 250 180" stroke="#e63946" strokeWidth={12} strokeLinecap="round" opacity={0.5} />
        <circle cx={70} cy={120} r={16} fill="#d8d4ea" opacity={0.5} />
        <circle cx={100} cy={104} r={11} fill="#d8d4ea" opacity={0.4} />
        <circle cx={330} cy={110} r={100} fill="#3159b8" />
        <path d="M 270 70 Q 300 40 340 60 Q 330 100 300 110 Q 280 130 300 170 Q 260 150 262 110 Z" fill="#45b07a" />
        <path d="M 360 120 Q 400 110 410 150 Q 380 180 350 160 Z" fill="#45b07a" />
        <path d="M 440 70 L 470 50 M 450 110 L 490 110 M 440 150 L 470 170" stroke="#f4c430" strokeWidth={9} strokeLinecap="round" />
      </Interactive.Svg>
      <Ficha
        name="Ficha escenario 2"
        etiqueta="Escenario 2"
        titulo="Despacio"
        color="#2a9d8f"
        style={{
          left: 1110,
          top: 470,
          opacity: interpolate(frame, [182, 190, 296, 306], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          translate: interpolate(frame, [182, 199], ['260px 0px', '0px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({damping: 14})}),
        }}
      />
      <Interactive.Svg
        name="Ícono: caracol con la Tierra"
        width={460}
        height={240}
        viewBox="0 0 460 240"
        style={{
          position: 'absolute',
          left: 1170,
          top: 730,
          opacity: interpolate(frame, [192, 200, 296, 306], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          translate: interpolate(frame, [192, 300], ['0px 0px', '40px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}
      >
        <path d="M 40 210 Q 30 170 90 166 L 330 166 Q 380 160 400 120 Q 420 90 440 110 Q 430 170 400 200 Q 380 214 340 214 Z" fill="#f6c77a" />
        <path d="M 404 110 L 396 60 M 424 108 L 432 62" stroke="#f6c77a" strokeWidth={8} strokeLinecap="round" />
        <circle cx={396} cy={56} r={10} fill="#1a1208" />
        <circle cx={432} cy={58} r={10} fill="#1a1208" />
        <path d="M 408 150 Q 418 158 430 150" stroke="#1a1208" strokeWidth={5} fill="none" strokeLinecap="round" />
        <circle cx={210} cy={110} r={96} fill="#3159b8" />
        <path d="M 150 70 Q 180 40 220 60 Q 210 100 180 110 Q 160 130 180 170 Q 140 150 142 110 Z" fill="#45b07a" />
        <path d="M 240 120 Q 280 110 290 150 Q 260 180 230 160 Z" fill="#45b07a" />
        <circle cx={210} cy={110} r={96} fill="none" stroke="#fff4d2" strokeOpacity={0.4} strokeWidth={6} />
      </Interactive.Svg>
      <Ajo
        name="Ajo con lupa"
        expresion="pensativo"
        pose="lupa"
        colorPiel="#f6a5c0"
        colorBranquias="#e05a8f"
        voltear={false}
        animado
        style={{
          left: 200,
          top: 520,
          scale: 0.9,
          transformOrigin: '0 0',
          opacity: interpolate(frame, [305, 313], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          translate: interpolate(frame, [305, 325], ['-420px 0px', '0px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({damping: 16})}),
        }}
      />
      <Texto
        name="¿Puede pasar de verdad?"
        style={{left: 700, top: 560, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 84, opacity: interpolate(frame, [338, 346, 466, 474], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}
      >
        ¿Puede pasar{'\n'}de verdad?
      </Texto>
      <Texto
        name="Ya está pasando"
        style={{
          left: 640,
          top: 560,
          fontFamily: 'Fredoka',
          fontWeight: 700,
          fontSize: 110,
          color: '#f4c430',
          opacity: interpolate(frame, [474, 482], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          scale: interpolate(frame, [474, 488], [0.6, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({damping: 12}), output: 'perceptual-scale'}),
        }}
      >
        …ya está pasando.
      </Texto>
      <Luna
        name="Luna culpable asomando"
        cara="culpable"
        color="#d8d4ea"
        style={{
          left: 1660,
          top: 10,
          scale: 1.3,
          translate: interpolate(frame, [480, 496], ['260px -260px', '0px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({damping: 15})}),
          rotate: interpolate(frame, [496, 520, 551], ['0deg', '-8deg', '-4deg'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}
      />
      <Audio name="Narración escena 2" src={staticFile('001-si-la-tierra-dejara-de-girar/voz-v1/escena-02.mp3')} from={12} />
    </>
  );
};

export const Escena02 = Interactive.create({
  Component: E02Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
