import type React from 'react';
import {QR_FILAS, QR_N} from './qrDatos';

// Dibujos a pantalla completa del Short 024: Código QR REAL nivel H (33×33) de https://youtube.com/@Curiosolote
// con parche rojo removible/tapado (sin tapar los 3 localizadores, para que se pueda escanear en vivo!) +
// capa rayos X mostrando las copias matemáticas Reed-Solomon reconstruyendo el área tapada.
// Color dominante propio: Esmeralda digital (#0e4145) + Ámbar (#f4c430) + Coral (#e63946).

const QR_SIZE = 462; // 33 * 14 = 462 px exactos (nítido sin subpíxeles!)
const CELL = QR_SIZE / QR_N; // 14 px
const QR_X0 = 540 - QR_SIZE / 2; // 309
const QR_Y0 = 645 - QR_SIZE / 2; // 414

const esLocalizador = (r: number, c: number) =>
  (r < 8 && c < 8) || (r < 8 && c >= QR_N - 8) || (r >= QR_N - 8 && c < 8);

// Zona tapada en el centro-inferior derecho (≈ 15–18 % de los módulos de datos, nunca toca los 3 localizadores → 100 % escaneable!)
const PATCH_X = QR_X0 + 13 * CELL;
const PATCH_Y = QR_Y0 + 13 * CELL;
const PATCH_W = 11 * CELL;
const PATCH_H = 11 * CELL;

export const QrExterior: React.FC<{
  tapado: number; // 0..1 calcomanía "30 % TAPADO" pegándose
  escaneado: number; // 0..1 escáner verde confirmando lectura exitosa
  fase: number;
}> = ({tapado, escaneado, fase}) => {
  const lineaScanY = QR_Y0 + ((Math.sin(fase * 3) + 1) / 2) * QR_SIZE;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <radialGradient id="bg024ext" cx="50%" cy="36%" r="68%">
          <stop offset="0%" stopColor="#0f4c52" />
          <stop offset="100%" stopColor="#061418" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#bg024ext)" />

      {/* Marco blanco (zona silenciosa obligatoria del estándar ISO para que el celular lo escanee perfecto!) */}
      <rect x={QR_X0 - 38} y={QR_Y0 - 38} width={QR_SIZE + 76} height={QR_SIZE + 76} rx={36} fill="#ffffff" stroke="#5fe0d0" strokeWidth={8} />

      {/* Módulos reales del QR nivel H de @Curiosolote */}
      <g fill="#0b0d17">
        {QR_FILAS.map((fila, r) =>
          Array.from(fila, (bit, c) =>
            bit === '1' ? <rect key={`${r}-${c}`} x={QR_X0 + c * CELL} y={QR_Y0 + r * CELL} width={CELL + 0.4} height={CELL + 0.4} /> : null,
          ),
        )}
      </g>

      {/* Calcomanía / parche rojo "TAPADO" que Ajo pega encima del QR */}
      {tapado > 0.02 ? (
        <g
          transform={`translate(${PATCH_X + PATCH_W / 2}, ${PATCH_Y + PATCH_H / 2}) scale(${(0.5 + tapado * 0.5).toFixed(3)}) rotate(-6)`}
          opacity={tapado}
        >
          <rect x={-PATCH_W / 2} y={-PATCH_H / 2} width={PATCH_W} height={PATCH_H} rx={20} fill="#e63946" stroke="#0b0d17" strokeWidth={7} />
          <text x={0} y={-6} textAnchor="middle" fill="#fff4d2" fontFamily="Fredoka" fontWeight={700} fontSize={36}>
            TAPADO
          </text>
          <text x={0} y={32} textAnchor="middle" fill="#f4c430" fontFamily="Nunito" fontWeight={900} fontSize={26}>
            ✕ HASTA 30 %
          </text>
        </g>
      ) : null}

      {/* Línea láser verde + badge "¡FUNCIONA!" cuando se escanea */}
      {escaneado > 0.05 ? (
        <g opacity={escaneado}>
          <line x1={QR_X0 - 20} y1={lineaScanY} x2={QR_X0 + QR_SIZE + 20} y2={lineaScanY} stroke="#22c55e" strokeWidth={8} />
          {/* Esquinas del visor de cámara */}
          <path
            d={`M ${QR_X0 - 24} ${QR_Y0 + 36} L ${QR_X0 - 24} ${QR_Y0 - 24} L ${QR_X0 + 36} ${QR_Y0 - 24}
                M ${QR_X0 + QR_SIZE - 36} ${QR_Y0 - 24} L ${QR_X0 + QR_SIZE + 24} ${QR_Y0 - 24} L ${QR_X0 + QR_SIZE + 24} ${QR_Y0 + 36}
                M ${QR_X0 - 24} ${QR_Y0 + QR_SIZE - 36} L ${QR_X0 - 24} ${QR_Y0 + QR_SIZE + 24} L ${QR_X0 + 36} ${QR_Y0 + QR_SIZE + 24}
                M ${QR_X0 + QR_SIZE - 36} ${QR_Y0 + QR_SIZE + 24} L ${QR_X0 + QR_SIZE + 24} ${QR_Y0 + QR_SIZE + 24} L ${QR_X0 + QR_SIZE + 24} ${QR_Y0 + QR_SIZE - 36}`}
            fill="none"
            stroke="#22c55e"
            strokeWidth={12}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x={285} y={302} width={510} height={64} rx={20} fill="#061418" stroke="#22c55e" strokeWidth={5} />
          <text x={540} y={346} textAnchor="middle" fill="#4ade80" fontFamily="Fredoka" fontWeight={700} fontSize={32}>
            ✓ ¡FUNCIONA! · @Curiosolote
          </text>
        </g>
      ) : null}
    </svg>
  );
};

export const QrInteriorRayosX: React.FC<{fase: number}> = ({fase}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920">
    <rect width={1080} height={1920} fill="#061522" />
    {/* Módulos del QR coloreados en rayos X: localizadores en turquesa, copias Reed-Solomon en ámbar */}
    {QR_FILAS.map((fila, r) =>
      Array.from(fila, (bit, c) => {
        if (bit !== '1') return null;
        const loc = esLocalizador(r, c);
        const enParche = r >= 13 && r < 24 && c >= 13 && c < 24;
        const color = loc ? '#5fe0d0' : enParche ? '#4ade80' : (r + c) % 3 === 0 ? '#f4c430' : '#38bdf8';
        return <rect key={`${r}-${c}`} x={QR_X0 + c * CELL} y={QR_Y0 + r * CELL} width={CELL - 1.5} height={CELL - 1.5} rx={3} fill={color} opacity={0.9} />;
      }),
    )}

    {/* Rayos dorados de reconstrucción desde los bloques de respaldo hacia el área tapada */}
    {[
      {x1: QR_X0 + 80, y1: QR_Y0 + 360},
      {x1: QR_X0 + 360, y1: QR_Y0 + 80},
      {x1: QR_X0 + 130, y1: QR_Y0 + 170},
    ].map((o, i) => (
      <g key={i}>
        <line
          x1={o.x1}
          y1={o.y1}
          x2={PATCH_X + PATCH_W / 2}
          y2={PATCH_Y + PATCH_H / 2}
          stroke="#f4c430"
          strokeWidth={6}
          strokeDasharray="12 10"
        />
        <circle
          cx={o.x1 + (PATCH_X + PATCH_W / 2 - o.x1) * (((fase / (Math.PI * 2)) * 2 + i * 0.3) % 1)}
          cy={o.y1 + (PATCH_Y + PATCH_H / 2 - o.y1) * (((fase / (Math.PI * 2)) * 2 + i * 0.3) % 1)}
          r={10}
          fill="#fff4d2"
        />
      </g>
    ))}

    {/* Etiqueta centrada dentro de la lupa */}
    <rect x={362} y={760} width={356} height={50} rx={15} fill="#061522" stroke="#f4c430" strokeWidth={4} />
    <text x={540} y={793} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={23}>
      COPIAS OCULTAS · NIVEL H
    </text>
  </svg>
);

// Accesorios activos de Ajo en su lienzo 360×520:
//   etapa 0: Ajo sosteniendo un rodillo/brocha roja pegando el parche sobre el QR
//   etapa 2: Ajo sosteniendo su celular escaneando el QR con luz verde
export const AccionAjo024: React.FC<{
  etapa: number;
  voltear: boolean;
  fase: number;
  style?: React.CSSProperties;
}> = ({etapa, voltear, fase, style}) => {
  if (etapa === 1 || etapa === 3) return null;
  const mov = Math.sin(fase * 6);
  return (
    <svg width={360} height={520} viewBox="0 0 360 520" style={{position: 'absolute', overflow: 'visible', pointerEvents: 'none', ...style}}>
      <g transform={voltear ? 'translate(360 0) scale(-1 1)' : undefined}>
        {/* ETAPA 0: Calcomanía / brocha roja en mano para tapar el QR */}
        {etapa === 0 ? (
          <g transform={`translate(290, ${(330 + mov * 14).toFixed(1)}) rotate(${(-32 + mov * 16).toFixed(1)})`}>
            <rect x={-10} y={-10} width={20} height={82} rx={8} fill="#c08457" stroke="#0b0d17" strokeWidth={5} />
            <rect x={-34} y={-52} width={68} height={44} rx={10} fill="#e63946" stroke="#0b0d17" strokeWidth={5} />
            <text x={0} y={-22} textAnchor="middle" fill="#fff4d2" fontFamily="Fredoka" fontWeight={700} fontSize={24}>
              ✕
            </text>
            <circle cx={0} cy={42} r={17} fill="#f6a5c0" stroke="#0b0d17" strokeWidth={4} />
          </g>
        ) : null}

        {/* ETAPA 2: Celular en la mano apuntando hacia arriba escaneando el QR */}
        {etapa === 2 ? (
          <g transform={`translate(290, ${(336 + mov * 8).toFixed(1)}) rotate(-24)`}>
            <polygon points="0,-54 -56,-145 56,-145" fill="#4ade80" opacity={0.28} />
            <rect x={-32} y={-54} width={64} height={108} rx={14} fill="#1e293b" stroke="#0b0d17" strokeWidth={6} />
            <rect x={-24} y={-42} width={48} height={80} rx={8} fill="#064e3b" />
            <path d="M -12 -2 L -3 8 L 14 -12" fill="none" stroke="#4ade80" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={-10} cy={28} r={17} fill="#f6a5c0" stroke="#0b0d17" strokeWidth={4} />
          </g>
        ) : null}
      </g>
    </svg>
  );
};
