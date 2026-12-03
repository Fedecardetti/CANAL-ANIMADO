import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Tierra} from '../../../../comun/espacio/Tierra';
import {Ficha} from '../../../../comun/graficos/Ficha';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {GorroChef} from '../../../../comun/objetos/Accesorios';

// Escena 11 · El mar se muda (875 fotogramas; voz desde el 12).
// La Tierra se ensancha al girar (250–298, exagerado) · Ajo pizzero (320–410) · cota de 21 km
// en el ecuador (475) · sin giro, el agua corre hacia los polos (638–833).
// Dato: el nivel del mar en el ecuador está ~21,4 km más lejos del centro que en los polos (Esri, ver guion).
const E11Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const estiloAjo = {
    left: 280,
    top: 430,
    scale: 0.9,
    transformOrigin: '0 0',
    opacity: interpolate(frame, [315, 325, 400, 410], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
  };
  const flujo = interpolate(frame, [660, 875], [0, -400], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={130} semilla={11} />
      <Ficha
        name="Ficha cambio 2"
        etiqueta="Cambio 2"
        titulo="El mar se muda"
        color="#7b61ff"
        style={{
          left: 0,
          right: 0,
          marginLeft: 'auto',
          marginRight: 'auto',
          width: 'fit-content',
          top: 380,
          opacity: interpolate(frame, [12, 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          scale: interpolate(frame, [12, 26, 140, 160], [0.7, 1, 1, 0.6], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic), output: 'perceptual-scale'}),
          translate: interpolate(frame, [140, 160], ['0px 0px', '0px -360px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)}),
        }}
      />
      <Tierra
        name="Tierra que se ensancha"
        longitud={interpolate(frame, [150, 638], [-30, -210], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
        inclinacion={0}
        colorOceano="#3159b8"
        colorTierra="#45b07a"
        ecuador
        sombra
        style={{
          left: 1140,
          top: 360,
          opacity: interpolate(frame, [150, 165], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          scale: interpolate(frame, [250, 298], ['1 1', '1.2 0.84'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)}),
        }}
      />
      <Texto name="No es una esfera perfecta" style={{left: 100, width: 900, top: 380, fontSize: 60, opacity: interpolate(frame, [168, 176, 300, 310], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        La Tierra no es una esfera perfecta.
      </Texto>
      <Texto name="Se ensancha en el ecuador" style={{left: 100, width: 900, top: 540, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#f4c430', opacity: interpolate(frame, [250, 258, 300, 310], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Al girar, se ensancha en el ecuador.
      </Texto>
      {/* Ajo pizzero */}
      <Ajo name="Ajo pizzero" expresion="feliz" pose="brazosArriba" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={false} animado style={estiloAjo} />
      <GorroChef name="Gorro de pizzero" color="#fff9ee" voltear={false} style={estiloAjo} />
      <Interactive.Svg name="Masa de pizza girando" width={400} height={200} viewBox="0 0 400 200" style={{position: 'absolute', left: 242, top: 300, overflow: 'visible', opacity: interpolate(frame, [320, 330, 400, 410], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <ellipse cx={200} cy={100} rx={interpolate(frame, [330, 400], [70, 130], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} ry={26} fill="#f3d9a4" />
        <ellipse cx={200} cy={96} rx={interpolate(frame, [330, 400], [56, 110], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} ry={18} fill="#e63946" opacity={0.85} />
        {[0, 1, 2].map((k) => {
          const a = frame / 4 + (k * 2 * Math.PI) / 3;
          return <circle key={`queso-${k}`} cx={200 + 70 * Math.cos(a)} cy={96 + 10 * Math.sin(a)} r={9} fill="#fff4d2" />;
        })}
        <path d="M 60 60 Q 200 10 340 60" stroke="#fff4d2" strokeOpacity={0.45} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M 80 150 Q 200 190 320 150" stroke="#fff4d2" strokeOpacity={0.45} strokeWidth={5} fill="none" strokeLinecap="round" />
      </Interactive.Svg>
      <Texto name="Como una masa de pizza" style={{left: 0, right: 0, top: 240, textAlign: 'center', fontSize: 60, opacity: interpolate(frame, [320, 328, 400, 410], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        …como una masa de pizza que haces girar.
      </Texto>
      {/* Cota de 21 km y el agua que se va a los polos */}
      <Interactive.Svg name="Esfera de referencia y cota" width={400} height={400} viewBox="0 0 400 400" style={{position: 'absolute', left: 1140, top: 360, overflow: 'visible', opacity: interpolate(frame, [410, 425, 630, 645], [0, 1, 1, 0.4], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <circle cx={200} cy={200} r={190} fill="none" stroke="#fff4d2" strokeWidth={4} strokeDasharray="10 10" />
        <path d="M 392 200 L 430 200" stroke="#f4c430" strokeWidth={6} strokeLinecap="round" />
        <path d="M 400 190 L 390 200 L 400 210 M 422 190 L 432 200 L 422 210" stroke="#f4c430" strokeWidth={5} fill="none" strokeLinecap="round" />
      </Interactive.Svg>
      <Texto name="21 km (cota)" style={{left: 1600, top: 470, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, color: '#f4c430', opacity: interpolate(frame, [475, 483, 630, 645], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        21 km
      </Texto>
      <Texto name="(exagerado)" style={{left: 1180, top: 900, fontSize: 32, opacity: interpolate(frame, [420, 430, 630, 645], [0, 0.6, 0.6, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        (forma exagerada para que se note)
      </Texto>
      <Texto name="Hoy, el mar en el ecuador" style={{left: 100, width: 900, top: 330, fontSize: 56, opacity: interpolate(frame, [414, 422, 628, 638], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Hoy, el nivel del mar en el ecuador está…
      </Texto>
      <Texto name="21 km más lejos del centro" style={{left: 100, width: 900, top: 470, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 80, color: '#f4c430', opacity: interpolate(frame, [485, 493, 628, 638], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        21 km más lejos del centro…
      </Texto>
      <Texto name="…que en los polos" style={{left: 100, width: 900, top: 680, fontSize: 56, opacity: interpolate(frame, [593, 601, 628, 638], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        …que en los polos.
      </Texto>
      <Texto name="Sin el giro, el agua busca el centro" style={{left: 100, width: 900, top: 380, fontSize: 56, opacity: interpolate(frame, [667, 675], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Sin el giro, el agua busca los lugares más cercanos al centro:
      </Texto>
      <Texto
        name="Los polos"
        style={{
          left: 100,
          top: 600,
          fontFamily: 'Fredoka',
          fontWeight: 700,
          fontSize: 130,
          color: '#7fc8ff',
          opacity: interpolate(frame, [785, 793], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          scale: interpolate(frame, [785, 799], [0.6, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.spring({damping: 12}), output: 'perceptual-scale'}),
        }}
      >
        los polos.
      </Texto>
      <Interactive.Svg name="Agua hacia los polos" width={400} height={400} viewBox="0 0 400 400" style={{position: 'absolute', left: 1140, top: 360, overflow: 'visible', opacity: interpolate(frame, [650, 665], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        {['M 330 200 Q 330 110 230 52', 'M 70 200 Q 70 110 170 52', 'M 330 200 Q 330 290 230 348', 'M 70 200 Q 70 290 170 348'].map((d) => (
          <path key={d} d={d} stroke="#7fc8ff" strokeWidth={14} strokeLinecap="round" fill="none" strokeDasharray="30 22" strokeDashoffset={flujo} />
        ))}
        <ellipse cx={200} cy={44} rx={interpolate(frame, [785, 800], [0, 90], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} ry={22} fill="#7fc8ff" opacity={0.9} />
        <ellipse cx={200} cy={356} rx={interpolate(frame, [785, 800], [0, 90], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} ry={22} fill="#7fc8ff" opacity={0.9} />
      </Interactive.Svg>
      <Audio name="Narración escena 11" src={staticFile('001-si-la-tierra-dejara-de-girar/voz-v1/escena-11.mp3')} from={12} />
    </>
  );
};

export const Escena11 = Interactive.create({
  Component: E11Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
