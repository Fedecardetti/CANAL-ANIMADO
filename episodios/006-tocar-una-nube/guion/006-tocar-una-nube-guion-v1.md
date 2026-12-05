# 006 · ¿Y si tocaras una nube? (Short) — Guion v1

- **Estado:** aprobado por el usuario el 2026-12-05 (solo lectura; una variante va en `v2`)
- **Fecha:** 2026-12-05
- **Formato:** Short vertical 1080×1920, 30 fps
- **Duración estimada:** 73 palabras. Santiago lee a ≈ 155 por minuto, así que el audio rondaría los
  28 s, y con dos pausas cortas el Short quedaría cerca de 30 s. La duración real sale del audio.
- **Narrador:** voz sintética Santiago, español neutro, tuteo (ver `canal/voz.md`).
- **Serie:** Shorts originales "¿Qué pasaría si…?" de 30 s. Es la idea 6 de `ESTADO.md`, elegida por
  el usuario el 2026-12-05.
- **Número:** 006 (cada Short original lleva su número; ver el guion del 004). Composición
  `Ep006-Short-v1`; exportado `006-tocar-una-nube-short-v1.mp4`.

## Idea en una frase

Una nube chica tiene unas 500 toneladas de agua, pero si la tocaras solo te mojarías: es niebla, y su
agua está repartida en gotitas tan finas que caen tres milímetros por segundo y el aire que sube las
sostiene. Se cae recién cuando un millón de ellas forma una gota de lluvia.

## Público y gancho

- **Para quién:** cualquier persona; todos miramos nubes.
- **Qué lo retiene:** el contraste entre "quinientas toneladas" y "solo te mojarías", y una pregunta
  abierta en el gancho ("¿y por qué no se cae?") que el Short contesta. El remate ("ahí sí, se cae")
  empalma con esa pregunta en el loop.
- **Texto en pantalla en los primeros 2 s (distinto de lo que se dice):** **500 toneladas flotando**.

### Los dos mejores ganchos (de nueve probados en dos rondas)

Puntuados sobre una traducción fiel al inglés (`hookscore.py` no entiende español). Es una guía.

**A · ELEGIDO — 61/100, WORKABLE — fórmula "La pregunta"**

> ¿Y si tocaras una nube de quinientas toneladas? Solo te mojarías. ¿Y por qué no se cae?

| Concreción | Le habla a "tú" | Qué está en juego | Intriga | Brevedad |
|---|---|---|---|---|
| 63 | 96 | 36 | 93 | 100 |

**B · 57/100, WORKABLE — fórmula "La pregunta"**

> Esa nube que ves pesa quinientas toneladas. ¿Y si la tocaras?

Más corta, pero deja una sola pregunta abierta en vez de dos.

Descartados (40–52): "¿Y si tocaras una nube?" sola (sin cifra), "Ya tocaste una nube, aunque no lo sepas" y
"Una nube como esa pesa quinientas toneladas, pero si la tocaras casi no sentirías nada".

## Título (propuestas)

- **Título 1:** "¿Y si tocaras una nube?" (23 caracteres, 98/100 en `title.py` junto con "500 toneladas
  flotando").
- **Título 2:** "¿Cuánto pesa una nube?" (22 caracteres, 98/100). Más de búsqueda; el 1 es el de la serie.

## Guion por escenas

La narración está escrita como la lee la voz: números en palabras. Las cifras van en **En pantalla**.
Rótulo de la serie **¿QUÉ PASARÍA SI…?** arriba y subtítulos grandes en el tercio inferior. Aquí el
fondo es un cielo de día (Índigo claro a Turquesa) para variar de los fondos de espacio.

### Escena 1 · Gancho · 0:00–0:07 (17 palabras)

> ¿Y si tocaras una nube de quinientas toneladas? Solo te mojarías. ¿Y por qué no se cae?

- **En pantalla:** una nube grande, redonda y Crema. Texto: **500 toneladas flotando**. Ajo sube en
  globo, estira la mano y la mete en la nube; sale con gotitas y se sacude. Con "¿por qué no se cae?",
  Ajo mira hacia abajo con la lupa: el suelo, lejísimos.
- **Sonido:** música tranquila desde el primer cuadro; un "plic" de gotas.

### Escena 2 · Niebla en el cielo · 0:07–0:23 (40 palabras)

> La niebla es una nube a ras del suelo. Si alguna vez caminaste en ella, ya tocaste una. Esas
> quinientas toneladas están repartidas en gotitas tan finas que caen tres milímetros por segundo, y
> el aire que sube las sostiene.

- **En pantalla:** primero, Ajo caminando en una calle con niebla, con la flecha **niebla = nube**.
  Después, la nube dentro de un cubo de líneas punteadas: **1 km por lado ≈ 500 t de agua**. La lupa
  de Ajo acerca la nube y se ven las gotitas, diminutas y separadas: **gotita de nube: 3 mm/s**.
  Flechas Turquesa suben desde abajo y las gotitas quedan flotando.
- **Sonido:** viento suave.

### Escena 3 · Remate · 0:23–0:30 (16 palabras)

> Cuando un millón de ellas se juntan en una gota de lluvia… ahí sí, se cae.

- **En pantalla:** las gotitas se juntan en una gota grande (**1 gota de lluvia = 1.000.000 de
  gotitas**) que cae rápido: **≈ 4 m/s**. Ajo abre un paraguas chiquito. El cuadro vuelve a la nube
  entera del principio para que el loop empalme con "¿y por qué no se cae?".
- **Sonido:** una gota grande que cae ("plop") y la música vuelve al motivo del principio.

## Fuentes de los datos

Todo consultado el 2026-12-05.

| Dato | Fuente |
|------|--------|
| Una nube cúmulo de 1 km³ tiene ≈ 500.000 kg de agua (≈ 500 t), con ≈ 0,5 g de agua por m³ | [USGS, "How much does a cloud weigh?"](https://www.usgs.gov/water-science-school/science/how-much-does-a-cloud-weigh) |
| La niebla es una nube a ras del suelo; nubes y niebla se forman igual | [NOAA SciJinks, "What is fog?"](https://scijinks.gov/fog) |
| Una gotita típica de nube cae ≈ 0,003 m/s (3 mm/s) en aire quieto; una gota de lluvia tiene el agua de un millón de gotitas y cae ≈ 4 m/s | [Universidad de Wisconsin-Madison, "Concept for the day: clouds"](https://www.aos.wisc.edu/~hopkins/online/cod/cod07t.htm) |
| Las nubes flotan porque sus gotitas caen más despacio que la corriente de aire que sube dentro de la nube | [Live Science, "Why do clouds float?"](https://livescience.com/planet-earth/why-do-clouds-float) (Mark Miller, Universidad Rutgers) |

## Recursos externos y licencias

| Recurso | Fuente | Licencia |
|---------|--------|----------|
| Narración (voz Santiago) | ElevenLabs, plan Starter | Uso comercial incluido en el plan |
| Música y efectos | ElevenLabs, plan Starter; o un tramo de la música ya generada del canal | Uso comercial incluido en el plan |
| Fuentes Fredoka y Nunito | Google Fonts | SIL Open Font License |

## Descripción de YouTube (borrador)

Una nube chica (un kilómetro por lado) tiene unas 500 toneladas de agua. Si la tocaras, solo te
mojarías: está hecha de gotitas tan finas que caen 3 milímetros por segundo. Fuentes: USGS, NOAA y
Universidad de Wisconsin-Madison.

#Shorts #ciencia #nubes

## Notas

- Hay que dibujar la nube, el globo de Ajo, la calle con niebla, las gotitas y el paraguas. `Ajo` y su
  lupa ya existen.
- Costo estimado de la narración: 383 caracteres, ≈ 155 créditos. Se genera solo con el guion
  aprobado: `cd herramientas; node narrar.mjs 006-tocar-una-nube v1`.
