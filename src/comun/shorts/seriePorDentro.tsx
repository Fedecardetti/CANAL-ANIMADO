import type React from 'react';
import {Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';
import '../fuentes';
import type {TiemposShort} from './tiempos';

// Piezas propias de la serie de Shorts "POR DENTRO" (ingeniería cotidiana con Ajo).
// Archivo nuevo: no toca MarcoShort.tsx ni ninguna versión aprobada.
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const RotuloPorDentro: React.FC = () => (
  <Interactive.Div
    name="Rótulo POR DENTRO"
    style={{
      position: 'absolute',
      left: 0,
      right: 0,
      top: 100,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 14,
    }}
  >
    <span
      style={{
        display: 'inline-block',
        padding: '6px 24px 8px',
        borderRadius: 999,
        backgroundColor: 'rgba(42,157,143,0.18)',
        border: '2px solid rgba(95,224,208,0.55)',
        color: '#5fe0d0',
        fontFamily: 'Nunito',
        fontWeight: 800,
        fontSize: 32,
        letterSpacing: 6,
        textShadow: '0 3px 0 #0b0d17',
      }}
    >
      POR DENTRO
    </span>
  </Interactive.Div>
);

// Cierre con botón visual de suscripción + pregunta para comentarios.
// Entra al terminar la escena final y se apaga justo antes del último cuadro para que el loop empalme.
export const CierreSuscripcion: React.FC<{
  pregunta: string;
  tiempos: TiemposShort;
  top?: number;
}> = ({pregunta, tiempos, top = 1210}) => {
  const frame = useCurrentFrame();
  const desde = tiempos.fin(tiempos.escenas.length) + 10;
  const hasta = tiempos.total - 8;
  const opacidad = interpolate(frame, [desde, desde + 10, hasta - 10, hasta], [0, 1, 1, 0], fijo);
  const escala = interpolate(frame, [desde, desde + 14], [0.88, 1], {
    ...fijo,
    easing: Easing.out(Easing.back(1.6)),
  });
  const pulso = 1 + 0.035 * Math.sin(((frame - desde) / 14) * Math.PI * 2);

  return (
    <Interactive.Div
      name="Cierre suscripción y pregunta"
      style={{
        position: 'absolute',
        left: 60,
        width: 960,
        top,
        opacity: opacidad,
        transform: `scale(${escala})`,
      }}
    >
      <div
        style={{
          padding: '24px 34px 28px',
          borderRadius: 36,
          backgroundColor: 'rgba(11,13,23,0.88)',
          border: '3px solid rgba(244,196,48,0.45)',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 14,
            padding: '10px 30px 12px',
            borderRadius: 999,
            backgroundColor: '#e63946',
            color: '#fff4d2',
            fontFamily: 'Fredoka',
            fontWeight: 700,
            fontSize: 42,
            letterSpacing: 1.5,
            boxShadow: '0 6px 0 #7f1d27',
            transform: `scale(${frame >= desde ? pulso : 1})`,
          }}
        >
          <span>▶</span>
          <span>SUSCRÍBETE · @Curiosolote</span>
        </div>
        <div
          style={{
            marginTop: 18,
            fontFamily: 'Fredoka',
            fontWeight: 600,
            fontSize: 50,
            lineHeight: 1.12,
            color: '#fff4d2',
          }}
        >
          {pregunta}
        </div>
        <div
          style={{
            marginTop: 8,
            fontFamily: 'Nunito',
            fontWeight: 800,
            fontSize: 32,
            color: '#5fe0d0',
          }}
        >
          Cuéntaselo a Ajo en los comentarios
        </div>
      </div>
    </Interactive.Div>
  );
};
