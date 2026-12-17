import {Audio} from '@remotion/media';
import type React from 'react';
import {staticFile} from 'remotion';

// Reproductor declarativo de efectos de sonido (SFX) reutilizables del canal (public/comun/efectos/).
// Mantiene los SFX discretos y limpios (volumen por defecto 0,34) para dar ritmo sin tapar a Santiago.

export type NombreSfx =
  | 'whoosh'
  | 'pop'
  | 'impacto'
  | 'resorte'
  | 'vapor'
  | 'tictac'
  | 'alarma'
  | 'latido'
  | 'metal'
  | 'campana';

export type EventoSfx = {
  sfx: NombreSfx;
  desde: number; // fotograma de inicio
  volumen?: number;
};

export const PistaSfx: React.FC<{eventos: EventoSfx[]}> = ({eventos}) => (
  <>
    {eventos.map((e, i) => (
      <Audio
        key={`${e.sfx}-${e.desde}-${i}`}
        name={`SFX · ${e.sfx}`}
        src={staticFile(`comun/efectos/${e.sfx}.mp3`)}
        from={Math.max(0, Math.round(e.desde))}
        volume={e.volumen ?? 0.34}
      />
    ))}
  </>
);
