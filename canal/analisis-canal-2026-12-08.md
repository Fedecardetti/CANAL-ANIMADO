# Análisis del canal y del nicho · 8 de diciembre de 2026

Estado: análisis para elegir el próximo video largo. No cambia el plan en borrador (`canal/plan-publicacion-v1.md`)
ni elige temas: eso lo decide el usuario.

## 1. El canal hoy

Datos públicos leídos el 2026-12-08 a la noche (página del canal y de cada video, sin sesión). 10 suscriptores.
**La pestaña "Videos" está vacía:** el 001 largo está subido como Privado y no se publicó.

| Short (público) | Publicado | Dura | Vistas | Me gusta | Me gusta por vista | Se quedaron a mirarlo (Studio, 2 h) |
|---|---|---|---|---|---|---|
| 001 S01 v1 · La Tierra gira. ¿Por qué no lo sientes? | 7 dic | 26 s | 1.067 | 14 | 1,3 % | 26,2 % |
| 001 S02 v1 · Si la Tierra no girara, el mar se mudaría | 7 dic | 46 s | 1.025 | 11 | 1,1 % | — |
| 001 S03 v1 · La Luna frena la Tierra: una concha guarda la prueba | 7 dic | 46 s | 1.208 | 21 | 1,7 % | — |
| 001 S01 v2 · ¿A cuántos km/h gira tu ciudad? | 8 dic | 49 s | 698 | 16 | 2,3 % | 54,3 % |
| 004 · La luz del Sol que ves tiene 8 minutos | 8 dic | 37 s | 841 | 27 | **3,2 %** | 54,7 % |
| 005 · Caerías para siempre en este túnel | 8 dic | 33 s | 904 | 11 | 1,2 % | 46,5 % (1 comentario) |

Ojo: en el canal están públicos los **S02 y S03 v1** del 001 (formato viejo). Sus v2 no aparecen (la API ya no los
encontró). El S01 v1 y el S01 v2 cuentan lo mismo y están públicos los dos.

**Lectura honesta:** los seis rondan las 700 a 1.200 vistas, que es el primer lote de prueba que YouTube le da a todo
Short nuevo. Con esas diferencias **no se puede elegir un tema por vistas**. Lo que sí se ve: el formato v2 duplicó
cuántos se quedan a mirarlo (26 % → 54–55 %).

### La corrección más importante: publicar el video largo 001

El canal tiene seis Shorts y ningún video largo público. Quien llega desde un Short y entra al canal no encuentra nada
largo para ver, y las horas de reproducción que pide el Programa de socios salen de los largos. El 001 está aprobado,
exportado y subido; solo le falta la portada, que pide verificar el teléfono del canal.

**Esta semana:** verificar el teléfono (Studio → Configuración → Canal → Acceso a funciones), subir la portada
`episodios/001-si-la-tierra-dejara-de-girar/portada/001-si-la-tierra-dejara-de-girar-portada-v1.png`, publicar el 001 y
enlazarlo como "video relacionado" en los Shorts del 001.

### Tres cosas que ya funcionan (no romperlas)

1. **El formato v2 de los Shorts:** vertical a pantalla completa, primer cuadro en movimiento, el dato en la primera
   frase. 54–55 % se quedan a mirarlo, contra 26 % del formato viejo.
2. **El dato que te involucra:** los dos Shorts con más Me gusta por vista te ponen a ti en la escena: "la luz que ves
   tiene 8 minutos" (3,2 %) y "a cuántos km/h gira tu ciudad" (2,3 %).
3. **La pregunta del final:** el 005 trajo el primer comentario, con una pregunta de verdad. Contestarlo rápido (ya
   está hecho) es lo que arma la conversación.

### Qué no hacer todavía

- No elegir ni descartar temas por las vistas de los Shorts: hasta los 7 días (y los puntos de control del plan) es ruido.
- No copiar el largo de la competencia: sus videos más vistos duran de 14 a 28 minutos, pero eso viene de canales con
  millones de suscriptores. Para Curiosolote sigue la meta de 8 a 10 minutos.

## 2. Qué funciona en el nicho

Últimos 30 videos largos de 8 canales de ciencia en español (CuriosaMente, QuantumFracture, CdeCiencia, La Hiperactina,
El Robot de Platón, CienciaDeSofa, Astrum Español y Ter), sin los de menos de 2 semanas: 225 videos. Se ordenan por
**cuántas veces superaron la mediana de su propio canal** (herramienta `swipe.py` de la skill `yt-viral`).

| Veces la mediana | Canal | Título | Qué lo engancha (interpretación) |
|---|---|---|---|
| 7,3 | La Hiperactina | OZEMPIC: La realidad detrás del FÁRMACO para PERDER PESO | Tu cuerpo + tema del momento |
| 7,1 | CienciaDeSofa | Este es el elemento más denso posible | Superlativo |
| 5,4 | QuantumFracture | La IA Ha Resuelto un Problema del Milenio. Lo Preocupante Viene Ahora. | Noticia del momento |
| 5,0 | El Robot de Platón | Se Viene un Súper El Niño: ¿Qué lo Hace Diferente Esta Vez? | Noticia del momento |
| 4,8 | La Hiperactina | Tu cerebro no está roto: puedes recuperar tu atención | Tu cuerpo |
| 4,7 | El Robot de Platón | ¿Se Viene un Súper Terremoto? | Algo que te puede pasar |
| 4,6 | CuriosaMente | ¿El futbol se inventó en México? | Identidad del público |
| 4,2 | CuriosaMente | ¿Cómo vencer la procrastinación? | Tu vida diaria |
| 3,9 | Astrum Español | El Hubble ha detectado algo descomunal a toda velocidad por el espacio | Descubrimiento reciente |
| 3,6 | El Robot de Platón | ¿Qué Pasaría si una IA Resolviera TODOS los Problemas Matemáticos del Milenio? | "¿Qué pasaría si…?" atado a una noticia |
| 3,3 | CienciaDeSofa | Este es el elemento más escaso del mundo | Superlativo |
| 3,3 | CuriosaMente | ¿Qué le hacen las "Bebidas Energéticas" a tu cuerpo? | Tu cuerpo |
| 3,1 | CdeCiencia | ¿Por qué están llegando TANTOS objetos INTERESTELARES al Sistema Solar? | Algo que está pasando ahora |

Los que menos rindieron incluyen "¿Y Si el Fútbol Sucediera a la Velocidad de la Luz?" (0,20), "¿Podrías SOBREVIVIR en
el ESPACIO?" (0,25) y "¿Qué pasaría si tus RIÑONES dejaran de FUNCIONAR?" (0,39).

**Lo que comparten los que más rindieron:** algo **real y con consecuencia para quien mira**: le pasa a su cuerpo,
le puede pasar pronto, acaba de pasar o es "lo más ___ que existe". El "¿qué pasaría si…?" solo no alcanza: los
hipotéticos sueltos están entre los peores, y el mismo formato rinde 3,6 veces cuando va atado a una noticia. Es una
lectura de los títulos y los números, no una prueba de por qué funcionaron (los múltiplos no corrigen por antigüedad).

## 3. Lo que pasa ahora (diciembre–febrero)

- **El Niño muy fuerte:** la NOAA habla de un evento muy fuerte que sigue creciendo, con chance de ser histórico, y
  nueva actualización el 10 de diciembre. El 002 está en pausa por decisión del usuario; sigue en reserva.
- **Perihelio:** la Tierra pasa lo más cerca del Sol el 2 de enero de 2027 a la noche en América (3 de enero en hora
  universal), a unos 147,1 millones de km. En el sur es verano y en el norte, invierno.
- Gemínidas (mediados de diciembre), superluna del 23 de diciembre, Cuadrántidas (4 de enero) y el eclipse anular del
  6 de febrero, que ya está en el plan (012).

## 4. Ideas para el próximo video largo

Después del 001 (publicarlo) y del 003 Voyager (falta tu revisión), en este orden:

| # | Título de trabajo | Qué promete | Por qué ahora | Qué existe ya | Costo |
|---|---|---|---|---|---|
| **1** | **¿Por qué hace frío si en enero estamos más cerca del Sol?** | Las estaciones no dependen de la distancia al Sol: dependen de la inclinación; y por qué en el sur la Navidad es en verano | Fecha real: el perihelio es el 2 de enero. Es una consecuencia que el espectador siente (el frío o el calor de hoy) | Sol, Tierra y órbitas del 001 y del 004; ya estaba en el plan (008, 29 de dic) | Bajo. Para salir antes del 2 de enero, el guion tiene que aprobarse esta semana |
| 2 | ¿Y si tuvieras una cucharada de estrella de neutrones? | Una escalera de densidades, del agua y el osmio hasta una estrella de neutrones, con Ajo cargando la cuchara | Superlativo: "el elemento más denso posible" rindió 7,1 veces su mediana. No vence: sirve cualquier semana | Espacio, estrellas y Ajo; el resto es infografía | Medio |
| 3 | ¿Por qué nadie puede predecir un terremoto? | Qué se sabe, qué no, y por qué la alerta sísmica da segundos y no días | "¿Se viene un súper terremoto?" rindió 4,7. Toca a buena parte de Latinoamérica | Mapa plano; ya estaba en el plan (011) | Medio. Apto para anunciantes: placas y ondas, sin víctimas ni destrucción |
| 4 | ¿Qué le hace el café a tu cerebro? | Qué hace la cafeína y por qué te despierta (o no) | La familia "qué le hace X a tu cuerpo" es la que más rindió en el nicho (7,3; 4,8; 3,3) | Nada: hay que dibujar el cuerpo y el cerebro (después sirve para el 014 del cerebro enamorado) | Alto. Fuentes médicas confiables y nada de consejos de salud |

**Recomendado: el 1.** Tiene fecha real y cercana, usa piezas que ya existen, ya estaba en el plan y sigue la regla
del nicho: un dato real que le pasa a quien mira. Si no llega antes del 2 de enero, va el 2, que no tiene fecha.

Las cifras de las ideas 2 a 4 se verifican en fuentes confiables al escribir el guion: acá no se da ninguna.

## Fuentes

- Datos del canal y del nicho: páginas públicas de YouTube (pestañas de videos de cada canal y página de cada Short),
  leídas el 2026-12-08 sin sesión. Retención: análisis de Studio pegado por el usuario (ver `ESTADO.md`, historial
  "Primeras métricas de los Shorts").
- El Niño: resúmenes de la perspectiva de diciembre del Centro de Predicción Climática de la NOAA,
  https://gsmglobalnews.com/article/d20261119-gap0835-cpcoutlook1.html y https://www.thebrief.news/en/standard/article/50966/el-nino-has-strengthened-in-the-pacific-and-forecasters-expect-it-to-keep-building
  (verificar en la discusión oficial de ENSO de la NOAA antes de usar cifras).
- Perihelio 2027: https://earthsky.org/tonight/earth-comes-closest-to-sun-every-year-in-early-january/ y
  https://timeanddate.com/astronomy/perihelion-aphelion-solstice.html
- Diciembre 2026 en el cielo: https://www.teleamazonas.com/tendencias/entretenimiento/ciencia/son-eventos-astronomicos-quedan-resta-diciembre-134917/
- Enero 2027 (Cuadrántidas): https://starwalk.space/es/news/january-2022-meteor-showers-guide
