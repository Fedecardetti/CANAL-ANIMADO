# 013 · Por qué tu pantalla ignora un guante (Short) — Guion v1

- **Estado:** aprobado por el usuario el 2026-12-09 ("me gustaron... y genera la narracion con santiago"). Solo lectura; una variante va en `v2`.
- **Fecha:** 2026-12-09
- **Formato:** Short vertical 1080×1920, 30 fps
- **Duración estimada:** 89 palabras. Santiago lee a ≈ 155 por minuto (≈ 34–35 s de voz). Con pausas y el cierre,
  el Short ronda los **38–39 s**. La duración real saldrá del audio cuando se genere.
- **Narrador:** voz sintética Santiago, español neutro, tuteo (ver `canal/voz.md`).
- **Serie:** **POR DENTRO** (ingeniería cotidiana con Ajo y su lupa).
- **Número:** 013. Composición `Ep013-Short-v1`; futuro exportado `013-como-funciona-pantalla-tactil-short-v1.mp4`.

## Idea en una frase

Tu pantalla táctil no siente presión: tiene una rejilla invisible cargada de electricidad (óxido de indio y estaño) que
detecta cómo tu dedo conductor altera ese campo eléctrico; por eso un guante aislante no funciona, pero una salchicha
húmeda sí.

## Público y gancho

- **Para quién:** cualquiera que esté sosteniendo un celular ahora mismo (100 % del público de Shorts).
- **Regla de los 3 textos distintos (`canal/voz.md`):**
  - **Título:** "Por qué tu pantalla ignora un guante"
  - **Texto en pantalla (0–2 s):** **REJILLA INVISIBLE**
  - **Primera frase:** "El dedo con el que tocas esta pantalla te convierte en parte de un circuito eléctrico. ¿Por qué un guante no?"

## Guion por escenas

La narración está escrita como la lee la voz (números en palabras). Arriba, el rótulo de la serie **POR DENTRO**;
subtítulos palabra por palabra en el tercio inferior. Fondo Noche `#0b0d17` con brillo Turquesa y Ámbar.

### Escena 1 · Circuito eléctrico · 0:00–0:08 (20 palabras)

> El dedo con el que tocas esta pantalla te convierte en parte de un circuito eléctrico. ¿Por qué un guante no?

- **En pantalla (desde el cuadro 0):** celular en primer plano visto desde arriba/frente con brillo eléctrico suave;
  un dedo baja, toca el cristal y enciende chispas ordenadas sobre el punto de contacto. Texto grande arriba:
  **REJILLA INVISIBLE**. Ajo asoma con su lupa mirando el punto tocado.

### Escena 2 · Óxido de indio y estaño · 0:08–0:19 (29 palabras)

> Bajo el vidrio hay una rejilla transparente de óxido de indio y estaño, cargada de electricidad. Como tu cuerpo tiene agua y sales, conduce carga y altera ese campo.

- **En pantalla:**
  - "Bajo el vidrio": el cristal se vuelve translúcido y revela una malla fina de filas y columnas brillantes con el
    rótulo **ITO · transparente y conductor**.
  - "Tu cuerpo tiene agua y sales": gotitas e iones (`+` / `−`) fluyen hacia el dedo y curvan las líneas del campo
    eléctrico alrededor del toque.

### Escena 3 · Coordenadas y la salchicha · 0:19–0:30 (26 palabras)

> El chip mide en milésimas de segundo dónde cambió la carga y ubica tu dedo. Un guante aísla esa electricidad; una salchicha húmeda, en cambio, sí funciona.

- **En pantalla:**
  - "Dónde cambió la carga": se ilumina una fila y una columna en Ámbar con la coordenada **(X, Y)** y un pulso rápido
    (`~1 ms`).
  - "Un guante aísla": entra un guante de lana tocando la pantalla → el campo no cambia → sello Coral **NO CONDUCE**.
  - "Una salchicha húmeda": entra una salchicha simpática tocando el cristal → ¡se enciende el punto en Turquesa! Ajo
    abre los ojos sorprendido.

### Escena 4 · Cierre + suscripción · 0:30–0:35 (14 palabras)

> Suscríbete para que Ajo abra por dentro las cosas que usas todos los días.

- **En pantalla:** Ajo saluda feliz junto a la rejilla que se suaviza; aparece la tarjeta de cierre con el botón
  **SUSCRÍBETE · @Curiosolote** y la pregunta **"¿Alguna vez intentaste usar el celular con guantes?"**.

### Cierre · 0:35–0:39 (sin narración)

- **En pantalla:** se mantiene la tarjeta de cierre y se desvanece justo antes del último cuadro para volver
  exactamente al cuadro 0 (bucle limpio).

## Fuentes de los datos

Consultado el 2026-12-09.

| Dato | Fuente |
|---|---|
| Las pantallas táctiles capacitivas proyectadas usan una capa transparente y conductora de óxido de indio y estaño (ITO) grabada en rejilla de filas y columnas | [Indium Corporation — Indium Tin Oxide (ITO)](https://www.indium.com/products/compounds/ito/) · [Texas A&M Engineering — How Capacitive Touchscreens Work](https://engineering.tamu.edu/) |
| El cuerpo humano conduce carga por el agua con iones disueltos y altera el campo electrostático (capacitancia mutua) en la intersección tocada; un controlador escanea esas variaciones en milésimas de segundo | [Britannica — Touch screen (capacitive)](https://www.britannica.com/technology/touch-screen) · [HowStuffWorks — How Touch Screens Work](https://computer.howstuffworks.com/question716.htm) |
| Los guantes comunes de tela o lana son aislantes y bloquean el acoplamiento eléctrico; materiales conductores húmedos (como una salchicha con agua y sales) sí alteran el campo | [BBC News — South Koreans use sausages to operate iPhones in the cold (2010)](http://news.bbc.co.uk/2/hi/technology/8511622.stm) |

## Música y recursos externos

| Recurso | Fuente | Licencia |
|---|---|---|
| Narración (voz Santiago) | ElevenLabs, plan Starter *(pendiente de generar tras aprobación)* | Uso comercial incluido |
| Música única de los Shorts (`public/comun/musica/musica-shorts-v1.mp3`) | ElevenLabs Music, plan Starter (generada el 2026-12-08) | Uso comercial incluido |
| Ajo, celular, rejilla ITO, guante y salchicha | Dibujados en código para el canal | Propios |

## Para YouTube y TikTok (borrador)

- **Título:** Por qué tu pantalla ignora un guante
- **Descripción:** Tu pantalla táctil no siente la presión de tu dedo: usa una rejilla invisible de óxido de indio y estaño cargada de electricidad. Tu piel altera ese campo; un guante de tela lo bloquea, pero una salchicha húmeda sí funciona. ¿Alguna vez intentaste usar el celular con guantes? Cuéntaselo a Ajo.
  Fuentes: Britannica y BBC News.

  #Ciencia #ComoFunciona #Tecnologia #Fisica #Curiosolote
- **Comentario:** ¿Alguna vez intentaste usar el celular con guantes? Ajo lee todas las respuestas.
