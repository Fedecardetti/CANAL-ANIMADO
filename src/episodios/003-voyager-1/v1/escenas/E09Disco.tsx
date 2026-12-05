import {Audio} from '@remotion/media';
import {Interactive, staticFile, useCurrentFrame} from 'remotion';
import {Estrellas} from '../../../../comun/espacio/Estrellas';
import {Fondo} from '../../../../comun/graficos/Fondo';
import {Texto} from '../../../../comun/graficos/Texto';
import {Botella, DiscoDeOro, IconoSimple, TapaDisco} from '../objetos/Objetos';
import {ap, entra} from '../animar';

// Escena 9 · Un mensaje en una botella (1080 fotogramas; voz desde el 12).
// "disco" 90 · "oro" 134 · "treinta centímetros" 166 · "cincuenta y cinco idiomas" 239 · "Hola y saludos" 342 ·
// "ciento quince imágenes" 446 · olas 540 · viento 559 · truenos 583 · pájaros 607 · ballenas 629 ·
// "noventa minutos" 662 · "tapa" 738 · "reproducirlo" 802 · "encontrar la Tierra" 842 · "botella" 938 · "océano" 980.
// El disco, la tapa y los sonidos son dibujos propios: no se usa material del disco original.
const SONIDOS = [
  {icono: 'olas', desde: 540},
  {icono: 'viento', desde: 559},
  {icono: 'trueno', desde: 583},
  {icono: 'pajaro', desde: 607},
  {icono: 'ballena', desde: 629},
] as const;

const Fila: React.FC<{name: string; icono: 'idiomas' | 'foto' | 'musica'; texto: string; y: number; desde: number; frame: number}> = ({name, icono, texto, y, desde, frame}) => (
  <>
    <IconoSimple name={`Ícono ${name}`} color="#f4c430" icono={icono} style={{left: 920, top: y, ...entra(frame, desde, 730)}} />
    <Texto name={name} style={{left: 1070, top: y + 26, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 64, ...entra(frame, desde, 730)}}>
      {texto}
    </Texto>
  </>
);

const E09Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const flota = 14 * Math.sin(frame / 22);
  return (
    <>
      <Fondo name="Fondo" colorCentro="#1d2240" colorBorde="#0b0d17" />
      <Estrellas name="Estrellas" cantidad={160} semilla={39} />

      {/* El disco y lo que guarda */}
      <DiscoDeOro name="Disco de oro" color="#d9a520" giro={frame * 1.5} style={{left: 180, top: 300, transformOrigin: '0 0', ...entra(frame, 84, 752, 1.6)}} />
      <Texto name="Cobre bañado en oro" style={{left: 120, top: 90, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#f4c430', ...entra(frame, 103, 730)}}>
        un disco de cobre bañado en oro
      </Texto>
      <Interactive.Svg name="Medida del disco" width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: ap(frame, 166, 730)}}>
        <line x1={180} y1={830} x2={660} y2={830} stroke="#fff4d2" strokeWidth={5} />
        <line x1={180} y1={810} x2={180} y2={850} stroke="#fff4d2" strokeWidth={5} />
        <line x1={660} y1={810} x2={660} y2={850} stroke="#fff4d2" strokeWidth={5} />
      </Interactive.Svg>
      <Texto name="30 cm" style={{left: 180, width: 480, top: 860, textAlign: 'center', fontSize: 52, ...entra(frame, 166, 730)}}>
        ≈ 30 cm
      </Texto>
      <Fila name="55 idiomas" icono="idiomas" texto="saludos en 55 idiomas" y={200} desde={239} frame={frame} />
      <Texto name="Hola y saludos a todos" style={{left: 920, top: 350, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 68, color: '#f4c430', ...entra(frame, 342, 730)}}>
        «Hola y saludos a todos»
      </Texto>
      <Fila name="115 imágenes" icono="foto" texto="115 imágenes" y={470} desde={446} frame={frame} />
      {SONIDOS.map((s, i) => (
        <IconoSimple key={s.icono} name={`Sonido ${s.icono}`} color="#2a9d8f" icono={s.icono} style={{left: 920 + i * 150, top: 630, ...entra(frame, s.desde, 730)}} />
      ))}
      <Texto name="Sonidos de la Tierra" style={{left: 1690, top: 660, fontSize: 40, color: '#2a9d8f', opacity: ap(frame, 503, 730)}}>
        {'sonidos\nde la Tierra'}
      </Texto>
      <Fila name="90 min de música" icono="musica" texto="90 min de música" y={800} desde={662} frame={frame} />

      {/* La tapa con instrucciones */}
      <TapaDisco name="Tapa del disco" color="#b8860b" style={{left: 220, top: 300, transformOrigin: '0 0', ...entra(frame, 738, 900, 1.6)}} />
      <Texto name="En la tapa" style={{left: 120, top: 90, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 72, color: '#f4c430', ...entra(frame, 738, 900)}}>
        en la tapa, dibujos que explican:
      </Texto>
      <Texto name="Cómo reproducirlo" style={{left: 900, top: 420, fontSize: 60, ...entra(frame, 776, 900)}}>
        ✓ cómo reproducirlo
      </Texto>
      <Texto name="Cómo encontrar la Tierra" style={{left: 900, top: 540, fontSize: 60, ...entra(frame, 835, 900)}}>
        ✓ cómo encontrar la Tierra
      </Texto>
      <Texto name="Dibujo propio" style={{left: 220, width: 480, top: 800, textAlign: 'center', fontSize: 28, opacity: 0.6 * ap(frame, 750, 900)}}>
        (dibujo simplificado)
      </Texto>

      {/* Un mensaje en una botella */}
      <Botella name="Botella" color="#2a9d8f" style={{left: 810, top: 420 + flota, scale: 2, transformOrigin: '150px 80px', rotate: `${4 * Math.sin(frame / 30)}deg`, opacity: ap(frame, 900)}} />
      <Texto name="Mensaje en una botella" style={{left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 92, color: '#f4c430', ...entra(frame, 916)}}>
        un mensaje en una botella
      </Texto>
      <Texto name="El océano más grande" style={{left: 0, right: 0, top: 820, textAlign: 'center', fontSize: 58, ...entra(frame, 980)}}>
        tirado al océano más grande que existe
      </Texto>
      <Audio name="Narración escena 9" src={staticFile('003-voyager-1/voz-v1/escena-09.mp3')} from={12} />
    </>
  );
};

export const Escena09 = Interactive.create({
  Component: E09Inner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
