# 029 · ¿Qué pasaría si la gravedad se duplicara 1 minuto? (Short) — Guion v1

- **Estado:** aprobado por el usuario el 2026-12-17 (solo lectura; una variante va en `v2`)
- **Fecha:** 2026-12-17
- **Formato:** Short vertical 1080×1920, 30 fps · **bucle limpio (`cuadro 0 === FIN - 1`)**, **SIN `"Suscríbete"` hablado ni tarjeta fija**, **SIN píldora genérica arriba**
- **Duración objetivo:** 30–33 s reales (73 palabras narradas ≈ 29 s + respiro de empalme)
- **Narrador:** Santiago (ElevenLabs), español neutro latinoamericano, tuteo (`canal/voz.md`)
- **Estética de fondo propia:** Ámbar industrial / laboratorio de centrífuga cálido (`#1e160d → #3d2a12` con líneas de vector de gravedad hacia abajo, cero azul/violeta).

## Idea en una frase

Simulación de sesenta segundos al doble de gravedad (`2G`): en el segundo uno pesas el doble y tu salto cae a la mitad; a los veinte segundos tu sangre pesa el doble y tu corazón bombea al límite para que no te desmayes.

## Gancho de 3 capas (0–2,5 s)

- **Título (48 caracteres):** `¿Qué pasaría si la gravedad se duplicara 1 min?`
- **Texto en pantalla (0–2 s, distinto del título y de la voz):** `GRAVEDAD 2G · 00:01`
- **Visual cuadro 0 (*in medias res*):** Flechas ámbar masivas cayendo de golpe sobre `AjoArticulado`, que se agacha sosteniendo el peso del aire mientras un **cronómetro de 60 segundos (`00:01 → 01:00`)** y un dial **`1G → 2G`** arrancan en rojo!

## Storyboard dinámico (`curiosolote-storyboard-dinamico`)

| Tramo (s) | Palabra clave | Acción física de `AjoArticulado` | Cámara (`CamaraDinamica`) | SFX (`public/comun/efectos/`) |
|---|---|---|---|---|
| 0–4 s | `doble` / `pesaría` | Flechas `2G` bajan de golpe y Ajo flexiona las rodillas aguantando el doble de peso con un clon suyo encima | Sacudida + zoom 1.0 → 1.18 | `impacto` + `alarma` |
| 4–12 s | `saltar` / `mitad` | Ajo intenta saltar con todas sus fuerzas (`saltar`), llegando solo a la línea `50 %` frente a su marca `1G` | Paneo vertical siguiendo el salto corto | `resorte` + `pop` |
| 12–23 s | `sangre` / `cerebro` | Rayos X directo sobre el pecho y cuerpo de Ajo (`rayosX="corazon"`): la sangre coral baja hacia sus pies y su corazón late al doble tratando de subirla al cerebro | Zoom 1.44 al pecho de Ajo | `whoosh` + `latido` acelerado |
| 23–30 s | `minuto` / `alivio` | El reloj llega a `01:00`, el dial regresa a `1G`, Ajo rebota liviano y el dial vuelve al golpe `2G` del cuadro 0 | Pull-out limpio a 1.0 | `campana` + `whoosh` |

## Guion por escenas

### Escena 1 · Gancho cronometrado · 0:00–0:10 (24 palabras)

> Segundo uno al doble de gravedad: de golpe cargas a otra persona idéntica a ti sobre los hombros. Hasta levantar un brazo te cuesta.

- **En pantalla:** Cuadro 0 a pantalla completa sobre fondo ámbar de centrífuga: dial **`2G`** + reloj **`00:01`**, flechas doradas presionando hacia abajo. **Ajo articulado flexiona las rodillas haciendo fuerza** mientras una silueta translúcida idéntica a él (`×2 PESO`) aparece sobre sus hombros.
- **Sonido:** `impacto` grave al activarse `2G` + `tictac` acelerado.

### Escena 2 · Salto y corazón en rayos X · 0:10–0:20 (25 palabras)

> Si intentaras saltar, apenas llegarías a la mitad de tu altura normal. Y al segundo veinte empieza el verdadero peligro: tu sangre también pesa el doble.

- **En pantalla:** **Ajo salta con esfuerzo** llegando solo a la marca **`50 %`** (frente a `100 % · 1G`). Corte rápido con zoom al reloj **`00:20`**: rayos X en el cuerpo de Ajo muestran gotas coral bajando hacia sus piernas mientras el indicador de presión en su cabeza desciende.
- **Sonido:** `resorte` corto + `whoosh` al corte de rayos X.

### Escena 3 · Desmayo, alivio y bucle · 0:20–0:30 (24 palabras)

> Tu corazón debe bombear el doble de fuerte para llevarla al cerebro, o podrías desmayarte antes de terminar el minuto. Así se siente el...

- **En pantalla:** Primer plano del **corazón de Ajo en rayos X latiendo rápido (`2× PRESIÓN`)** empujando pulsos hacia su cabeza mientras la vista se oscurece brevemente en las esquinas (`MAREO · G-LOC`). Al marcar **`01:00 · 1G`**, Ajo respira aliviado saltando ligero y justo al cerrar vuelve el impacto exacto del **cuadro 0** (empalme hablado perfecto: *"Así se siente el... Segundo uno al doble de gravedad..."*).
- **Sonido:** `latido` acelerado + `campana` de alivio al llegar a `01:00`.

## Fuentes de los datos

| Dato | Fuente |
|---|---|
| En 2G el peso corporal y el peso hidrostático de la sangre se duplican; el corazón debe trabajar al doble para perfundir el cerebro y evitar pérdida de conciencia (G-LOC) | [NASA Human Research Program](https://www.nasa.gov/) / Fisiología aeroespacial |
| Al duplicar la aceleración gravitatoria manteniendo la fuerza muscular, la altura máxima de salto vertical se reduce aproximadamente a la mitad | Mecánica clásica ($h = v^2 / 2g$) / NASA |

## Publicación y comentario fijado (borrador)

- **Descripción:** `Al doble de gravedad (2G) pesarías el doble, saltarías la mitad y tu corazón tendría que bombear al doble para llevar sangre al cerebro sin desmayarte. Fuente: NASA. #Ciencia #Fisica #Gravedad #Curiosolote`
- **Comentario fijado sugerido:** `¿Aguantarías de pie los 60 segundos a gravedad 2G o terminarías en el suelo en el segundo 5? 👇`
