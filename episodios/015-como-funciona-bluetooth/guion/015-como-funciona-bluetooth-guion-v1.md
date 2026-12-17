# 015 · Por qué tu Bluetooth no se mezcla con nadie (Short) — Guion v1

- **Estado:** aprobado por el usuario el 2026-12-09 ("me gustaron... y genera la narracion con santiago"). Solo lectura; una variante va en `v2`.
- **Fecha:** 2026-12-09
- **Formato:** Short vertical 1080×1920, 30 fps
- **Duración estimada:** 88 palabras. Santiago lee a ≈ 155 por minuto (≈ 34 s de voz). Con pausas y el cierre, el Short
  ronda los **38 s**. La duración real saldrá del audio cuando se genere.
- **Narrador:** voz sintética Santiago, español neutro, tuteo (ver `canal/voz.md`).
- **Serie:** **POR DENTRO** (ingeniería cotidiana con Ajo y su lupa).
- **Número:** 015. Composición `Ep015-Short-v1`; futuro exportado `015-como-funciona-bluetooth-short-v1.mp4`.

## Idea en una frase

El Bluetooth clásico comparte la banda de 2,4 GHz con el Wi-Fi y el microondas, pero evita choques dividiéndola en 79
canales y saltando entre ellos 1.600 veces por segundo con un patrón que solo conocen tus dos dispositivos.

## Público y gancho

- **Para quién:** cualquiera que use auriculares, parlantes o controles Bluetooth rodeado de más gente.
- **Regla de los 3 textos distintos (`canal/voz.md`):**
  - **Título:** "Por qué tu Bluetooth no se mezcla con nadie"
  - **Texto en pantalla (0–2 s):** **1.600 SALTOS / SEG**
  - **Primera frase:** "Tu Bluetooth viaja en la misma frecuencia que el wifi y el microondas. Con tanta gente cerca, ¿por qué nunca se cruza?"

## Guion por escenas

La narración está escrita como la lee la voz (números en palabras). Arriba, el rótulo **POR DENTRO**; subtítulos
palabra por palabra abajo. Fondo Noche `#0b0d17` con una autopista luminosa de canales en `2,4 GHz`.

### Escena 1 · La banda llena · 0:00–0:08 (21 palabras)

> Tu Bluetooth viaja en la misma frecuencia que el wifi y el microondas. Con tanta gente cerca, ¿por qué nunca se cruza?

- **En pantalla (desde el cuadro 0):** banda etiquetada **2,4 GHz** llena de ondas que se cruzan: íconos de Wi-Fi,
  microondas y otros celulares alrededor de Ajo con auriculares. Texto grande arriba: **1.600 SALTOS / SEG**.

### Escena 2 · Setenta y nueve canales · 0:08–0:19 (28 palabras)

> El Bluetooth clásico divide esa banda en setenta y nueve canales y no se queda quieto: salta de canal mil seiscientas veces por segundo, siguiendo un patrón secreto.

- **En pantalla:**
  - "Setenta y nueve canales": la banda se despliega en carriles numerados (`CH 1 … CH 79`).
  - "Mil seiscientas veces por segundo": un paquete musical con Ajo salta de carril en carril dejando una estela
    Ámbar, con contador **1.600 saltos/s** (`625 μs` por salto).

### Escena 3 · Carriles ocupados · 0:19–0:29 (26 palabras)

> Solo tu celular y tus auriculares conocen el orden. Si un canal está lleno por el wifi, lo marcan ocupado y siguen saltando por los carriles libres.

- **En pantalla:**
  - "Tu celular y tus auriculares": una llave sincronizada une ambos extremos en Turquesa.
  - "Lleno por el wifi": tres carriles se tiñen de Coral con el cartel **WI-FI OCUPADO**; el paquete de Ajo los
    esquiva con salto ágil hacia los carriles Turquesa libres (`AFH · salto adaptativo`).

### Escena 4 · Cierre + suscripción · 0:29–0:34 (13 palabras)

> Suscríbete para que Ajo siga abriendo por dentro la tecnología de cada día.

- **En pantalla:** Ajo feliz escuchando música y saludando; entra la tarjeta de cierre con **SUSCRÍBETE · @Curiosolote**
  y la pregunta **"¿Cuántos aparatos Bluetooth tienes conectados ahora?"**.

### Cierre · 0:34–0:38 (sin narración)

- **En pantalla:** la tarjeta de cierre se desvanece y la banda de `2,4 GHz` vuelve suavemente al cuadro 0 (bucle
  exacto).

## Fuentes de los datos

Consultado el 2026-12-09.

| Dato | Fuente |
|---|---|
| Bluetooth Classic (BR/EDR) opera en la banda ISM sin licencia de 2,4 GHz (2,402–2,480 GHz), compartida con Wi-Fi y hornos microondas | [Bluetooth SIG — Radio Versions & Technology Overview](https://www.bluetooth.com/learn-about-bluetooth/tech-overview/) |
| Divide el espectro en 79 canales de 1 MHz y utiliza salto de frecuencia (FHSS) a 1.600 saltos por segundo (ranuras de 625 microsegundos) | [Bluetooth SIG — Bluetooth Core Specification / FHSS](https://www.bluetooth.com/learn-about-bluetooth/tech-overview/) · [NIST — Guide to Bluetooth Security (SP 800-121)](https://csrc.nist.gov/publications/detail/sp/800-121/rev-2/final) |
| El salto adaptativo de frecuencia (AFH) detecta canales con interferencia (como Wi-Fi) y los excluye temporalmente de la secuencia de saltos | [Bluetooth SIG — Adaptive Frequency Hopping](https://www.bluetooth.com/learn-about-bluetooth/tech-overview/) |

## Música y recursos externos

| Recurso | Fuente | Licencia |
|---|---|---|
| Narración (voz Santiago) | ElevenLabs, plan Starter *(pendiente de generar tras aprobación)* | Uso comercial incluido |
| Música única de los Shorts (`public/comun/musica/musica-shorts-v1.mp3`) | ElevenLabs Music, plan Starter (generada el 2026-12-08) | Uso comercial incluido |
| Ajo, autopista de canales, íconos Wi-Fi/microondas y ondas | Dibujados en código para el canal | Propios |

## Para YouTube y TikTok (borrador)

- **Título:** Por qué tu Bluetooth no se mezcla con nadie
- **Descripción:** Aunque el Bluetooth comparte la banda de 2,4 GHz con el Wi-Fi y el microondas, el Bluetooth clásico la divide en 79 canales y salta entre ellos 1.600 veces por segundo esquivando los carriles ocupados. ¿Cuántos aparatos Bluetooth tienes conectados ahora? Cuéntaselo a Ajo.
  Fuentes: Bluetooth SIG y NIST.

  #Ciencia #ComoFunciona #Bluetooth #Tecnologia #Curiosolote
- **Comentario:** ¿Cuántos aparatos Bluetooth tienes conectados ahora? Ajo lee todas las respuestas.
