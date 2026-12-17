import type React from 'react';
import {AjoArticulado} from '../ajo/AjoArticulado';

// Envoltorio cinético compartido para Shorts (026+): permite mover a Ajo por todo el lienzo,
// rotarlo en arcos parabólicos y aplicar squash & stretch sin modificar AjoArticulado.
export const AjoCinetico: React.FC<{
  x: number;
  y: number;
  rot?: number;
  sx?: number;
  sy?: number;
  escala?: number;
  accion: Parameters<typeof AjoArticulado>[0]['accion'];
  expresion: Parameters<typeof AjoArticulado>[0]['expresion'];
  vestuario?: Parameters<typeof AjoArticulado>[0]['vestuario'];
  rayosX?: Parameters<typeof AjoArticulado>[0]['rayosX'];
  voltear?: boolean;
  fase: number;
}> = ({
  x,
  y,
  rot = 0,
  sx = 1,
  sy = 1,
  escala = 1,
  accion,
  expresion,
  vestuario = 'ninguno',
  rayosX = 'ninguno',
  voltear = false,
  fase,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: 480 * escala,
      height: 600 * escala,
      transform: `rotate(${rot.toFixed(1)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`,
      transformOrigin: '50% 85%',
    }}
  >
    <AjoArticulado
      accion={accion}
      expresion={expresion}
      vestuario={vestuario}
      rayosX={rayosX}
      voltear={voltear}
      fase={fase}
      x={0}
      y={0}
      escala={escala}
    />
  </div>
);
