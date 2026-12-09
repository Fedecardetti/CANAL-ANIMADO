# 010 · ¿Y si bajaras al fondo del océano? (Short) — Guion v1

- **Estado:** aprobado por el usuario el 2026-12-08 ("Sí, apruebo", a la pregunta de si le gustaba la música
  única de los Shorts y aprobaba los tres guiones para generar la narración). Solo lectura; una variante va
  en `v2`.
- **Fecha:** 2026-12-08
- **Formato:** Short vertical 1080×1920, 30 fps
- **Duración estimada:** 105 palabras. Santiago lee a ≈ 155 por minuto, así que el audio rondaría los
  41 s. Con las pausas entre escenas y la pregunta del final, el Short quedaría cerca de 46 s. La duración
  real sale del audio generado.
- **Narrador:** voz sintética Santiago, español neutro, tuteo (ver `canal/voz.md`).
- **Serie:** Shorts originales "¿Qué pasaría si…?" (como el 004 al 008). Idea pedida por el usuario el
  2026-12-08 (es la idea 3 de `canal/ideas-reels-largos-2026-12-07.md`).
- **Número:** 010, el siguiente libre después del 009. Composición `Ep010-Short-v1`; exportado
  `010-bajar-al-fondo-del-oceano-short-v1.mp4`.
- **Cuándo publicarlo:** a definir con el plan de 12 semanas (`canal/plan-publicacion-v1.md`).
- **Qué no dice:** no habla de accidentes de submarinos ni muestra a nadie aplastado (contenido apto para
  anunciantes). La presión se muestra con objetos: un vaso de espuma que se encoge y un auto de juguete sobre
  una uña. Ajo baja siempre dentro de la esfera.

## Idea en una frase

El fondo del océano está a casi 11 km: ahí cabría el Everest con dos kilómetros de agua encima. La luz del
Sol se acaba mucho antes, y el agua aprieta con más de mil veces la presión del aire: más de una tonelada
sobre cada centímetro cuadrado. Por eso las personas bajan dentro de una esfera de metal grueso… y aun así,
allá abajo hay vida.

## Público y gancho

- **Para quién:** cualquier persona; casi todos nos preguntamos alguna vez qué hay al fondo del mar.
- **Qué lo retiene:** el gancho pone al espectador dentro de un ascensor y le hace una pregunta concreta
  ("¿por qué nadie llega al fondo sin una esfera de metal?"). El Short la contesta con tres imágenes que se
  recuerdan: la luz que se apaga, el Everest bajo el agua y el auto sobre la uña.
- **Título, texto en pantalla y primera frase dicen tres cosas distintas** (regla de `canal/voz.md`):
  - **Título:** "¿Y si bajaras al fondo del océano?"
  - **Texto en pantalla en los primeros 2 s:** **PISO −10.935** (en el tablero del ascensor)
  - **Primera frase:** "Te subes a un ascensor que baja once kilómetros. ¿Por qué nadie llega al fondo sin
    una esfera de metal?"

### Los dos mejores ganchos (de siete probados en dos rondas)

`hookscore.py` no entiende español: se puntuó una traducción fiel al inglés, con las cifras en números.
Es una guía, no una predicción.

**A · ELEGIDO — 56/100, WORKABLE — fórmula "La pregunta"**

> Te subes a un ascensor que baja once kilómetros. ¿Por qué nadie llega al fondo sin una esfera de metal?

| Concreción | Le habla a "tú" | Qué está en juego | Intriga | Brevedad |
|---|---|---|---|---|
| 62 | 76 | 36 | 76 | 100 |

Pone al espectador en la escena y deja una pregunta que el Short contesta al final.

**B · 51/100 — sin fórmula reconocida**

> A los doscientos metros, la luz del Sol casi desaparece. Y te faltan diez kilómetros más.

Buena imagen, pero no deja una pregunta abierta. Queda como alternativa.

Descartados (38–51): "Este ascensor baja once kilómetros; si metieras el Everest, su cima seguiría bajo
el agua", "Allá abajo, cada centímetro de tu cuerpo carga más de una tonelada", "Al fondo del océano, el agua
te aprieta como un auto parado sobre tu uña" y "¿Qué te pasa al fondo?".

## Título (propuestas)

| Título | Caracteres | `title.py` con "PISO −10.935" |
|---|---|---|
| **¿Y si bajaras al fondo del océano?** (elegido: formato de la serie, entero en el celular) | 34 | 98/100 |
| ¿Y si bajaras 11 km al fondo del océano? | 40 | 100/100 (repite "once kilómetros" de la primera frase) |
| 11 km bajo el mar: 1.000 veces más presión | 42 | 98/100 |

## Concepto

**Ajo en el ascensor del fondo del mar.** Una cabina redonda de metal grueso con una ventanilla, colgada de
un cable, y un tablero de pisos que baja. A la izquierda, una regla de profundidad que acompaña toda la
bajada. Chiste de fondo: Ajo es un animal acuático… pero de lago; ni él baja sin esfera. El agua va del
Turquesa de arriba al negro, con puntitos que brillan (seres con luz propia) en la oscuridad.

## Guion por escenas

La narración está escrita como la lee la voz: números en palabras. Las cifras van en **En pantalla** y son
las mismas que dice la voz. Arriba, chico, el rótulo de la serie **¿QUÉ PASARÍA SI…?**. Subtítulos grandes
en el tercio inferior.

### Escena 1 · El ascensor · 0:00–0:08 (20 palabras)

> Te subes a un ascensor que baja once kilómetros. ¿Por qué nadie llega al fondo sin una esfera de metal?

- **En pantalla (desde el primer cuadro, a pantalla completa):** Ajo dentro de la cabina redonda, que ya
  baja por el agua Turquesa con burbujas que suben. Tablero de pisos con números que corren: texto grande
  **PISO −10.935**. Ajo lleva un vaso de espuma con una carita dibujada.
  - Con "once kilómetros": la regla de profundidad se estira hacia abajo y se pierde en la oscuridad.
  - Con "¿Por qué…?" Ajo golpea con un nudillo la pared gruesa de la esfera: "toc, toc".
- **Sonido:** "ding" de ascensor, burbujas, un zumbido grave del cable.

### Escena 2 · Se apaga el Sol · 0:08–0:22 (34 palabras)

> A los doscientos metros, la luz del Sol casi se acaba. A los mil, es noche cerrada. Y aún te falta tanto
> que ahí abajo cabría el Everest, con dos kilómetros de agua encima.

- **En pantalla:**
  - "A los doscientos metros…": la regla marca **200 m** y el agua pasa de Turquesa a Índigo.
  - "A los mil, es noche cerrada": **1.000 m**, todo negro salvo la luz de la cabina y unos puntitos que brillan.
  - "Cabría el Everest…": la cámara se aleja: el corte de la fosa con el Everest adentro (**8.849 m**) y, arriba
    de su cima, una franja de agua con **2 km**. La cabina es un puntito que sigue bajando al lado.
- **Sonido:** la música se vuelve más grave y oscura.

### Escena 3 · La presión · 0:22–0:41 (51 palabras)

> Cada diez metros, el agua suma tanta presión como todo el aire que tienes encima. Al fondo, son más de mil
> veces eso: más de una tonelada sobre cada centímetro cuadrado, como un auto parado sobre tu uña. Por eso, la
> esfera de metal. Y aun así, allá abajo hay vida.

- **En pantalla:**
  - "Cada diez metros…": un manómetro que da un salto cada 10 m: **+1 atmósfera**.
  - "Más de mil veces eso": el manómetro llega a **× 1.000**. Afuera de la ventanilla, el vaso de espuma de Ajo
    (que viajó atado afuera) se encoge hasta quedar del tamaño de un dedal, con la carita arrugada.
  - "Como un auto parado sobre tu uña": un dedo enorme con un auto chico apoyado justo sobre la uña: **> 1 t
    por cm²**.
  - "Por eso, la esfera de metal": corte de la cabina que muestra el grosor de la pared (**13 cm de acero**,
    como el Trieste de 1960). Ajo, adentro, tranquilo.
  - "Y aun así, allá abajo hay vida": la cabina toca el fondo, se encienden las luces y aparece un enjambre de
    animalitos parecidos a camarones (anfípodos) alrededor. Ajo los saluda con la mano.
- **Sonido:** crujido grave del vaso que se encoge; un "toc" suave cuando la cabina toca el fondo.

### Cierre · 0:41–0:46 (sin narración)

- **En pantalla:** la pregunta del final: **¿Hasta qué profundidad bajarías tú?** y debajo "Cuéntaselo a Ajo en
  los comentarios". El tablero vuelve a correr y la cabina vuelve a la posición del principio, en el agua
  Turquesa. El último cuadro es igual al primero, para que el loop empalme.
- **Comentario fijado (a mano en Studio):** la misma pregunta.

## Cuentas del Short

| Paso | Cuenta | Resultado |
|---|---|---|
| Profundidad | Challenger Deep, fosa de las Marianas | 10.935 m ("once kilómetros"; en pantalla **−10.935**) |
| Everest adentro | 10.935 m − 8.849 m | 2.086 m de agua sobre la cima ("dos kilómetros") |
| Presión | 1 atmósfera cada 10,06 m: 10.935 ÷ 10,06 ≈ 1.087 atmósferas de agua, más 1 del aire | ≈ 1.088 atmósferas ("más de mil veces"); medida: 1.086 bar ≈ 1.071 atmósferas (el agua de abajo es un poco más densa) |
| Peso sobre 1 cm² | 1.071 atmósferas × 1,033 kg por cm² | ≈ 1.100 kg ("más de una tonelada sobre cada centímetro cuadrado") |
| Comparación | un auto chico pesa alrededor de una tonelada; una uña mide más o menos 1 cm² | "como un auto parado sobre tu uña" |

## Fuentes de los datos

Todo consultado el 2026-12-08.

| Dato | Fuente |
|------|--------|
| El Challenger Deep, en la fosa de las Marianas, tiene unos 10.935 m de profundidad | [NOAA, How deep is the ocean?](https://oceanservice.noaa.gov/facts/oceandepth.html) (cita el estudio de 2021 en *Deep-Sea Research I*) |
| La presión sube una atmósfera cada 10,06 m (33 pies) de profundidad | [NOAA, How does pressure change with ocean depth?](https://oceanservice.noaa.gov/facts/pressure.html) |
| En el fondo, la presión es de unos 1.086 bar, más de mil veces la del nivel del mar | [Wikipedia, Challenger Deep](https://en.wikipedia.org/wiki/Challenger_Deep) (coincide con la regla de la NOAA) |
| La luz del Sol se puede detectar hasta unos 1.000 m, pero casi no hay luz útil por debajo de 200 m | [NOAA, How far does light travel in the ocean?](https://oceanservice.noaa.gov/facts/light_travel.html) |
| El Everest mide 8.848,86 m (medición conjunta de China y Nepal, 2020) | [NPR, 8 de diciembre de 2020](https://www.npr.org/2020/12/08/944152693/everest-gets-a-growth-spurt-as-china-nepal-revise-official-elevation-upward) |
| Los vasos de espuma se encogen en las inmersiones profundas porque la presión les saca el aire | [NOAA Ocean Exploration, Using Shrunken Styrofoam Cups for Outreach](https://oceanexplorer.noaa.gov/expedition-feature/24pr-usvi-biotech-features-styrofoam-cups/) |
| El Trieste bajó al Challenger Deep el 23 de enero de 1960 con Piccard y Walsh, dentro de una esfera de acero de paredes de 127 mm | [Wikipedia, Trieste (bathyscaphe)](https://en.wikipedia.org/wiki/Trieste_(bathyscaphe)) · [U.S. Navy, H-Gram 041-6](https://history.navy.mil/about-us/leadership/director/directors-corner/h-grams/h-gram-041/h-041-6.html) |
| En el fondo del Challenger Deep viven anfípodos (*Hirondellea gigas*), crustáceos parientes de los camarones, capturados a 10.897 m | [PLoS One, 2019 (PMC6449124)](https://pmc.ncbi.nlm.nih.gov/articles/PMC6449124) · [National Geographic, 2012](https://www.nationalgeographic.com/news/2012/8/120828-amphipods-oceans-mariana-trench-wood-science-animals/) |

## Música y efectos

- **Música (decidida el 2026-12-08, pedido del usuario: "una sola instrumental para todos los shorts"):** la
  base única de los Shorts, `public/comun/musica/musica-shorts-v1.mp3` (60 s, original, solo instrumental
  garantizado: marimba, pizzicato, pads cálidos y percusión suave, 100 BPM, energía pareja). Se usa con
  `MusicaShort` desde el segundo que mejor quede (`desdeSegundos`). Tiene 1 dB más de nivel propio que la música
  v1 del 008, así que el volumen de partida es **≈ 0,18**; se ajusta escuchándolo con la voz. Pedido en
  `public/comun/musica/pedido-shorts-v1.json`.
- **Efectos:** "ding" de ascensor, burbujas, "toc, toc" en la esfera, crujido del vaso y el "toc" del fondo,
  con la skill `sound-effects` y anotados abajo. Nada de `remotion.media`.

## Recursos externos y licencias

| Recurso | Fuente | Licencia |
|---------|--------|----------|
| Narración (voz Santiago) | ElevenLabs, plan Starter | Uso comercial incluido en el plan |
| Música única de los Shorts (60 s, original, solo instrumental) | ElevenLabs Music, plan Starter, generada el 2026-12-08 con `herramientas/musica.mjs muestra` (750 créditos) | Uso comercial incluido en el plan |
| Ajo, cabina, fosa, Everest, vaso, auto y anfípodos | Dibujados en código para el canal | Propios |

## Para YouTube (borrador)

- **Título:** ¿Y si bajaras al fondo del océano?
- **Descripción:** El punto más hondo del océano, el Challenger Deep, está a unos 10.935 metros: ahí cabría el
  Everest y todavía le quedarían dos kilómetros de agua encima. La luz del Sol casi se acaba a los 200 metros,
  y la presión sube una atmósfera cada 10 metros: al fondo es más de mil veces la del aire, más de una
  tonelada sobre cada centímetro cuadrado. Por eso las personas bajan dentro de una esfera de metal grueso.
  Y aun así, allá abajo viven unos crustáceos parecidos a camarones. Animación original con Ajo.

  ¿Hasta qué profundidad bajarías tú? Cuéntaselo a Ajo en los comentarios: tú preguntas, Ajo investiga.

  Fuentes: NOAA (oceanservice.noaa.gov) · NOAA Ocean Exploration · medición del Everest de China y Nepal (2020).

  #Océano #Ciencia #Shorts #Curiosolote
