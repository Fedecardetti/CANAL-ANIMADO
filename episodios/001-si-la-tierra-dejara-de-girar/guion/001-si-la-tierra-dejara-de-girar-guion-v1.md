# 001 · ¿Qué pasaría si la Tierra dejara de girar? — Guion v1

- **Estado:** aprobado (2026-12-03)
- **Fecha:** 2026-12-03
- **Formato:** horizontal 1920×1080 (+ Shorts derivados)
- **Duración estimada:** 7:44 de narración a 150 palabras por minuto (1160 palabras).
  Con las pausas entre escenas, el video final debería quedar apenas por encima de los 8 minutos
  (desde 8 minutos YouTube permite anuncios en el medio). La duración real sale del audio generado.
- **Narrador:** voz sintética en español neutro, tuteo (ver `canal/voz.md`).
- **Basado en:** —

## Idea en una frase

Detenemos la Tierra dos veces —de golpe y despacio— para entender por qué gira, qué
sostiene su rotación y descubrir que, en realidad, ya se está frenando.

## Público y gancho

- **Para quién:** cualquier persona curiosa que alguna vez se hizo la pregunta. Sin conocimientos previos.
- **Qué lo hace hacer clic:** la pregunta del título, buscada y clásica.
- **Qué lo retiene:** el gancho le dice que ahora mismo va a más de mil km/h sin sentirlo
  (dato personal + pregunta abierta), y la escena 2 promete una respuesta al final:
  "en cierto modo, ya está pasando".

### Los dos mejores ganchos (de cinco probados)

Puntaje de `hookscore.py` sobre una traducción fiel al inglés, porque el script no entiende
español (sobre el texto en español da puntajes sin sentido). Es una guía, no una predicción.

**A · ELEGIDO — 77/100, STRONG — fórmula "La pregunta"**

> Ahora mismo te mueves a más de mil kilómetros por hora… y nunca lo sentiste. ¿Por qué?
> ¿Y qué pasaría si eso se detuviera de golpe?

| Concreción | Le habla a "tú" | Qué está en juego | Intriga | Brevedad |
|---|---|---|---|---|
| 68 | 96 | 88 | 76 | 86 |

Funciona porque convierte una pregunta de libro en algo que le pasa al espectador ahora
mismo, abre dos preguntas que el video responde y confirma lo que prometió el título.
"Más de mil km/h" es cierto en todas las capitales de habla hispana.

**B · 62/100, WORKABLE — fórmula "La pregunta"**

> Ahora mismo te mueves más rápido que el sonido y nunca lo sentiste. ¿Por qué? ¿Y qué
> pasaría si eso se detuviera?

Más llamativo, pero **solo es exacto por debajo de unos 42° de latitud**: vale para casi
toda Latinoamérica y el sur de España, pero no para el norte de España ni la Patagonia.
Por eso no es el elegido.

Descartados (puntaje 38–49): "no te mataría la noche, te mataría el viento", "todos creen
que saldríamos volando", "¿y si se detuviera a las nueve de la mañana?", "en los próximos
ocho minutos…".

## Título y portada (propuestas)

Largo revisado con `title.py` (YouTube corta cerca de 60 caracteres en escritorio y 40 en celular).

- **Título 1:** ¿Qué pasaría si la Tierra dejara de girar? — 42 caracteres. Es la búsqueda
  exacta que hace la gente. En celular se ve "¿Qué pasaría si la Tierra dejara de…", y se entiende.
- **Título 2:** La Tierra se está frenando. ¿Y si se detuviera? — 47 caracteres. Más intriga,
  menos búsqueda.
- **Portada:** el personaje agarrado a un poste de luz, estirado horizontalmente por el
  viento, con la Tierra detrás con marcas de frenado. Texto (2 palabras, distintas del
  título): **"1.674 KM/H"**. Fondo oscuro, personaje y texto en colores cálidos para que
  se lea a tamaño miniatura.

Se terminan de pulir con la skill `yt-package` cuando el guion esté aprobado.

## Guion por escenas

Tiempos estimados a 150 palabras por minuto.

### Escena 1 · Gancho · 0:00–0:10 (26 palabras)

> Ahora mismo te mueves a más de mil kilómetros por hora… y nunca lo sentiste. ¿Por qué? ¿Y qué pasaría si eso se detuviera de golpe?

- **En pantalla:** el personaje, sentado en un sillón, sopla un café. Zoom out continuo:
  sala → casa → ciudad → la Tierra girando en el espacio. Un velocímetro aparece en la
  esquina y sube hasta "+1.000 km/h". En "de golpe": la Tierra se frena en seco, el café
  sale volando del cuadro. Medio segundo de negro.
- **Sonido:** ambiente tranquilo → "whoosh" del zoom → chirrido de frenos → silencio.

### Escena 2 · La promesa · 0:10–0:27 (42 palabras)

> Hoy vamos a detener la Tierra dos veces. Primero de golpe, como en las películas. Después muy despacio, como lo haría la naturaleza. Y al final vas a saber si esto puede pasar de verdad… porque, en cierto modo, ya está pasando.

- **En pantalla:** dos fichas entran una tras otra: "Escenario 1: de golpe" y
  "Escenario 2: despacio". En "ya está pasando", la Luna asoma por una esquina con cara
  de culpable (pista del final).
- **Sonido:** entra la música de fondo.

### Escena 3 · ¿Por qué no lo sentimos? · 0:27–0:56 (71 palabras)

> Empecemos por lo raro: si vamos tan rápido, ¿por qué no lo notamos? Por la misma razón que no lo notas en un avión. A novecientos kilómetros por hora, puedes servirte un vaso de agua sin derramar una gota. El cuerpo no siente la velocidad. Siente los cambios de velocidad: los arranques, las curvas, los frenazos. Y la Tierra lleva miles de millones de años girando sin dar un solo frenazo.

- **En pantalla:** el personaje en un avión se sirve agua, tranquilo. Corte: el personaje
  en un auto que frena y se va hacia adelante. Texto: "No sentimos la velocidad. Sentimos
  los cambios."
- **Sonido:** ambiente de cabina → frenazo corto.

### Escena 4 · ¿Qué tan rápido vas tú? · 0:56–1:31 (89 palabras)

> Ahora, ¿qué tan rápido vas tú? Depende de dónde vivas. La Tierra da una vuelta completa en casi veinticuatro horas. En el ecuador, eso significa recorrer cuarenta mil kilómetros en un día. Por eso en Quito vas a unos mil seiscientos setenta kilómetros por hora. En Ciudad de México, a unos mil quinientos ochenta. En Buenos Aires, a unos mil trescientos ochenta. En Madrid, a unos mil doscientos setenta y cinco. Y en los polos, casi a cero: ahí solo giras sobre ti mismo, como una bailarina muy lenta.

- **En pantalla:** infografía. Globo que gira con ciudades marcadas y barras de velocidad
  que crecen: Quito 1.674 · Ciudad de México 1.579 · Buenos Aires 1.378 · Madrid 1.275 ·
  Polo ≈ 0 km/h. Al final, el personaje con gorro de lana gira lentamente sobre el Polo Norte.
- **Sonido:** "pop" suave por cada barra.

### Escena 5 · Escenario 1: el frenazo · 1:31–2:01 (74 palabras)

> Escenario uno. Son las nueve de la mañana y, sin aviso, la Tierra se detiene. El suelo se queda quieto. Pero todo lo que no está sujeto a la roca sigue moviéndose a la misma velocidad que antes, hacia el este. Tú, tu silla, tu café, los autos, el agua del mar y el aire. Cerca del ecuador, todo eso sale disparado a casi mil setecientos kilómetros por hora. Más rápido que el sonido.

- **En pantalla:** ficha "Escenario 1: de golpe". Reloj en 9:00. Una calle ilustrada: todo
  lo suelto se desliza en bloque hacia la derecha, con una flecha "ESTE →" y un contador
  "1.674 km/h". Tono de caricatura, **sin violencia gráfica**: objetos y personaje salen
  del cuadro, nunca se muestran impactos.
- **Sonido:** chirrido de frenos gigante, "whoosh" largo.

### Escena 6 · No, no saldrías al espacio · 2:01–2:18 (43 palabras)

> Y antes de que lo preguntes: no, no saldrías volando al espacio. Para escapar de la gravedad de la Tierra harían falta más de cuarenta mil kilómetros por hora. Te quedarías aquí abajo. Lo cual, en este caso, no es una buena noticia.

- **En pantalla:** el personaje sale en un arco que sube un poco y vuelve a bajar. Línea
  punteada hacia el espacio: "Velocidad de escape: 40.270 km/h". Barras: 1.674 frente a 40.270.
- **Sonido:** "boing" cómico al no despegar.

### Escena 7 · El viento · 2:18–2:41 (57 palabras)

> Porque el aire tampoco frena. El viento más rápido jamás medido cerca del suelo sopló dentro de un tornado en Oklahoma, en mil novecientos noventa y nueve: unos cuatrocientos ochenta kilómetros por hora. En el ecuador, este viento sería tres veces y media más rápido. Y no se quedaría en una ciudad: barrería casi todo el planeta.

- **En pantalla:** barras comparativas: "Tornado de Oklahoma, 1999: 484 km/h" frente a
  "Viento del frenazo: 1.674 km/h". Luego, mapa del mundo con líneas de viento corriendo hacia el este.
- **Sonido:** viento creciente.

### Escena 8 · Los océanos · 2:41–3:05 (61 palabras)

> Con los océanos pasaría lo mismo. Toda esa agua seguiría avanzando hacia el este y entraría en los continentes como una ola gigantesca. Los únicos con algo de suerte estarían cerca de los polos, donde la velocidad de rotación es casi cero. Para el resto del planeta, sería un día terrible. Un día que, por cierto, ahora duraría un año entero.

- **En pantalla:** corte transversal estilizado: el océano se inclina y avanza sobre la
  costa. Un pingüino en el polo mira tranquilo. En "un año entero": un calendario que pasa
  365 hojas a toda velocidad.
- **Sonido:** ola → silencio → hojas de calendario.

### Escena 9 · Escenario 2: despacio · 3:05–3:47 (105 palabras)

> Por suerte, el escenario uno es imposible. La Tierra gira desde que se formó, hace unos cuatro mil quinientos millones de años, a partir de una nube de gas y polvo que ya daba vueltas. Y en el espacio no hay aire ni suelo que la frenen: sigue girando por pura inercia, como un trompo en un lugar sin roce. Nada puede detenerla de golpe. Y casi nada la frena… pero eso lo dejamos para el final. Así que probemos la versión realista: la Tierra se frena muy despacio, a lo largo de miles de años. Nadie sale volando. Pero el planeta cambia por completo.

- **En pantalla:** una nube de gas y polvo que gira y se condensa en planetas; la Tierra
  nace girando. Un trompo que gira solo en el vacío. En "casi nada": la Luna vuelve a
  asomar un segundo. Ficha "Escenario 2: despacio": la Tierra gira cada vez más lento
  mientras un contador de "duración del día" sube: 24 h → 100 h → 1.000 h…
- **Sonido:** la música cambia a un tono más misterioso.

### Escena 10 · Un día que dura un año · 3:47–4:09 (55 palabras)

> Primer cambio: el día. Aunque la Tierra dejara de girar sobre sí misma, seguiría dando vueltas alrededor del Sol. Así que el Sol cruzaría el cielo una sola vez al año. Seis meses de día. Seis meses de noche. Un lado del planeta se calentaría durante meses, mientras el otro se congela en la oscuridad.

- **En pantalla:** órbita vista desde arriba: la Tierra, sin girar, da la vuelta al Sol.
  Una marca en su superficie mira al Sol y, medio año después, le da la espalda. Dos
  termómetros: lado de día en rojo, lado de noche en azul.
- **Sonido:** —

### Escena 11 · El mar se muda · 4:09–4:40 (78 palabras)

> Segundo cambio, y el más extraño: el mar se mudaría. La Tierra no es una esfera perfecta. Al girar, se ensancha en el ecuador, como una masa de pizza que haces girar en el aire. Hoy, el nivel del mar en el ecuador está unos veintiún kilómetros más lejos del centro del planeta que en los polos. Sin el giro, el agua buscaría los lugares más cercanos al centro de la Tierra. Y esos lugares son los polos.

- **En pantalla:** el personaje, de pizzero, hace girar una masa que se ensancha. Luego,
  silueta de la Tierra con el ensanchamiento exagerado y una cota "21 km". Flechas de agua
  que corren hacia los polos.
- **Sonido:** —

### Escena 12 · El nuevo mapa del mundo · 4:40–4:59 (47 palabras)

> Un análisis de la empresa de mapas Esri simuló el resultado. Dos océanos enormes, uno en cada polo. Y en el medio, un único supercontinente que rodea el planeta entero a lo largo del ecuador. Curiosamente, el océano del sur sería el más grande de los dos.

- **En pantalla:** mapa animado: el agua se retira del ecuador y se acumula en los polos;
  aparece una banda de tierra continua. Etiquetas: "Océano norte", "Océano sur (el más
  grande)", "Supercontinente ecuatorial". Crédito chico: "Según el análisis de W. Fraczek (Esri)".
  **Ilustración propia** basada en los resultados: no copiar los mapas de Esri.
- **Sonido:** agua que se retira.

### Escena 13 · Clima y peso · 4:59–5:31 (80 palabras)

> Tercer cambio: el clima. Los huracanes giran gracias a la rotación de la Tierra. Sin ella, no podrían formarse como los conocemos. El viento se volvería mucho más simple: grandes corrientes entre las zonas calientes y las frías. Cuarto cambio, uno más simpático: pesarías un poco más. Hoy, el giro te empuja levemente hacia afuera. Sin él, en el ecuador, una persona de setenta kilos pesaría unos doscientos cuarenta gramos más. Más o menos, un celular extra en el bolsillo.

- **En pantalla:** un huracán estilizado deja de girar y se deshace en flechas rectas.
  Después, el personaje sobre una balanza: "70 kg → 70,24 kg"; un celular aparece en su bolsillo.
- **Sonido:** "ding" de balanza.

### Escena 14 · La gran incógnita · 5:31–6:02 (78 palabras)

> Y quinto, la gran incógnita: el campo magnético. Es el escudo invisible que nos protege de las partículas que lanza el Sol, y nace del hierro líquido que se mueve en el núcleo del planeta. La rotación ayuda a organizar ese movimiento. ¿Qué pasaría sin ella? Honestamente, nadie lo sabe con certeza. Lo más probable es que el campo cambiara o se debilitara poco a poco, a lo largo de miles de años. Pero esto todavía se discute.

- **En pantalla:** corte de la Tierra: núcleo con remolinos de hierro líquido; líneas de
  campo que desvían partículas que llegan del Sol. En "nadie lo sabe": el personaje se
  encoge de hombros bajo un gran signo de pregunta.
- **Sonido:** zumbido grave del núcleo.

### Escena 15 · Ya está pasando · 6:02–6:36 (84 palabras)

> Y ahora sí, la pregunta del principio: ¿puede pasar esto de verdad? De golpe, no. Pero lo curioso es que la Tierra sí se está frenando. Ahora mismo. La principal culpable es la Luna. Su gravedad levanta las mareas, y el roce de esas mareas funciona como un freno muy suave. Cada siglo, el día se alarga casi dos milésimas de segundo. Y a cambio, la Luna se aleja de nosotros casi cuatro centímetros por año. Más o menos lo que crecen tus uñas.

- **En pantalla:** texto grande: "Ya está pasando". La Luna vuelve con su cara de culpable.
  Las mareas, como un abrazo que roza la Tierra y la frena. Contador "+1,7 milésimas de
  segundo por siglo". Una regla entre la Tierra y la Luna: "+3,8 cm por año", junto a una uña que crece.
- **Sonido:** vuelve el tema principal.

### Escena 16 · Los días de los dinosaurios · 6:36–6:55 (48 palabras)

> Parece nada, pero se acumula. Hace setenta millones de años, cuando todavía había dinosaurios, el día duraba unas veintitrés horas y media, y el año tenía trescientos setenta y dos días. Lo sabemos porque una almeja fósil guardó en su concha una capa por cada día que vivió.

- **En pantalla:** un dinosaurio mira su reloj de pulsera: "23:30 h". Una concha fósil
  con capas que se cuentan solas hasta "372 días".
- **Sonido:** "tic-tac".

### Escena 17 · ¿Se detendrá algún día? · 6:55–7:29 (84 palabras)

> ¿Y algún día se detendrá del todo? Tampoco. Lo máximo que puede pasar es que la Tierra termine girando al mismo ritmo que la Luna da vueltas a su alrededor, con días de varias semanas. Y eso tardaría unos cincuenta mil millones de años. Mucho antes, dentro de unos cinco mil millones de años, el Sol se habrá convertido en una gigante roja. Así que puedes estar tranquilo: al Sol se le acabará el combustible mucho antes de que la Tierra deje de girar.

- **En pantalla:** línea de tiempo: Hoy → 5.000 millones de años: "el Sol, gigante roja" →
  50.000 millones de años: "Tierra sincronizada con la Luna" (fuera de la pantalla, la
  cámara tiene que alejarse para llegar).
- **Sonido:** —

### Escena 18 · Cierre · 7:29–7:44 (38 palabras)

> Así que la próxima vez que te sirvas un café sin derramarlo, recuerda: vas a más de mil kilómetros por hora, y todo está en orden. ¿Qué otra cosa del planeta quieres que detengamos? Déjalo en los comentarios.

- **En pantalla:** vuelta al principio: el personaje en su sillón con el café (cierra el
  círculo del gancho). El velocímetro "+1.000 km/h" con un pulgar arriba. Texto final:
  "¿Qué detenemos ahora?"
- **Sonido:** la música cierra.

## Fuentes de los datos

| Dato | Fuente |
|------|--------|
| Radio ecuatorial 6.378 km, rotación 23,93 h (día sidéreo), velocidad de escape 11,19 km/s (≈ 40.270 km/h) | NASA, Earth Fact Sheet — https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html |
| Velocidad de rotación: 1.674 km/h en el ecuador y por ciudad (Quito 1.674, CDMX 1.579, Buenos Aires 1.378, Madrid 1.275) | Cálculo propio: circunferencia ecuatorial / día sidéreo × coseno de la latitud. Coincide con la fórmula de Astronomy — https://www.astronomy.com/science/what-happens-if-earth-stops-rotating/ |
| Velocidad del sonido ≈ 1.235 km/h a nivel del mar | Valor físico estándar (343 m/s a 20 °C) |
| La Tierra gira desde su formación (~4.540 millones de años) porque heredó el giro de la nube de gas y polvo que la formó; en el espacio nada la frena salvo las mareas | Space.com — https://www.space.com/41626-why-does-earth-rotate.html · Live Science — https://www.livescience.com/63408-why-does-earth-rotate.html |
| Frenazo: lo que no está sujeto sigue hacia el este; el aire sigue a la misma velocidad; olas gigantes; sin rotación el día dura un año | Space.com — https://www.space.com/what-if-earth-stopped-spinning.html · Universe Today — https://www.universetoday.com/26623/what-would-happen-if-the-earth-stopped-spinning/ · Maptive — https://www.maptive.com/what-would-happen-if-the-earth-stopped-rotating/ |
| Viento más rápido medido: ~484 km/h (301 mph ± 20), tornado de Bridge Creek–Moore, Oklahoma, 3/5/1999, radar Doppler on Wheels | NOAA NSSL — https://www.nssl.noaa.gov/about/history/may3rd · NWS Norman — https://www.weather.gov/oun/events-19990503 |
| Nivel del mar en el ecuador ~21,4 km más lejos del centro que en los polos; sin rotación: dos océanos polares y un supercontinente ecuatorial; la cuenca sur tendría más capacidad | Esri ArcUser, W. Fraczek — https://www.esri.com/about/newsroom/arcuser/what-would-happen-if-earth-stopped-spinning |
| Sin rotación desaparece el efecto Coriolis y la circulación del aire se simplifica | Maptive (arriba) · Space.com (arriba) |
| Peso en el ecuador: +0,35 % sin rotación (70 kg → +243 g) | Cálculo propio: ω²R / g con los datos de la NASA (arriba) |
| Campo magnético: la rotación organiza el geodínamo; sin ella probablemente se debilitaría en miles de años; no hay certeza | Wikipedia, "Dynamo theory" — https://en.wikipedia.org/wiki/Dynamo_theory · HowStuffWorks — https://science.howstuffworks.com/science-vs-myth/what-if/what-if-earth-stopped-spinning.htm · WorldAtlas — https://space.worldatlas.com/space/what-if-earth-stopped-spinning.html |
| El día se alarga ~1,7 ms por siglo por las mareas | Scientific American — https://www.scientificamerican.com/article/earth-rotation-summer-solstice/ |
| La Luna se aleja ~3,8 cm por año, "más o menos lo que crecen las uñas" | EarthSky — https://earthsky.org/tonight/wayward-moon-receding-from-earth/ |
| Hace 70 millones de años: día de ~23,5 h, año de 372 días (capas diarias de un rudista fósil, *Torreites sanchezi*) | de Winter et al. 2020, *Paleoceanography and Paleoclimatology* (AGU) — https://news.agu.org/press-release/ancient-shell-shows-days-were-half-hour-shorter-70-million-years-ago/ |
| Acoplamiento Tierra–Luna en ~50.000 millones de años (estimación aproximada); el Sol será gigante roja en ~5.000 millones | Live Science — https://www.livescience.com/space/the-moon/will-earth-ever-lose-its-moon · Universe Today — https://www.universetoday.com/128350/will-earth-lock-moon/ |

## Recursos externos y licencias

| Recurso | Fuente | Licencia |
|---------|--------|----------|
| Narración | ElevenLabs (voz por elegir) | Plan Starter: uso comercial permitido |
| Música de fondo | ElevenLabs Music (a generar) | Plan Starter |
| Efectos de sonido | ElevenLabs Sound Effects (a generar) | Plan Starter |

Nada de terceros en la imagen: todo se ilustra desde cero. El mapa de la escena 12 es una
ilustración propia basada en los resultados de Esri, no una copia de sus mapas.

## Shorts posibles (a confirmar con `yt-shorts` sobre el video terminado)

1. Escenas 3–4: "¿Por qué no sientes que vas a más de mil km/h?"
2. Escenas 11–12: "Si la Tierra se detuviera, el mar se mudaría a los polos."
3. Escenas 15–16: "La Luna está frenando la Tierra (y los dinosaurios lo sabían)."

## Descripción de YouTube (borrador)

¿Qué pasaría si la Tierra dejara de girar? Lo probamos dos veces: de golpe y muy despacio.
Y al final, la sorpresa: la Tierra ya se está frenando.

(Fuentes, capítulos y descripción completa con `yt-seo` y `yt-chapters` cuando el video
esté exportado.)

## Notas

- El personaje recurrente todavía no tiene diseño ni nombre; en este guion es "el personaje".
- Para la voz, la narración se genera por escena, con `previous_text`/`next_text` para que
  no haya saltos entre escenas.
- Los "…" de la narración marcan pausas; si la voz no las respeta, se ajusta en la generación.
