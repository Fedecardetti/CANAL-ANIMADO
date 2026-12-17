import type React from 'react';
import {Interactive} from 'remotion';

// Dibujos dinámicos del Short 013: capas 3D explotadas (vidrio/ITO/OLED), rejilla microscópica con iones y gotas H2O,
// escáner láser X/Y con temporizador 1 ms, duelo guante aislante vs salchicha conductora con chispas.

export const FondoElectrico: React.FC<{fase: number}> = ({fase}) => (
  <Interactive.Div name="Fondo eléctrico" style={{position: 'absolute', inset: 0}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <radialGradient id="bg013d" cx="50%" cy="40%" r="68%">
          <stop offset="0%" stopColor="#1c2754" />
          <stop offset="100%" stopColor="#0b0d17" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#bg013d)" />
      {/* Partículas eléctricas flotando en bucle */}
      {Array.from({length: 18}, (_, i) => {
        const bx = 70 + ((i * 197) % 940);
        const by = 140 + ((i * 263) % 1560) + Math.sin(fase + i * 1.1) * 24;
        const r = 3 + (i % 3) * 1.6;
        return (
          <circle
            key={`p-${i}`}
            cx={bx}
            cy={by}
            r={r}
            fill={i % 2 === 0 ? '#5fe0d0' : '#f4c430'}
            opacity={0.14 + 0.12 * Math.sin(fase * 2 + i)}
          />
        );
      })}
    </svg>
  </Interactive.Div>
);

// Vista en perspectiva explotada de las 3 capas de la pantalla (Vidrio, Rejilla ITO, Pantalla OLED).
export const CapasExplotadas: React.FC<{
  separacion: number; // 0 = juntas, 1 = separadas en 3 pisos
  opacidad: number;
  fase: number;
}> = ({separacion, opacidad, fase}) => {
  if (opacidad <= 0.01) return null;
  const dy = separacion * 135;
  const capa = (y: number, fill: string, stroke: string, label: string, sub: string, rejilla = false) => (
    <g transform={`translate(455, ${y})`}>
      <polygon points="0,-95 290,0 0,95 -290,0" fill={fill} stroke={stroke} strokeWidth={5} />
      {rejilla ? (
        <g opacity={0.8}>
          {[-175, -88, 0, 88, 175].map((v) => (
            <line
              key={`r1-${v}`}
              x1={v * 0.55 - 130}
              y1={v * 0.175 + 42}
              x2={v * 0.55 + 130}
              y2={v * 0.175 - 42}
              stroke="#f4c430"
              strokeWidth={3}
            />
          ))}
          {[-175, -88, 0, 88, 175].map((v) => (
            <line
              key={`r2-${v}`}
              x1={v * 0.55 - 130}
              y1={-v * 0.175 - 42}
              x2={v * 0.55 + 130}
              y2={-v * 0.175 + 42}
              stroke="#5fe0d0"
              strokeWidth={3}
            />
          ))}
          <circle cx={0} cy={0} r={14 + Math.sin(fase * 2) * 4} fill="#f4c430" />
        </g>
      ) : null}
      {/* Etiqueta flotante a la derecha */}
      <g transform="translate(275, -26)">
        <rect x={0} y={-22} width={245} height={68} rx={16} fill="#0b0d17" stroke={stroke} strokeWidth={3.5} />
        <text x={122} y={9} textAnchor="middle" fill={stroke} fontFamily="Fredoka" fontWeight={700} fontSize={27}>
          {label}
        </text>
        <text x={122} y={34} textAnchor="middle" fill="#fff4d2" fontFamily="Nunito" fontWeight={800} fontSize={19} opacity={0.88}>
          {sub}
        </text>
      </g>
    </g>
  );

  return (
    <Interactive.Div name="Capas explotadas ITO" style={{position: 'absolute', inset: 0, opacity: opacidad}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        {capa(660 + dy, '#151c3a', '#7b61ff', 'PANTALLA', 'Imagen OLED')}
        {capa(660, 'rgba(42,157,143,0.24)', '#5fe0d0', 'REJILLA ITO', 'Conductora', true)}
        {capa(660 - dy, 'rgba(255,244,210,0.16)', '#fff4d2', 'VIDRIO', 'Protector')}
      </svg>
    </Interactive.Div>
  );
};

// Pantalla táctil interactiva con rejilla ITO, haces láser escaneando, líneas de campo que se curvan y temporizador 1 ms.
export const PantallaCapacitiva: React.FC<{
  opRejilla: number;
  opCampo: number;
  opIones: number;
  escaner: number; // 0..1 barrido de escáner láser X/Y
  toqueX: number;
  toqueY: number;
  fuerzaToque: number;
  mostrarCoords: number;
  fase: number;
  rechazado?: number;
  festejo?: number; // chispas de éxito al tocar la salchicha
  opLogoCierre?: number; // brillo del canal en la pantalla durante el cierre
}> = ({opRejilla, opCampo, opIones, escaner, toqueX, toqueY, fuerzaToque, mostrarCoords, fase, rechazado = 0, festejo = 0, opLogoCierre = 0}) => {
  const x0 = 240;
  const y0 = 365;
  const w = 600;
  const h = 740;
  const cols = 6;
  const filas = 8;
  const padX = 56;
  const padY = 66;
  const pasoX = (w - padX * 2) / (cols - 1);
  const pasoY = (h - padY * 2) / (filas - 1);
  const cx = x0 + padX + toqueX * pasoX;
  const cy = y0 + padY + toqueY * pasoY;

  return (
    <Interactive.Div name="Pantalla capacitiva" style={{position: 'absolute', inset: 0}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        {/* Aura trasera */}
        <rect
          x={x0 - 38}
          y={y0 - 44}
          width={w + 76}
          height={h + 88}
          rx={70}
          fill={rechazado > 0.3 ? '#e63946' : festejo > 0.3 ? '#2a9d8f' : '#5fe0d0'}
          opacity={0.09 + 0.06 * fuerzaToque + 0.12 * rechazado}
        />
        {/* Cuerpo del celular */}
        <rect x={x0 - 24} y={y0 - 30} width={w + 48} height={h + 60} rx={58} fill="#141933" stroke="#425196" strokeWidth={8} />
        <rect
          x={x0}
          y={y0}
          width={w}
          height={h}
          rx={36}
          fill="#0d152c"
          stroke={rechazado > 0.3 ? '#e63946' : festejo > 0.3 ? '#5fe0d0' : '#5fe0d0'}
          strokeWidth={5}
          strokeOpacity={0.6 + rechazado * 0.4}
        />
        <rect x={485} y={y0 - 18} width={110} height={8} rx={4} fill="#2b3160" />

        {/* Rejilla ITO */}
        <g opacity={opRejilla}>
          {Array.from({length: cols}, (_, i) => {
            const lx = x0 + padX + i * pasoX;
            const activa = i === toqueX && fuerzaToque > 0.2;
            return (
              <line
                key={`c-${i}`}
                x1={lx}
                y1={y0 + 34}
                x2={lx}
                y2={y0 + h - 34}
                stroke={activa ? '#f4c430' : '#5fe0d0'}
                strokeWidth={activa ? 6 : 2.5}
                opacity={activa ? 0.95 : 0.42}
              />
            );
          })}
          {Array.from({length: filas}, (_, j) => {
            const ly = y0 + padY + j * pasoY;
            const activa = j === toqueY && fuerzaToque > 0.2;
            return (
              <line
                key={`f-${j}`}
                x1={x0 + 30}
                y1={ly}
                x2={x0 + w - 30}
                y2={ly}
                stroke={activa ? '#f4c430' : '#7b61ff'}
                strokeWidth={activa ? 6 : 2.5}
                opacity={activa ? 0.95 : 0.42}
              />
            );
          })}
          {Array.from({length: cols}, (_, i) =>
            Array.from({length: filas}, (_, j) => {
              const nx = x0 + padX + i * pasoX;
              const ny = y0 + padY + j * pasoY;
              const esToque = i === toqueX && j === toqueY;
              return (
                <circle
                  key={`n-${i}-${j}`}
                  cx={nx}
                  cy={ny}
                  r={esToque && fuerzaToque > 0.2 ? 14 : 4}
                  fill={esToque && fuerzaToque > 0.2 ? '#f4c430' : '#fff4d2'}
                  opacity={esToque && fuerzaToque > 0.2 ? 1 : 0.5}
                />
              );
            }),
          )}
        </g>

        {/* Escáner láser rápido (escena 3: "mide en milésimas de segundo") */}
        {escaner > 0.01 && escaner < 0.99 ? (
          <g>
            <rect x={x0 + 14} y={y0 + 20 + escaner * (h - 56)} width={w - 28} height={14} rx={7} fill="#f4c430" opacity={0.75} />
            <rect x={x0 + 20 + escaner * (w - 56)} y={y0 + 14} width={14} height={h - 28} rx={7} fill="#5fe0d0" opacity={0.75} />
          </g>
        ) : null}

        {/* Ondas eléctricas + arcos + gotitas/iones H2O */}
        {fuerzaToque > 0.01 ? (
          <g opacity={fuerzaToque * opCampo}>
            {[0, 1, 2].map((k) => {
              const ciclo = ((fase / (Math.PI * 2)) * 2 + k * 0.33) % 1;
              return (
                <circle
                  key={`onda-${k}`}
                  cx={cx}
                  cy={cy}
                  r={22 + ciclo * 130}
                  fill="none"
                  stroke="#f4c430"
                  strokeWidth={6 * (1 - ciclo)}
                  opacity={(1 - ciclo) * 0.95}
                />
              );
            })}
            {/* Mira de radar girando alrededor del punto */}
            <circle
              cx={cx}
              cy={cy}
              r={46}
              fill="none"
              stroke="#5fe0d0"
              strokeWidth={4}
              strokeDasharray="18 14"
              transform={`rotate(${(fase * 180) / Math.PI}, ${cx}, ${cy})`}
            />
            {opIones > 0.05
              ? Array.from({length: 8}, (_, k) => {
                  const ang = (k / 8) * Math.PI * 2 + fase * 0.8;
                  const dist = 120 - ((fase / (Math.PI * 2) + k * 0.25) % 1) * 76;
                  return (
                    <g key={`ion-${k}`} opacity={opIones}>
                      <circle cx={cx + Math.cos(ang) * dist} cy={cy + Math.sin(ang) * dist} r={14} fill="#0b0d17" stroke={k % 2 === 0 ? '#5fe0d0' : '#f4c430'} strokeWidth={3} />
                      <text
                        x={cx + Math.cos(ang) * dist}
                        y={cy + Math.sin(ang) * dist + 7}
                        textAnchor="middle"
                        fill={k % 2 === 0 ? '#5fe0d0' : '#f4c430'}
                        fontFamily="Nunito"
                        fontWeight={900}
                        fontSize={22}
                      >
                        {k % 2 === 0 ? '+' : '−'}
                      </text>
                    </g>
                  );
                })
              : null}
          </g>
        ) : null}

        {/* Chispas de festejo con la salchicha */}
        {festejo > 0.05 ? (
          <g opacity={festejo}>
            {Array.from({length: 10}, (_, k) => {
              const ang = (k / 10) * Math.PI * 2 + fase * 0.4;
              const d = 75 + festejo * 95;
              return (
                <rect
                  key={`conf-${k}`}
                  x={cx + Math.cos(ang) * d - 6}
                  y={cy + Math.sin(ang) * d - 6}
                  width={14}
                  height={14}
                  rx={3}
                  fill={k % 3 === 0 ? '#f4c430' : k % 3 === 1 ? '#5fe0d0' : '#f6a5c0'}
                  transform={`rotate(${k * 36 + fase * 40}, ${cx + Math.cos(ang) * d}, ${cy + Math.sin(ang) * d})`}
                />
              );
            })}
          </g>
        ) : null}

        {/* Coordenadas y temporizador 0.001 s */}
        {mostrarCoords > 0.01 ? (
          <g opacity={mostrarCoords} transform={`translate(${cx - 265}, ${cy - 165})`}>
            <rect x={0} y={0} width={245} height={92} rx={18} fill="#0b0d17" stroke="#f4c430" strokeWidth={4} />
            <text x={122} y={40} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={32}>
              X:4 · Y:3
            </text>
            <text x={122} y={74} textAnchor="middle" fill="#5fe0d0" fontFamily="Nunito" fontWeight={900} fontSize={24}>
              ⚡ 0,001 SEG
            </text>
          </g>
        ) : null}

        {/* Brillo de canal en pantalla al cerrar */}
        {opLogoCierre > 0.01 ? (
          <g opacity={opLogoCierre} transform="translate(540, 710)">
            <circle r={115 + Math.sin(fase * 2) * 8} fill="#e63946" opacity={0.18} />
            <rect x={-175} y={-52} width={350} height={104} rx={32} fill="#e63946" stroke="#fff4d2" strokeWidth={5} />
            <text x={0} y={14} textAnchor="middle" fill="#fff4d2" fontFamily="Fredoka" fontWeight={700} fontSize={44}>
              ▶ SUSCRÍBETE
            </text>
          </g>
        ) : null}

        {/* Brillo diagonal del vidrio */}
        <path d={`M ${x0 + 30} ${y0 + 180} L ${x0 + 210} ${y0 + 20} L ${x0 + 290} ${y0 + 20} L ${x0 + 30} ${y0 + 260} Z`} fill="#ffffff" opacity={0.07} />
      </svg>
    </Interactive.Div>
  );
};

export const DedoToque: React.FC<{x: number; y: number; progreso: number; opacidad: number; fase: number}> = ({x, y, progreso, opacidad, fase}) => {
  if (opacidad <= 0.01) return null;
  const dx = (1 - progreso) * 210;
  const dy = (1 - progreso) * 180;
  return (
    <Interactive.Div name="Dedo" style={{position: 'absolute', inset: 0, opacity: opacidad}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(${x + dx}, ${y + dy}) rotate(-32)`}>
          <rect x={-38} y={-8} width={76} height={260} rx={38} fill="#f7c8a0" stroke="#0b0d17" strokeWidth={7} />
          <rect x={-23} y={8} width={46} height={48} rx={18} fill="#ffe4cc" opacity={0.85} />
          {/* Chispa eléctrica en la yema */}
          <path
            d={`M -16 -6 L -4 -26 L 6 -12 L 18 -30`}
            fill="none"
            stroke="#f4c430"
            strokeWidth={5}
            strokeLinecap="round"
            opacity={progreso > 0.7 ? 0.5 + 0.5 * Math.sin(fase * 3) : 0}
          />
        </g>
      </svg>
    </Interactive.Div>
  );
};

export const GuanteLana: React.FC<{x: number; y: number; progreso: number; opacidad: number}> = ({x, y, progreso, opacidad}) => {
  if (opacidad <= 0.01) return null;
  const dx = (1 - progreso) * 220;
  const dy = (1 - progreso) * 150;
  return (
    <Interactive.Div name="Guante de lana" style={{position: 'absolute', inset: 0, opacity: opacidad}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(${x + dx}, ${y + dy}) rotate(-28)`}>
          <path d="M -48 40 C -48 -14, 48 -14, 48 40 L 60 180 C 60 216, -60 216, -60 180 Z" fill="#e63946" stroke="#0b0d17" strokeWidth={7} />
          <path d="M -46 95 C -102 85, -108 150, -52 158 Z" fill="#e63946" stroke="#0b0d17" strokeWidth={7} />
          <rect x={-66} y={180} width={132} height={46} rx={14} fill="#fff4d2" stroke="#0b0d17" strokeWidth={7} />
          <line x1={-32} y1={186} x2={-32} y2={220} stroke="#2b3160" strokeWidth={4} />
          <line x1={0} y1={186} x2={0} y2={220} stroke="#2b3160" strokeWidth={4} />
          <line x1={32} y1={186} x2={32} y2={220} stroke="#2b3160" strokeWidth={4} />
        </g>
        {progreso > 0.65 ? (
          <g transform={`translate(${x - 20}, ${y - 115})`}>
            <rect x={-145} y={-36} width={290} height={72} rx={20} fill="#e63946" stroke="#fff4d2" strokeWidth={4} />
            <text x={0} y={12} textAnchor="middle" fill="#fff4d2" fontFamily="Fredoka" fontWeight={700} fontSize={34}>
              ✕ AISLANTE
            </text>
          </g>
        ) : null}
      </svg>
    </Interactive.Div>
  );
};

export const SalchichaConductora: React.FC<{x: number; y: number; progreso: number; opacidad: number}> = ({x, y, progreso, opacidad}) => {
  if (opacidad <= 0.01) return null;
  const dx = (1 - progreso) * 220;
  const dy = (1 - progreso) * 150;
  return (
    <Interactive.Div name="Salchicha conductora" style={{position: 'absolute', inset: 0, opacity: opacidad}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(${x + dx}, ${y + dy}) rotate(-32)`}>
          <path
            d="M -30 0 C -40 78, -20 172, 10 245 C 24 268, 70 254, 62 222 C 38 152, 24 74, 32 6 C 34 -24, -28 -26, -30 0 Z"
            fill="#d96b43"
            stroke="#0b0d17"
            strokeWidth={7}
          />
          <path d="M -8 24 C -10 82, 4 146, 22 204" fill="none" stroke="#ffbe98" strokeWidth={9} strokeLinecap="round" opacity={0.65} />
          <circle cx={-36} cy={46} r={8} fill="#5fe0d0" />
          <circle cx={44} cy={80} r={7} fill="#5fe0d0" />
          <circle cx={-22} cy={126} r={6} fill="#5fe0d0" />
        </g>
        {progreso > 0.65 ? (
          <g transform={`translate(${x - 20}, ${y - 115})`}>
            <rect x={-155} y={-36} width={310} height={72} rx={20} fill="#2a9d8f" stroke="#fff4d2" strokeWidth={4} />
            <text x={0} y={12} textAnchor="middle" fill="#fff4d2" fontFamily="Fredoka" fontWeight={700} fontSize={34}>
              ✓ ¡SÍ CONDUCE!
            </text>
          </g>
        ) : null}
      </svg>
    </Interactive.Div>
  );
};
