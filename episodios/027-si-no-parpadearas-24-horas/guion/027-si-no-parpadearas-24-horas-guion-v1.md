# 027 · ¿Qué pasaría si no parpadearas por 24 horas? (Short) — Guion v1

- **Estado:** aprobado por el usuario el 2026-12-17 (solo lectura; una variante va en `v2`)
- **Fecha:** 2026-12-17
- **Formato:** Short vertical 1080×1920, 30 fps · **bucle limpio (`cuadro 0 === FIN - 1`)**, **SIN `"Suscríbete"` hablado ni tarjeta fija**, **SIN píldora genérica arriba**
- **Duración objetivo:** 30–33 s reales (72 palabras narradas ≈ 28,5 s + respiro de empalme)
- **Narrador:** Santiago (ElevenLabs), español neutro latinoamericano, tuteo (`canal/voz.md`)
- **Estética de fondo propia:** Crema óptico limpio / papel clínico cálido (`#f9f5ec → #e7decb` con líneas finas de carta oftalmológica, cero azul/violeta).

## Idea en una frase

Reto en vivo mientras miras el video: sin parpadear, en apenas diez segundos se rompe la película de lágrimas que le lleva oxígeno a tu córnea, la visión se vuelve borrosa y tu cerebro dispara el reflejo del párpado incluso contra tu voluntad.

## Gancho de 3 capas (0–2,5 s)

- **Título (44 caracteres):** `¿Qué pasaría si no parpadearas 24 horas?`
- **Texto en pantalla (0–2 s, distinto del título y de la voz):** `NO PARPADEES · 00:01`
- **Visual cuadro 0 (*in medias res*):** Primer plano del rostro de `AjoArticulado` con los ojos abiertos enormes mirando fijamente a cámara + **cronómetro real corriendo en vivo (`00:00 → 00:30`)** que reta al espectador a aguantar todo el Short sin parpadear.

## Storyboard dinámico (`curiosolote-storyboard-dinamico`)

| Tramo (s) | Palabra clave | Acción física de `AjoArticulado` | Cámara (`CamaraDinamica`) | SFX (`public/comun/efectos/`) |
|---|---|---|---|---|
| 0–4 s | `parpadear` / `diez` | Ajo con los ojos bien abiertos sosteniendo un cronómetro gigante corriendo en vivo | Zoom suave 1.0 → 1.22 a los ojos de Ajo | `tictac` + `pop` |
| 4–14 s | `película` / `oxígeno` | Lente de rayos X sobre el ojo de Ajo: capa azul de lágrima se evapora dejando parches secos y bajando la barra de `O₂` | Zoom 1.32 al corte lateral de la córnea | `whoosh` + `vapor` |
| 14–22 s | `borroso` / `horas` | La pantalla entra en un leve desenfoque progresivo mientras Ajo entrecierra los ojos con gesto cómico intentando aguantar | Paneo + leve vibración de tensión | `alarma` suave |
| 22–30 s | `cerebro` / `ahora` | Chispazo neural del cerebro de Ajo hace bajar el párpado como un limpiaparabrisas refrescando todo + regreso limpio al cuadro 0 | Pull-out a 1.0 + parpadeo limpio | `campana` + `pop` |

## Guion por escenas

### Escena 1 · Gancho con reto en vivo · 0:00–0:10 (24 palabras)

> Intenta no parpadear mientras dura este video. A los diez segundos ya empezó a romperse la capa de lágrimas que protege tus ojos.

- **En pantalla:** Cuadro 0 a pantalla completa sobre fondo crema oftalmológico: **Ajo en primer plano con ojos gigantes abiertos** y cronómetro en vivo arriba **`NO PARPADEES · 00:01`**. Al llegar a `00:10`, aparecen destellos secos en la capa cristalina del ojo.
- **Sonido:** `tictac` sutil marcando el reto + `pop` al arrancar el cronómetro.

### Escena 2 · Oxígeno y visión borrosa · 0:10–0:20 (24 palabras)

> Como tu córnea no tiene vasos sanguíneos, respira oxígeno disuelto en esas lágrimas. Sin parpadear se seca, entra menos oxígeno y ves borroso.

- **En pantalla:** Lente de rayos X sobre el ojo de Ajo mostrando el corte limpio de la **córnea sin vasos sanguíneos** (`SIN VASOS · RESPIRA POR LÁGRIMAS`). Al evaporarse la lámina turquesa, el medidor **`O₂`** cae y una carta oftalmológica (`E · F P · T O Z`) al fondo se vuelve suavemente borrosa mientras **Ajo se inclina apretando los ojos para leerla**.
- **Sonido:** `whoosh` al entrar el rayo X + `vapor` suave.

### Escena 3 · Reflejo automático y bucle · 0:20–0:30 (24 palabras)

> En veinticuatro horas la superficie se lastimaría de verdad, pero tu cerebro te salva antes: dispara el parpadeo automático por fuerza. Si aguantaste...

- **En pantalla:** El reloj acelera (`01 H → 12 H → 24 H`) con aviso **`REFLEJO AUTOMÁTICO`**. Un rayo dorado baja del cerebro de Ajo al párpado, que barre el ojo como un limpiaparabrisas dejando la visión 100 % nítida otra vez y devolviendo a **Ajo exactamente a la pose de ojos abiertos del cuadro 0** (empalme hablado: *"Si aguantaste... Intenta no parpadear mientras dura este video."*).
- **Sonido:** `campana` limpia al refrescar el ojo + `whoosh` al bucle.

## Fuentes de los datos

| Dato | Fuente |
|---|---|
| Tiempo de ruptura de la película lagrimal (TBUT) en ojo sano: >10 s (10–15 s) antes de aparecer zonas secas | NIH / PubMed · Clinical Ophthalmology (TBUT) |
| La córnea es avascular (sin vasos sanguíneos) y obtiene el oxígeno disuelto en la película lagrimal | American Academy of Ophthalmology (AAO) / NIH |
| Tasa normal de parpadeo: 15–20 veces por minuto (baja a 4–6 frente a pantallas); reflejo corneal involuntario protector | AAO / NIH |

## Publicación y comentario fijado (borrador)

- **Descripción:** `¿Llegaste al final sin parpadear? Tu córnea no tiene vasos sanguíneos y respira gracias a la película de lágrimas, que empieza a romperse a los 10 segundos. Fuentes: NIH y AAO. #Ciencia #CuerpoHumano #Ojos #Curiosolote`
- **Comentario fijado sugerido:** `Sé honesto: ¿aguantaste todo el video sin parpadear o perdiste antes del segundo 15? Dime tu tiempo 👇`
