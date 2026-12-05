# 005 · ¿Y si cayeras por un túnel que atraviesa la Tierra? (Short) — Guion v1

- **Estado:** aprobado por el usuario el 2026-12-05 (solo lectura; una variante va en `v2`)
- **Fecha:** 2026-12-05
- **Formato:** Short vertical 1080×1920, 30 fps
- **Duración estimada:** 73 palabras. Santiago lee a ≈ 155 por minuto, así que el audio rondaría los
  28 s, y con dos pausas cortas el Short quedaría cerca de 30 s. La duración real sale del audio.
- **Narrador:** voz sintética Santiago, español neutro, tuteo (ver `canal/voz.md`).
- **Serie:** Shorts originales "¿Qué pasaría si…?" de 30 s. Es la idea 2 de `ESTADO.md`, elegida por
  el usuario el 2026-12-05.
- **Número:** 005 (cada Short original lleva su número; ver el guion del 004). Composición
  `Ep005-Short-v1`; exportado `005-tunel-a-traves-de-la-tierra-short-v1.mp4`.

## Idea en una frase

Si saltaras a un túnel que cruza la Tierra de lado a lado, caerías cada vez más rápido hasta el
centro, la gravedad te frenaría del otro lado y llegarías justo a la otra punta en 38 minutos… para
volver a caer.

## Público y gancho

- **Para quién:** cualquier persona que alguna vez se preguntó qué hay "del otro lado". No hace falta
  saber física.
- **Qué lo retiene:** el gancho da la cifra (38 minutos) y una consecuencia rara ("nunca dejarías de
  caer"); el Short explica por qué. El remate termina en "vuelves a caer… para siempre", que empalma
  con la pregunta del principio.
- **Texto en pantalla en los primeros 2 s (distinto de lo que se dice):** **38 minutos cayendo**.

### Los dos mejores ganchos (de nueve probados en dos rondas)

Puntuados sobre una traducción fiel al inglés (`hookscore.py` no entiende español). Es una guía.

**A · ELEGIDO — 64/100, WORKABLE — fórmula "La pregunta"**

> ¿Y si saltaras a un túnel que atraviesa la Tierra? En treinta y ocho minutos llegarías al otro
> lado… y nunca dejarías de caer.

| Concreción | Le habla a "tú" | Qué está en juego | Intriga | Brevedad |
|---|---|---|---|---|
| 68 | 96 | 88 | 41 | 100 |

**B · 64/100, WORKABLE — fórmula "La pregunta"**

> ¿Cuánto tardarías en caer hasta el otro lado de la Tierra? Treinta y ocho minutos. Y después, nunca
> pararías.

Mismo puntaje. Se eligió la A porque empieza con la pregunta de la serie ("¿Y si…?") y deja la imagen
del túnel en el primer segundo.

Descartados (39–59): "Salta a un agujero que cruza la Tierra y nunca dejarás de caer", "Treinta y ocho minutos: eso
tardarías en caer…" y la pregunta sola sin cifra.

## Título (propuestas)

- **Título:** "¿Y si cayeras al otro lado de la Tierra?" (40 caracteres, 98/100 en `title.py` junto
  con "38 minutos cayendo"; no repiten palabras).

## Guion por escenas

La narración está escrita como la lee la voz: números en palabras. Las cifras van en **En pantalla**.
Rótulo de la serie **¿QUÉ PASARÍA SI…?** arriba y subtítulos grandes en el tercio inferior.

### Escena 1 · Gancho · 0:00–0:09 (24 palabras)

> ¿Y si saltaras a un túnel que atraviesa la Tierra? En treinta y ocho minutos llegarías al otro
> lado… y nunca dejarías de caer.

- **En pantalla:** la Tierra grande, cortada al medio como una fruta, con sus capas (corteza, manto,
  núcleo) en colores planos. Un túnel recto la cruza de arriba abajo. Texto: **38 minutos cayendo**.
  Ajo, arriba, se asoma al borde con la lupa y salta. Un reloj arranca en **0:00**.
- **Sonido:** música tranquila desde el primer cuadro; un "fiuuu" de caída.

### Escena 2 · Ida · 0:09–0:23 (35 palabras)

> Caes cada vez más rápido, hasta unos ocho kilómetros por segundo en el centro: treinta veces más
> rápido que un avión. Después, la gravedad te frena, y te detienes justo al asomarte del otro lado.

- **En pantalla:** Ajo baja por el túnel; a un costado, un velocímetro sube hasta **≈ 8 km/s**
  (≈ 29.000 km/h) en el centro, con un avioncito chiquito al lado: **× 30**. Pasado el centro, una
  flecha de gravedad Turquesa apunta hacia atrás y el velocímetro baja a **0** justo cuando Ajo asoma
  la cabeza del otro lado. El reloj marca **38 min**. Abajo, chico, todo el tiempo: **Experimento
  imaginario: sin aire, sin calor y sin el giro de la Tierra**.
- **Sonido:** el "fiuuu" sube de tono hasta el centro y baja después.

### Escena 3 · Remate · 0:23–0:30 (14 palabras)

> Si nadie te agarra… vuelves a caer. Y así, ida y vuelta, para siempre.

- **En pantalla:** Ajo estira la mano hacia el borde, no llega y vuelve a caer. Flechas de ida y
  vuelta y el reloj que vuelve a cero. El último cuadro es igual al primero (Ajo en el borde) para
  que el loop empalme.
- **Sonido:** la música vuelve al motivo del principio.

## Fuentes de los datos

Todo consultado el 2026-12-05.

| Dato | Fuente |
|------|--------|
| Caer por un túnel recto a lo largo del diámetro tarda ≈ 38 min (38 min 11 s con la densidad real de la Tierra, modelo PREM), no los 42 min del cálculo con densidad uniforme; sin aire | [Klotz, "The gravity tunnel in a non-uniform Earth", American Journal of Physics 83, 231 (2015), arXiv 1308.1342](https://arxiv.org/abs/1308.1342) · [Live Science](https://www.livescience.com/50312-how-long-to-fall-through-earth.html) |
| Velocidad máxima en el centro: cerca de 8 km/s, más de treinta veces la de un avión de pasajeros | [Klotz, 2015 (PDF)](https://arxiv.org/pdf/1308.1342) |
| Pasado el centro la gravedad apunta hacia atrás y te frena; sin rozamiento llegas justo a la superficie del otro lado y el movimiento se repite | Física básica (movimiento de ida y vuelta en un túnel de gravedad), mismo trabajo de Klotz |
| ≈ 29.000 km/h = 8 km/s × 3.600 | Cálculo propio |

## Recursos externos y licencias

| Recurso | Fuente | Licencia |
|---------|--------|----------|
| Narración (voz Santiago) | ElevenLabs, plan Starter | Uso comercial incluido en el plan |
| Música y efectos | ElevenLabs, plan Starter; o un tramo de la música ya generada del canal | Uso comercial incluido en el plan |
| Fuentes Fredoka y Nunito | Google Fonts | SIL Open Font License |

## Descripción de YouTube (borrador)

Un túnel que atraviesa la Tierra de lado a lado: si saltaras, llegarías al otro lado en unos 38
minutos y volverías a caer. Es un experimento imaginario (sin aire, sin el calor del centro y sin el
giro de la Tierra). Con aire en el túnel, el rozamiento te iría frenando hasta dejarte flotando en el
centro. Fuente: Klotz, American Journal of Physics (2015).

#Shorts #ciencia #física

## Notas

- La aclaración del aire va en pantalla y en la descripción, no en la narración: con aire, el
  rozamiento te frenaría y terminarías quieto en el centro, donde la gravedad se compensa para todos
  lados. Si el usuario prefiere decirlo en voz, se puede sumar una frase, pero el Short pasaría los
  30 s.
- Piezas que ya existen: `Tierra`, `Reloj`, `Velocimetro` y Ajo. Falta dibujar la Tierra cortada con
  sus capas y el túnel.
- Costo estimado de la narración: 391 caracteres, ≈ 160 créditos. Se genera solo con el guion
  aprobado: `cd herramientas; node narrar.mjs 005-tunel-a-traves-de-la-tierra v1`.
