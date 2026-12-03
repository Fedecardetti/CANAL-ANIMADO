import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Sol} from '../../../../comun/espacio/Sol';
import {Tierra} from '../../../../comun/espacio/Tierra';
import {Ficha} from '../../../../comun/graficos/Ficha';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';

// Escena 14 · La gran incógnita: el campo magnético (956 fotogramas; voz desde el 12).
// Líneas del campo y partículas del Sol que se desvían (92–390) · núcleo de hierro líquido
// que gira (278–490) · "nadie lo sabe": Ajo bajo un signo de pregunta (552–640) ·
// el campo se debilita poco a poco (692–814) · "todavía se discute" (841).
const CX = 1300;
const CY = 540;
const R = 190;

// Línea de campo de un dipolo: r = L·cos²(latitud), dibujada a un lado de la Tierra.
const lineaCampo = (L: number, lado: 1 | -1) => {
  const latMax = Math.acos(Math.sqrt(R / L));
  const puntos: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const lat = -latMax + (2 * latMax * i) / 40;
    const r = L * Math.cos(lat) ** 2;
    puntos.push(`${(CX + lado * r * Math.cos(lat)).toFixed(1)} ${(CY - r * Math.sin(lat)).toFixed(1)}`);
  }
  return `M ${puntos.join(' L ')}`;
};

const PARTICULAS = new Array(36).fill(true).map((_, i) => ({
  y0: CY + (random(`py-${i}`) - 0.5) * 760,
  fase: random(`pf-${i}`) * 300,
}));

const E14Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const flujo = interpolate(frame, [92, 956], [0, -1400], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const fuerza = interpolate(frame, [692, 790], [1, 0.3], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const vistaCampo = interpolate(frame, [92, 108, 270, 285, 640, 656], [0, 1, 1, 0, 0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={130} semilla={14} />
      <Ficha
        name="Ficha cambio 5"
        etiqueta="Cambio 5 · la gran incógnita"
        titulo="El campo magnético"
        color="#7b61ff"
        style={{
          left: 0,
          right: 0,
          marginLeft: 'auto',
          marginRight: 'auto',
          width: 'fit-content',
          top: 380,
          opacity: interpolate(frame, [12, 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          scale: interpolate(frame, [12, 26, 80, 100], [0.7, 1, 1, 0.6], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic), output: 'perceptual-scale'}),
          translate: interpolate(frame, [80, 100], ['0px 0px', '0px -360px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)}),
        }}
      />
      <Sol name="Sol" color="#f4c430" halo="#ffb347" style={{left: -170, top: 390, opacity: interpolate(frame, [140, 152, 270, 285], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
      <Interactive.Svg name="Partículas del Sol" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: interpolate(frame, [180, 195, 270, 285], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        {PARTICULAS.map((q, i) => {
          const x = 140 + ((frame * 9 + q.fase * 6) % 1800);
          const d = q.y0 - CY;
          const empuje = Math.max(0, 1 - Math.abs(d) / 420) * 330 * Math.exp(-(((x - 1080) / 280) ** 2));
          const y = q.y0 + Math.sign(d || 1) * empuje;
          return <circle key={`p-${i}`} cx={x} cy={y} r={6} fill="#f4c430" opacity={0.85} />;
        })}
      </Interactive.Svg>
      <Tierra
        name="Tierra"
        longitud={interpolate(frame, [92, 956], [-40, -240], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
        inclinacion={10}
        colorOceano="#3159b8"
        colorTierra="#45b07a"
        ecuador={false}
        sombra
        style={{left: CX - 200, top: CY - 200, opacity: interpolate(frame, [92, 104, 272, 284, 640, 652], [0, 1, 1, 0, 0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}
      />
      <Interactive.Svg name="Líneas del campo magnético" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: vistaCampo * fuerza}}>
        {[1.6, 2.1, 2.65, 3.25].flatMap((k) =>
          ([1, -1] as const).map((lado) => (
            <path key={`campo-${k}-${lado}`} d={lineaCampo(k * R, lado)} stroke="#5fe0d0" strokeWidth={5} fill="none" strokeDasharray="18 14" strokeDashoffset={flujo} strokeLinecap="round" />
          )),
        )}
      </Interactive.Svg>
      <Texto name="Un escudo invisible" style={{left: 80, width: 700, top: 230, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 70, opacity: interpolate(frame, [149, 157, 266, 276], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Un escudo invisible…
      </Texto>
      <Texto name="Contra las partículas del Sol" style={{left: 80, width: 700, top: 820, fontSize: 50, color: '#f4c430', opacity: interpolate(frame, [190, 198, 266, 276], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        …contra las partículas que lanza el Sol.
      </Texto>
      {/* Corte de la Tierra: núcleo de hierro líquido */}
      <Interactive.Svg name="Corte del núcleo" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: interpolate(frame, [276, 290, 480, 494], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <circle cx={CX} cy={CY} r={R} fill="#45b07a" />
        <circle cx={CX} cy={CY} r={R - 14} fill="#c0582f" />
        <circle cx={CX} cy={CY} r={118} fill="#f08a24" />
        <circle cx={CX} cy={CY} r={52} fill="#f4c430" />
        <g transform={`rotate(${interpolate(frame, [278, 494], [0, 300], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} ${CX} ${CY})`}>
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <g key={`remolino-${a}`} transform={`rotate(${a} ${CX} ${CY})`}>
              <path d={`M ${CX + 66} ${CY - 30} Q ${CX + 98} ${CY} ${CX + 76} ${CY + 40}`} stroke="#fff4d2" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.85} />
              <path d={`M ${CX + 66} ${CY + 30} L ${CX + 76} ${CY + 44} L ${CX + 90} ${CY + 34}`} stroke="#fff4d2" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
            </g>
          ))}
        </g>
      </Interactive.Svg>
      <Texto name="Hierro líquido en el núcleo" style={{left: 80, width: 760, top: 300, fontSize: 60, opacity: interpolate(frame, [282, 290, 480, 494], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Nace del hierro líquido que se mueve en el núcleo.
      </Texto>
      <Texto name="La rotación lo ordena" style={{left: 80, width: 760, top: 560, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 66, color: '#f4c430', opacity: interpolate(frame, [398, 406, 480, 494], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        La rotación ayuda a ordenar ese movimiento.
      </Texto>
      {/* Nadie lo sabe */}
      <Texto name="¿Qué pasaría sin ella?" style={{left: 0, right: 0, top: 200, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 90, opacity: interpolate(frame, [497, 505, 630, 642], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        ¿Qué pasaría sin ella?
      </Texto>
      <Texto
        name="Signo de pregunta"
        style={{
          left: 1150,
          top: 300,
          fontFamily: 'Fredoka',
          fontWeight: 700,
          fontSize: 300,
          color: '#f4c430',
          opacity: interpolate(frame, [552, 560, 630, 642], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          rotate: interpolate(frame, [552, 566, 580, 594, 608], ['0deg', '10deg', '-8deg', '6deg', '0deg'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}
      >
        ?
      </Texto>
      <Ajo
        name="Ajo: nadie lo sabe"
        expresion="dudoso"
        pose="hombros"
        colorPiel="#f6a5c0"
        colorBranquias="#e05a8f"
        voltear={false}
        animado
        style={{left: 798, top: 360, scale: 0.9, transformOrigin: '0 0', opacity: interpolate(frame, [548, 558, 630, 642], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}
      />
      <Texto name="Nadie lo sabe con certeza" style={{left: 0, right: 0, top: 880, textAlign: 'center', fontSize: 52, opacity: interpolate(frame, [588, 596, 630, 642], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Honestamente, nadie lo sabe con certeza.
      </Texto>
      <Texto name="Se debilitaría poco a poco" style={{left: 80, width: 760, top: 330, fontSize: 58, opacity: interpolate(frame, [700, 708], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Lo más probable: se debilitaría poco a poco…
      </Texto>
      <Texto name="Miles de años" style={{left: 80, width: 760, top: 520, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 70, color: '#f4c430', opacity: interpolate(frame, [790, 798], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        …a lo largo de miles de años.
      </Texto>
      <Texto name="Todavía se discute" style={{left: 80, top: 720, fontSize: 46, padding: '10px 30px', borderRadius: 40, backgroundColor: '#e63946', opacity: interpolate(frame, [841, 849], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        Todavía se discute
      </Texto>
      <Audio name="Narración escena 14" src={staticFile('001-si-la-tierra-dejara-de-girar/voz-v1/escena-14.mp3')} from={12} />
    </>
  );
};

export const Escena14 = Interactive.create({
  Component: E14Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
