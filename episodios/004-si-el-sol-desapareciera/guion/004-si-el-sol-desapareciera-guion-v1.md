# 004 · ¿Y si el Sol desapareciera? (Short) — Guion v1

- **Estado:** aprobado por el usuario el 2026-12-05 (solo lectura; una variante va en `v2`)
- **Fecha:** 2026-12-05
- **Formato:** Short vertical 1080×1920, 30 fps
- **Duración estimada:** 73 palabras. Santiago lee a ≈ 155 por minuto, así que el audio rondaría los
  28 s, y con dos pausas cortas entre escenas el Short quedaría cerca de 30 s. La duración real sale
  del audio generado.
- **Narrador:** voz sintética Santiago, español neutro, tuteo (ver `canal/voz.md`).
- **Serie:** Shorts originales "¿Qué pasaría si…?" de 30 s (no son recortes de un video largo). Es la
  idea 1 de `ESTADO.md`, elegida por el usuario el 2026-12-05 junto con la 2, la 6 y la 8.
- **Número:** 004. Cada Short original lleva su propio número para que `narrar.mjs` y la estructura
  de carpetas funcionen igual que con los videos largos. Composición `Ep004-Short-v1`; exportado
  `004-si-el-sol-desapareciera-short-v1.mp4`.
- **Cambio respecto de la idea:** la idea decía "se apagara". Si el Sol solo dejara de brillar, su
  masa seguiría ahí y la Tierra seguiría girando a su alrededor, a oscuras. Para que lo de la gravedad
  sea cierto, tiene que **desaparecer** (luz y masa). Por eso el título y el gancho dicen
  "desapareciera".

## Idea en una frase

Si el Sol desapareciera, durante ocho minutos y veinte segundos no te enterarías: ni su luz ni su
gravedad llegan antes. Recién ahí se haría de noche y la Tierra saldría derecho, como una piedra que
suelta una honda.

## Público y gancho

- **Para quién:** cualquier persona que pasa por el feed de Shorts. No hace falta saber física.
- **Qué lo retiene:** el gancho le da una cuenta regresiva ("tendrías ocho minutos") y la imagen
  rara de la Tierra girando alrededor de nada. El remate ("todavía no lo sabrías") vuelve a la
  pregunta del principio, así que el loop no se nota.
- **Texto en pantalla en los primeros 2 s (distinto de lo que se dice):** **8:20 sin saberlo**.

### Los dos mejores ganchos (de nueve probados en dos rondas)

`hookscore.py` no entiende español: se puntuó una traducción fiel al inglés, con las cifras en
números. Es una guía, no una predicción.

**A · ELEGIDO — 66/100, WORKABLE — fórmula "La pregunta"**

> ¿Y si el Sol desapareciera ahora mismo? Tendrías ocho minutos antes de notarlo.

| Concreción | Le habla a "tú" | Qué está en juego | Intriga | Brevedad |
|---|---|---|---|---|
| 68 | 66 | 62 | 58 | 100 |

Es la pregunta de la serie con una cifra y un plazo. El Short entero explica por qué son ocho minutos.

**B · 52/100, WEAK — fórmula "La pregunta"**

> Si el Sol desapareciera ahora, durante ocho minutos y veinte segundos no notarías nada. Pero después…

Más exacta, pero larga y sin la pregunta al principio.

Descartados (37–44): "El Sol podría haber desaparecido hace cinco minutos y no lo sabrías", "Hay ocho minutos en
los que el Sol podría no existir…" y variantes sin cifras.

## Título (propuestas)

Los Shorts no llevan portada aparte: en la app se elige un fotograma (el del gancho, con el texto en
pantalla).

- **Título:** "¿Y si el Sol desapareciera ahora mismo?" (39 caracteres, 98/100 en `title.py` junto
  con el texto en pantalla "8:20 sin saberlo"; no repiten palabras).

## Guion por escenas

La narración está escrita como la lee la voz: números en palabras. Las cifras van en **En pantalla**.
Fondo Noche con estrellas; arriba, chico, el rótulo de la serie **¿QUÉ PASARÍA SI…?** (como en los
Shorts del 001). Subtítulos grandes sincronizados en el tercio inferior.

### Escena 1 · Gancho · 0:00–0:05 (13 palabras)

> ¿Y si el Sol desapareciera ahora mismo? Tendrías ocho minutos antes de notarlo.

- **En pantalla:** arriba el Sol, abajo la Tierra con su órbita. Texto grande: **8:20 sin saberlo**.
  Ajo, con la lupa, mira el Sol; con "desapareciera", el Sol se encoge hasta un punto y deja un
  círculo punteado vacío. Ajo se sobresalta. Aparece un reloj en **8:20** que empieza a bajar.
- **Sonido:** música tranquila desde el primer cuadro; un "puf" suave cuando se va el Sol.

### Escena 2 · Ocho minutos sin enterarte · 0:05–0:23 (44 palabras)

> Su luz tarda ocho minutos y veinte segundos en llegar. Y su gravedad viaja igual de rápido.
> Mientras tanto, la Tierra seguiría girando alrededor de… nada. Después, todo a oscuras. Y la Tierra
> saldría en línea recta, como una piedra al soltar la honda.

- **En pantalla:** desde el círculo vacío bajan dos ondas a la misma velocidad: una Ámbar (**luz**) y
  una Violeta (**gravedad**), con el rótulo **300.000 km/s**. La Tierra sigue dando la vuelta
  alrededor del círculo vacío mientras el reloj baja. Cuando las ondas tocan la Tierra (reloj en
  **0:00**), el lado de día se apaga y la Tierra sale por la tangente con una línea punteada:
  **≈ 107.000 km/h**. Una honda dibujada que suelta una piedra aparece chiquita en una esquina con
  "como una piedra al soltar la honda". Ajo, asustado, sigue a la Tierra con la lupa.
- **Sonido:** un zumbido grave que se corta en el apagón.

### Escena 3 · Remate · 0:23–0:30 (16 palabras)

> Tranquilidad: el Sol no puede desaparecer así. Pero si pasara justo ahora… todavía no lo sabrías.

- **En pantalla:** vuelve la luz y el Sol reaparece arriba; texto: **Le quedan ≈ 5.000 millones de
  años**. Ajo respira aliviado. Con "todavía no lo sabrías", el reloj vuelve a **8:20** y el cuadro
  queda igual que el primero para que el loop empalme.
- **Sonido:** la música vuelve al motivo del principio.

## Fuentes de los datos

Todo consultado el 2026-12-05.

| Dato | Fuente |
|------|--------|
| La luz del Sol tarda ≈ 8 min 20 s en llegar a la Tierra (promedio; ≈ 499 s con 149,6 millones de km y 299.792 km/s) | [Smithsonian, Ask an Explainer](https://howthingsfly.si.edu/ask-an-explainer/how-long-does-it-take-light-sun-get-earth) · [NIST, constante c](https://physics.nist.gov/cgi-bin/cuu/Value?c) |
| La gravedad viaja a la velocidad de la luz: las ondas gravitacionales de GW170817 y los rayos gamma de la misma explosión llegaron con 1,7 s de diferencia después de viajar ≈ 130 millones de años; la diferencia de velocidad es menor a una parte en mil billones | [LIGO, Virgo y Fermi, 2017, ApJL 848 L13 (arXiv 1710.05834)](https://arxiv.org/abs/1710.05834) |
| Sin la fuerza del Sol, la Tierra seguiría derecho por la tangente (primera ley de Newton); velocidad orbital media 29,78 km/s ≈ 107.000 km/h | [NASA, Earth Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html) |
| Al Sol le quedan ≈ 5.000 millones de años antes de volverse enana blanca | [NASA, Sun: Facts](https://science.nasa.gov/sun/facts/) |
| El Sol no puede desaparecer de golpe: su masa no se esfuma. El Short lo dice ("no puede desaparecer así") y lo presenta como experimento imaginario | Física básica (conservación de la masa y la energía) |

## Recursos externos y licencias

| Recurso | Fuente | Licencia |
|---------|--------|----------|
| Narración (voz Santiago) | ElevenLabs, plan Starter | Uso comercial incluido en el plan |
| Música y efectos | ElevenLabs (skills `music` y `sound-effects`), plan Starter; o un tramo de la música ya generada del canal | Uso comercial incluido en el plan |
| Fuentes Fredoka y Nunito | Google Fonts | SIL Open Font License |

## Descripción de YouTube (borrador)

Si el Sol desapareciera ahora mismo, tardarías 8 minutos y 20 segundos en darte cuenta: ni su luz ni
su gravedad llegan antes. Fuentes: NASA, Smithsonian y LIGO (2017).

#Shorts #ciencia #espacio

## Notas

- Piezas que ya existen: `Sol`, `Tierra`, `Reloj`, `Estrellas` y Ajo con la lupa. Falta dibujar las
  dos ondas y la honda.
- Costo estimado de la narración: 427 caracteres, ≈ 170 créditos. Se genera solo con el guion
  aprobado: `cd herramientas; node narrar.mjs 004-si-el-sol-desapareciera v1`.
- Para la música alcanza con un tramo de una pista del canal; generar una nueva gastaría
  ≈ 375 créditos por 30 s. Se decide al animar.
