import type React from 'react';
import {Interactive} from 'remotion';
import {formatearNumero} from '../fuentes';

// Velocímetro (360 × 260 px): aguja de 0 a `maximo` y el valor abajo, redondeado a 10.
type VelocimetroProps = {
  readonly valor: number;
  readonly maximo: number;
  readonly prefijo: string;
  readonly style?: React.CSSProperties;
};

const CX = 180;
const CY = 190;
const R = 150;

const puntoArco = (fraccion: number, radio: number) => {
  const a = Math.PI + Math.PI * fraccion;
  return {x: CX + radio * Math.cos(a), y: CY + radio * Math.sin(a)};
};

const VelocimetroInner: React.FC<VelocimetroProps> = ({valor, maximo, prefijo, style}) => {
  const f = Math.max(0, Math.min(1, valor / maximo));
  const fin = puntoArco(f, R);
  const aguja = puntoArco(f, R - 28);
  const marcas = [0, 0.25, 0.5, 0.75, 1];
  return (
    <svg width={360} height={260} viewBox="0 0 360 260" style={{position: 'absolute', overflow: 'visible', ...style}}>
      <rect x={0} y={0} width={360} height={260} rx={36} fill="#151937" opacity={0.92} />
      <path d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`} stroke="#2b3160" strokeWidth={22} fill="none" strokeLinecap="round" />
      {f > 0.002 ? (
        <path
          d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${fin.x.toFixed(1)} ${fin.y.toFixed(1)}`}
          stroke="#f4c430"
          strokeWidth={22}
          fill="none"
          strokeLinecap="round"
        />
      ) : null}
      {marcas.map((m) => {
        const a = puntoArco(m, R - 22);
        const b = puntoArco(m, R - 36);
        return <line key={`m-${m}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#fff4d2" strokeOpacity={0.5} strokeWidth={4} strokeLinecap="round" />;
      })}
      <line x1={CX} y1={CY} x2={aguja.x} y2={aguja.y} stroke="#e63946" strokeWidth={8} strokeLinecap="round" />
      <circle cx={CX} cy={CY} r={14} fill="#fff4d2" />
      <text x={CX} y={CY + 52} textAnchor="middle" fontFamily="Fredoka" fontWeight={600} fontSize={42} fill="#fff4d2">
        {`${prefijo}${formatearNumero(Math.round(valor / 10) * 10)} km/h`}
      </text>
    </svg>
  );
};

export const Velocimetro = Interactive.create({
  Component: VelocimetroInner,
  layout: 'none',
  schema: {
    valor: {type: 'number', hiddenFromList: false, default: 1000, min: 0, step: 1, description: 'Velocidad (km/h)'},
    maximo: {type: 'number', hiddenFromList: false, default: 2000, min: 1, step: 1, description: 'Máximo de la escala (km/h)'},
    prefijo: {type: 'string', default: '+', description: 'Texto antes del número'},
  },
});
