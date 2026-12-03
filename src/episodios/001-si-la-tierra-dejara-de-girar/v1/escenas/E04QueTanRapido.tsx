import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {GorroLana} from '../../../../comun/objetos/Accesorios';
import {Ajo} from '../../../../comun/ajo/Ajo';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {proyectarPunto} from '../../../../comun/espacio/proyeccion';
import {Tierra} from '../../../../comun/espacio/Tierra';
import {Barra} from '../../../../comun/graficos/Barra';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';

// Escena 4 · ¿Qué tan rápido vas tú? (1119 fotogramas; voz desde el 12).
// Globo con el ecuador (281) y barras por ciudad: Quito (443), Ciudad de México (566),
// Buenos Aires (666), Madrid (766), polos (875). Desde 925, Ajo gira en el Polo Norte.
// Velocidades de rotación: circunferencia ecuatorial / día sidéreo × coseno de la latitud (ver guion).
const CIUDADES = [
  {nombre: 'Quito', lon: -78.5, lat: -0.2, desde: 443},
  {nombre: 'CDMX', lon: -99.1, lat: 19.4, desde: 566},
  {nombre: 'Buenos Aires', lon: -58.4, lat: -34.6, desde: 666},
  {nombre: 'Madrid', lon: -3.7, lat: 40.4, desde: 766},
];

const E04Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  // Meridiano de frente del globo: lo comparten la Tierra y las marcas de las ciudades.
  const longitud = interpolate(frame, [0, 925], [-30, -50], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const vista = {lon0: longitud, lat0: 15, cx: 200, cy: 200, r: 190};
  // Giro de Ajo en el polo: una vuelta cada 3 s, simulada achicando y dando vuelta el dibujo.
  const vuelta = Math.cos((2 * Math.PI * Math.max(0, frame - 930)) / (3 * fps));
  const estiloAjoPolo = {
    left: 780,
    top: 380,
    transformOrigin: '180px 500px',
    scale: `${Math.max(0.12, Math.abs(vuelta))} 1`,
    opacity: interpolate(frame, [925, 937], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
  };
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={120} semilla={4} />
      <Interactive.Div name="Globo y barras" style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: interpolate(frame, [0, 8, 915, 927], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <Texto name="¿Qué tan rápido vas tú?" style={{left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 84, opacity: interpolate(frame, [37, 45], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          ¿Qué tan rápido vas tú?
        </Texto>
        <Tierra name="Globo" longitud={longitud} inclinacion={15} colorOceano="#3159b8" colorTierra="#45b07a" ecuador={frame >= 281} sombra style={{left: 140, top: 250, scale: 1.3}} />
        <Interactive.Svg name="Ciudades en el globo" width={400} height={400} viewBox="0 0 400 400" style={{position: 'absolute', left: 140, top: 250, scale: 1.3, overflow: 'visible'}}>
          {CIUDADES.map((c) => {
            const p = proyectarPunto(c.lon, c.lat, vista);
            const aparece = interpolate(frame, [c.desde, c.desde + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
            if (!p.visible || aparece === 0) {
              return null;
            }
            return (
              <g key={c.nombre} opacity={aparece}>
                <circle cx={p.x} cy={p.y} r={6 + 10 * (1 - aparece)} fill="none" stroke="#f4c430" strokeWidth={3} />
                <circle cx={p.x} cy={p.y} r={5.5} fill="#e63946" stroke="#fff4d2" strokeWidth={2} />
                <text x={p.x + 10} y={p.y - 8} fontFamily="Nunito" fontWeight={900} fontSize={17} fill="#fff4d2" stroke="#0b0d17" strokeWidth={4} paintOrder="stroke">
                  {c.nombre}
                </text>
              </g>
            );
          })}
        </Interactive.Svg>
        <Texto name="Una vuelta en 24 h" style={{left: 90, width: 500, top: 760, textAlign: 'center', fontSize: 44, opacity: interpolate(frame, [204, 212], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          1 vuelta ≈ 24 horas
        </Texto>
        <Texto name="Ecuador: 40.000 km" style={{left: 0, width: 680, top: 830, textAlign: 'center', fontSize: 40, color: '#f4c430', opacity: interpolate(frame, [344, 352], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          Ecuador: 40.000 km en un día
        </Texto>
        <Barra name="Barra Quito" etiqueta="Quito" valor="1.674 km/h" largo={640} color="#e63946" progreso={interpolate(frame, [443, 472], [0, 0.985], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)})} style={{left: 800, top: 230, opacity: interpolate(frame, [440, 446], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
        <Barra name="Barra Ciudad de México" etiqueta="Ciudad de México" valor="1.579 km/h" largo={640} color="#7b61ff" progreso={interpolate(frame, [566, 595], [0, 0.929], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)})} style={{left: 800, top: 350, opacity: interpolate(frame, [563, 569], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
        <Barra name="Barra Buenos Aires" etiqueta="Buenos Aires" valor="1.378 km/h" largo={640} color="#2a9d8f" progreso={interpolate(frame, [666, 695], [0, 0.811], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)})} style={{left: 800, top: 470, opacity: interpolate(frame, [663, 669], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
        <Barra name="Barra Madrid" etiqueta="Madrid" valor="1.275 km/h" largo={640} color="#f4c430" progreso={interpolate(frame, [766, 795], [0, 0.75], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)})} style={{left: 800, top: 590, opacity: interpolate(frame, [763, 769], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
        <Barra name="Barra polos" etiqueta="Polos" valor="≈ 0 km/h" largo={640} color="#fff4d2" progreso={interpolate(frame, [875, 885], [0, 0.01], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} style={{left: 800, top: 710, opacity: interpolate(frame, [872, 878], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
      </Interactive.Div>
      {/* Ajo con gorro de lana gira sobre el Polo Norte */}
      <Interactive.Svg name="Hielo del polo" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: interpolate(frame, [920, 932], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <ellipse cx={960} cy={900} rx={520} ry={90} fill="#eef3ff" />
        <ellipse cx={960} cy={915} rx={520} ry={90} fill="#000000" opacity={0.08} />
        <line x1={1290} y1={880} x2={1290} y2={620} stroke="#d8d4ea" strokeWidth={10} strokeLinecap="round" />
        <path d="M 1295 625 L 1430 650 L 1295 690 Z" fill="#e63946" />
        <text x={1150} y={962} fontFamily="Nunito" fontWeight={900} fontSize={34} fill="#2b3160">
          POLO NORTE
        </text>
      </Interactive.Svg>
      <Ajo name="Ajo bailarina" expresion="feliz" pose="brazosArriba" colorPiel="#f6a5c0" colorBranquias="#e05a8f" voltear={vuelta < 0} animado style={estiloAjoPolo} />
      <GorroLana name="Gorro de lana" color="#e63946" voltear={vuelta < 0} style={estiloAjoPolo} />
      <Texto
        name="Casi 0 km/h"
        style={{left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 110, color: '#f4c430', opacity: interpolate(frame, [930, 940], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}
      >
        ≈ 0 km/h
      </Texto>
      <Audio name="Narración escena 4" src={staticFile('001-si-la-tierra-dejara-de-girar/voz-v1/escena-04.mp3')} from={12} />
    </>
  );
};

export const Escena04 = Interactive.create({
  Component: E04Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
