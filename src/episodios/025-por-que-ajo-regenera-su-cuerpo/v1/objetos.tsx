import type React from 'react';
import {interpolate} from 'remotion';
import {fijo} from './animar';

// Ilustraciones vectoriales limpias del episodio 025 (100 % aptas para anunciantes: cero sangre ni heridas gráficas).

export const AntebrazoCicatriz: React.FC<{progreso: number; claro?: boolean}> = ({progreso, claro = false}) => {
  const largoCicatriz = interpolate(progreso, [0, 1], [0, 118], fijo);
  return (
    <svg width={500} height={360} viewBox="0 0 500 360">
      {/* Silueta limpia de brazo y mano humana */}
      <path
        d="M 40 220 Q 150 206 270 198 L 336 160 Q 354 150 364 166 Q 372 180 354 192 L 326 208 L 418 188 Q 436 184 440 202 Q 444 218 424 222 L 348 238 L 430 236 Q 448 238 446 254 Q 444 270 424 270 L 338 270 L 404 282 Q 420 286 414 302 Q 408 314 390 310 L 296 296 Q 170 300 40 296 Z"
        fill={claro ? '#f3c6a5' : '#e8b496'}
        stroke={claro ? '#7b4c32' : '#fff4d2'}
        strokeWidth={4}
      />
      {/* Banda limpia de colágeno / cicatriz */}
      <g opacity={progreso > 0.05 ? 1 : 0}>
        <rect
          x={152}
          y={224}
          width={largoCicatriz}
          height={22}
          rx={11}
          fill="#f4c430"
          stroke="#9e6d08"
          strokeWidth={3.5}
        />
        {[0, 1, 2, 3, 4].map((k) => {
          const sx = 166 + k * 22;
          return sx < 152 + largoCicatriz - 6 ? (
            <line key={k} x1={sx} y1={216} x2={sx} y2={254} stroke="#fff4d2" strokeWidth={3.5} strokeLinecap="round" />
          ) : null;
        })}
      </g>
    </svg>
  );
};

export const PataAjoloteRegenerando: React.FC<{progreso: number; rayosX?: boolean}> = ({progreso, rayosX = true}) => {
  const opHueso = interpolate(progreso, [0.1, 0.35], [0, 1], fijo);
  const opMusculo = interpolate(progreso, [0.35, 0.65], [0, 1], fijo);
  const opPiel = interpolate(progreso, [0.65, 0.95], [0, 1], fijo);
  return (
    <svg width={520} height={360} viewBox="0 0 520 360">
      {/* Contorno punteado guía */}
      <path
        d="M 48 156 L 236 156 Q 282 152 332 114 Q 354 100 366 118 Q 374 134 352 150 L 320 172 L 424 148 Q 448 144 452 166 Q 454 186 430 192 L 340 206 L 434 214 Q 454 218 450 238 Q 446 258 422 254 L 330 242 L 392 276 Q 410 288 396 304 Q 382 318 362 304 L 278 248 L 48 248 Z"
        fill="rgba(95,224,208,0.1)"
        stroke="#5fe0d0"
        strokeWidth={4}
        strokeDasharray="12 10"
      />
      {/* Capa piel completa */}
      <path
        d="M 48 156 L 236 156 Q 282 152 332 114 Q 354 100 366 118 Q 374 134 352 150 L 320 172 L 424 148 Q 448 144 452 166 Q 454 186 430 192 L 340 206 L 434 214 Q 454 218 450 238 Q 446 258 422 254 L 330 242 L 392 276 Q 410 288 396 304 Q 382 318 362 304 L 278 248 L 48 248 Z"
        fill="#f6a5c0"
        stroke="#e05a8f"
        strokeWidth={5}
        opacity={rayosX ? 0.32 + opPiel * 0.68 : opPiel}
      />
      {/* Capa músculo */}
      <g opacity={opMusculo * (rayosX ? 0.85 : 0.35)}>
        <path d="M 70 182 Q 165 170 250 184" stroke="#e63946" strokeWidth={12} strokeLinecap="round" fill="none" />
        <path d="M 70 222 Q 165 234 250 218" stroke="#e63946" strokeWidth={12} strokeLinecap="round" fill="none" />
      </g>
      {/* Capa huesos luminosos */}
      <g opacity={opHueso}>
        <line x1={68} y1={202} x2={252} y2={202} stroke="#fff4d2" strokeWidth={18} strokeLinecap="round" />
        <line x1={258} y1={202} x2={346} y2={132} stroke="#fff4d2" strokeWidth={11} strokeLinecap="round" />
        <line x1={264} y1={202} x2={424} y2={170} stroke="#fff4d2" strokeWidth={11} strokeLinecap="round" />
        <line x1={264} y1={202} x2={426} y2={234} stroke="#fff4d2" strokeWidth={11} strokeLinecap="round" />
        <line x1={258} y1={202} x2={374} y2={288} stroke="#fff4d2" strokeWidth={11} strokeLinecap="round" />
        {/* Nervios turquesa */}
        <path d="M 68 194 L 260 194 L 418 166" stroke="#5fe0d0" strokeWidth={3.5} fill="none" opacity={opMusculo} />
        <path d="M 260 208 L 418 238" stroke="#5fe0d0" strokeWidth={3.5} fill="none" opacity={opMusculo} />
      </g>
    </svg>
  );
};

export const CorazonVector: React.FC<{
  latido: number;
  regenerado: number; // 0 = falta un sector/cicatriz, 1 = sano completo
  modoCicatriz?: boolean;
}> = ({latido, regenerado, modoCicatriz = false}) => {
  const esc = 1 + Math.sin(latido * 6) * 0.045;
  return (
    <svg width={340} height={320} viewBox="0 0 340 320">
      <g transform={`translate(170 164) scale(${esc.toFixed(3)}) translate(-170 -164)`}>
        <path
          d="M 170 282 C 92 226 42 172 42 114 C 42 70 76 38 118 38 C 144 38 160 52 170 70 C 180 52 196 38 222 38 C 264 38 298 70 298 114 C 298 172 248 226 170 282 Z"
          fill="#e63946"
          stroke="#fff4d2"
          strokeWidth={5}
        />
        {/* Brillo suave */}
        <path d="M 88 94 Q 100 66 130 68" stroke="rgba(255,255,255,0.45)" strokeWidth={9} strokeLinecap="round" fill="none" />
        {/* Sector dañado o cicatriz que se repara */}
        {modoCicatriz ? (
          <path
            d="M 188 124 Q 232 138 242 184 Q 204 202 178 172 Z"
            fill="#94a3b8"
            stroke="#cbd5e1"
            strokeWidth={4}
            opacity={1 - regenerado}
          />
        ) : (
          <g opacity={1 - regenerado}>
            <path
              d="M 192 122 L 266 108 Q 272 164 226 206 L 178 168 Z"
              fill="#0b2824"
              stroke="#5fe0d0"
              strokeWidth={4}
              strokeDasharray="10 8"
            />
          </g>
        )}
        {/* Destello turquesa al repararse */}
        <circle
          cx={218}
          cy={158}
          r={24 + regenerado * 18}
          fill="none"
          stroke="#5fe0d0"
          strokeWidth={5}
          opacity={Math.sin(regenerado * Math.PI) * 0.9}
        />
      </g>
    </svg>
  );
};

export const HeliceAdn: React.FC<{alto: number; colorA: string; colorB: string; fase: number}> = ({
  alto,
  colorA,
  colorB,
  fase,
}) => {
  const peldanos = Math.max(5, Math.floor(alto / 36));
  return (
    <svg width={180} height={alto} viewBox={`0 0 180 ${alto}`} style={{overflow: 'visible'}}>
      {Array.from({length: peldanos}, (_, i) => {
        const y = 20 + i * 34;
        const ang = i * 0.65 + fase;
        const dx = Math.sin(ang) * 58;
        const x1 = 90 - dx;
        const x2 = 90 + dx;
        return (
          <g key={i}>
            <line x1={x1} y1={y} x2={x2} y2={y} stroke="rgba(255,244,210,0.45)" strokeWidth={5} strokeLinecap="round" />
            <circle cx={x1} cy={y} r={9} fill={colorA} />
            <circle cx={x2} cy={y} r={9} fill={colorB} />
          </g>
        );
      })}
    </svg>
  );
};

export const HigadoRegeneracion: React.FC<{progreso: number}> = ({progreso}) => {
  // Progreso 0 = 30 % del tamaño, progreso 1 = ~100 % con contorno ligeramente más redondeado.
  const escalaX = interpolate(progreso, [0, 1], [0.46, 1.0], fijo);
  const escalaY = interpolate(progreso, [0, 1], [0.55, 1.05], fijo);
  const pct = Math.round(interpolate(progreso, [0, 1], [30, 100], fijo));
  return (
    <svg width={440} height={420} viewBox="0 0 440 420">
      {/* Silueta limpia de torso humano */}
      <path
        d="M 150 28 L 290 28 Q 348 40 360 112 L 352 380 L 88 380 L 80 112 Q 92 40 150 28 Z"
        fill="rgba(255,244,210,0.08)"
        stroke="rgba(255,244,210,0.38)"
        strokeWidth={4}
      />
      {/* Contorno original punteado del hígado */}
      <path
        d="M 134 180 Q 170 124 278 148 Q 308 164 294 214 Q 254 252 174 238 Q 124 228 134 180 Z"
        fill="none"
        stroke="#f4c430"
        strokeWidth={3.5}
        strokeDasharray="10 8"
        opacity={0.7}
      />
      {/* Hígado que crece desde la izquierda */}
      <g transform={`translate(136 184) scale(${escalaX.toFixed(3)} ${escalaY.toFixed(3)}) translate(-136 -184)`}>
        <path
          d="M 134 180 Q 170 124 278 148 Q 312 172 290 222 Q 242 260 170 242 Q 124 228 134 180 Z"
          fill="#f4c430"
          stroke="#fff4d2"
          strokeWidth={4}
        />
      </g>
      <text x={220} y={330} textAnchor="middle" fill="#fff4d2" fontFamily="Fredoka" fontWeight={700} fontSize={44}>
        {pct} %
      </text>
    </svg>
  );
};

export const DedoInfantilHuella: React.FC<{progreso: number; claro?: boolean}> = ({progreso, claro = true}) => {
  const relleno = interpolate(progreso, [0, 0.85], [0, 1], fijo);
  const huella = interpolate(progreso, [0.55, 1], [0, 1], fijo);
  return (
    <svg width={440} height={460} viewBox="0 0 440 460">
      {/* Base del dedo */}
      <path
        d="M 140 430 L 140 190 L 300 190 L 300 430 Z"
        fill="#f3c6a5"
        stroke={claro ? '#593927' : '#fff4d2'}
        strokeWidth={5}
      />
      {/* Zona de la uña */}
      <rect x={164} y={208} width={112} height={74} rx={24} fill="#fff4e6" stroke="#2a9d8f" strokeWidth={4} />
      <line x1={116} y1={190} x2={324} y2={190} stroke="#2a9d8f" strokeWidth={4} strokeDasharray="10 8" />
      {/* Punta punteada guía */}
      <path
        d="M 140 190 L 140 116 Q 140 44 220 44 Q 300 44 300 116 L 300 190 Z"
        fill="rgba(42,157,143,0.12)"
        stroke="#2a9d8f"
        strokeWidth={4.5}
        strokeDasharray="12 10"
      />
      {/* Punta regenerándose desde la línea de la uña */}
      <g transform={`translate(220 190) scale(1 ${relleno.toFixed(3)}) translate(-220 -190)`}>
        <path
          d="M 140 190 L 140 116 Q 140 44 220 44 Q 300 44 300 116 L 300 190 Z"
          fill="#f3c6a5"
          stroke={claro ? '#593927' : '#fff4d2'}
          strokeWidth={5}
        />
        {/* Huesito distal interior */}
        <path d="M 196 184 L 204 106 Q 220 88 236 106 L 244 184 Z" fill="rgba(255,244,210,0.72)" />
      </g>
      {/* Huella digital turquesa apareciendo */}
      <g opacity={huella} fill="none" stroke="#0f766e" strokeWidth={4.5} strokeLinecap="round">
        <path d="M 186 136 Q 186 86 220 86 Q 254 86 254 136" />
        <path d="M 198 142 Q 198 100 220 100 Q 242 100 242 142" />
        <path d="M 210 144 Q 210 114 220 114 Q 230 114 230 144" />
        <path d="M 174 130 Q 174 72 220 72 Q 266 72 266 130" />
      </g>
    </svg>
  );
};

export const BrazoGpsGradient: React.FC<{progreso: number; fase: number}> = ({progreso, fase}) => {
  const escaneoX = interpolate(progreso, [0, 1], [86, 430], fijo);
  return (
    <svg width={560} height={320} viewBox="0 0 560 320">
      <defs>
        <linearGradient id="gradRA025" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f4c430" />
          <stop offset="50%" stopColor="#e76f51" />
          <stop offset="100%" stopColor="#5fe0d0" />
        </linearGradient>
      </defs>
      {/* Brazo con gradiente químico de ácido retinoico */}
      <path
        d="M 52 126 L 340 132 Q 390 132 428 96 Q 446 86 454 104 L 424 138 L 494 128 Q 512 128 512 146 Q 512 162 492 164 L 428 172 L 496 184 Q 514 190 508 206 Q 502 220 482 214 L 416 196 L 456 232 Q 468 246 452 258 Q 438 266 422 252 L 352 204 L 52 206 Z"
        fill="url(#gradRA025)"
        stroke="#fff4d2"
        strokeWidth={4.5}
      />
      {/* Enzimas CYP26B1 borrando gotas hacia la punta */}
      {[0, 1, 2].map((k) => {
        const cx = 310 + k * 56 + Math.sin(fase * 3 + k) * 8;
        const cy = 152 + (k % 2 === 0 ? -10 : 14);
        return (
          <g key={k} transform={`translate(${cx} ${cy})`}>
            <path d="M 0 0 L 18 -14 A 22 22 0 1 0 18 14 Z" fill="#0d3630" stroke="#5fe0d0" strokeWidth={3} />
            <circle cx={-3} cy={-9} r={3} fill="#fff4d2" />
          </g>
        );
      })}
      {/* Línea vertical de escáner GPS */}
      <line x1={escaneoX} y1={52} x2={escaneoX} y2={274} stroke="#fff4d2" strokeWidth={4} strokeDasharray="8 6" />
      <circle cx={escaneoX} cy={166} r={14} fill="#fff4d2" />
      {/* Etiquetas de concentración */}
      <text x={96} y={96} textAnchor="middle" fill="#f4c430" fontFamily="Fredoka" fontWeight={700} fontSize={28}>
        100 %
      </text>
      <text x={246} y={96} textAnchor="middle" fill="#ff9f68" fontFamily="Fredoka" fontWeight={700} fontSize={28}>
        50 %
      </text>
      <text x={442} y={76} textAnchor="middle" fill="#5fe0d0" fontFamily="Fredoka" fontWeight={700} fontSize={28}>
        5 %
      </text>
      <text x={96} y={248} textAnchor="middle" fill="#fff4d2" fontFamily="Nunito" fontWeight={800} fontSize={22}>
        HOMBRO
      </text>
      <text x={246} y={248} textAnchor="middle" fill="#fff4d2" fontFamily="Nunito" fontWeight={800} fontSize={22}>
        CODO
      </text>
      <text x={442} y={288} textAnchor="middle" fill="#fff4d2" fontFamily="Nunito" fontWeight={800} fontSize={22}>
        MANO
      </text>
    </svg>
  );
};
