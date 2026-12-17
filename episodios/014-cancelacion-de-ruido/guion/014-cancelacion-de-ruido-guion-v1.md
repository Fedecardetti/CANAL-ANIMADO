# 014 · Cómo tus auriculares fabrican silencio (Short) — Guion v1

- **Estado:** aprobado por el usuario el 2026-12-09 ("me gustaron... y genera la narracion con santiago"). Solo lectura; una variante va en `v2`.
- **Fecha:** 2026-12-09
- **Formato:** Short vertical 1080×1920, 30 fps
- **Duración estimada:** 90 palabras. Santiago lee a ≈ 155 por minuto (≈ 35 s de voz). Con pausas y el cierre, el Short
  ronda los **39 s**. La duración real saldrá del audio cuando se genere.
- **Narrador:** voz sintética Santiago, español neutro, tuteo (ver `canal/voz.md`).
- **Serie:** **POR DENTRO** (ingeniería cotidiana con Ajo y su lupa).
- **Número:** 014. Composición `Ep014-Short-v1`; futuro exportado `014-cancelacion-de-ruido-short-v1.mp4`.

## Idea en una frase

La cancelación activa de ruido (ANC) no bloquea el sonido: escucha el ruido con micrófonos, genera la onda exacta al
revés (desfasada 180°) y, al sumarlas por interferencia destructiva, las dos ondas se anulan en silencio.

## Público y gancho

- **Para quién:** cualquiera que use auriculares en transporte, calle o estudio.
- **Regla de los 3 textos distintos (`canal/voz.md`):**
  - **Título:** "Cómo tus auriculares fabrican silencio"
  - **Texto en pantalla (0–2 s):** **RUIDO + RUIDO = 0**
  - **Primera frase:** "Para borrar el ruido del avión, tus auriculares no tapan el sonido: le suman más sonido. ¿Cómo funciona eso?"

## Guion por escenas

La narración está escrita como la lee la voz (números en palabras). Arriba, el rótulo **POR DENTRO**; subtítulos
palabra por palabra abajo. Fondo Noche `#0b0d17` con ondas Coral (ruido), Turquesa (anti-ruido) y Ámbar (suma cero).

### Escena 1 · Sumar sonido · 0:00–0:08 (19 palabras)

> Para borrar el ruido del avión, tus auriculares no tapan el sonido: le suman más sonido. ¿Cómo funciona eso?

- **En pantalla (desde el cuadro 0):** una onda grande de ruido en Coral cruza la pantalla hacia un auricular gigante
  con Ajo adentro escuchando tranquilo. Texto grande arriba: **RUIDO + RUIDO = 0**.

### Escena 2 · Onda invertida · 0:08–0:19 (29 palabras)

> Un micrófono afuera escucha el zumbido constante. En fracciones de milisegundo, un chip calcula la onda exacta al revés: donde una sube, la otra baja ciento ochenta grados.

- **En pantalla:**
  - "Un micrófono afuera": se enciende un punto lector en la carcasa del auricular captando la onda Coral.
  - "Un chip calcula": aparece un microchip (`DSP`) que invierte la onda y dibuja debajo su reflejo exacto en Turquesa
    con la etiqueta **180° INVERTIDA** y marcadores `+1` arriba y `−1` abajo.

### Escena 3 · Suma cero y límite · 0:19–0:30 (29 palabras)

> Cuando las dos ondas chocan en tu oído, se cancelan y se vuelven una línea plana. Sirve para ruidos graves y parejos; para voces rápidas, la espuma hace el resto.

- **En pantalla:**
  - "Chocan en tu oído, se cancelan": las dos ondas (Coral y Turquesa) se juntan verticalmente en cámara clara y su suma
    se aplana en una línea recta Ámbar brillante con **`+1 + (−1) = 0 · SILENCIO`**. Ajo sonríe aliviado.
  - "Ruidos graves y parejos": tarjeta comparativa: **MOTOR (onda larga) → ✓ ANC** vs **VOCES (onda rápida) → ESPUMA**.

### Escena 4 · Cierre + suscripción · 0:30–0:35 (13 palabras)

> Suscríbete para descubrir el truco oculto detrás de lo que usas cada día.

- **En pantalla:** Ajo se acomoda los auriculares y saluda feliz; entra la tarjeta de cierre con **SUSCRÍBETE ·
  @Curiosolote** y la pregunta **"¿Usas cancelación de ruido o prefieres escuchar todo?"**.

### Cierre · 0:35–0:39 (sin narración)

- **En pantalla:** la tarjeta de cierre se desvanece y la onda inicial vuelve suavemente al cuadro 0 (bucle exacto).

## Fuentes de los datos

Consultado el 2026-12-09.

| Dato | Fuente |
|---|---|
| La cancelación activa de ruido usa micrófonos y un procesador para emitir una onda acústica de igual amplitud y fase invertida 180° (interferencia destructiva) | [Britannica — Active noise control / Interference](https://www.britannica.com/science/interference-physics) · [BBC Science Focus — How do noise-cancelling headphones work?](https://www.sciencefocus.com/future-technology/how-do-noise-cancelling-headphones-work) |
| Funciona mucho mejor con frecuencias bajas y constantes (< 500 Hz, como motores de avión) por sus longitudes de onda largas; las frecuencias altas y voces cambian demasiado rápido y dependen sobre todo del aislamiento pasivo (espuma y sellado) | [BBC Science Focus — How do noise-cancelling headphones work?](https://www.sciencefocus.com/future-technology/how-do-noise-cancelling-headphones-work) · [SoundGuys — How ANC works](https://www.soundguys.com/noise-canceling-anc-explained-28344/) |

## Música y recursos externos

| Recurso | Fuente | Licencia |
|---|---|---|
| Narración (voz Santiago) | ElevenLabs, plan Starter *(pendiente de generar tras aprobación)* | Uso comercial incluido |
| Música única de los Shorts (`public/comun/musica/musica-shorts-v1.mp3`) | ElevenLabs Music, plan Starter (generada el 2026-12-08) | Uso comercial incluido |
| Ajo, auricular, chip DSP y ondas | Dibujados en código para el canal | Propios |

## Para YouTube y TikTok (borrador)

- **Título:** Cómo tus auriculares fabrican silencio
- **Descripción:** Para borrar el ruido del avión, tus auriculares no tapan el sonido: miden la onda y generan otra exacta al revés (180°) para que al sumarse den cero. Por eso funcionan mejor con motores graves que con voces. ¿Usas cancelación de ruido o prefieres escuchar todo? Cuéntaselo a Ajo.
  Fuentes: Britannica y BBC Science Focus.

  #Ciencia #ComoFunciona #Sonido #Fisica #Curiosolote
- **Comentario:** ¿Usas cancelación de ruido o prefieres escuchar todo? Ajo lee todas las respuestas.
