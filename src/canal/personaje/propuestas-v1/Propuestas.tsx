import {AbsoluteFill, Interactive} from 'remotion';
import {Ajo} from './Ajo';
import {Bit} from './Bit';
import {Nico} from './Nico';

// Paleta propuesta para el canal (tomada de la prueba 000).
const PALETA = [
  {nombre: 'Noche', hex: '#0b0d17'},
  {nombre: 'Índigo', hex: '#2b3160'},
  {nombre: 'Ámbar', hex: '#f4c430'},
  {nombre: 'Turquesa', hex: '#2a9d8f'},
  {nombre: 'Coral', hex: '#e63946'},
  {nombre: 'Violeta', hex: '#7b61ff'},
  {nombre: 'Crema', hex: '#fff4d2'},
];

// Lámina de 1920 × 1080: tres propuestas de personaje y la paleta del canal.
export const PropuestasPersonaje: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0d17'}}>
      <AbsoluteFill
        style={{background: 'radial-gradient(ellipse 75% 65% at 50% 45%, #1d2240 0%, #0b0d17 72%)'}}
      />

      <Interactive.Div
        name="Título"
        style={{
          position: 'absolute',
          top: 48,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: 'Georgia, "Times New Roman", serif',
          fontWeight: 700,
          fontSize: 60,
          color: '#fff4d2',
        }}
      >
        Personaje del canal · tres propuestas
      </Interactive.Div>

      {/* Personajes: cada dibujo mide 360 × 520 */}
      <Nico name="Propuesta A · Nico" colorSueter="#2a9d8f" colorBufanda="#f4c430" style={{left: 220, top: 150}} />
      <Ajo name="Propuesta B · Ajo" colorPiel="#f6a5c0" colorBranquias="#e05a8f" style={{left: 780, top: 150}} />
      <Bit name="Propuesta C · Bit" colorCuerpo="#f1e6d2" colorLuz="#5fe0d0" style={{left: 1340, top: 150}} />

      {/* Fichas */}
      <Interactive.Div
        name="Ficha A"
        style={{position: 'absolute', left: 140, top: 690, width: 520, textAlign: 'center', fontFamily: 'Segoe UI, Arial, sans-serif', color: '#fff4d2', fontSize: 26, lineHeight: 1.35}}
      >
        <div style={{fontFamily: 'Georgia, serif', fontSize: 50, fontWeight: 700, color: '#f4c430'}}>A · Nico</div>
        <div>Humano curioso con anteojos y bufanda.</div>
        <div style={{opacity: 0.7}}>Puede hacer de todo en cada escena.</div>
      </Interactive.Div>
      <Interactive.Div
        name="Ficha B"
        style={{position: 'absolute', left: 700, top: 690, width: 520, textAlign: 'center', fontFamily: 'Segoe UI, Arial, sans-serif', color: '#fff4d2', fontSize: 26, lineHeight: 1.35}}
      >
        <div style={{fontFamily: 'Georgia, serif', fontSize: 50, fontWeight: 700, color: '#f4c430'}}>B · Ajo</div>
        <div>Ajolote científico con su lupa.</div>
        <div style={{opacity: 0.7}}>Muy reconocible; símbolo de México.</div>
      </Interactive.Div>
      <Interactive.Div
        name="Ficha C"
        style={{position: 'absolute', left: 1260, top: 690, width: 520, textAlign: 'center', fontFamily: 'Segoe UI, Arial, sans-serif', color: '#fff4d2', fontSize: 26, lineHeight: 1.35}}
      >
        <div style={{fontFamily: 'Georgia, serif', fontSize: 50, fontWeight: 700, color: '#f4c430'}}>C · Bit</div>
        <div>Sonda robot con cara de pantalla.</div>
        <div style={{opacity: 0.7}}>Su cara muestra gestos, íconos y números.</div>
      </Interactive.Div>

      {/* Paleta: se genera desde la lista, como un solo bloque */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 905,
          display: 'flex',
          justifyContent: 'center',
          gap: 44,
          fontFamily: 'Segoe UI, Arial, sans-serif',
          color: '#fff4d2',
        }}
      >
        {PALETA.map((c) => (
          <div key={c.hex} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
            <div
              style={{
                width: 84,
                height: 84,
                borderRadius: 42,
                backgroundColor: c.hex,
                border: '3px solid rgba(255,244,210,0.35)',
              }}
            />
            <div style={{fontSize: 22, fontWeight: 600}}>{c.nombre}</div>
            <div style={{fontSize: 18, opacity: 0.6}}>{c.hex}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
