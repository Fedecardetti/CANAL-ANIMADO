import type React from 'react';
import {Interactive} from 'remotion';

// Dibujos dinámicos del Short 015: tormenta de señales 2,4 GHz (router Wi-Fi, microondas girando, celulares),
// autopista de 79 carriles con contador en vivo 1.600/s, estelas de salto y muros rojos de Wi-Fi esquivados por AFH.

export const FondoRadio: React.FC<{fase: number}> = ({fase}) => (
  <Interactive.Div name="Fondo radio" style={{position: 'absolute', inset: 0}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <radialGradient id="bg015d" cx="50%" cy="38%" r="68%">
          <stop offset="0%" stopColor="#1b2c5c" />
          <stop offset="100%" stopColor="#0b0d17" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#bg015d)" />
      {[170, 310, 450, 590].map((r, i) => (
        <circle
          key={r}
          cx={540}
          cy={640}
          r={r + Math.sin(fase + i) * 12}
          fill="none"
          stroke="#5fe0d0"
          strokeWidth={2.5}
          strokeDasharray="14 20"
          opacity={0.14}
        />
      ))}
    </svg>
  </Interactive.Div>
);

const CARRILES = [
  {ch: 4, nombre: 'CH 04'},
  {ch: 17, nombre: 'CH 17'},
  {ch: 29, nombre: 'CH 29'},
  {ch: 42, nombre: 'CH 42'},
  {ch: 56, nombre: 'CH 56'},
  {ch: 68, nombre: 'CH 68'},
  {ch: 79, nombre: 'CH 79'},
];

// Escena 1: aparatos reales emitiendo ondas caóticas en 2,4 GHz (Router Wi-Fi, Microondas, Celulares vecinos).
export const CaosBanda24: React.FC<{opacidad: number; fase: number}> = ({opacidad, fase}) => {
  if (opacidad <= 0.01) return null;
  const onda = (k: number) => ((fase / (Math.PI * 2)) * 2 + k * 0.33) % 1;
  return (
    <Interactive.Div name="Caos 2.4 GHz" style={{position: 'absolute', inset: 0, opacity: opacidad}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        {/* Marco 2,4 GHz */}
        <rect x={64} y={335} width={952} height={630} rx={40} fill="#101830" stroke="#34447c" strokeWidth={5} />
        <rect x={360} y={306} width={360} height={54} rx={16} fill="#1b264e" stroke="#5fe0d0" strokeWidth={3} />
        <text x={540} y={344} textAnchor="middle" fill="#5fe0d0" fontFamily="Fredoka" fontWeight={700} fontSize={32}>
          BANDA 2,4 GHz
        </text>

        {/* Router Wi-Fi (arriba izquierda) */}
        <g transform="translate(230, 495)">
          {[0, 1, 2].map((k) => (
            <circle key={`w-${k}`} r={46 + onda(k) * 115} fill="none" stroke="#e63946" strokeWidth={5 * (1 - onda(k))} opacity={(1 - onda(k)) * 0.85} />
          ))}
          <line x1={-32} y1={-12} x2={-44} y2={-62} stroke="#fff4d2" strokeWidth={7} strokeLinecap="round" />
          <line x1={32} y1={-12} x2={44} y2={-62} stroke="#fff4d2" strokeWidth={7} strokeLinecap="round" />
          <rect x={-64} y={-14} width={128} height={46} rx={14} fill="#2b3160" stroke="#e63946" strokeWidth={5} />
          <circle cx={-34} cy={9} r={6} fill="#e63946" />
          <circle cx={-12} cy={9} r={6} fill="#5fe0d0" />
          <text x={0} y={72} textAnchor="middle" fill="#e63946" fontFamily="Nunito" fontWeight={900} fontSize={28}>
            WI-FI
          </text>
        </g>

        {/* Microondas (arriba derecha) */}
        <g transform="translate(825, 495)">
          {[0, 1, 2].map((k) => (
            <circle key={`m-${k}`} r={46 + onda(k) * 115} fill="none" stroke="#f4c430" strokeWidth={5 * (1 - onda(k))} opacity={(1 - onda(k)) * 0.85} />
          ))}
          <rect x={-76} y={-44} width={152} height={92} rx={16} fill="#2b3160" stroke="#f4c430" strokeWidth={5} />
          <rect x={-60} y={-28} width={90} height={60} rx={8} fill="#f4c430" opacity={0.25 + 0.15 * Math.sin(fase * 3)} stroke="#f4c430" strokeWidth={3} />
          <circle cx={52} cy={-12} r={8} fill="#fff4d2" />
          <circle cx={52} cy={14} r={8} fill="#fff4d2" />
          <text x={0} y={84} textAnchor="middle" fill="#f4c430" fontFamily="Nunito" fontWeight={900} fontSize={26}>
            MICROONDAS
          </text>
        </g>

        {/* Celulares vecinos (abajo izquierda y derecha) */}
        {[
          {x: 230, y: 780, label: 'VECINO 1', color: '#7b61ff'},
          {x: 825, y: 780, label: 'VECINO 2', color: '#7b61ff'},
        ].map((v, i) => (
          <g key={v.label} transform={`translate(${v.x}, ${v.y})`}>
            {[0, 1].map((k) => (
              <circle key={`v-${k}`} r={36 + onda(k + i * 0.5) * 95} fill="none" stroke={v.color} strokeWidth={4} opacity={(1 - onda(k + i * 0.5)) * 0.75} />
            ))}
            <rect x={-30} y={-48} width={60} height={96} rx={14} fill="#1b2449" stroke={v.color} strokeWidth={5} />
            <text x={0} y={82} textAnchor="middle" fill={v.color} fontFamily="Nunito" fontWeight={900} fontSize={24}>
              {v.label}
            </text>
          </g>
        ))}

        {/* Emblema Bluetooth central pulsando */}
        <g transform={`translate(540, 645) scale(${1 + 0.08 * Math.sin(fase * 2)})`}>
          <circle r={84} fill="#1b3a8a" stroke="#5fe0d0" strokeWidth={7} />
          <path d="M -20 -34 L 24 10 L 0 34 L 0 -42 L 24 -18 L -20 26" fill="none" stroke="#fff4d2" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </Interactive.Div>
  );
};

// Escena 2 y 3: autopista de 79 canales con estela de salto en arcos, contador 0 -> 1.600 y muros rojos Wi-Fi.
export const AutopistaBluetooth: React.FC<{
  opacidad: number;
  carrilActivo: number;
  carrilPrevio: number;
  progresoSalto: number; // 0..1 dentro del salto actual
  wifiOcupado: number; // 0..1
  opSincronia: number;
  contadorSaltos: number; // 0..1600
  opContador: number;
  fase: number;
}> = ({opacidad, carrilActivo, carrilPrevio, progresoSalto, wifiOcupado, opSincronia, contadorSaltos, opContador, fase}) => {
  if (opacidad <= 0.01) return null;
  const x0 = 110;
  const y0 = 368;
  const ancho = 860;
  const paso = 68;

  const yDe = (idx: number) => y0 + 50 + idx * paso;
  const yActual = yDe(carrilPrevio) + (yDe(carrilActivo) - yDe(carrilPrevio)) * Math.min(1, progresoSalto * 1.6);
  const xPaquete = x0 + 185 + ((fase / (Math.PI * 2)) * 2 % 1) * (ancho - 370);
  const yPrev = yDe(carrilPrevio);
  const yAct = yDe(carrilActivo);

  return (
    <Interactive.Div name="Autopista 79 canales" style={{position: 'absolute', inset: 0, opacity: opacidad}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <rect x={64} y={335} width={952} height={645} rx={40} fill="#101830" stroke="#34447c" strokeWidth={5} />
        <rect x={340} y={306} width={400} height={54} rx={16} fill="#1b264e" stroke="#5fe0d0" strokeWidth={3} />
        <text x={540} y={344} textAnchor="middle" fill="#5fe0d0" fontFamily="Fredoka" fontWeight={700} fontSize={32}>
          79 CANALES · 2,4 GHz
        </text>

        {CARRILES.map((c, idx) => {
          const y = yDe(idx);
          const esWifi = (idx === 2 || idx === 3) && wifiOcupado > 0.15;
          const activo = idx === carrilActivo;
          return (
            <g key={c.nombre}>
              <rect
                x={x0}
                y={y - 24}
                width={ancho}
                height={48}
                rx={14}
                fill={esWifi ? `rgba(230,57,70,${0.28 * wifiOcupado})` : activo ? 'rgba(244,196,48,0.22)' : 'rgba(43,49,96,0.35)'}
                stroke={esWifi ? '#e63946' : activo ? '#f4c430' : '#2b3160'}
                strokeWidth={activo || esWifi ? 3.5 : 2}
              />
              <text x={x0 + 22} y={y + 9} fill={esWifi ? '#e63946' : activo ? '#f4c430' : '#9aa8d6'} fontFamily="Nunito" fontWeight={900} fontSize={24}>
                {c.nombre}
              </text>
              {esWifi ? (
                <g opacity={wifiOcupado}>
                  <rect x={x0 + 220} y={y - 18} width={360 * wifiOcupado} height={36} rx={10} fill="#e63946" opacity={0.45} />
                  <text x={x0 + ancho - 24} y={y + 9} textAnchor="end" fill="#e63946" fontFamily="Nunito" fontWeight={900} fontSize={24}>
                    ✕ WI-FI OCUPADO
                  </text>
                </g>
              ) : null}
            </g>
          );
        })}

        {/* Estela neón del salto desde el carril previo al actual */}
        <path
          d={`M ${xPaquete - 75} ${yPrev} Q ${xPaquete - 25} ${(yPrev + yAct) / 2} ${xPaquete} ${yActual}`}
          fill="none"
          stroke="#5fe0d0"
          strokeWidth={6}
          strokeDasharray="10 8"
          opacity={0.75}
        />

        {/* Paquete musical Bluetooth saltando */}
        <g transform={`translate(${xPaquete}, ${yActual})`}>
          <circle r={34} fill="#f4c430" opacity={0.22} />
          <rect x={-52} y={-23} width={104} height={46} rx={18} fill="#f4c430" stroke="#0b0d17" strokeWidth={4} />
          <text x={0} y={10} textAnchor="middle" fill="#0b0d17" fontFamily="Fredoka" fontWeight={700} fontSize={28}>
            ♪ BT
          </text>
        </g>

        {/* Contador en vivo 0 -> 1.600 saltos/s */}
        {opContador > 0.01 ? (
          <g opacity={opContador} transform="translate(540, 926)">
            <rect x={-260} y={-32} width={520} height={60} rx={20} fill="#0b0d17" stroke="#f4c430" strokeWidth={4} />
            <text x={0} y={9} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={34}>
              ⚡ {Math.round(contadorSaltos).toLocaleString('es-AR')} SALTOS / SEG
            </text>
          </g>
        ) : null}

        {/* Badges sincronizados con canal activo en vivo */}
        {opSincronia > 0.01 ? (
          <g opacity={opSincronia}>
            <rect x={95} y={898} width={250} height={58} rx={18} fill="#2a9d8f" stroke="#fff4d2" strokeWidth={3} />
            <text x={220} y={937} textAnchor="middle" fill="#fff4d2" fontFamily="Nunito" fontWeight={900} fontSize={25}>
              CELULAR · {CARRILES[carrilActivo].nombre}
            </text>
            <line x1={352} y1={927} x2={728} y2={927} stroke="#5fe0d0" strokeWidth={4} strokeDasharray="10 10" />
            <rect x={735} y={898} width={250} height={58} rx={18} fill="#2a9d8f" stroke="#fff4d2" strokeWidth={3} />
            <text x={860} y={937} textAnchor="middle" fill="#fff4d2" fontFamily="Nunito" fontWeight={900} fontSize={25}>
              AUDIO · {CARRILES[carrilActivo].nombre}
            </text>
          </g>
        ) : null}
      </svg>
    </Interactive.Div>
  );
};
