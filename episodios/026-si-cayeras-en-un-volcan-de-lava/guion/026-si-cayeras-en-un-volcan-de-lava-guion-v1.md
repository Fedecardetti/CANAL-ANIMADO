# 026 · ¿Qué pasaría si cayeras en un volcán de lava? (Short) — Guion v1

- **Estado:** aprobado por el usuario el 2026-12-17 (solo lectura; una variante va en `v2`)
- **Fecha:** 2026-12-17
- **Formato:** Short vertical 1080×1920, 30 fps · **bucle limpio (`cuadro 0 === FIN - 1`)**, **SIN `"Suscríbete"` hablado ni tarjeta fija**, **SIN píldora genérica arriba**
- **Duración objetivo:** 29–32 s reales (71 palabras narradas ≈ 28 s + respiro de empalme)
- **Narrador:** Santiago (ElevenLabs), español neutro latinoamericano, tuteo (`canal/voz.md`)
- **Estética de fondo propia:** Grafito volcánico oscuro y magma incandescente (`#170b08 → #3d160c`, brasas subiendo, cero azul/violeta).

## Idea en una frase

Las películas mienten: si cayeras en un volcán no te hundirías como en una piscina, porque la lava basáltica es tres veces más densa que tu cuerpo y cien mil veces más espesa que el agua; quedarías sobre la superficie mientras el calor de mil cien grados convierte el agua en vapor al instante.

## Gancho de 3 capas (0–2,5 s)

- **Título (40 caracteres):** `¿Qué pasaría si cayeras en lava real?`
- **Texto en pantalla (0–2 s, distinto del título y de la voz):** `NO TE HUNDES`
- **Visual cuadro 0 (*in medias res*):** Ajo con traje térmico de astronauta-vulcanólogo ya cayendo sobre un mar de lava naranja brillante y **rebotando encima de la superficie** como en una cama elástica densa (`DENSIDAD 3×`).

## Storyboard dinámico (`curiosolote-storyboard-dinamico`)

| Tramo (s) | Palabra clave | Acción física de `AjoArticulado` | Cámara (`CamaraDinamica`) | SFX (`public/comun/efectos/`) |
|---|---|---|---|---|
| 0–3 s | `películas` / `hunde` | Ajo cae y rebota en la superficie espesa de lava (`saltar`) | Zoom 1.0 → 1.18 al rebote | `impacto` + `resorte` |
| 3–10 s | `tres` / `espesa` | Ajo salta sobre una balanza de densidad (`1,0` cuerpo vs `3,0` lava) + cuchara doblándose en miel/lava | Paneo a comparador + zoom 1.24 | `whoosh` + `pop` |
| 10–19 s | `flotando` / `cien` | Ajo sobre la lava con un termómetro gigante subiendo de `37 °C` a `1.100 °C` y nube limpia de vapor blanco (cero heridas) | Zoom al termómetro `1.100 °C` | `alarma` + `vapor` |
| 19–28 s | `agua` / `cayeras` | Ajo despega en chorro de vapor estilo caricatura y cae de vuelta al cuadro 0 exacto | Pull-out limpio a 1.0 | `whoosh` + `impacto` |

## Guion por escenas

### Escena 1 · Gancho · 0:00–0:09 (23 palabras)

> En las películas alguien cae en lava y se hunde despacio. En la vida real eso es imposible: rebotarías encima como sobre cemento espeso.

- **En pantalla:** Cuadro 0 a pantalla completa: superficie de lava naranja-ámbar ondulando. **Ajo con casco térmico cae y rebota encima** con ondas concéntricas gruesas. Texto gigante arriba: **`NO TE HUNDES`**.
- **Sonido:** Música rítmica corta + `impacto` grave + `resorte` limpio al rebotar.

### Escena 2 · Física de la densidad · 0:09–0:19 (25 palabras)

> La lava es roca derretida tres veces más densa que tu cuerpo y más de cien mil veces más espesa que el agua. Literalmente flotarías.

- **En pantalla:** Corte dinámico a comparador visual: tubo `TU CUERPO · 1,0 g/cm³` frente a bloque incandescente `LAVA · 3,0 g/cm³` (`3× MÁS DENSA`). **Ajo empuja con sus dos brazos la lava espesa** que se deforma como brea densa (`100.000× MÁS ESPESA`).
- **Sonido:** `whoosh` en el corte + dos `pop` al aparecer las cifras.

### Escena 3 · Calor extremo y bucle · 0:19–0:29 (23 palabras)

> El verdadero problema son sus mil cien grados: el agua al tocarla se vuelve vapor al instante y te empujaría hacia arriba. Por eso...

- **En pantalla:** Termómetro gigante junto a Ajo que sube disparado hasta **`1.100 °C`**. Una nube limpia y estilizada de vapor blanco (`VAPOR INSTANTÁNEO`, cero sangre ni quemaduras) eleva a Ajo con cara de susto cómico hasta volver exactamente al salto del **cuadro 0** (empalme hablado perfecto: *"Por eso... En las películas alguien cae en lava..."*).
- **Sonido:** `vapor` limpio + `whoosh` regresando al cuadro 0.

## Fuentes de los datos

| Dato | Fuente |
|---|---|
| Densidad de lava basáltica (~2,7 a 3,1 g/cm³) vs. cuerpo humano (~1,01 g/cm³): ~3× más densa | USGS / LiveScience ("What Would Happen If You Fell Into a Volcano?") |
| Viscosidad de lava basáltica (~10⁴–10⁵ cP): 100.000 a 1.000.000× más viscosa que el agua | USGS Volcano Hazards Program |
| Temperatura de erupción de lava basáltica: ~1.100 °C a 1.250 °C; vaporización instantánea de humedad | [USGS](https://www.usgs.gov/) / Discover Magazine |

## Publicación y comentario fijado (borrador)

- **Descripción:** `Las películas mienten: la lava es roca fundida 3 veces más densa y más de 100.000 veces más espesa que el agua. No te hundirías, pero sus 1.100 °C lo cambian todo. Fuente: USGS. #Ciencia #Fisica #Volcan #Curiosolote`
- **Comentario fijado sugerido:** `¿Qué película te hizo creer que uno se hundía lento en la lava? Cuéntaselo a Ajo 👇`
