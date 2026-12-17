import type React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';

// AjoArticulado: versión evolucionada de Ajo (desde 025+) con extremidades proporcionalmente más largas
// y articuladas (hombro-codo-mano, cadera-rodilla-pie) + rayos X y regeneración DIRECTAMENTE sobre su propio cuerpo.
// NO modifica Ajo.tsx (usado por los episodios aprobados 001–024).
// Lienzo nativo: 480 × 600 px (centro horizontal x = 240, pies en y ≈ 566).

export type ExpresionArt = 'feliz' | 'sorprendido' | 'pensativo' | 'asustado' | 'guino' | 'dudoso' | 'esfuerzo';

export type AccionArt =
  | 'reposo'
  | 'saludo'
  | 'examinarBrazo'
  | 'lupaPecho'
  | 'tirar'
  | 'pegarCinta'
  | 'dirigir'
  | 'rebobinar'
  | 'escanearBrazo'
  | 'escalar'
  | 'nadar'
  | 'saltar'
  | 'palanca'
  | 'medico'
  | 'aplaudir'
  | 'mezclar'
  | 'remar'
  | 'bucear'
  | 'plantar'
  | 'senalar';

export type VestuarioArt =
  | 'ninguno'
  | 'bombero'
  | 'guia'
  | 'tiempo'
  | 'explorador'
  | 'escalador'
  | 'transito'
  | 'medico'
  | 'laboratorio'
  | 'trajinera'
  | 'buceo'
  | 'granjero';

export type RayosXModo = 'ninguno' | 'brazo' | 'corazon' | 'medula' | 'cerebro';

const PIEL = '#f6a5c0';
const PIEL_SOMBRA = '#e889ab';
const BRANQUIAS = '#e05a8f';
const PANZA = '#fde2ec';
const OSCURO = '#1a1208';
const BOCA = '#8c3a5a';
const MEJILLAS = '#f07aa0';

const deg = (a: number) => (a * Math.PI) / 180;
const pt = (x: number, y: number, len: number, angDeg: number) => ({
  x: x + Math.cos(deg(angDeg)) * len,
  y: y + Math.sin(deg(angDeg)) * len,
});

const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

type PoseExtremidades = {
  // Ángulos en grados (0 = derecha, 90 = abajo, 180 = izquierda, -90 = arriba)
  bIzq1: number;
  bIzq2: number;
  bDer1: number;
  bDer2: number;
  pIzq1: number;
  pIzq2: number;
  pDer1: number;
  pDer2: number;
  cabezaRot: number;
  torsoRot: number;
  colaAng: number;
};

const calcularPose = (accion: AccionArt, t: number): PoseExtremidades => {
  const s = Math.sin(t);
  const s2 = Math.sin(t * 2);
  const c = Math.cos(t);

  switch (accion) {
    case 'examinarBrazo':
      // Brazo derecho bien extendido hacia afuera para ver la pérdida/regeneración + brazo izquierdo sosteniendo la lupa hacia él
      return {
        bIzq1: 68 + s * 4,
        bIzq2: -8 + s * 6,
        bDer1: -12 + s * 3,
        bDer2: -4 + s * 4,
        pIzq1: 96,
        pIzq2: 92,
        pDer1: 84,
        pDer2: 88,
        cabezaRot: 8 + s * 2,
        torsoRot: 2,
        colaAng: s * 8,
      };
    case 'escanearBrazo':
      // Brazo derecho extendido horizontal (GPS químico sobre su propio brazo); izquierdo desliza el escáner
      return {
        bIzq1: 35 + s * 14,
        bIzq2: -22 + s * 16,
        bDer1: -6,
        bDer2: 0,
        pIzq1: 95,
        pIzq2: 92,
        pDer1: 84,
        pDer2: 88,
        cabezaRot: 10 + s * 3,
        torsoRot: 3,
        colaAng: s * 9,
      };
    case 'lupaPecho':
      return {
        bIzq1: 118 + s * 5,
        bIzq2: 12 + s * 6,
        bDer1: 72 + s * 5,
        bDer2: 148 + s * 6,
        pIzq1: 96,
        pIzq2: 92,
        pDer1: 84,
        pDer2: 88,
        cabezaRot: 4 + s * 3,
        torsoRot: s * 2,
        colaAng: s * 10,
      };
    case 'tirar':
      // Inclinado hacia atrás jalando una manija con ambos brazos extendidos al frente
      return {
        bIzq1: 174 + s2 * 8,
        bIzq2: 162 + s2 * 6,
        bDer1: 162 + s2 * 8,
        bDer2: 170 + s2 * 6,
        pIzq1: 122 + s2 * 5,
        pIzq2: 102,
        pDer1: 104 - s2 * 5,
        pDer2: 88,
        cabezaRot: 12 + s2 * 4,
        torsoRot: 12 + s2 * 3,
        colaAng: -16 + s2 * 8,
      };
    case 'pegarCinta':
      // Moviendo ambos brazos al frente estampando tiras de cinta con energía
      return {
        bIzq1: 165 + s2 * 22,
        bIzq2: 195 + s2 * 18,
        bDer1: -18 - s2 * 22,
        bDer2: -45 - s2 * 18,
        pIzq1: 104 + s * 8,
        pIzq2: 94,
        pDer1: 76 - s * 8,
        pDer2: 86,
        cabezaRot: s2 * 5,
        torsoRot: -4 + s2 * 3,
        colaAng: s2 * 14,
      };
    case 'dirigir':
      // Moviendo varitas luminosas de guía con calma armoniosa
      return {
        bIzq1: -145 + s * 18,
        bIzq2: -118 + c * 16,
        bDer1: -35 - s * 18,
        bDer2: -62 - c * 16,
        pIzq1: 96,
        pIzq2: 90,
        pDer1: 84,
        pDer2: 90,
        cabezaRot: s * 5,
        torsoRot: s * 2.5,
        colaAng: s * 10,
      };
    case 'rebobinar':
      // Mano izquierda sostiene reloj gigante, derecha hace girar la manivela hacia atrás
      return {
        bIzq1: 158 + s * 6,
        bIzq2: -135 + s * 8,
        bDer1: -30 + s2 * 24,
        bDer2: -88 + c * 28,
        pIzq1: 98,
        pIzq2: 92,
        pDer1: 82,
        pDer2: 88,
        cabezaRot: -6 + s * 4,
        torsoRot: s * 3,
        colaAng: s2 * 10,
      };
    case 'escalar':
      // Ciclo real de escalada: brazos y piernas alternándose arriba y abajo!
      return {
        bIzq1: -125 + s * 34,
        bIzq2: -92 + s * 24,
        bDer1: -55 - s * 34,
        bDer2: -88 - s * 24,
        pIzq1: 112 - s * 28,
        pIzq2: 86 - s * 18,
        pDer1: 68 + s * 28,
        pDer2: 94 + s * 18,
        cabezaRot: -8 + s * 4,
        torsoRot: s * 4,
        colaAng: s * 14,
      };
    case 'nadar':
      // Postura horizontal nadando ágil con brazadas y pataleo real
      return {
        bIzq1: -150 + s * 32,
        bIzq2: -175 + c * 24,
        bDer1: -28 - s * 32,
        bDer2: -6 - c * 24,
        pIzq1: 108 + s * 24,
        pIzq2: 122 + c * 20,
        pDer1: 72 - s * 24,
        pDer2: 58 - c * 20,
        cabezaRot: s * 4,
        torsoRot: s * 3,
        colaAng: s2 * 20,
      };
    case 'saltar':
      // Salto dinámico en el aire con brazos arriba y rodillas flexionadas
      return {
        bIzq1: -136 + s * 10,
        bIzq2: -112,
        bDer1: -44 - s * 10,
        bDer2: -68,
        pIzq1: 126,
        pIzq2: 74,
        pDer1: 54,
        pDer2: 106,
        cabezaRot: -5,
        torsoRot: -6,
        colaAng: -14,
      };
    case 'palanca':
      // Jalando una palanca de emergencia con ambas manos
      return {
        bIzq1: 160 + s * 14,
        bIzq2: 192 + s * 12,
        bDer1: 148 + s * 14,
        bDer2: 180 + s * 12,
        pIzq1: 112,
        pIzq2: 96,
        pDer1: 74,
        pDer2: 86,
        cabezaRot: -8 + s * 3,
        torsoRot: 10 + s * 3,
        colaAng: -12 + s * 10,
      };
    case 'medico':
      // Examinando y moviendo un control con precisión
      return {
        bIzq1: 132 + s * 8,
        bIzq2: 175 + s * 10,
        bDer1: 24 + s * 10,
        bDer2: -32 + s * 12,
        pIzq1: 96,
        pIzq2: 90,
        pDer1: 84,
        pDer2: 90,
        cabezaRot: -4 + s * 3,
        torsoRot: 0,
        colaAng: s * 8,
      };
    case 'aplaudir':
      return {
        bIzq1: 42 - Math.abs(s2) * 18,
        bIzq2: -24 - Math.abs(s2) * 18,
        bDer1: 138 + Math.abs(s2) * 18,
        bDer2: -156 + Math.abs(s2) * 18,
        pIzq1: 98,
        pIzq2: 90,
        pDer1: 82,
        pDer2: 90,
        cabezaRot: s2 * 5,
        torsoRot: s2 * 2,
        colaAng: s2 * 14,
      };
    case 'mezclar':
      // Mezclando dos matraces luminosos arriba y abajo
      return {
        bIzq1: 144 + s2 * 16,
        bIzq2: -148 + c * 18,
        bDer1: 36 - s2 * 16,
        bDer2: -32 - c * 18,
        pIzq1: 96,
        pIzq2: 90,
        pDer1: 84,
        pDer2: 90,
        cabezaRot: s * 4,
        torsoRot: s * 2,
        colaAng: s * 9,
      };
    case 'remar':
      // Ciclo real de remo hacia adelante y atrás
      return {
        bIzq1: 138 + s * 28,
        bIzq2: 108 + c * 22,
        bDer1: 42 + s * 20,
        bDer2: -18 + s * 12,
        pIzq1: 102,
        pIzq2: 92,
        pDer1: 78,
        pDer2: 88,
        cabezaRot: s * 4,
        torsoRot: s * 6,
        colaAng: -s * 10,
      };
    case 'bucear':
      // Espantando peces invasores con los brazos extendidos protegiendo huevos
      return {
        bIzq1: -158 + s2 * 22,
        bIzq2: -132 + s2 * 16,
        bDer1: -22 - s2 * 22,
        bDer2: -48 - s2 * 16,
        pIzq1: 112 + s * 18,
        pIzq2: 94 + s * 14,
        pDer1: 68 - s * 18,
        pDer2: 86 - s * 14,
        cabezaRot: s2 * 5,
        torsoRot: s * 4,
        colaAng: s2 * 16,
      };
    case 'plantar':
      // Agachándose suavemente y plantando juncos verdes en la chinampa
      return {
        bIzq1: 112 + s * 14,
        bIzq2: 68 + s * 12,
        bDer1: 68 - s * 14,
        bDer2: 112 - s * 12,
        pIzq1: 118,
        pIzq2: 86,
        pDer1: 62,
        pDer2: 94,
        cabezaRot: 6 + s * 4,
        torsoRot: 5 + s * 3,
        colaAng: s * 10,
      };
    case 'senalar':
      // Señalando hacia arriba a la derecha (video recomendado) y saludando
      return {
        bIzq1: 122 + s * 6,
        bIzq2: 106,
        bDer1: -56 + s * 8,
        bDer2: -42 + s * 6,
        pIzq1: 96,
        pIzq2: 90,
        pDer1: 84,
        pDer2: 90,
        cabezaRot: -6 + s * 3,
        torsoRot: 2,
        colaAng: s * 10,
      };
    case 'saludo':
      return {
        bIzq1: -142 + s2 * 16,
        bIzq2: -112 + s2 * 20,
        bDer1: 66 + s * 4,
        bDer2: 82,
        pIzq1: 96,
        pIzq2: 90,
        pDer1: 84,
        pDer2: 90,
        cabezaRot: -4 + s * 3,
        torsoRot: 0,
        colaAng: s * 12,
      };
    case 'reposo':
    default:
      return {
        bIzq1: 118 + s * 5,
        bIzq2: 104 + s * 4,
        bDer1: 62 - s * 5,
        bDer2: 76 - s * 4,
        pIzq1: 96,
        pIzq2: 90,
        pDer1: 84,
        pDer2: 90,
        cabezaRot: s * 2.5,
        torsoRot: 0,
        colaAng: s * 9,
      };
  }
};

// Mano con 4 deditos proporcionales orientados según el ángulo del antebrazo
const ManoDedos: React.FC<{x: number; y: number; angDeg: number; color: string; escala?: number}> = ({
  x,
  y,
  angDeg,
  color,
  escala = 1,
}) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angDeg.toFixed(1)}) scale(${escala})`}>
    <circle cx={0} cy={0} r={14} fill={color} />
    {[-38, -12, 14, 40].map((a, i) => {
      const len = i === 1 || i === 2 ? 22 : 17;
      const tip = pt(0, 0, len, a);
      return <line key={i} x1={0} y1={0} x2={tip.x} y2={tip.y} stroke={color} strokeWidth={8.5} strokeLinecap="round" />;
    })}
  </g>
);

// Brazo derecho en modo pérdida / regeneración con RAYOS X DIRECTAMENTE en la pata de Ajo!
const BrazoDerechoRegenerando: React.FC<{
  sx: number;
  sy: number;
  ex: number;
  ey: number;
  hx: number;
  hy: number;
  ang2: number;
  progreso: number; // 0 = recién perdida (contorno punteado + blastema), 1 = pata completa reconstruida
  conLupaRayosX: boolean;
  gpsQuimico?: number; // 0..1 muestra gradiente de ácido retinoico + CYP26B1 sobre el propio brazo de Ajo
  fase: number;
}> = ({sx, sy, ex, ey, hx, hy, ang2, progreso, conLupaRayosX, gpsQuimico = 0, fase}) => {
  const largoHueso = interpolate(progreso, [0.08, 0.48], [0, 1], fijo);
  const opMusculo = interpolate(progreso, [0.32, 0.68], [0, 1], fijo);
  const opPiel = interpolate(progreso, [0.62, 0.96], [0, 1], fijo);
  const blastemaR = interpolate(progreso, [0, 0.16, 0.55], [10, 26, 0], fijo);

  // Punto actual de crecimiento a lo largo del brazo articulado
  const crecer = (t: number) => {
    if (t <= 0.5) {
      const k = t * 2;
      return {x: sx + (ex - sx) * k, y: sy + (ey - sy) * k};
    }
    const k = (t - 0.5) * 2;
    return {x: ex + (hx - ex) * k, y: ey + (hy - ey) * k};
  };
  const punta = crecer(largoHueso);
  const midX = (sx + hx) / 2;
  const midY = (sy + hy) / 2;

  return (
    <g>
      {/* Contorno guía punteado de la pata perdida (cero sangre, 100 % limpio) */}
      <path
        d={`M ${sx} ${sy} L ${ex} ${ey} L ${hx} ${hy}`}
        stroke="#5fe0d0"
        strokeWidth={28}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity={0.18}
      />
      <path
        d={`M ${sx} ${sy} L ${ex} ${ey} L ${hx} ${hy}`}
        stroke="#5fe0d0"
        strokeWidth={3.5}
        strokeDasharray="9 8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity={0.85 * (1 - opPiel * 0.7)}
      />

      {/* Domo luminoso del blastema en el muñón mientras arranca la regeneración */}
      {blastemaR > 1 ? (
        <g>
          <circle cx={sx + 14} cy={sy - 2} r={blastemaR + Math.sin(fase * 4) * 3} fill="rgba(95,224,208,0.35)" stroke="#5fe0d0" strokeWidth={4} />
          <circle cx={sx + 14} cy={sy - 2} r={blastemaR * 0.48} fill="#f4c430" />
        </g>
      ) : null}

      {/* Piel rosada completa (en rayos X se mantiene semitransparente para ver el interior) */}
      <g opacity={conLupaRayosX ? 0.25 + opPiel * 0.52 : opPiel}>
        <path d={`M ${sx} ${sy} L ${ex} ${ey} L ${hx} ${hy}`} stroke={PIEL} strokeWidth={25} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ManoDedos x={hx} y={hy} angDeg={ang2} color={PIEL} />
      </g>

      {/* Modo GPS químico (gradiente de ácido retinoico + enzimas CYP26B1 sobre el propio brazo de Ajo!) */}
      {gpsQuimico > 0.05 ? (
        <g opacity={gpsQuimico}>
          <defs>
            <linearGradient id="ajoGpsBrazo" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f4c430" />
              <stop offset="50%" stopColor="#e76f51" />
              <stop offset="100%" stopColor="#5fe0d0" />
            </linearGradient>
          </defs>
          <path d={`M ${sx} ${sy} L ${ex} ${ey} L ${hx} ${hy}`} stroke="url(#ajoGpsBrazo)" strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <ManoDedos x={hx} y={hy} angDeg={ang2} color="#5fe0d0" />
          {/* Enzima CYP26B1 comiéndose gotas hacia la mano */}
          {[0.55, 0.82].map((pos, k) => {
            const p = crecer(pos);
            return (
              <g key={k} transform={`translate(${p.x} ${p.y + Math.sin(fase * 4 + k) * 5})`}>
                <path d="M 0 0 L 11 -9 A 14 14 0 1 0 11 9 Z" fill="#082420" stroke="#5fe0d0" strokeWidth={2.5} />
              </g>
            );
          })}
        </g>
      ) : null}

      {/* Músculo coral + nervios turquesa creciendo por dentro */}
      {opMusculo > 0.02 ? (
        <g opacity={opMusculo * (conLupaRayosX ? 0.92 : 0.4)}>
          <path d={`M ${sx} ${sy - 5} L ${ex} ${ey - 5} L ${hx} ${hy - 4}`} stroke="#e63946" strokeWidth={6} strokeLinecap="round" fill="none" />
          <path d={`M ${sx} ${sy + 5} L ${ex} ${ey + 5} L ${hx} ${hy + 4}`} stroke="#e63946" strokeWidth={6} strokeLinecap="round" fill="none" />
          <path d={`M ${sx} ${sy} L ${ex} ${ey} L ${hx} ${hy}`} stroke="#5fe0d0" strokeWidth={3} strokeLinecap="round" fill="none" />
        </g>
      ) : null}

      {/* Huesos crema luminosos creciendo desde el hombro hasta los 4 dedos */}
      {largoHueso > 0.02 ? (
        <g opacity={conLupaRayosX ? 0.98 : 0.65 * (1 - opPiel * 0.6)}>
          {largoHueso <= 0.5 ? (
            <line x1={sx} y1={sy} x2={punta.x} y2={punta.y} stroke="#fff4d2" strokeWidth={11} strokeLinecap="round" />
          ) : (
            <>
              <line x1={sx} y1={sy} x2={ex} y2={ey} stroke="#fff4d2" strokeWidth={11} strokeLinecap="round" />
              <line x1={ex} y1={ey} x2={punta.x} y2={punta.y} stroke="#fff4d2" strokeWidth={9.5} strokeLinecap="round" />
            </>
          )}
          {largoHueso > 0.92 ? (
            <g transform={`translate(${hx} ${hy}) rotate(${ang2})`}>
              {[-38, -12, 14, 40].map((a, i) => {
                const tip = pt(0, 0, i === 1 || i === 2 ? 19 : 14, a);
                return <line key={i} x1={0} y1={0} x2={tip.x} y2={tip.y} stroke="#fff4d2" strokeWidth={4.5} strokeLinecap="round" />;
              })}
            </g>
          ) : null}
        </g>
      ) : null}

      {/* Aro luminoso de escáner de Rayos X directamente sobre el brazo de Ajo */}
      {conLupaRayosX ? (
        <g>
          <circle
            cx={midX + 12}
            cy={midY}
            r={92}
            fill="rgba(95,224,208,0.12)"
            stroke="#5fe0d0"
            strokeWidth={6}
          />
          <circle
            cx={midX + 12}
            cy={midY}
            r={82}
            fill="none"
            stroke="#f4c430"
            strokeWidth={2.5}
            strokeDasharray="10 8"
          />
          {/* Línea de escaneo animada dentro del lente */}
          <line
            x1={midX - 56}
            y1={midY + Math.sin(fase * 3) * 58}
            x2={midX + 80}
            y2={midY + Math.sin(fase * 3) * 58}
            stroke="rgba(244,196,48,0.65)"
            strokeWidth={3}
          />
        </g>
      ) : null}
    </g>
  );
};

export const AjoArticulado: React.FC<{
  accion: AccionArt;
  expresion: ExpresionArt;
  vestuario?: VestuarioArt;
  voltear?: boolean;
  x: number;
  y: number;
  escala?: number;
  rotacion?: number;
  fase?: number;
  pataDerRegen?: number; // undefined = brazo normal completo; 0..1 = pérdida y regeneración EN EL BRAZO DE AJO
  rayosX?: RayosXModo;
  rayosXProgreso?: number; // 0..1 progreso de reparación de corazón/médula/cerebro
  gpsQuimico?: number; // 0..1 pinta el brazo de Ajo con el gradiente de ácido retinoico
}> = ({
  accion,
  expresion,
  vestuario = 'ninguno',
  voltear = false,
  x,
  y,
  escala = 1,
  rotacion = 0,
  fase,
  pataDerRegen,
  rayosX = 'ninguno',
  rayosXProgreso = 0.7,
  gpsQuimico = 0,
}) => {
  const frame = useCurrentFrame();
  const t = fase ?? frame / 14;
  const pose = calcularPose(accion, t);
  const resp = Math.sin(t * 0.9) * 3.5;

  // Parpadeo natural cada ~4 s
  const cicloOjo = frame % 125;
  const abierto = cicloOjo >= 118 && cicloOjo <= 122 ? 0.1 : 1;

  // Coordenadas articuladas (hombros, codos, manos, caderas, rodillas, pies)
  const hIzq = {x: 176, y: 318 + resp};
  const cIzq = pt(hIzq.x, hIzq.y, 62, pose.bIzq1);
  const mIzq = pt(cIzq.x, cIzq.y, 62, pose.bIzq2);

  const hDer = {x: 304, y: 318 + resp};
  const cDer = pt(hDer.x, hDer.y, 64, pose.bDer1);
  const mDer = pt(cDer.x, cDer.y, 64, pose.bDer2);

  const cadIzq = {x: 208, y: 454 + resp * 0.4};
  const rodIzq = pt(cadIzq.x, cadIzq.y, 54, pose.pIzq1);
  const pieIzq = pt(rodIzq.x, rodIzq.y, 54, pose.pIzq2);

  const cadDer = {x: 272, y: 454 + resp * 0.4};
  const rodDer = pt(cadDer.x, cadDer.y, 54, pose.pDer1);
  const pieDer = pt(rodDer.x, rodDer.y, 54, pose.pDer2);

  const gillSway = Math.sin(t * 1.4) * 5;
  const latido = 1 + Math.sin(t * 4) * 0.06;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: 480,
        height: 600,
        transform: `scale(${escala}) rotate(${rotacion.toFixed(1)}deg)`,
        transformOrigin: '0 0',
        pointerEvents: 'none',
      }}
    >
      <svg
        width={480}
        height={600}
        viewBox="0 0 480 600"
        style={{
          overflow: 'visible',
          transform: voltear ? 'scaleX(-1)' : undefined,
          transformOrigin: '240px 300px',
        }}
      >
        {/* Sombra en el piso (suave cuando está de pie) */}
        {accion !== 'nadar' && accion !== 'bucear' && accion !== 'saltar' && accion !== 'escalar' ? (
          <ellipse cx={240} cy={574} rx={86} ry={16} fill="rgba(0,0,0,0.22)" />
        ) : null}

        <g transform={`rotate(${pose.torsoRot.toFixed(1)} 240 420)`}>
          {/* Cola animada por detrás */}
          <g transform={`rotate(${pose.colaAng.toFixed(1)} 296 440)`}>
            <path
              d="M 288 432 Q 368 446 410 398 Q 378 468 294 468 Z"
              fill={PIEL}
              stroke={BRANQUIAS}
              strokeWidth={4}
              strokeLinejoin="round"
            />
          </g>

          {/* Piernas articuladas (muslo + pantorrilla + pie proporcionales y largos!) */}
          <g>
            {/* Pierna izquierda */}
            <path
              d={`M ${cadIzq.x} ${cadIzq.y} L ${rodIzq.x} ${rodIzq.y} L ${pieIzq.x} ${pieIzq.y}`}
              stroke={PIEL_SOMBRA}
              strokeWidth={28}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <ellipse cx={pieIzq.x - 10} cy={pieIzq.y + 4} rx={24} ry={14} fill={PIEL} />

            {/* Pierna derecha */}
            <path
              d={`M ${cadDer.x} ${cadDer.y} L ${rodDer.x} ${rodDer.y} L ${pieDer.x} ${pieDer.y}`}
              stroke={PIEL}
              strokeWidth={28}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <ellipse cx={pieDer.x + 10} cy={pieDer.y + 4} rx={24} ry={14} fill={PIEL} />
          </g>

          {/* Torso proporcional */}
          <ellipse cx={240} cy={368 + resp} rx={76} ry={108} fill={PIEL} />
          <ellipse cx={240} cy={378 + resp} rx={48} ry={74} fill={PANZA} />

          {/* Vestuario de torso */}
          {vestuario === 'guia' ? (
            <g>
              <path d="M 176 312 L 210 312 L 204 446 L 168 434 Z" fill="#2a9d8f" stroke="#0d3630" strokeWidth={4} />
              <path d="M 304 312 L 270 312 L 276 446 L 312 434 Z" fill="#2a9d8f" stroke="#0d3630" strokeWidth={4} />
              <rect x={174} y={366} width={32} height={11} rx={3} fill="#fff4d2" />
              <rect x={274} y={366} width={32} height={11} rx={3} fill="#fff4d2" />
            </g>
          ) : null}

          {vestuario === 'escalador' ? (
            <g>
              <line x1={182} y1={314} x2={298} y2={438} stroke="#e63946" strokeWidth={11} strokeLinecap="round" />
              <line x1={298} y1={314} x2={182} y2={438} stroke="#e63946" strokeWidth={11} strokeLinecap="round" />
              <circle cx={240} cy={376} r={14} fill="#f4c430" stroke={OSCURO} strokeWidth={3.5} />
            </g>
          ) : null}

          {vestuario === 'medico' ? (
            <g>
              <path d="M 164 314 L 212 314 L 202 462 L 158 448 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth={4} />
              <path d="M 316 314 L 268 314 L 278 462 L 322 448 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth={4} />
              <path d="M 196 300 Q 240 364 284 300" fill="none" stroke="#1e293b" strokeWidth={8} strokeLinecap="round" />
              <line x1={240} y1={334} x2={240} y2={382} stroke="#1e293b" strokeWidth={7} />
              <circle cx={240} cy={392} r={14} fill="#5fe0d0" stroke="#1e293b" strokeWidth={5} />
            </g>
          ) : null}

          {/* Capa de RAYOS X en el torso (corazón o médula espinal DIRECTAMENTE dentro de Ajo) */}
          {rayosX === 'corazon' ? (
            <g>
              <circle cx={246} cy={364 + resp} r={66} fill="rgba(8,30,28,0.82)" stroke="#5fe0d0" strokeWidth={5} />
              <g transform={`translate(246 ${366 + resp}) scale(${(0.42 * latido).toFixed(3)}) translate(-170 -164)`}>
                <path
                  d="M 170 282 C 92 226 42 172 42 114 C 42 70 76 38 118 38 C 144 38 160 52 170 70 C 180 52 196 38 222 38 C 264 38 298 70 298 114 C 298 172 248 226 170 282 Z"
                  fill="#e63946"
                  stroke="#fff4d2"
                  strokeWidth={8}
                />
                <path
                  d="M 192 122 L 266 108 Q 272 164 226 206 L 178 168 Z"
                  fill="#0b2824"
                  stroke="#5fe0d0"
                  strokeWidth={6}
                  strokeDasharray="12 10"
                  opacity={1 - rayosXProgreso}
                />
              </g>
            </g>
          ) : null}

          {rayosX === 'medula' ? (
            <g>
              <rect x={218} y={292 + resp} width={44} height={172} rx={22} fill="rgba(8,30,28,0.82)" stroke="#5fe0d0" strokeWidth={4} />
              <line x1={240} y1={306 + resp} x2={240} y2={450 + resp} stroke="#5fe0d0" strokeWidth={8} strokeLinecap="round" />
              {[0, 1, 2, 3, 4].map((k) => (
                <circle
                  key={k}
                  cx={240}
                  cy={316 + k * 30 + resp}
                  r={7}
                  fill="#f4c430"
                  opacity={0.45 + 0.55 * Math.sin(t * 4 - k)}
                />
              ))}
            </g>
          ) : null}

          {/* Cabeza + branquias + cara + sombreros */}
          <g transform={`rotate(${pose.cabezaRot.toFixed(1)} 240 278)`}>
            {/* Branquias izquierda y derecha (3 frondas bien separadas y expresivas) */}
            {[
              {y: 158, ang: 28},
              {y: 198, ang: 0},
              {y: 238, ang: -26},
            ].map((g, i) => (
              <g key={`gi${i}`} transform={`translate(142 ${g.y + resp}) rotate(${g.ang + gillSway})`}>
                <line x1={0} y1={0} x2={-62} y2={0} stroke={BRANQUIAS} strokeWidth={15} strokeLinecap="round" />
              </g>
            ))}
            {[
              {y: 158, ang: -28},
              {y: 198, ang: 0},
              {y: 238, ang: 26},
            ].map((g, i) => (
              <g key={`gd${i}`} transform={`translate(338 ${g.y + resp}) rotate(${g.ang - gillSway})`}>
                <line x1={0} y1={0} x2={62} y2={0} stroke={BRANQUIAS} strokeWidth={15} strokeLinecap="round" />
              </g>
            ))}

            {/* Cabeza ovalada */}
            <ellipse cx={240} cy={204 + resp} rx={104} ry={88} fill={PIEL} />
            <circle cx={222} cy={144 + resp} r={5} fill="#e88aa9" opacity={0.6} />
            <circle cx={248} cy={138 + resp} r={6} fill="#e88aa9" opacity={0.55} />
            <circle cx={268} cy={150 + resp} r={4} fill="#e88aa9" opacity={0.5} />
            <ellipse cx={170} cy={234 + resp} rx={16} ry={10} fill={MEJILLAS} opacity={0.55} />
            <ellipse cx={310} cy={234 + resp} rx={16} ry={10} fill={MEJILLAS} opacity={0.55} />

            {/* Expresión facial */}
            {expresion === 'sorprendido' ? (
              <g>
                <ellipse cx={182} cy={202 + resp} rx={16} ry={16 * abierto} fill={OSCURO} />
                <ellipse cx={298} cy={202 + resp} rx={16} ry={16 * abierto} fill={OSCURO} />
                {abierto > 0.5 ? (
                  <>
                    <circle cx={187} cy={196 + resp} r={5.5} fill="#fff" />
                    <circle cx={303} cy={196 + resp} r={5.5} fill="#fff" />
                  </>
                ) : null}
                <ellipse cx={240} cy={248 + resp} rx={14} ry={18} fill={BOCA} />
              </g>
            ) : expresion === 'asustado' || expresion === 'esfuerzo' ? (
              <g>
                <circle cx={182} cy={204 + resp} r={19} fill="#fff" />
                <circle cx={298} cy={204 + resp} r={19} fill="#fff" />
                <circle cx={182} cy={205 + resp} r={8} fill={OSCURO} />
                <circle cx={298} cy={205 + resp} r={8} fill={OSCURO} />
                <path d={`M 164 ${180 + resp} L 198 ${170 + resp}`} stroke={BOCA} strokeWidth={6} strokeLinecap="round" />
                <path d={`M 282 ${170 + resp} L 316 ${180 + resp}`} stroke={BOCA} strokeWidth={6} strokeLinecap="round" />
                <path
                  d={`M 206 ${248 + resp} Q 220 ${236 + resp} 234 ${248 + resp} Q 248 ${260 + resp} 262 ${248 + resp} Q 272 ${240 + resp} 278 ${248 + resp}`}
                  stroke={BOCA}
                  strokeWidth={6}
                  strokeLinecap="round"
                  fill="none"
                />
                <path d={`M 342 ${134 + resp} Q 354 ${154 + resp} 342 ${164 + resp} Q 330 ${154 + resp} 342 ${134 + resp} Z`} fill="#bfe6ff" />
              </g>
            ) : expresion === 'guino' ? (
              <g>
                <path d={`M 166 ${206 + resp} Q 182 ${190 + resp} 198 ${206 + resp}`} stroke={OSCURO} strokeWidth={7} strokeLinecap="round" fill="none" />
                <ellipse cx={298} cy={204 + resp} rx={14} ry={14 * abierto} fill={OSCURO} />
                {abierto > 0.5 ? <circle cx={303} cy={198 + resp} r={5} fill="#fff" /> : null}
                <path d={`M 192 ${234 + resp} Q 240 ${278 + resp} 288 ${234 + resp} Z`} fill={BOCA} />
              </g>
            ) : expresion === 'pensativo' || expresion === 'dudoso' ? (
              <g>
                <ellipse cx={182} cy={204 + resp} rx={13} ry={13 * abierto} fill={OSCURO} />
                <ellipse cx={298} cy={204 + resp} rx={13} ry={13 * abierto} fill={OSCURO} />
                <path d={`M 166 ${184 + resp} L 198 ${182 + resp}`} stroke={BOCA} strokeWidth={6} strokeLinecap="round" />
                <path d={`M 282 ${176 + resp} Q 298 ${164 + resp} 316 ${174 + resp}`} stroke={BOCA} strokeWidth={6} strokeLinecap="round" fill="none" />
                <path d={`M 222 ${246 + resp} Q 244 ${240 + resp} 262 ${248 + resp}`} stroke={BOCA} strokeWidth={7} strokeLinecap="round" fill="none" />
              </g>
            ) : (
              <g>
                <ellipse cx={182} cy={204 + resp} rx={14} ry={14 * abierto} fill={OSCURO} />
                <ellipse cx={298} cy={204 + resp} rx={14} ry={14 * abierto} fill={OSCURO} />
                {abierto > 0.5 ? (
                  <>
                    <circle cx={187} cy={198 + resp} r={5} fill="#fff" />
                    <circle cx={303} cy={198 + resp} r={5} fill="#fff" />
                  </>
                ) : null}
                <path d={`M 194 ${236 + resp} Q 240 ${272 + resp} 286 ${236 + resp}`} stroke={BOCA} strokeWidth={7} strokeLinecap="round" fill="none" />
              </g>
            )}

            {/* Rayos X de CEREBRO directamente en la cabeza de Ajo */}
            {rayosX === 'cerebro' ? (
              <g>
                <circle cx={240} cy={162 + resp} r={62} fill="rgba(8,30,28,0.84)" stroke="#5fe0d0" strokeWidth={5} />
                <path
                  d={`M 204 ${174 + resp} Q 192 ${150 + resp} 210 ${132 + resp} Q 226 ${122 + resp} 240 ${130 + resp} Q 254 ${122 + resp} 270 ${132 + resp} Q 288 ${150 + resp} 276 ${174 + resp} Q 258 ${188 + resp} 240 ${180 + resp} Q 222 ${188 + resp} 204 ${174 + resp} Z`}
                  fill="#f6a5c0"
                  stroke="#fff4d2"
                  strokeWidth={3.5}
                />
                <line x1={216} y1={154 + resp} x2={242} y2={146 + resp} stroke="#f4c430" strokeWidth={4} />
                <line x1={242} y1={146 + resp} x2={264} y2={162 + resp} stroke="#f4c430" strokeWidth={4} />
                <circle cx={216} cy={154 + resp} r={6} fill="#5fe0d0" />
                <circle cx={242} cy={146 + resp} r={6} fill="#5fe0d0" />
                <circle cx={264} cy={162 + resp} r={6} fill="#5fe0d0" />
              </g>
            ) : null}

            {/* Cascos, sombreros y gafas adheridos a la cabeza */}
            {vestuario === 'bombero' ? (
              <g transform={`translate(0 ${resp})`}>
                <path d="M 142 132 Q 240 54 338 132 L 354 148 Q 240 162 126 148 Z" fill="#d62828" stroke="#7f1d1d" strokeWidth={5} />
                <polygon points="240,90 256,106 250,126 230,126 224,106" fill="#f4c430" stroke="#7f1d1d" strokeWidth={3} />
              </g>
            ) : null}
            {vestuario === 'tiempo' ? (
              <g transform={`translate(0 ${resp})`}>
                <rect x={154} y={132} width={172} height={14} rx={7} fill="#6b4423" />
                <circle cx={198} cy={138} r={24} fill="#5fe0d066" stroke="#d99b26" strokeWidth={7} />
                <circle cx={282} cy={138} r={24} fill="#5fe0d066" stroke="#d99b26" strokeWidth={7} />
                <line x1={222} y1={138} x2={258} y2={138} stroke="#d99b26" strokeWidth={6} />
              </g>
            ) : null}
            {vestuario === 'explorador' ? (
              <g transform={`translate(0 ${resp})`}>
                <ellipse cx={240} cy={136} rx={120} ry={22} fill="#c89f68" stroke="#6e4e26" strokeWidth={5} />
                <path d="M 168 132 Q 174 68 240 72 Q 306 68 312 132 Z" fill="#d8b584" stroke="#6e4e26" strokeWidth={5} />
                <rect x={170} y={114} width={140} height={16} rx={5} fill="#2a9d8f" />
                <circle cx={240} cy={122} r={7} fill="#f4c430" />
              </g>
            ) : null}
            {vestuario === 'escalador' ? (
              <g transform={`translate(0 ${resp})`}>
                <path d="M 156 132 Q 240 62 324 132 Z" fill="#f4c430" stroke="#7c5605" strokeWidth={5} />
                <rect x={216} y={96} width={48} height={26} rx={8} fill="#1f2937" />
                <circle cx={240} cy={109} r={10} fill="#fff4d2" />
                <polygon points="252,98 415,48 415,172 252,120" fill="rgba(255,244,210,0.16)" />
              </g>
            ) : null}
            {vestuario === 'transito' ? (
              <g transform={`translate(0 ${resp})`}>
                <path d="M 156 132 L 324 132 L 340 88 Q 240 68 140 88 Z" fill="#1d3557" stroke="#0b1320" strokeWidth={5} />
                <path d="M 164 132 Q 240 150 316 132 Z" fill="#0b1320" />
                <polygon points="240,90 254,104 240,118 226,104" fill="#f4c430" />
              </g>
            ) : null}
            {vestuario === 'medico' ? (
              <g transform={`translate(0 ${resp})`}>
                <rect x={162} y={128} width={156} height={10} rx={5} fill="#334155" />
                <circle cx={240} cy={132} r={20} fill="#e2e8f0" stroke="#64748b" strokeWidth={5} />
                <circle cx={240} cy={132} r={7} fill="#0f172a" />
              </g>
            ) : null}
            {vestuario === 'laboratorio' ? (
              <g transform={`translate(0 ${resp})`}>
                <rect x={150} y={178} width={180} height={54} rx={22} fill="rgba(95,224,208,0.22)" stroke="#5fe0d0" strokeWidth={6} />
                <line x1={240} y1={182} x2={240} y2={228} stroke="#5fe0d0" strokeWidth={4} />
              </g>
            ) : null}
            {vestuario === 'buceo' ? (
              <g transform={`translate(0 ${resp})`}>
                <rect x={150} y={176} width={180} height={58} rx={24} fill="rgba(120,235,255,0.26)" stroke="#f4c430" strokeWidth={7} />
                <path d="M 332 204 L 358 204 L 358 84 Q 358 64 338 64" fill="none" stroke="#f4c430" strokeWidth={12} strokeLinecap="round" />
              </g>
            ) : null}
            {vestuario === 'granjero' ? (
              <g transform={`translate(0 ${resp})`}>
                <ellipse cx={240} cy={136} rx={128} ry={24} fill="#e9c46a" stroke="#9c6f22" strokeWidth={5} />
                <path d="M 174 132 Q 188 64 240 64 Q 292 64 306 132 Z" fill="#f4d58d" stroke="#9c6f22" strokeWidth={5} />
                <rect x={178} y={114} width={124} height={15} rx={5} fill="#e63946" />
              </g>
            ) : null}
          </g>

          {/* Brazo izquierdo articulado + utilería agarrada en la mano real (mIzq) */}
          <g>
            <path
              d={`M ${hIzq.x} ${hIzq.y} L ${cIzq.x} ${cIzq.y} L ${mIzq.x} ${mIzq.y}`}
              stroke={PIEL}
              strokeWidth={24}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <ManoDedos x={mIzq.x} y={mIzq.y} angDeg={pose.bIzq2} color={PIEL} />

            {/* Utilería sujetada físicamente por la mano izquierda */}
            {vestuario === 'tiempo' ? (
              <g transform={`translate(${mIzq.x} ${mIzq.y})`}>
                <circle cx={0} cy={-16} r={34} fill="#fff4d2" stroke="#d99b26" strokeWidth={7} />
                <line x1={0} y1={-16} x2={Math.cos(-t * 5) * 20} y2={-16 + Math.sin(-t * 5) * 20} stroke="#e63946" strokeWidth={5} strokeLinecap="round" />
                <line x1={0} y1={-16} x2={0} y2={-30} stroke={OSCURO} strokeWidth={4} strokeLinecap="round" />
              </g>
            ) : null}
            {vestuario === 'guia' ? (
              <g transform={`translate(${mIzq.x} ${mIzq.y}) rotate(${pose.bIzq2 + 90})`}>
                <rect x={-7} y={-56} width={14} height={58} rx={7} fill="#5fe0d0" stroke="#fff" strokeWidth={3} />
              </g>
            ) : null}
            {vestuario === 'laboratorio' ? (
              <g transform={`translate(${mIzq.x} ${mIzq.y - 12})`}>
                <path d="M -10 -32 L 10 -32 L 10 -10 L 26 24 Q 28 34 16 34 L -16 34 Q -28 34 -26 24 L -10 -10 Z" fill="rgba(95,224,208,0.45)" stroke="#fff4d2" strokeWidth={4} />
              </g>
            ) : null}
            {vestuario === 'trajinera' ? (
              <g transform={`translate(${mIzq.x} ${mIzq.y}) rotate(${-18 + Math.sin(t) * 24})`}>
                <line x1={0} y1={-70} x2={-36} y2={155} stroke="#8d5b34" strokeWidth={11} strokeLinecap="round" />
                <ellipse cx={-42} cy={166} rx={20} ry={36} fill="#b87d4b" stroke="#6e4321" strokeWidth={4} />
              </g>
            ) : null}
          </g>

          {/* Brazo derecho articulado: normal O EN REGENERACIÓN CON RAYOS X SOBRE EL PROPIO BRAZO DE AJO */}
          {pataDerRegen !== undefined ? (
            <BrazoDerechoRegenerando
              sx={hDer.x}
              sy={hDer.y}
              ex={cDer.x}
              ey={cDer.y}
              hx={mDer.x}
              hy={mDer.y}
              ang2={pose.bDer2}
              progreso={pataDerRegen}
              conLupaRayosX={rayosX === 'brazo'}
              gpsQuimico={gpsQuimico}
              fase={t}
            />
          ) : (
            <g>
              <path
                d={`M ${hDer.x} ${hDer.y} L ${cDer.x} ${cDer.y} L ${mDer.x} ${mDer.y}`}
                stroke={PIEL}
                strokeWidth={24}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <ManoDedos x={mDer.x} y={mDer.y} angDeg={pose.bDer2} color={PIEL} />

              {/* Utilería sujetada físicamente por la mano derecha */}
              {vestuario === 'bombero' ? (
                <g transform={`translate(${mDer.x} ${mDer.y})`}>
                  <circle cx={0} cy={0} r={26} fill="#f4c430" stroke="#9e6d08" strokeWidth={5} />
                  <circle cx={0} cy={0} r={10} fill="#3d1922" />
                  <rect x={14} y={-8} width={44} height={16} rx={4} fill="#ffd966" stroke="#9e6d08" strokeWidth={3} />
                </g>
              ) : null}
              {vestuario === 'guia' ? (
                <g transform={`translate(${mDer.x} ${mDer.y}) rotate(${pose.bDer2 + 90})`}>
                  <rect x={-7} y={-56} width={14} height={58} rx={7} fill="#5fe0d0" stroke="#fff" strokeWidth={3} />
                </g>
              ) : null}
              {vestuario === 'transito' ? (
                <g transform={`translate(${mDer.x} ${mDer.y - 36})`}>
                  <line x1={0} y1={16} x2={0} y2={62} stroke="#d1d5db" strokeWidth={9} strokeLinecap="round" />
                  <polygon points="-22,-44 22,-44 46,-20 46,16 22,40 -22,40 -46,16 -46,-20" fill="#e63946" stroke="#fff4d2" strokeWidth={5} />
                  <text
                    x={0}
                    y={8}
                    textAnchor="middle"
                    fill="#fff4d2"
                    fontFamily="Fredoka"
                    fontWeight={700}
                    fontSize={24}
                    transform={voltear ? 'scale(-1 1)' : undefined}
                  >
                    ALTO
                  </text>
                </g>
              ) : null}
              {vestuario === 'laboratorio' ? (
                <g transform={`translate(${mDer.x} ${mDer.y - 12})`}>
                  <path d="M -10 -32 L 10 -32 L 10 -10 L 26 24 Q 28 34 16 34 L -16 34 Q -28 34 -26 24 L -10 -10 Z" fill="rgba(244,196,48,0.55)" stroke="#fff4d2" strokeWidth={4} />
                </g>
              ) : null}
              {vestuario === 'trajinera' ? (
                <g transform={`translate(${mDer.x} ${mDer.y})`}>
                  <rect x={-16} y={-22} width={32} height={44} rx={8} fill="#f4c430" stroke="#7c5605" strokeWidth={4} />
                  <circle cx={0} cy={0} r={46} fill="rgba(244,196,48,0.22)" />
                </g>
              ) : null}
            </g>
          )}
        </g>
      </svg>
    </div>
  );
};
