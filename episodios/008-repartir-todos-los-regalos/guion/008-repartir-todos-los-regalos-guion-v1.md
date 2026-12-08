# 008 · ¿Y si repartieras tú todos los regalos de Navidad? (Short navideño) — Guion v1

- **Estado:** aprobado por el usuario el 2026-12-07, junto con la música navideña nueva ("Navideña nueva", en
  respuesta a "¿Apruebas el guion y genero la narración con música navideña nueva…?"). Solo lectura; una variante va
  en `v2`.
- **Fecha:** 2026-12-07
- **Formato:** Short vertical 1080×1920, 30 fps
- **Duración estimada:** 98 palabras. Santiago lee a ≈ 155 por minuto, así que el audio rondaría los
  38 s. Con las pausas entre escenas y la pregunta del final, el Short quedaría cerca de 42 s. La
  duración real sale del audio generado.
- **Narrador:** voz sintética Santiago, español neutro, tuteo (ver `canal/voz.md`).
- **Serie:** Shorts originales "¿Qué pasaría si…?" (como el 004 al 007), en versión navideña. **Ajo lleva
  gorrito de Navidad** en todo el Short: pieza nueva `GorroNavidad` en `src/comun/objetos/Accesorios.tsx`
  (lámina en `canal/personaje/ajo-navidad-hoja-v1.png`).
- **Número:** 008, el siguiente libre. El plan de 12 semanas tenía el 008 al 016 como números
  provisorios de los videos largos; esos temas toman el número siguiente libre cuando los elijas.
  Composición `Ep008-Short-v1`; exportado `008-repartir-todos-los-regalos-short-v1.mp4`.
- **Cuándo publicarlo:** antes de Nochebuena. Propuesta: **miércoles 23 de diciembre**. El resto del plan
  no cambia.
- **Qué no dice:** no nombra a ningún personaje navideño y no dice quién reparte los regalos de verdad.
  El reto es del espectador ("los repartes tú"). Así no le arruina nada a ningún chico que lo vea. Ajo
  no se lastima: brilla y pierde el gorrito.

## Idea en una frase

Si esta Navidad tuvieras que repartir tú un regalo a cada niño del mundo, te tocarían casi diez mil casas
por segundo: irías a casi 1.000 km/s, cinco veces más rápido que la nave más veloz de la historia, y el
aire te haría brillar como una estrella fugaz.

## Público y gancho

- **Para quién:** cualquier persona que pasa por el feed de Shorts en diciembre. No hace falta saber física.
- **Qué lo retiene:** el gancho le pone un reto con dos cifras y una pregunta ("¿Llegas?"). El Short
  hace la cuenta delante de él, y cada número trae una imagen. El remate es una imagen que se recuerda:
  Ajo como estrella fugaz, perdiendo el gorrito.
- **Título, texto en pantalla y primera frase dicen tres cosas distintas** (regla de `canal/voz.md`):
  - **Título:** "Entregar todos los regalos de Navidad a 970 km/s"
  - **Texto en pantalla en los primeros 2 s:** **Hoy repartes tú**
  - **Primera frase:** "Tienes treinta y tres horas y más de mil cien millones de casas. ¿Llegas?"

### Los dos mejores ganchos (de cinco probados)

`hookscore.py` no entiende español: se puntuó una traducción fiel al inglés, con las cifras en números.
Es una guía, no una predicción.

**A · ELEGIDO — 57/100, WORKABLE — fórmula "La pregunta"**

> Tienes treinta y tres horas y más de mil cien millones de casas. ¿Llegas?

| Concreción | Le habla a "tú" | Qué está en juego | Intriga | Brevedad |
|---|---|---|---|---|
| 84 | 96 | 36 | 42 | 100 |

Dos cifras y un reto personal. No explica nada: el Short entero responde de dónde salen los números y si
llegas.

**B · 55/100, WORKABLE — fórmula "El superlativo"**

> ¿Y si esta Navidad te tocara repartir a ti todos los regalos del mundo? Irías cinco veces más rápido
> que la nave más veloz.

Buena, pero la primera frase es casi el título. Queda como alternativa si cambiamos el título.

Descartados (41–52): "Casi diez mil casas por segundo…", "Para repartir todos los regalos en una noche tendrías
que ir a mil kilómetros por segundo" y "Esta Navidad repartes tú y terminas brillando como una estrella fugaz".

## Título (propuestas)

Los Shorts no llevan portada aparte: en la app se elige un fotograma (el del gancho, con el texto en pantalla).

| Título | Caracteres | `title.py` con "Hoy repartes tú" |
|---|---|---|
| **Entregar todos los regalos de Navidad a 970 km/s** (elegido) | 48 | 98/100 |
| Navidad a 970 km/s: la cuenta de los regalos | 44 | 98/100 |
| ¿A qué velocidad irías para entregar todos los regalos? | 55 | 84/100 (sin cifra) |

## Concepto

Hay dos formas de contarlo; recomiendo la A.

- **A · Ajo repartidor (recomendado).** Ajo, con gorrito y una bolsa de regalos, hace el reto delante del
  espectador. Cada número es algo que le pasa: la lista de casas no se termina, la noche avanza sobre
  la Tierra, Ajo le gana una carrera a la sonda y termina como estrella fugaz. Sin sonido igual se entiende
  qué pasa.
- **B · Pura infografía.** Contadores, barras y el globo, sin Ajo actuando. Es más rápido de armar, pero
  se parece a cualquier video de cuentas y desperdicia el gorrito.

## Guion por escenas

La narración está escrita como la lee la voz: números en palabras. Las cifras van en **En pantalla** y son
las mismas que dice la voz. Arriba, chico, el rótulo de la serie **¿QUÉ PASARÍA SI…?**. Subtítulos grandes
en el tercio inferior. Noche de diciembre **sin nieve**: en media Latinoamérica la Navidad es en verano.
Un pueblo de casitas con luces de colores, cielo con estrellas.

### Escena 1 · El reto · 0:00–0:08 (21 palabras)

> Tienes treinta y tres horas y más de mil cien millones de casas. ¿Llegas? Esta Navidad, los regalos los
> repartes tú.

- **En pantalla (desde el primer cuadro, a pantalla completa):** techos de un pueblo de noche abajo, Ajo
  grande en el medio con su gorrito y una bolsa de regalos llena hasta reventar. Texto grande: **Hoy
  repartes tú**.
  - Con "treinta y tres horas" aparece un reloj en **33:00:00** que empieza a bajar.
  - Con "mil cien millones de casas" aparece un contador: **1.150.000.000 casas**.
  - Con "¿Llegas?" Ajo pasa a sorprendido y a la bolsa se le escapa un regalo.
  - Con "repartes tú", Ajo le acerca la bolsa a la cámara: el reto es del espectador.
- **Sonido:** música navideña tranquila desde el primer cuadro; un tic de reloj suave.

### Escena 2 · La cuenta · 0:08–0:22 (36 palabras)

> Un regalo por niño: unos dos mil trescientos millones de niños, dos por casa. La noche avanza huso por
> huso y te da unas treinta y tres horas. Te tocan casi diez mil casas por segundo.

- **En pantalla:**
  - "Un regalo por niño…": Ajo desenrolla su lista de direcciones. La lista cae, sale por abajo de la
    pantalla y no se termina. Contador: **2.300 millones de niños**; con "dos por casa" se divide:
    **÷ 2 = 1.150 millones de casas**.
  - "La noche avanza huso por huso…": la Tierra vista desde arriba del polo norte, con la sombra de la
    noche que gira sobre ella. Se marcan el primer lugar y el último: **Kiribati (UTC+14)** y **Samoa
    Americana (UTC−11)**. Una barra se llena: **25 h de husos + 8 h de noche = 33 h**.
  - "Te tocan casi diez mil casas por segundo": una cuadrícula de 100 × 100 casitas se enciende entera en
    un segundo, y otra vez, y otra. Texto: **≈ 9.700 casas cada segundo**.
- **Sonido:** cascabeles que se aceleran con la cuadrícula.

### Escena 3 · Estrella fugaz · 0:22–0:38 (41 palabras)

> Con cien metros entre casa y casa, irías a casi mil kilómetros por segundo. Cinco veces más rápido que la
> sonda Parker, la nave más veloz de la historia. El aire te haría brillar como una estrella fugaz… y adiós
> gorrito.

- **En pantalla:**
  - "Con cien metros…": dos casitas con una regla entre ellas, **100 m**. Ajo cruza de una a otra y se
    vuelve una raya. El velocímetro sube hasta **≈ 970 km/s**.
  - "Cinco veces más rápido…": dos carriles. En uno, la sonda Parker (dibujo simple y reconocible: escudo
    blanco redondo adelante, cuerpo oscuro y dos paneles), con **Sonda Parker · 192 km/s · récord del 24 de
    diciembre de 2024**. En el otro, Ajo la pasa. Barras: Parker **× 1**, Ajo **× 5**.
  - "El aire te haría brillar…": Ajo cruza el cielo del pueblo, encendido de ámbar a blanco, con una estela
    larga como la de un meteoro.
  - "…y adiós gorrito": el gorrito sale volando hacia atrás, dando vueltas, y baja despacio mientras Ajo se
    pierde de vista.
- **Sonido:** un silbido que sube con la velocidad; al final, un "fiuu" corto cuando se va el gorrito.

### Cierre · 0:38–0:42 (sin narración)

- **En pantalla:** la pregunta del final, como en el 004–007: **¿Quién trae los regalos en tu casa?** y
  debajo "Cuéntaselo a Ajo en los comentarios". El gorrito termina de bajar y cae justo sobre la cabeza de
  Ajo, que vuelve a la pose del principio. El último cuadro es igual al primero, para que el loop empalme.
- **Por qué esta pregunta:** cada país y cada familia tiene su respuesta (Niño Dios, Reyes Magos, Papá Noel,
  Viejito Pascuero…). Invita a comentar sin decir quién los trae.
- **Comentario fijado (a mano en Studio):** la misma pregunta.

## Cuentas del Short

Es un experimento imaginario. Las suposiciones se dicen en la narración ("un regalo por niño", "dos por
casa", "cien metros entre casa y casa") y se anotan acá.

| Paso | Cuenta | Resultado |
|---|---|---|
| Casas | 2.300 millones de niños ÷ 2 por casa | 1.150 millones de casas ("más de mil cien millones") |
| Tiempo | 25 h desde la medianoche de UTC+14 hasta la de UTC−11, más 8 h de noche en cada lugar (de 22 a 6) | 33 h = 118.800 s |
| Ritmo | 1.150.000.000 ÷ 118.800 s | ≈ 9.680 casas por segundo ("casi diez mil") |
| Velocidad | 9.680 casas/s × 100 m | ≈ 968 km/s ≈ 3,5 millones de km/h ("casi mil", **≈ 970 km/s** en pantalla) |
| Frente a la sonda Parker | 968 ÷ 192,2 km/s | ≈ 5,0 ("cinco veces") |
| Frente al meteoro más rápido | 968 ÷ 72 km/s | ≈ 13 veces |

## Fuentes de los datos

Todo consultado el 2026-12-07.

| Dato | Fuente |
|------|--------|
| En el mundo hay unos 2.300 millones de niños (menores de 18) | [UNICEF, The State of the World's Children 2024](https://www.unicef.org/reports/state-of-worlds-children/2024): "about 2.3 billion", igual que hoy |
| El primer lugar habitado que llega a una fecha nueva está en UTC+14 (Kiribati, islas de la Línea) y el último en UTC−11 (Samoa Americana); entre los dos pasan 25 horas | [National Geographic, mapa del Año Nuevo](https://www.nationalgeographic.com/culture/article/new-year-map-first-last-countries-international-date-line) · [Wikipedia, UTC+14](https://en.wikipedia.org/wiki/UTC%2B14:00) |
| La sonda Parker es la nave más rápida de la historia: 192,22 km/s (692.000 km/h), alcanzados el 24 de diciembre de 2024 a las 11:53 UTC | [Guinness World Records, Fastest spacecraft speed](https://www.guinnessworldrecords.com/world-records/66135-fastest-spacecraft-speed) · [NASA, blog de la Parker (igualó el récord en 2025)](https://science.nasa.gov/blogs/parker-solar-probe/2025/12/18/nasas-parker-solar-probe-completes-26th-closest-approach-to-sun/) |
| Los meteoros entran a la atmósfera a entre 11 y 72 km/s, y brillan porque el choque con el aire los calienta | [Britannica, Meteor and meteoroid](https://www.britannica.com/science/meteor) |
| A casi 1.000 km/s, trece veces más rápido que el meteoro más rápido, el aire te calentaría igual o más: "brillarías como una estrella fugaz" | Deducción del dato anterior; el Short lo presenta como experimento imaginario |

## Música y efectos (decidir antes de armar la animación)

- **Música, recomendado:** una base navideña original de ≈ 45 s generada con `herramientas/musica.mjs`
  (instrumental, cascabeles y celesta suaves, sin melodías conocidas). **Gasta créditos:** ≈ 12,5 por
  segundo, unos 560. La alternativa gratis es la música del 001, como en el 004–007.
- **Efectos:** tic de reloj, cascabeles, silbido de velocidad y "fiuu" del gorrito, con la skill
  `sound-effects` (gasta pocos créditos) y anotados abajo. Nada de `remotion.media`.

## Recursos externos y licencias

| Recurso | Fuente | Licencia |
|---------|--------|----------|
| Narración (voz Santiago) | ElevenLabs, plan Starter | Uso comercial incluido en el plan |
| Gorrito de Navidad, Ajo, casas, Tierra y sonda | Dibujados en código para el canal | Propios |

## Para YouTube (borrador)

- **Título:** Entregar todos los regalos de Navidad a 970 km/s
- **Descripción:** Si esta Navidad repartieras tú un regalo a cada niño del mundo (unos 2.300 millones,
  dos por casa), tendrías unas 33 horas de noche gracias a los husos horarios: casi 10.000 casas por
  segundo. Con 100 metros entre casa y casa, irías a unos 970 km/s, cinco veces más rápido que la sonda
  Parker, la nave más veloz de la historia, que batió su récord justo un 24 de diciembre. Animación
  original con Ajo.

  ¿Quién trae los regalos en tu casa? Cuéntaselo a Ajo en los comentarios: tú preguntas, Ajo investiga.

  #Navidad #Ciencia #Shorts #Curiosolote
