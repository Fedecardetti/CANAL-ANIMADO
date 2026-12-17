import {AbsoluteFill, Interactive} from 'remotion';
import {AjoArticulado} from '../../../comun/ajo/AjoArticulado';
import '../../../comun/fuentes';
import {AntebrazoCicatriz} from './objetos';

// Portada 025 v1 (1280 × 720): Ajo articulado mostrando SU PROPIA pata regenerándose bajo rayos X
// (hueso, músculo, nervios y piel) frente al brazo humano con cicatriz. Fondo esmeralda vs. terracota.
export const Portada025v1 = () => (
  <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#092420'}}>
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: '58%',
        height: '100%',
        background: 'radial-gradient(ellipse at 32% 45%, #24786b 0%, #0f3f38 60%, #071e1b 100%)',
      }}
    />
    <div
      style={{
        position: 'absolute',
        right: 0,
        top: 0,
        width: '46%',
        height: '100%',
        background: 'radial-gradient(ellipse at 68% 45%, #5e2230 0%, #311119 64%, #18080c 100%)',
        clipPath: 'polygon(10% 0, 100% 0, 100% 100%, 0% 100%)',
      }}
    />
    <svg width={1280} height={720} viewBox="0 0 1280 720" style={{position: 'absolute', inset: 0}}>
      <line x1={742} y1={0} x2={682} y2={720} stroke="#f4c430" strokeWidth={8} />
    </svg>

    {/* Ajo articulado en primer plano mostrando rayos X directamente en SU PROPIO brazo derecho */}
    <AjoArticulado
      accion="examinarBrazo"
      expresion="guino"
      pataDerRegen={0.58}
      rayosX="brazo"
      fase={0.4}
      x={72}
      y={132}
      escala={0.96}
    />

    {/* Mano humana con cicatriz ámbar grande en la mitad derecha */}
    <div style={{position: 'absolute', left: 740, top: 205, transform: 'scale(1.08)', transformOrigin: '0 0'}}>
      <AntebrazoCicatriz progreso={1} />
    </div>

    <Interactive.Div
      name="Texto portada SIN CICATRIZ"
      style={{
        position: 'absolute',
        left: 44,
        top: 24,
        right: 44,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
      }}
    >
      <div
        style={{
          padding: '10px 30px 14px',
          borderRadius: 28,
          backgroundColor: '#fff4d2',
          color: '#0b2622',
          fontFamily: 'Fredoka',
          fontWeight: 700,
          fontSize: 94,
          lineHeight: 0.96,
          boxShadow: '0 10px 0 rgba(7,26,23,0.75)',
          transform: 'rotate(-2deg)',
        }}
      >
        SIN <span style={{color: '#1b8a7a'}}>CICATRIZ</span>
      </div>
      <div
        style={{
          padding: '12px 26px 14px',
          borderRadius: 24,
          backgroundColor: '#e63946',
          color: '#fff4d2',
          fontFamily: 'Fredoka',
          fontWeight: 700,
          fontSize: 64,
          lineHeight: 1,
          boxShadow: '0 8px 0 #5b111a',
          transform: 'rotate(2.5deg)',
        }}
      >
        ¿Y TÚ NO?
      </div>
    </Interactive.Div>
  </AbsoluteFill>
);
