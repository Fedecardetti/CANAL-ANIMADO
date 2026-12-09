import type React from 'react';
import {Sequence} from 'remotion';

// Ayudas para que un Short empalme en loop: el último cuadro (fin − 1) queda igual al primero (0).
// No las usa ninguna versión aprobada (las del 008 tienen su propia copia adentro del episodio).

// Fase (en radianes) de algo que oscila y da `vueltas` vueltas justas entre el cuadro 0 y el último:
// en el último cuadro vale lo mismo que en el primero. `vueltas` tiene que ser un número entero.
export const faseBucle = (frame: number, vueltas: number, fin: number): number => (2 * Math.PI * vueltas * frame) / (fin - 1);

// Reloj propio de Ajo para el final. Respiración, vaivén, cola, saludo y parpadeo de Ajo (y el bamboleo de sus
// accesorios) se repiten justo cada 2400 cuadros (75, 50, 60, 18,75 y 96 cuadros), así que con este desfase Ajo
// está en el último cuadro en el mismo punto de todos esos ciclos que en el primero. Conviene pasar a este reloj
// cuando Ajo no se ve (por ejemplo, durante un fundido), porque al cambiar de reloj sus ciclos saltan.
export const CICLO_AJO = 2400;
export const RelojDelFinal: React.FC<{fin: number; children: React.ReactNode}> = ({fin, children}) => (
  <Sequence name="Reloj del final" from={fin - 1 - CICLO_AJO} layout="none">
    {children}
  </Sequence>
);
