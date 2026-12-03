import type React from 'react';
import {Interactive, interpolate} from 'remotion';

type DoorProps = {
  readonly color: string;
  /** Ángulo de apertura de la hoja, en grados (0 = cerrada). */
  readonly apertura: number;
  readonly style?: React.CSSProperties;
};

// Puerta de 300 × 540 px. La cerradura queda en (262, 310) dentro de la puerta.
const DoorInner: React.FC<DoorProps> = ({color, apertura, style}) => {
  const luz = interpolate(apertura, [0, 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{position: 'absolute', width: 300, height: 540, ...style}}>
      {/* Marco */}
      <div
        style={{
          position: 'absolute',
          left: -18,
          right: -18,
          top: -18,
          bottom: 0,
          backgroundColor: '#262a40',
          borderRadius: '168px 168px 0 0',
        }}
      />
      {/* Interior: oscuro con la puerta cerrada, iluminado al abrirse */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '150px 150px 0 0',
          backgroundColor: '#05060c',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: luz,
            background:
              'radial-gradient(ellipse 80% 70% at 50% 90%, #fff7e0 0%, #ffd27a 30%, #d9771f 62%, #3b1707 100%)',
          }}
        />
      </div>
      {/* Hoja de la puerta, con bisagra a la izquierda */}
      <div style={{position: 'absolute', inset: 0, perspective: 1100}}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: color,
            backgroundImage:
              'linear-gradient(90deg, rgba(0,0,0,0.25) 0%, rgba(255,255,255,0.08) 35%, rgba(0,0,0,0.12) 70%, rgba(0,0,0,0.3) 100%)',
            borderRadius: '150px 150px 0 0',
            boxShadow: 'inset 0 0 0 4px rgba(0,0,0,0.18)',
            transformOrigin: 'left center',
            rotate: `y ${apertura}deg`,
            filter: `brightness(${1 - 0.4 * luz})`,
          }}
        >
          {/* Molduras */}
          <div
            style={{
              position: 'absolute',
              left: 36,
              width: 228,
              top: 64,
              height: 176,
              boxSizing: 'border-box',
              borderRadius: '114px 114px 10px 10px',
              border: '6px solid rgba(0,0,0,0.22)',
              boxShadow: 'inset 0 0 0 3px rgba(255,255,255,0.08)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 36,
              width: 228,
              top: 336,
              height: 170,
              boxSizing: 'border-box',
              borderRadius: 10,
              border: '6px solid rgba(0,0,0,0.22)',
              boxShadow: 'inset 0 0 0 3px rgba(255,255,255,0.08)',
            }}
          />
          {/* Placa, picaporte y cerradura */}
          <div
            style={{
              position: 'absolute',
              left: 248,
              top: 248,
              width: 28,
              height: 80,
              borderRadius: 14,
              background: 'linear-gradient(90deg, #8a6a12, #e8c65a, #8a6a12)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 248,
              top: 254,
              width: 28,
              height: 28,
              borderRadius: '50%',
              background:
                'radial-gradient(circle at 35% 35%, #fff2b8, #d4a62a 55%, #6e520c)',
              boxShadow: '0 4px 8px rgba(0,0,0,0.4)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 256,
              top: 298,
              width: 12,
              height: 12,
              borderRadius: '50%',
              backgroundColor: '#1a1208',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 259,
              top: 304,
              width: 6,
              height: 15,
              borderRadius: 2,
              backgroundColor: '#1a1208',
            }}
          />
        </div>
      </div>
      {/* Umbral */}
      <div
        style={{
          position: 'absolute',
          left: -34,
          right: -34,
          bottom: -14,
          height: 14,
          borderRadius: 4,
          backgroundColor: '#33385a',
        }}
      />
    </div>
  );
};

export const Door = Interactive.create({
  Component: DoorInner,
  layout: 'none',
  schema: {
    color: {
      type: 'color',
      default: '#e63946',
      description: 'Color de la puerta',
    },
    apertura: {
      type: 'number',
      default: 0,
      min: 0,
      max: 90,
      step: 1,
      hiddenFromList: false,
      description: 'Apertura (grados)',
    },
  },
});
