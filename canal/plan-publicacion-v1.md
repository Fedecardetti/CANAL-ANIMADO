# Plan de publicación · 12 semanas · v1

_Borrador del 2026-12-07. Va del lunes 7 de diciembre de 2026 al domingo 28 de febrero de 2027.
Es un plan interno: el canal no promete frecuencia en público (lema "Tú preguntas, Ajo investiga")._

**Meta de estas 12 semanas:** no es monetizar (eso lleva más tiempo), es **publicar 11 videos largos y
unos 23 Shorts** para descubrir qué temas y qué portadas le funcionan a Curiosolote.

## La semana tipo

| Día (14:00 de la Ciudad de México) | Qué sale | Para qué |
|---|---|---|
| **Martes** | Short original "¿Qué pasaría si…?" (guion propio) o recortado | Mantener el canal activo a mitad de semana |
| **Jueves** | **Video largo** (el ancla de la semana) | Es el que suma horas de reproducción |
| **Sábado** | Short recortado del video largo, con el largo enlazado como "video relacionado" | Llevar a la gente de los Shorts al video largo |

- 14:00 en México son las 15:00 en Colombia y Perú, 17:00 en Argentina y Chile, 21:00 en España: unas
  horas antes de la hora en que más se mira YouTube.
- Se sube antes como Privado con `herramientas/subir.mjs` y se programa con `--programar`.
- En las semanas de Navidad y Año Nuevo el calendario se corre (ver abajo).

## Antes de empezar

| Qué | Quién | Para cuándo |
|---|---|---|
| Verificar el teléfono del canal y subir a mano la portada del 001 | Tú | Antes de publicar el 001 |
| Activar la verificación en dos pasos de la cuenta de Google de Curiosolote (YouTube la pide para el Programa de socios) | Tú | Esta semana |
| Renovar la autorización de `subir.mjs` (vence cerca del **14 de diciembre**): `cd herramientas; node subir.mjs --autorizar`, o publicar la app en Google Auth Platform → Público | Tú (Claude guía) | Antes del 14 de diciembre |
| Pantalla final y tarjetas del 001; hacer pública la lista "¿Qué pasaría si…?" | Tú, en Studio | Al publicar el 001 |
| Revisar en Studio la animación, el título y la portada del 003 | Tú | 11 de diciembre |
| Revisar en Studio los Shorts 004–007 | Tú | 11 de diciembre (el 004 sale el 15) |
| Elegir los temas 008 a 012 (abajo) | Tú | 10 de diciembre |

## Calendario

**S** = semana. "Recortado" = Short que sale de un video largo. "Original" = Short con guion propio.

| S | Día | Formato | Título de trabajo | Qué promete | Qué existe ya |
|---|---|---|---|---|---|
| **1** · 7–13 dic | Lun 7 o jue 10 | **Largo** | **001 · ¿Y si la Tierra dejara de girar?** | Qué pasaría en el primer segundo, el primer día y el primer año | Aprobado y subido como Privado. Falta la portada (teléfono), la pantalla final y las tarjetas |
| | Sáb 12 | Short recortado | 001-S01 · La Tierra gira. ¿Por qué no lo sientes? | Vas a 1.600 km/h y no lo notas | Aprobado y subido como Privado |
| **2** · 14–20 dic | Mar 15 | Short original | 004 · ¿Y si el Sol desapareciera? | Durante 8 minutos y 20 segundos no notarías nada | Animación en borrador: falta tu revisión y exportar |
| | Jue 17 | **Largo** | **003 · ¿Podemos perder la Voyager 1?** | Cómo llegó a un día luz y por qué está fallando ahora | Guion y voz aprobados; animación, título y portada en borrador. Falta la música (gasta créditos) y revisar el blog de la NASA |
| | Sáb 19 | Short recortado | 001-S02 · Si la Tierra no girara, el mar se mudaría | El mar se iría a los polos | Aprobado y subido como Privado |
| **3** · 21–27 dic | Mar 22 | Short original | 006 · ¿Y si tocaras una nube? | Solo te mojarías, pero una nube chica guarda unas 500 toneladas de agua | Animación en borrador |
| | Jue 24 | — | Sin video largo (Nochebuena) | — | La semana se usa para producir el 008 y el 009 |
| | Sáb 26 | Short recortado | 003-S01 · Si le mandas un hola, contesta en dos días | El día luz, en menos de un minuto | Propuesto en el guion 003; hay que armarlo |
| **4** · 28 dic–3 ene | Mar 29 | **Largo** | **008 · ¿Por qué hace frío si en enero estamos más cerca del Sol?** | Las estaciones no dependen de la distancia al Sol: dependen de la inclinación de la Tierra | Sol, Tierra y órbitas en `src/comun/espacio/`. Fecha: el perihelio es el 3 de enero |
| | Mié 30 | Short recortado | 008-S01 · El 3 de enero estamos más cerca del Sol | Y aun así en el norte hace frío | Sale del 008 |
| | Sáb 2 ene | Short recortado | 001-S03 · La Luna frena la Tierra: una concha guarda la prueba | Los días eran más cortos en la época de los dinosaurios | Aprobado y subido como Privado. Anticipa el 009 |
| **5** · 4–10 ene | Mar 5 | Short original | 005 · ¿Y si cayeras por un túnel que atraviesa la Tierra? | Llegarías al otro lado en 38 minutos y volverías a caer | Animación en borrador |
| | Jue 7 | **Largo** | **009 · ¿Qué pasaría si la Luna desapareciera?** | Qué cambiaría en las mareas, las noches y la Tierra | La Luna con caras y la Tierra existen. Es la continuación natural del 001 |
| | Sáb 9 | Short recortado | 009-S01 | El dato más fuerte del 009 | Sale del 009 |
| **6** · 11–17 ene | Mar 12 | Short recortado | 003-S02 · Una computadora de 1977 que arreglaron a 24.000 millones de km | La reparación más lejana de la historia | Propuesto en el guion 003 |
| | Jue 14 | **Largo** | **010 · ¿Por qué Ajo puede regenerar su cuerpo y tú no?** | Qué hace un ajolote para volver a armar una pata, y qué les falta a nuestras células | Ajo, el canal de Xochimilco y la silueta del Short 007. Refuerza la marca |
| | Sáb 16 | Short original | 007 · ¿Y si pudieras regenerarte como un ajolote? | Al ajolote le vuelven a crecer patas y partes del corazón; a ti, solo el hígado y en parte | Animación en borrador. Se enlaza al 010 |
| | **Vie 15** | **Punto de control 1** | Ver "Qué mirar y cuándo" | | |
| **7** · 18–24 ene | Mar 19 | Short recortado | 010-S01 | El dato más fuerte del 010 | Sale del 010 |
| | Jue 21 | **Largo** | **011 · ¿Por qué nadie puede predecir un terremoto?** | Qué se sabe, qué no, y por qué la alerta sísmica da segundos y no días | El mapa plano existe. Para anunciantes: placas y ondas, sin víctimas ni destrucción |
| | Sáb 23 | Short recortado | 011-S01 | El dato más fuerte del 011 | Sale del 011 |
| **8** · 25–31 ene | Mar 26 | Short original | ¿Y si la Tierra girara el doble de rápido? | Días de 12 horas y pesarías un poco menos | Idea 7 de la lista de Shorts; lleva al 001 |
| | Jue 28 | **Largo** | **012 · El anillo de fuego del 6 de febrero** | Por qué la Luna a veces no tapa todo el Sol, desde dónde se ve y cómo mirarlo sin dañarte la vista | Sol, Luna, Tierra y mapa existen. Se ve en Chile, Argentina, Uruguay y Brasil |
| | Sáb 30 | Short recortado | 012-S01 · ¿Desde dónde se ve el anillo de fuego? | El mapa del eclipse | Sale del 012 |
| **9** · 1–7 feb | Mar 2 | Short original | ¿Y si llamaras a alguien a Marte? | Tu "hola" tardaría de 3 a 22 minutos; a la Voyager, un día | Idea 4 de la lista; lleva al 003 (el 4 de febrero la Voyager queda a un día luz del Sol) |
| | Jue 4 | **Largo** | **013 · Según el punto de control 1** | — | Se elige el 15 de enero |
| | Vie 5 | Short recortado | 012-S02 · Mañana: cómo mirar el anillo de fuego | Sin dañarte la vista | Sale del 012. Va el viernes porque el eclipse es el sábado |
| **10** · 8–14 feb | Mar 9 | Short recortado | 013-S01 | — | Sale del 013 |
| | Jue 11 | **Largo** | **014 · ¿Qué le pasa a tu cerebro cuando te enamoras?** | Qué partes del cerebro se encienden, y qué todavía se discute | No hay cuerpo humano dibujado: dibujarlo sirve para más videos del tipo "¿qué le hace X a tu cuerpo?" |
| | Sáb 13 | Short recortado | 014-S01 | — | Sale del 014. San Valentín es el domingo 14 |
| **11** · 15–21 feb | Mar 16 | Short original | ¿Y si saltaras en la Luna? | Subirías unas seis veces más alto | Idea 5 de la lista; lleva al 009 |
| | Jue 18 | **Largo** | **015 · Según los datos** | — | — |
| | Sáb 20 | Short recortado | 015-S01 | — | Sale del 015 |
| **12** · 22–28 feb | Mar 23 | Short original | El tipo de Short que mejor rindió | — | — |
| | Jue 25 | **Largo** | **016 · Según los datos** | — | — |
| | Sáb 27 | Short recortado | 016-S01 | — | Sale del 016 |
| | **Vie 26** | **Punto de control 2** | Ver "Qué mirar y cuándo" | | |

Los números 008 a 016 son provisorios: el número se fija cuando eliges el tema.
**Nota del 2026-12-07:** el 008 quedó para el Short navideño ("¿Y si repartieras tú todos los regalos de Navidad?",
propuesto para el miércoles 23 de diciembre). Los largos de este plan toman el número siguiente libre cuando los elijas.

### Candidatos para 013, 015 y 016 (se eligen con los datos)

| Familia | Candidatos |
|---|---|
| Espacio | ¿Qué pasaría si cayeras en un agujero negro? |
| "¿Qué pasaría si…?" de la Tierra | ¿Y si la Tierra girara el doble de rápido? (versión larga) |
| Cuerpo humano | ¿Qué le hace el café a tu cerebro? · ¿Qué pasaría si dejaras de dormir? (los dos aprovechan el dibujo del 014) |
| Mente y tiempo | ¿Por qué cada año se pasa más rápido? |
| Reserva | **002 · El Niño**: ya está animado, pero lo pusiste en pausa y sus cifras vencen. Volver a usarlo exige guion v2 con los datos nuevos de la NOAA y el ENFEN y narrar de nuevo las escenas que cambian. Solo si lo decides tú |

Regla: se repite la **familia** de tema que funcionó, nunca el mismo video con otra pregunta.

## Cuándo tiene que estar listo cada video largo nuevo

Para no correr: el **guion aprobado dos semanas antes** y la **animación aprobada el lunes** de la semana en
que sale.

| Video | Sale | Guion aprobado antes del | Animación aprobada antes del |
|---|---|---|---|
| 008 · estaciones | Mar 29 dic | 14 dic | 28 dic |
| 009 · Luna | Jue 7 ene | 21 dic | 4 ene |
| 010 · Ajo regenera | Jue 14 ene | 28 dic | 11 ene |
| 011 · terremotos | Jue 21 ene | 4 ene | 18 ene |
| 012 · eclipse | Jue 28 ene | 11 ene | 25 ene |
| 013 · según datos | Jue 4 feb | 18 ene | 1 feb |
| 014 · cerebro | Jue 11 feb | 25 ene | 8 feb |
| 015 · según datos | Jue 18 feb | 1 feb | 15 feb |
| 016 · según datos | Jue 25 feb | 8 feb | 22 feb |

## Qué mirar y cuándo

Todo está en YouTube Studio → Estadísticas. Las referencias son aproximadas, no reglas de YouTube: sirven
para comparar, y lo que más enseña es comparar los videos del canal entre sí.

**Cada video largo, a las 48 horas y a los 7 días:**

| Métrica (cómo se llama en Studio) | Qué te dice | Referencia aproximada |
|---|---|---|
| Porcentaje de clics de las impresiones | Si el título y la portada atraen | Más de 4 % |
| Retención de la audiencia a los 0:30 | Si el gancho funciona | Que siga más de la mitad |
| Porcentaje medio visto | Si el video sostiene | 35 a 45 % en 8 minutos |
| Fuentes de tráfico | De dónde llega la gente: búsqueda, inicio, sugeridos, Shorts | — |

Si el porcentaje de clics es bajo, el problema es el título o la portada. Si la gente se va antes de los 30
segundos, el problema es el gancho.

**Cada Short, a los 7 días:** "Vistas frente a deslizamientos" (cuántos se quedaron a verlo en vez de pasar
de largo; Studio también lo llama "Se quedaron para mirar") y suscriptores ganados. Compáralos entre ellos.

**Punto de control 1 · viernes 15 de enero** (4 largos: 001, 003, 008, 009, y unos 9 Shorts):
1. ¿Qué largo tuvo más clics y cuál retuvo mejor a los 30 segundos?
2. ¿Qué Short trajo más suscriptores?
3. ¿De dónde vinieron las vistas?
4. **Decisión:** el tema del 013 (y una primera idea para 015 y 016) sale de la familia que ganó.

**Punto de control 2 · viernes 26 de febrero** (11 largos y unos 23 Shorts):
1. Suscriptores y horas de reproducción acumuladas contra la meta: **1.000 suscriptores y 8.000 horas en 12
   meses** (las reglas nuevas del Programa de socios rigen desde el 1 de febrero de 2027). Para llegar en un
   año hacen falta unas 670 horas por mes en promedio.
2. Suscriptores por cada 1.000 vistas: cuál tipo de video convierte mejor.
3. **Decisión:** el plan de las 12 semanas siguientes y si el ritmo semanal se sostiene.

**No juzgar el canal entero antes de unos 20 videos largos** (abril o mayo de 2027).

## Lo que cuesta

- **Tu tiempo: unas 3 o 4 horas por semana.** Aprobar un guion (30 min), escuchar una narración (15 min),
  revisar una animación y pedir ajustes (45–60 min), aprobar título y portada (10 min), publicar con pantalla
  final y tarjetas (30 min), revisar dos Shorts (20 min), métricas y comentarios (30–45 min). La producción
  la hace Claude en sesiones aparte.
- **Créditos de ElevenLabs (40.000 por mes, se renuevan el 3 de cada mes):** con música propia en cada video
  entran unos 4 largos por mes. Diciembre alcanza (música del 003 y el 008 completo); **enero y febrero quedan
  justos**. Para tener margen: reutilizar tramos de música en algunos videos, como en los Shorts. Cada
  generación se pregunta antes.

## Si una semana se complica, qué se cae primero

1. El Short del sábado.
2. El Short del martes.
3. Se corre el largo una semana. **Nunca se publica un largo sin revisar:** un video flojo daña más que una
   semana sin video.

Si a mitad de enero se ve que el ritmo no llega, el primer ajuste es pasar a **3 largos por mes**, no bajar
la calidad.

## Fechas a tener en cuenta

| Fecha | Qué pasa | Cómo se usa |
|---|---|---|
| ~14 dic | Vence la autorización de `subir.mjs` (modo "Prueba" de Google) | Renovarla antes |
| 24 y 31 dic | Nochebuena y Nochevieja | Sin largo esa semana o se adelanta al martes |
| 3 ene | La Tierra en el punto más cercano al Sol (perihelio) | 008 y su Short |
| 3 ene, 3 feb | Se renuevan los créditos de ElevenLabs | — |
| 1 feb | Rigen los requisitos nuevos del Programa de socios (8.000 horas o 20 millones de vistas en Shorts) | Meta del punto de control 2 |
| 4 feb | La Voyager 1 queda a un día luz del Sol (EarthSky; verificar) | Short de Marte que lleva al 003 |
| 6 feb (sábado) | Eclipse anular, el "anillo de fuego" | 012 y sus dos Shorts |
| 14 feb (domingo) | San Valentín | 014 |

Todos los datos de los videos nuevos se verifican en fuentes confiables al escribir cada guion.
