# 011 · ¿Y si midieras un centímetro? (Short) — Guion v1

- **Estado:** aprobado por el usuario el 2026-12-08 ("Sí, apruebo", a la pregunta de si le gustaba la música
  única de los Shorts y aprobaba los tres guiones para generar la narración). Solo lectura; una variante va
  en `v2`.
- **Fecha:** 2026-12-08
- **Formato:** Short vertical 1080×1920, 30 fps
- **Duración estimada:** 108 palabras. Santiago lee a ≈ 155 por minuto, así que el audio rondaría los
  42 s. Con las pausas entre escenas y la pregunta del final, el Short quedaría cerca de 47 s. La duración
  real sale del audio generado.
- **Narrador:** voz sintética Santiago, español neutro, tuteo (ver `canal/voz.md`).
- **Serie:** Shorts originales "¿Qué pasaría si…?" (como el 004 al 008). Idea pedida por el usuario el
  2026-12-08 (es la idea 4 de `canal/ideas-reels-largos-2026-12-07.md`).
- **Número:** 011, el siguiente libre después del 010. Composición `Ep011-Short-v1`; exportado
  `011-medir-un-centimetro-short-v1.mp4`.
- **Cuándo publicarlo:** a definir con el plan de 12 semanas (`canal/plan-publicacion-v1.md`).
- **Es un experimento imaginario:** nadie puede encogerse. El Short supone que eres igual que ahora, pero
  170 veces más chico en todo, y aplica las leyes que valen para los animales chicos de verdad (insectos y
  ratones). Las suposiciones están en "Cuentas del Short".
- **Qué no dice:** no muestra caídas dolorosas ni a nadie ahogándose. Ajo cae despacio y aterriza parado; con
  la gota, se le queda pegada la mano y se suelta.

## Idea en una frase

Si midieras un centímetro, caerte de un edificio no te haría nada, porque el aire frena mucho más a los
cuerpos chicos. El peligro sería el agua: si te mojaras, cargarías más agua de lo que pesas. Y tendrías
hambre todo el tiempo, porque un cuerpo chico pierde calor muy rápido.

## Público y gancho

- **Para quién:** cualquier persona; es la fantasía de "si fuera chiquito" que todos tuvimos.
- **Qué lo retiene:** el gancho da vuelta lo que uno espera: lo peligroso no es caer, es una gota. Y pregunta
  "¿por qué?", que el Short contesta. Ajo, que es un ajolote y vive en el agua, ahora le tiene miedo a una
  gota: el chiste está en la imagen.
- **Título, texto en pantalla y primera frase dicen tres cosas distintas** (regla de `canal/voz.md`):
  - **Título:** "¿Y si midieras 1 centímetro?"
  - **Texto en pantalla en los primeros 2 s:** **TAMAÑO HORMIGA**
  - **Primera frase:** "A este tamaño, podrías caerte de un edificio sin lastimarte. Pero esta gota de agua
    podría atraparte. ¿Por qué?"

### Los dos mejores ganchos (de siete probados en dos rondas)

`hookscore.py` no entiende español: se puntuó una traducción fiel al inglés, con las cifras en números.
Es una guía, no una predicción.

**A · ELEGIDO — 72/100, STRONG — fórmula "La pregunta"**

> A este tamaño, podrías caerte de un edificio sin lastimarte. Pero esta gota de agua podría atraparte.
> ¿Por qué?

| Concreción | Le habla a "tú" | Qué está en juego | Intriga | Brevedad |
|---|---|---|---|---|
| 62 | 96 | 62 | 76 | 100 |

Se puntuó con "Con un centímetro de alto" al principio; en la voz queda "A este tamaño" para no repetir el
título, y el centímetro se ve en pantalla (una regla junto a Ajo).

**B · 48/100 — sin fórmula reconocida**

> Mides un centímetro. Caerte no es nada. Mojarte podría ser un problema.

Más corta, pero sin pregunta y repite el título. Queda como alternativa.

Descartados (36–54): "Si midieras un centímetro, podrías saltar de un edificio y salir caminando", "Una gota
de agua sería más peligrosa para ti que saltar de un décimo piso" y "Encogerte te daría una ventaja enorme… y
un enemigo que nunca imaginaste: el agua".

## Título (propuestas)

| Título | Caracteres | `title.py` con "TAMAÑO HORMIGA" |
|---|---|---|
| **¿Y si midieras 1 centímetro?** (elegido) | 28 | 100/100 |
| Si midieras 1 cm, una gota de agua te atraparía | 47 | 80/100 (el celular corta antes de "gota") |

## Concepto

**Ajo diminuto en un mundo gigante.** Una regla de **1 cm** al lado de Ajo en el primer cuadro; todo lo demás
es enorme: hojas, una gota de rocío más grande que él, una miga de pan. Paleta del canal, pero de día:
verdes de hojas sobre fondo Índigo claro, con luz cálida de atardecer.

## Guion por escenas

La narración está escrita como la lee la voz: números en palabras. Las cifras que dice la voz aparecen en
pantalla; los miligramos van solo en pantalla, como dato extra. Arriba, chico, el rótulo de la serie **¿QUÉ
PASARÍA SI…?**. Subtítulos grandes en el tercio inferior.

### Escena 1 · El peligro no es caer · 0:00–0:08 (19 palabras)

> A este tamaño, podrías caerte de un edificio sin lastimarte. Pero esta gota de agua podría atraparte.
> ¿Por qué?

- **En pantalla (desde el primer cuadro, a pantalla completa):** Ajo, diminuto, parado sobre una hoja enorme;
  a su lado una regla con **1 cm** marcado y, delante, una gota de agua más grande que él que tiembla y brilla.
  Texto grande: **TAMAÑO HORMIGA**.
  - Con "caerte de un edificio": en un recuadro, Ajo cae despacito junto a las ventanas de un edificio.
  - Con "esta gota de agua": la cámara se acerca a la gota; Ajo da un paso atrás.
- **Sonido:** pájaros lejanos, una gota que hace "plic".

### Escena 2 · Caer despacio · 0:08–0:18 (25 palabras)

> Al encogerte, tu peso baja mucho más rápido que tu superficie. El aire te frena tanto que caerías despacio,
> como un insecto, y seguirías caminando.

- **En pantalla:**
  - "Tu peso baja mucho más rápido que tu superficie": dos barras que bajan cuando Ajo se encoge: **peso ÷ 4,9
    millones** y **superficie ÷ 29.000**.
  - "El aire te frena tanto…": Ajo cae desde la cornisa de un edificio, despacio, con flechas de aire que lo
    frenan; aterriza parado en la vereda y se sacude el polvo.
  - "Y seguirías caminando": Ajo sale caminando, tranquilo.
- **Sonido:** un "fiu" suave y largo; al aterrizar, un "tap" chiquito.

### Escena 3 · La gota · 0:18–0:31 (32 palabras)

> El problema es el agua. Su superficie tira como una piel elástica: la tensión superficial. Si te mojaras,
> cargarías más agua de lo que pesas, y podrías quedar atrapado, como una mosca.

- **En pantalla:**
  - "Su superficie tira como una piel elástica": la gota de cerca, con su borde marcado como una tela tensa.
  - "Si te mojaras…": Ajo toca la gota y la mano se le queda pegada; la gota se estira como gelatina. Balanza:
    **tú: ≈ 14 mg** · **agua pegada: ≈ 30 mg**.
  - "Como una mosca": Ajo tira con fuerza, se suelta de un tirón y cae sentado. Ajo, el ajolote que vive en el
    agua, mira la gota con desconfianza.
- **Sonido:** un "blup" elástico y un "plop" cuando se suelta.

### Escena 4 · Hambre · 0:31–0:42 (32 palabras)

> Y tendrías hambre todo el tiempo: los cuerpos chicos pierden calor muy rápido. Un ratón come cada día el
> quince por ciento de lo que pesa: como si tú comieras diez kilos.

- **En pantalla:**
  - "Pierden calor muy rápido": Ajo tirita; salen flechitas de calor de su cuerpo.
  - "Un ratón come cada día el quince por ciento…": un ratón junto a su ración del día: **15 %**.
  - "Como si tú comieras diez kilos": una persona de 70 kg junto a una montaña de comida: **10 kg por día**. Ajo
    vuelve a la hoja abrazado a una miga de pan tan grande como él.
- **Sonido:** "ñam" corto.

### Cierre · 0:42–0:47 (sin narración)

- **En pantalla:** la pregunta del final: **¿Qué harías primero si midieras un centímetro?** y debajo
  "Cuéntaselo a Ajo en los comentarios". Ajo deja la miga y vuelve a pararse frente a la gota, como al
  principio. El último cuadro es igual al primero, para que el loop empalme.
- **Comentario fijado (a mano en Studio):** la misma pregunta.

## Cuentas del Short

Experimento imaginario: tu cuerpo igual que ahora (1,70 m y 70 kg), pero 170 veces más chico en todo.

| Paso | Cuenta | Resultado |
|---|---|---|
| Escala | 170 cm ÷ 1 cm | 170 veces más chico |
| Peso | 70 kg ÷ 170³ (÷ 4,9 millones) | ≈ 14 mg |
| Superficie | ÷ 170² (÷ 28.900) | La superficie, que es lo que frena el aire, queda 170 veces más grande en proporción al peso ("tu peso baja mucho más rápido que tu superficie") |
| Agua pegada al mojarte | Al salir del agua, la piel queda con una capa de ≈ 0,5 mm (Haldane). Piel de un adulto ≈ 1,8 m² ÷ 28.900 ≈ 0,62 cm²; 0,62 cm² × 0,05 cm ≈ 0,031 cm³ | ≈ 31 mg de agua, más del doble de tus 14 mg ("cargarías más agua de lo que pesas"). Con 1,5 m² de piel serían ≈ 26 mg: igual es más de lo que pesas |
| Comida del ratón | un ratón adulto de 25 a 30 g come de 3 a 5 g por día | ≈ 15 % de su peso |
| Lo mismo para ti | 70 kg × 15 % | ≈ 10,5 kg ("diez kilos") |

## Fuentes de los datos

Todo consultado el 2026-12-08.

| Dato | Fuente |
|------|--------|
| Al achicar un animal, su peso baja con el cubo de su tamaño y su superficie con el cuadrado; por eso el aire frena mucho más a los animales chicos, y un ratón o un insecto caen desde gran altura sin lastimarse | J. B. S. Haldane, [*On Being the Right Size*](https://www.cs.utexas.edu/~witchel/380L/papers/right-size.html) (1926) |
| La tensión superficial es para un insecto tan peligrosa como la gravedad para un mamífero: al salir del agua una persona carga una capa de ≈ 1/50 de pulgada (≈ 0,5 mm); un ratón mojado, su propio peso en agua; una mosca, muchas veces su peso, y un insecto que se moja puede quedar atrapado | Haldane, *On Being the Right Size* (1926), mismo enlace |
| Los animales de sangre caliente pierden calor por la piel, y los chicos tienen mucha piel para su peso: por eso comen mucho más en proporción | Haldane, *On Being the Right Size* (1926), mismo enlace |
| Un ratón adulto come de 3 a 5 g por día (≈ 1,5 g por cada 10 g de peso) | [University of Wisconsin–Milwaukee, guía de cuidado de ratones](https://uwm.edu/safety-assurances/?p=4893) · [estudio de consumo en ratones de distintas edades (PMC3437968)](https://pmc.ncbi.nlm.nih.gov/articles/PMC3437968) |
| La piel de un adulto mide de 1,5 a 2 m² | [Wikipedia, Human skin](https://en.wikipedia.org/wiki/Human_skin) · [National Geographic, Skin](https://www.nationalgeographic.com/science/article/skin-1) |

## Música y efectos

- **Música (decidida el 2026-12-08, pedido del usuario: "una sola instrumental para todos los shorts"):** la
  base única de los Shorts, `public/comun/musica/musica-shorts-v1.mp3` (60 s, original, solo instrumental
  garantizado: marimba, pizzicato, pads cálidos y percusión suave, 100 BPM, energía pareja). Se usa con
  `MusicaShort` desde el segundo que mejor quede (`desdeSegundos`). Tiene 1 dB más de nivel propio que la música
  v1 del 008, así que el volumen de partida es **≈ 0,18**; se ajusta escuchándolo con la voz. Pedido en
  `public/comun/musica/pedido-shorts-v1.json`.
- **Efectos:** "plic" de gota, "fiu" de la caída, "tap" del aterrizaje, "blup" y "plop" de la gota y "ñam", con
  la skill `sound-effects` y anotados abajo. Nada de `remotion.media`.

## Recursos externos y licencias

| Recurso | Fuente | Licencia |
|---------|--------|----------|
| Narración (voz Santiago) | ElevenLabs, plan Starter | Uso comercial incluido en el plan |
| Música única de los Shorts (60 s, original, solo instrumental) | ElevenLabs Music, plan Starter, generada el 2026-12-08 con `herramientas/musica.mjs muestra` (750 créditos) | Uso comercial incluido en el plan |
| Ajo, hojas, gota, edificio, ratón y comida | Dibujados en código para el canal | Propios |

## Para YouTube (borrador)

- **Título:** ¿Y si midieras 1 centímetro?
- **Descripción:** Si midieras un centímetro, caerte de un edificio no te haría nada: al encogerte, tu peso baja
  mucho más rápido que tu superficie, y el aire te frenaría como a un insecto. El peligro sería el agua: por la
  tensión superficial, si te mojaras cargarías más agua de lo que pesas. Y tendrías hambre todo el tiempo,
  porque los cuerpos chicos pierden calor muy rápido: un ratón come cada día el 15 % de lo que pesa. Un
  experimento imaginario con Ajo, basado en el ensayo "On Being the Right Size" de J. B. S. Haldane (1926).

  ¿Qué harías primero si midieras un centímetro? Cuéntaselo a Ajo en los comentarios: tú preguntas, Ajo
  investiga.

  #Ciencia #Curiosidades #Shorts #Curiosolote
