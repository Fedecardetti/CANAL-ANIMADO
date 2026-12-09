# 009 · ¿Y si aterrizaras en Saturno? (Short) — Guion v1

- **Estado:** aprobado por el usuario el 2026-12-08 ("Sí, apruebo", a la pregunta de si le gustaba la música
  única de los Shorts y aprobaba los tres guiones para generar la narración). Solo lectura; una variante va
  en `v2`.
- **Fecha:** 2026-12-08
- **Formato:** Short vertical 1080×1920, 30 fps
- **Duración estimada:** 115 palabras. Santiago lee a ≈ 155 por minuto, así que el audio rondaría los
  45 s. Con las pausas entre escenas y la pregunta del final, el Short quedaría cerca de 50 s. La duración
  real sale del audio generado.
- **Cambios del 2026-12-08 (pedidos por el usuario):** se agregó la lluvia de diamantes como hipótesis
  (escena 4) y la música es la base única de los Shorts (`public/comun/musica/musica-shorts-v1.mp3`). Para que
  no se alargue de más, la escena 2 se acortó un poco y la pregunta del final pasó a ser sobre los diamantes.
- **Narrador:** voz sintética Santiago, español neutro, tuteo (ver `canal/voz.md`).
- **Serie:** Shorts originales "¿Qué pasaría si…?" (como el 004 al 008). Idea pedida por el usuario el
  2026-12-08 (es la idea 1 de `canal/ideas-reels-largos-2026-12-07.md`).
- **Número:** 009, el siguiente libre. Los videos largos del plan de 12 semanas toman el número siguiente
  libre cuando se elijan. Composición `Ep009-Short-v1`; exportado `009-aterrizar-en-saturno-short-v1.mp4`.
- **Cuándo publicarlo:** a definir con el plan de 12 semanas (`canal/plan-publicacion-v1.md`).
- **Qué no dice:** no promete que se pueda llegar al centro, y la lluvia de diamantes se presenta como lo que
  es: una hipótesis que todavía se discute ("algunos científicos creen"; en pantalla, **HIPÓTESIS**). Ajo no
  se lastima: cuando la nave cruje, da la vuelta y sube.

## Idea en una frase

Saturno tiene la masa de 95 Tierras pero no tiene suelo: es casi todo hidrógeno y helio, cada vez más
espeso y caliente hacia adentro, hasta aplastar y derretir cualquier nave. Arriba de las nubes pesarías casi
lo mismo que en la Tierra. Y algunos científicos creen que, muy adentro, llueven diamantes.

## Público y gancho

- **Para quién:** cualquier persona que alguna vez vio una foto de Saturno. No hace falta saber física.
- **Qué lo retiene:** el gancho deja una pregunta abierta ("¿por qué?") con una contradicción: un planeta
  enorme sin un metro donde pararse. El Short la contesta, suma un dato que nadie espera (pesarías casi lo
  mismo) y cierra con la imagen más fuerte: diamantes que caen como lluvia, presentados como hipótesis. La
  pregunta del final ("¿crees que…?") invita a opinar en los comentarios.
- **Título, texto en pantalla y primera frase dicen tres cosas distintas** (regla de `canal/voz.md`):
  - **Título:** "¿Y si aterrizaras en Saturno?"
  - **Texto en pantalla en los primeros 2 s:** **SIN SUELO**
  - **Primera frase:** "Debajo de tu nave hay un planeta con la masa de noventa y cinco Tierras… y ni un
    metro donde aterrizar. ¿Por qué?"

### Los dos mejores ganchos (de ocho probados en dos rondas)

`hookscore.py` no entiende español: se puntuó una traducción fiel al inglés, con las cifras en números.
Es una guía, no una predicción.

**A · ELEGIDO — 58/100, WORKABLE — fórmula "La pregunta"**

> Debajo de tu nave hay un planeta con la masa de noventa y cinco Tierras… y ni un metro donde aterrizar.
> ¿Por qué?

| Concreción | Le habla a "tú" | Qué está en juego | Intriga | Brevedad |
|---|---|---|---|---|
| 90 | 76 | 36 | 59 | 100 |

Una cifra grande, una contradicción y una pregunta que el Short contesta.

**B · 58/100, WORKABLE — fórmula "La pregunta"**

> Saturno pesa noventa y cinco veces más que la Tierra. ¿Por qué nunca podrías aterrizar ahí?

Igual de fuerte, pero repite el título ("aterrizar en Saturno"). Queda como alternativa si cambiamos el
título.

Descartados (40–48): "Bajas el tren de aterrizaje, miras abajo… y no hay suelo", "Podrías caer miles
de kilómetros en Saturno y nunca tocar el piso", "En Saturno pesarías casi lo mismo que aquí; el problema es
dónde pararte" y "Tu nave llega a Saturno y el radar dice: suelo, ninguno".

## Título (propuestas)

Los Shorts no llevan portada aparte: en la app se elige un fotograma (el del gancho, con el texto en pantalla).

| Título | Caracteres | `title.py` con "SIN SUELO" |
|---|---|---|
| **¿Y si aterrizaras en Saturno?** (elegido: es el formato de la serie y "Saturno" se ve entero en el celular) | 29 | 98/100 |
| ¿Dónde aterrizas en un planeta de 95 Tierras? | 45 | 100/100 (pero el celular corta antes de "95 Tierras" y no dice "Saturno") |

## Concepto

**Ajo piloto.** Ajo baja en una nave chica y redonda con tres patas de aterrizaje y busca dónde posarse.
Cada dato es algo que le pasa a la nave: el radar no encuentra suelo, el viento la sacude, los indicadores
suben, la nave cruje y Ajo vuelve a subir. Sin sonido igual se entiende qué pasa. Saturno ya existe en
`src/comun/espacio/Planeta.tsx` (lo usa el 003); hace falta dibujar las bandas de nubes de cerca y el corte
del planeta.

## Guion por escenas

La narración está escrita como la lee la voz: números en palabras. Las cifras que dice la voz aparecen en
pantalla; el viento (**1.800 km/h**) y el **≈ 91 %** van solo en pantalla, como dato extra. Arriba, chico, el rótulo de la serie **¿QUÉ PASARÍA SI…?**. Subtítulos grandes
en el tercio inferior. Fondo: el espacio de noche del canal y, abajo, las nubes de Saturno en franjas Crema,
Ámbar y ocre.

### Escena 1 · Sin suelo · 0:00–0:08 (23 palabras)

> Debajo de tu nave hay un planeta con la masa de noventa y cinco Tierras… y ni un metro donde aterrizar.
> ¿Por qué?

- **En pantalla (desde el primer cuadro, a pantalla completa):** la nave de Ajo flota sobre un mar de nubes
  en franjas; los anillos cruzan el cielo detrás. Las patas de aterrizaje bajan. Texto grande: **SIN SUELO**.
  - Con "noventa y cinco Tierras": una balanza en una esquina, con Saturno de un lado y **95** Tierras chiquitas
    del otro, que quedan parejas.
  - Con "ni un metro donde aterrizar": la pantalla del radar de la nave dice **SUELO: —** y parpadea.
  - Con "¿Por qué?" Ajo mira por la ventanilla, desconcertado.
- **Sonido:** zumbido suave de la nave y un "bip" de radar.

### Escena 2 · Todo es gas · 0:08–0:22 (34 palabras)

> Saturno es casi todo hidrógeno y helio. No tiene superficie: bajo las nubes hay más gas, cada vez más
> espeso y caliente, hasta volverse líquido. Una nave se aplastaría, se derretiría y se evaporaría.

- **En pantalla:**
  - "Casi todo hidrógeno y helio": dos burbujas con **H** y **He** que llenan la pantalla.
  - "Bajo las nubes hay más gas…": la nave baja y las nubes pasan hacia arriba. Flechas de viento cruzan de lado a
    lado con **1.800 km/h** y sacuden la nave.
  - "Cada vez más espeso y caliente…": a un costado, dos indicadores que suben: **presión** y **temperatura**.
    El fondo pasa de Ámbar a un marrón cada vez más oscuro.
  - "Hasta volverse líquido": corte de Saturno como un pastel, con sus capas rotuladas: **nubes · hidrógeno
    gaseoso · hidrógeno líquido · hidrógeno metálico · núcleo de roca y metal**. Un punto marca dónde está la
    nave: apenas en la cáscara.
  - "Se aplastaría, se derretiría y se evaporaría": la nave cruje (se abolla un poco, se enciende una luz
    Coral) y Ajo tira de la palanca: la nave da la vuelta y sube. Ajo no se lastima.
- **Sonido:** viento fuerte que crece; un crujido metálico corto.

### Escena 3 · Lo raro · 0:22–0:34 (31 palabras)

> Lo raro: arriba de las nubes pesarías casi lo mismo que en la Tierra, porque su centro queda nueve veces
> más lejos. Lo que le falta no es gravedad. Es suelo.

- **En pantalla:**
  - "Pesarías casi lo mismo…": Ajo, de nuevo arriba de las nubes, se para sobre una balanza de baño dentro de
    la nave. Dos lecturas: **en la Tierra: 100 %** y **en Saturno (ecuador): ≈ 91 %**.
  - "Su centro queda nueve veces más lejos": la Tierra y Saturno lado a lado, a escala, con una flecha del
    centro a la superficie en cada uno: **× 9**.
  - "Lo que le falta no es gravedad. Es suelo": la nave vuelve a flotar sobre las nubes con las patas abajo,
    sin dónde apoyarlas. Ajo se encoge de hombros.
- **Sonido:** el "bip" del radar, otra vez sin suelo.

### Escena 4 · ¿Lluvia de diamantes? · 0:34–0:45 (27 palabras)

> Y algo que todavía se discute: algunos científicos creen que, muy adentro, llueven diamantes. Los rayos de
> sus tormentas dejarían hollín, y la presión lo volvería diamante.

- **En pantalla:**
  - "Algo que todavía se discute": un sello en diagonal, **HIPÓTESIS**, que queda en una esquina toda la escena.
  - "Muy adentro, llueven diamantes": de nuevo el corte de Saturno; por las capas caen chispitas que brillan.
  - "Los rayos de sus tormentas dejarían hollín": relámpagos en las nubes de arriba; de cada uno salen puntitos
    negros (hollín) que caen.
  - "Y la presión lo volvería diamante": al bajar, cada puntito negro se convierte en un diamante chico y
    brillante. Arriba de las nubes, Ajo abre un paraguas y le rebotan encima unos diamantes dibujados (chiste:
    no caerían tan arriba). Ajo mira uno de cerca con la lupa.
- **Sonido:** trueno suave y lejano; tintineos de cristal cuando caen los diamantes.

### Cierre · 0:45–0:50 (sin narración)

- **En pantalla:** la pregunta del final, como en el 004–008: **¿Crees que en Saturno llueven diamantes?** y
  debajo "Cuéntaselo a Ajo en los comentarios". Ajo cierra el paraguas y la nave vuelve a la posición del
  principio. El último cuadro es igual al primero, para que el loop empalme.
- **Por qué esta pregunta:** como es una hipótesis, cada uno puede opinar, y se contesta con una palabra. La
  pregunta anterior ("¿A qué planeta mandarías a Ajo ahora?") queda de alternativa.
- **Comentario fijado (a mano en Studio):** la misma pregunta.

## Cuentas del Short

| Paso | Cuenta | Resultado |
|---|---|---|
| Masa | 568,32 × 10²⁴ kg ÷ 5,97 × 10²⁴ kg | ≈ 95 Tierras ("noventa y cinco Tierras") |
| Distancia al centro | radio ecuatorial de Saturno (60.268 km, en el nivel de 1 bar) ÷ radio de la Tierra (6.378 km) | ≈ 9,4 ("nueve veces más lejos") |
| Por qué pesarías casi lo mismo | la gravedad crece con la masa y baja con el cuadrado de la distancia al centro: 95 ÷ 9,4² ≈ 95 ÷ 89 | ≈ 1,07 veces la de la Tierra sin contar el giro |
| Con el giro, en el ecuador | la NASA da 8,96 m/s² en el nivel de 1 bar; en la Tierra, 9,8 m/s² | ≈ 91 % de tu peso ("casi lo mismo"; en pantalla **≈ 91 %**) |
| Viento | 500 m/s × 3,6 | 1.800 km/h |

En los polos de Saturno pesarías algo más que en el ecuador (el planeta es achatado y gira rápido); por eso
la pantalla dice "ecuador" y la voz dice "casi lo mismo".

## Fuentes de los datos

Todo consultado el 2026-12-08.

| Dato | Fuente |
|------|--------|
| Saturno no tiene una superficie verdadera; es sobre todo gas y, más adentro, líquido. Una nave no tendría dónde aterrizar, y las presiones y temperaturas de adentro la aplastarían, la derretirían y la evaporarían | [NASA, Saturn: Facts](https://science.nasa.gov/saturn/facts/) |
| Está hecho sobre todo de hidrógeno y helio; capas: hidrógeno líquido, hidrógeno metálico líquido y un núcleo denso de metales y roca | [NASA, Saturn: Facts](https://science.nasa.gov/saturn/facts/) |
| Vientos de 500 m/s (1.800 km/h) en la atmósfera alta del ecuador | [NASA, Saturn: Facts](https://science.nasa.gov/saturn/facts/) |
| Masa 568,32 × 10²⁴ kg (95,16 Tierras); radio ecuatorial en el nivel de 1 bar 60.268 km; aceleración en el ecuador a 1 bar 8,96 m/s² | [NASA NSSDC, Saturn Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/saturnfact.html) · [Britannica, Saturn](https://www.britannica.com/place/Saturn-planet) (896 cm/s² en el ecuador) |
| Saturno es nueve veces más ancho que la Tierra | [NASA, Saturn: Facts](https://science.nasa.gov/saturn/facts/) |
| **Hipótesis** de la lluvia de diamantes (Mona Delitsky y Kevin Baines, 2013): los rayos de las tormentas de Saturno romperían el metano y dejarían hollín; al caer, la presión lo convertiría en grafito y después en diamante, que más abajo se derretiría. Se presentó en un congreso, no en una revista revisada por pares, y otros científicos dijeron que no hay datos para confirmarla ni descartarla | [Resumen del congreso de la División de Ciencias Planetarias, 2013 (NASA ADS)](https://ui.adsabs.harvard.edu/abs/2013DPS....4551209D/abstract) · [Nature, noticia del 9 de octubre de 2013](https://www.nature.com/articles/nature.2013.13925) · [National Geographic, 2013](https://www.nationalgeographic.com/science/article/131009-diamonds-saturn-jupiter-planet-science-space) |
| En las tormentas de Saturno hay rayos | [NASA, Lightning mixes a dark and stormy brew at Saturn (2010)](https://solarsystem.nasa.gov/news/11203/lightning-mixes-a-dark-and-stormy-brew-at-saturn) |

## Música y efectos

- **Música (decidida el 2026-12-08, pedido del usuario: "una sola instrumental para todos los shorts"):** la
  base única de los Shorts, `public/comun/musica/musica-shorts-v1.mp3` (60 s, original, solo instrumental
  garantizado: marimba, pizzicato, pads cálidos y percusión suave, 100 BPM, energía pareja). Se usa con
  `MusicaShort` desde el segundo que mejor quede (`desdeSegundos`). Tiene 1 dB más de nivel propio que la música
  v1 del 008, así que el volumen de partida es **≈ 0,18**; se ajusta escuchándolo con la voz. Pedido en
  `public/comun/musica/pedido-shorts-v1.json`.
- **Efectos:** zumbido de la nave, "bip" de radar, viento, un crujido metálico, un trueno lejano y tintineos de
  cristal, con la skill `sound-effects` (gasta pocos créditos) y anotados abajo. Nada de `remotion.media`.

## Recursos externos y licencias

| Recurso | Fuente | Licencia |
|---------|--------|----------|
| Narración (voz Santiago) | ElevenLabs, plan Starter | Uso comercial incluido en el plan |
| Música única de los Shorts (60 s, original, solo instrumental) | ElevenLabs Music, plan Starter, generada el 2026-12-08 con `herramientas/musica.mjs muestra` (750 créditos) | Uso comercial incluido en el plan |
| Ajo, nave, Saturno, nubes y corte del planeta | Dibujados en código para el canal | Propios |

## Para YouTube (borrador)

- **Título:** ¿Y si aterrizaras en Saturno?
- **Descripción:** Saturno tiene la masa de 95 Tierras, pero no tiene suelo: es casi todo hidrógeno y helio,
  con vientos de 1.800 km/h en las nubes. Hacia adentro, el gas se vuelve cada vez más espeso y caliente,
  hasta volverse líquido, y según la NASA aplastaría, derretiría y evaporaría cualquier nave. Lo más raro:
  arriba de las nubes pesarías casi lo mismo que en la Tierra, porque su centro queda nueve veces más lejos.
  Y una hipótesis que todavía se discute: algunos científicos creen que los rayos de sus tormentas dejan hollín
  que, al caer, la presión convierte en diamante. Animación original con Ajo.

  ¿Crees que en Saturno llueven diamantes? Cuéntaselo a Ajo en los comentarios: tú preguntas, Ajo investiga.

  Fuentes: NASA, Saturn: Facts (science.nasa.gov/saturn/facts) · NASA NSSDC, Saturn Fact Sheet · hipótesis de
  Delitsky y Baines (congreso de la División de Ciencias Planetarias, 2013).

  #Saturno #Ciencia #Shorts #Curiosolote
