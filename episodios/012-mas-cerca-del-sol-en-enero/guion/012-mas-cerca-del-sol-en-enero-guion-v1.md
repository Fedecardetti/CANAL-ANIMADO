# 012 · Más cerca del Sol en enero… ¿y hace frío? — Guion v1

- **Estado:** aprobado el 2026-12-09 ("aprobados ambos")
- **Fecha:** 2026-12-08
- **Formato:** horizontal 1920×1080 (+ Shorts derivados)
- **Duración estimada:** 7:19 de narración a 150 palabras por minuto (1.097 palabras). Santiago lee a ≈ 155 por minuto,
  así que el audio rondaría 7:05. Con pausas de 1 s entre escenas y la pantalla final de 20 s, el video quedaría cerca de
  7:40: **menos de 8 minutos**. Para pasar los 8 (anuncios en el medio) se alargan las pausas y la pantalla final, nunca
  con texto de relleno (regla de `CLAUDE.md`), o se suma una escena en un guion v2. La duración real sale del audio.
- **Narrador:** voz sintética Santiago, español neutro, tuteo (ver `canal/voz.md`).
- **Basado en:** idea 1 de `canal/analisis-canal-2026-12-08.md` (en el plan en borrador figuraba como "008 ·
  estaciones"; toma el número libre 012). Pedido por el usuario el 2026-12-08 ("despues escribe el tema 1"). Mirada
  desde los dos hemisferios: el usuario vive en Argentina y el público es de todos los países de habla hispana.

## Idea en una frase

El 2 de enero la Tierra pasa lo más cerca del Sol de todo el año y aun así medio planeta está en invierno: las
estaciones no las decide la distancia, sino la inclinación del eje, que cambia el ángulo de la luz y el largo del día.

## Público y gancho

- **Para quién:** cualquier persona curiosa de habla hispana, del sur (Navidad con calor) o del norte (Navidad con
  frío). Sin conocimientos previos.
- **Qué lo hace hacer clic:** una fecha real y cercana (el 2 de enero) que contradice lo que casi todos creen.
- **Qué lo retiene:** el gancho abre "¿cómo puede haber invierno si estamos más cerca?"; la escena 2 pone la prueba
  (Buenos Aires con calor y Madrid con frío en el mismo diciembre) y promete la respuesta ("está torcida,
  literalmente"). El "¿y si vives cerca del ecuador?", Urano acostado y "¿y si la Tierra estuviera derecha?" sostienen
  la segunda mitad.

### Los dos mejores ganchos (de doce probados en tres rondas)

Puntaje de `hookscore.py` sobre una traducción fiel al inglés, porque el script no entiende español. Es una guía, no
una predicción. El que más bajó a todos fue "qué está en juego": se resolvió con "nunca vas a sentir…".

**A · ELEGIDO — 66/100, WORKABLE — fórmula "La pregunta"**

> Nunca vas a sentir el día en que la Tierra pasa más cerca del Sol. Es el dos de enero. Y ese día, medio planeta va a
> estar en pleno invierno. ¿Por qué?

| Concreción | Le habla a "tú" | Qué está en juego | Intriga | Brevedad |
|---|---|---|---|---|
| 74 | 76 | 62 | 59 | 86 |

Una fecha, una contradicción y la pregunta que el video contesta. Corto para el oído.

**B · 65/100, WORKABLE — fórmula "La pregunta"**

> El dos de enero vas a estar cinco millones de kilómetros más cerca del Sol que en julio, y no lo vas a sentir nunca.
> Medio planeta va a estar en invierno. ¿Por qué?

Más concreto (la cifra), pero más largo: la cifra queda para la escena 3.

Descartados (39–57): "esta Navidad, Buenos Aires va a rondar los veintinueve grados y Madrid los diez…" (sin "tú"),
"casi todos explicamos mal el verano…", "mientras alguien en Buenos Aires suda, alguien en Madrid lleva bufanda…".
La comparación Buenos Aires–Madrid quedó en la escena 2.

## Título y portada (propuestas)

Revisados con `title.py`.

- **Título 1:** 2 de enero: más cerca del Sol… ¿y hace frío? — 44 caracteres, 98/100. En celular se ve casi entero.
  Habla desde el norte; el video contesta desde los dos lados.
- **Título 2:** Navidad con calor o con nieve: ¿de qué depende? — 47 caracteres, 80/100. Más neutro entre hemisferios
  y más de identidad ("¿cómo pasas tú la Navidad?"), pero sin fecha ni número.
- **Portada:** la Tierra inclinada en el centro, partida en dos: la mitad de abajo con sol y Ajo en reposera con
  anteojos de sol; la de arriba con nieve y Ajo con bufanda y gorro. El Sol grande a un costado. Texto (distinto del
  título): **"¿DISTANCIA? NO"**. Fondo Noche, Ámbar en la mitad con sol y Turquesa claro en la de nieve.

Se terminan de pulir con `yt-package` cuando el guion esté aprobado.

## Guion por escenas

Tiempos estimados a 150 palabras por minuto. Todas las cifras de **En pantalla** están en "Fuentes de los datos".

### Escena 1 · Gancho · 0:00–0:13 (33 palabras)

> Nunca vas a sentir el día en que la Tierra pasa más cerca del Sol. Es el dos de enero. Y ese día, medio planeta va a estar en pleno invierno. ¿Por qué?

- **En pantalla:** desde el primer cuadro, la Tierra se acerca al Sol en su órbita y un calendario cae sobre la escena:
  "2 DE ENERO". Zoom a la Tierra: la mitad de arriba se cubre de nieve y la de abajo brilla con sol. Ajo, chiquito
  sobre la línea del ecuador, mira a un lado y al otro con la lupa.
- **Sonido:** entra la música; un viento helado de un lado y chicharras del otro.

### Escena 2 · La respuesta de siempre · 0:13–0:36 (57 palabras)

> Mucha gente piensa que el verano llega porque nos acercamos al Sol. Suena lógico. Pero en diciembre, en Buenos Aires, la máxima promedio ronda los veintinueve grados. Y en Madrid, los diez. Hoy vas a ver qué decide de verdad si en tu ciudad hace calor o frío. Y te adelanto algo: la respuesta está torcida. Literalmente.

- **En pantalla:** pantalla partida: a la izquierda Buenos Aires en diciembre, con sol fuerte y un termómetro "29 °C";
  a la derecha Madrid, con cielo gris y "10 °C". Ajo pasa de un lado al otro: con anteojos de sol, y con bufanda.
  En "torcida", la Tierra del centro se inclina de golpe.
- **Sonido:** "boing" seco cuando se inclina la Tierra.

### Escena 3 · Una órbita casi redonda · 0:36–1:03 (67 palabras)

> Empecemos por la distancia. La órbita de la Tierra no es un círculo perfecto: es apenas ovalada. El dos de enero pasamos a ciento cuarenta y siete millones de kilómetros del Sol. El cinco de julio, a ciento cincuenta y dos. Cinco millones de kilómetros parecen muchísimo, pero son apenas un tres por ciento. Si dibujaras la órbita en una hoja, no podrías distinguirla de un círculo.

- **En pantalla:** la órbita vista desde arriba, con el Sol y la Tierra; dos fichas en sus puntos: "2 de enero · 147,1
  millones de km" y "5 de julio · 152,1 millones de km". Primero la órbita exagerada (un óvalo marcado, como en los
  libros), después se "desinfla" a su forma real: un círculo casi perfecto, con el Sol apenas corrido del centro.
  Ajo la mide con una regla y se encoge de hombros: "3 %".
- **Sonido:** lápiz sobre papel.

### Escena 4 · La prueba · 1:03–1:30 (69 palabras)

> Y aquí está la prueba de que la distancia no es la respuesta. Si las estaciones dependieran de qué tan cerca está el Sol, toda la Tierra tendría verano al mismo tiempo: en enero. Pero en enero, Argentina, Chile y Uruguay están en verano, y México, España y Estados Unidos, en invierno. El mismo planeta, a la misma distancia, con dos estaciones opuestas. Algo más tiene que estar pasando.

- **En pantalla:** el mapa plano (`MapaPlano`) con un calendario "ENERO": los países del sur se pintan en Ámbar con un
  sol; los del norte, en Turquesa claro con un copo de nieve. En "algo más", un signo de pregunta grande sobre el mapa.
- **Sonido:** "pop" por cada país.

### Escena 5 · La Tierra está torcida · 1:30–2:02 (78 palabras)

> Ese algo es una inclinación. El eje de la Tierra, la línea imaginaria alrededor de la que gira, no está derecho: está inclinado unos veintitrés grados y medio. Y apunta siempre hacia el mismo lado del espacio, mientras damos la vuelta al Sol. Entonces, en una parte de la órbita, el hemisferio sur queda inclinado hacia el Sol. Y seis meses después, del otro lado de la órbita, el que queda inclinado hacia el Sol es el norte.

- **En pantalla:** la Tierra con su eje dibujado como una varilla y un transportador: "23,4°". Ajo empuja la varilla
  para enderezarla y no se mueve. Vista de la órbita completa: la Tierra da la vuelta con el eje siempre paralelo a sí
  mismo; en diciembre el sur mira al Sol ("verano en el sur"), en junio el norte ("verano en el norte").
- **Sonido:** "clic" del transportador.

### Escena 6 · La linterna · 2:02–2:38 (91 palabras)

> ¿Y por qué importa estar inclinado hacia el Sol? Haz la prueba con una linterna. Si apuntas derecho a la pared, la luz forma un círculo chico y brillante. Si la inclinas, la misma luz se estira en un óvalo más grande… y más débil. Con el Sol pasa lo mismo. En diciembre, en Buenos Aires, el Sol del mediodía sube casi hasta arriba: setenta y nueve grados. En junio, apenas treinta y dos. Así, cada metro cuadrado de suelo recibe en diciembre casi el doble de energía que en junio.

- **En pantalla:** Ajo con una linterna frente a una pared: círculo chico y brillante; la inclina y la luz se estira en
  un óvalo pálido. Después, un suelo con un cuadrado de un metro: los rayos del Sol de diciembre (79°) caen casi
  verticales y lo llenan; los de junio (32°) llegan acostados y se reparten. Barra comparativa: "diciembre ≈ 1,85 ×
  junio".
- **Sonido:** "clic" de la linterna.

### Escena 7 · Días largos, días cortos · 2:38–3:11 (83 palabras)

> Y se suma un segundo efecto: la duración del día. Cuando tu mitad del planeta está inclinada hacia el Sol, el Sol sale antes y se pone después. En Buenos Aires, el día más largo del año dura casi catorce horas y media. El más corto, menos de diez. Más horas calentando y menos horas de noche para enfriarse. Y cuanto más lejos del ecuador, más extremo: en Ushuaia, en diciembre, hay luz más de diecisiete horas. En junio, poco más de siete.

- **En pantalla:** dos relojes de 24 horas con la parte de día en Ámbar y la de noche en Índigo: "Buenos Aires ·
  diciembre: 14 h 29 min" y "junio: 9 h 50 min". Después, el mapa se desliza al sur hasta Ushuaia: "diciembre: 17 h 20
  min · junio: 7 h 12 min". Ajo, en Ushuaia, bosteza con el Sol todavía arriba.
- **Sonido:** tic tac rápido.

### Escena 8 · Solsticios y equinoccios · 3:11–3:49 (95 palabras)

> Esos días extremos tienen nombre. Alrededor del veintiuno de diciembre llega el solsticio: el día más largo del año en el sur y el más corto en el norte. En junio pasa al revés. Y a mitad de camino, en marzo y en septiembre, están los equinoccios: los dos momentos del año en que ninguna mitad del planeta está inclinada hacia el Sol, y el día y la noche duran casi lo mismo en toda la Tierra. Por eso, el mismo día que en el sur empieza el verano, en el norte empieza el invierno.

- **En pantalla:** la órbita vista desde arriba con cuatro posiciones de la Tierra y sus etiquetas: "Solsticio · 21 dic",
  "Equinoccio · mar", "Solsticio · jun", "Equinoccio · sep". En cada una, la Tierra con su mitad iluminada; en los
  equinoccios, la línea entre el día y la noche pasa justo por los polos. Al final, un calendario del 21 de diciembre
  partido en dos: "empieza el verano (sur)" y "empieza el invierno (norte)".
- **Sonido:** campanita en cada posición.

### Escena 9 · Lo que decide de verdad · 3:49–4:15 (64 palabras)

> Así que el verano no es estar más cerca del Sol. Es recibir su luz más derecha, durante más horas. Y el invierno es lo contrario: luz de costado, en días cortos. Por eso, mientras en Buenos Aires el Sol de diciembre cae casi vertical, en Madrid, en la misma fecha, apenas sube veintiséis grados, y el día dura poco más de nueve horas.

- **En pantalla:** resumen en dos fichas: "VERANO = luz derecha + días largos" y "INVIERNO = luz de costado + días cortos".
  Pantalla partida otra vez: el Sol del mediodía en Buenos Aires (79°) y en Madrid (26°), con sus relojes de día
  ("14 h 29 min" y "9 h 17 min").
- **Sonido:** remate musical corto.

### Escena 10 · El día más largo no es el más caluroso · 4:15–4:42 (67 palabras)

> Un detalle más: el día más largo no es el más caluroso. En Buenos Aires, enero es todavía más caluroso que diciembre. Pasa como con una olla en el fuego: el agua no hierve en el momento en que subes la llama, sino un rato después. El suelo y, sobre todo, el mar tardan semanas en calentarse, y siguen juntando calor mientras reciben más del que pierden.

- **En pantalla:** curva de temperatura máxima promedio de Buenos Aires por mes, con el pico en enero ("30,1 °C") y una
  marca en el solsticio ("21 dic"), un poco antes. Ajo frente a una olla: sube la llama y el agua tarda en burbujear.
  El mar, en un costado, se va poniendo Ámbar despacio.
- **Sonido:** burbujeo que empieza tarde.

### Escena 11 · ¿Y si vives cerca del ecuador? · 4:42–5:10 (71 palabras)

> ¿Y si vives cerca del ecuador, en Quito, en Bogotá o en Guayaquil? Ahí la inclinación casi no cambia nada. El Sol del mediodía siempre sube alto, y el día dura unas doce horas todo el año. Por eso, cerca del ecuador no hay un verano y un invierno como en el sur o en el norte: las estaciones se distinguen más por el tiempo que se repite, como las lluvias.

- **En pantalla:** el mapa con una franja en el ecuador; Quito, Bogotá y Guayaquil marcados. El reloj de día de Quito
  casi no se mueve entre diciembre y junio ("12 h 8 min" · "12 h 7 min"). Ajo con un paraguas en una mano y anteojos
  de sol en la otra, sin saber cuál usar.
- **Sonido:** lluvia suave que va y viene.

### Escena 12 · ¿La distancia no hace nada? · 5:10–5:48 (95 palabras)

> Entonces, ¿la distancia no hace nada? Algo hace. La luz del Sol se debilita con el cuadrado de la distancia, así que en enero nos llega cerca de un siete por ciento más de luz que en julio. Y hay otro detalle: cuando está más cerca del Sol, la Tierra va más rápido, casi un kilómetro por segundo más. Por eso pasa menos tiempo en esa parte de la órbita. Resultado: en el sur, el verano dura casi cinco días menos que el invierno. Un verano con un poco más de luz… pero más corto.

- **En pantalla:** la órbita otra vez: dos haces de luz, el de enero un poco más ancho ("+7 %"). La Tierra recorre la
  órbita más rápido cerca del Sol (velocímetro "30,3 km/s" en enero y "29,3 km/s" en julio). Dos barras de duración:
  "verano en el sur" un poco más corta que "invierno en el sur" ("≈ 5 días menos").
- **Sonido:** "whoosh" al pasar cerca del Sol.

### Escena 13 · Un planeta acostado · 5:48–6:18 (75 palabras)

> Para ver cuánto manda la inclinación, mira a Urano. Su eje está inclinado casi noventa y ocho grados: el planeta gira prácticamente acostado. Una vuelta al Sol le lleva ochenta y cuatro años. Y durante casi un cuarto de ese tiempo, el Sol le da de frente a uno de sus polos, mientras la otra mitad del planeta pasa un invierno oscuro de veintiún años. Imagina esperar veintiún años para volver a ver el Sol.

- **En pantalla:** Urano (`Planeta`, en celeste) rodando de costado en su órbita con el eje casi acostado: "97,8°". Un
  polo iluminado de frente y el otro en la oscuridad. Contador "21 años". Ajo, con un gorro de dormir, en el lado
  oscuro, con un despertador.
- **Sonido:** viento grave y lejano.

### Escena 14 · ¿Y si la Tierra estuviera derecha? · 6:18–6:45 (67 palabras)

> ¿Y si la Tierra estuviera derecha, sin inclinación? Entonces casi no habría estaciones. Cada lugar recibiría la luz con el mismo ángulo todo el año, y los días durarían unas doce horas en todo el planeta. Lo único que cambiaría sería ese siete por ciento de la distancia. Sin solsticios, sin Navidad con calor ni con nieve: en cada ciudad, casi el mismo clima todo el año.

- **En pantalla:** Ajo endereza la varilla del eje (esta vez sí se mueve) y la Tierra queda derecha. La órbita gira
  completa y nada cambia: los relojes de día quedan fijos en "12 h" en todas las ciudades; el mapa queda de un solo
  color de punta a punta. Ajo se aburre y vuelve a inclinarla.
- **Sonido:** música plana, casi sin variación; vuelve el ritmo al inclinarla.

### Escena 15 · El 2 de enero · 6:45–7:10 (64 palabras)

> Así que el dos de enero, cuando la Tierra pase a ciento cuarenta y siete millones de kilómetros del Sol, alguien en Buenos Aires va a estar buscando la sombra, y alguien en Madrid, una bufanda. Y ninguno de los dos lo va a notar. El calor y el frío no los decide la distancia. Los decide hacia dónde apunta tu mitad del planeta.

- **En pantalla:** vuelta a la imagen del principio (cierra el círculo del gancho): la Tierra en el punto más cercano,
  el calendario "2 DE ENERO · 147,1 millones de km", y el eje inclinado iluminado en Ámbar. Pantalla partida: Ajo
  bajo una sombrilla en Buenos Aires y Ajo con bufanda en Madrid.
- **Sonido:** la música sube para el remate.

### Escena 16 · Cierre · 7:10–7:19 (21 palabras)

> ¿Y tú, cómo pasas la Navidad: con calor o con frío? Cuéntaselo a Ajo en los comentarios. Tú preguntas, Ajo investiga.

- **En pantalla:** Ajo con gorro de Navidad, mitad con anteojos de sol y mitad con bufanda. Texto final: "¿Navidad con
  calor o con frío?".
- **Sonido:** la música cierra.

## Fuentes de los datos

Consultadas el 2026-12-08.

| Dato | Fuente |
|------|--------|
| Perihelio 2027: 2 de enero a las 23:32 (hora de Argentina; 3 de enero 02:32 UTC), 147.104.592 km; afelio: 5 de julio de 2027, 152.100.481 km | timeanddate — https://www.timeanddate.com/astronomy/perihelion-aphelion-solstice.html · EarthSky (2:33 UTC del 3 de enero, 147.104.598 km) — https://earthsky.org/tonight/earth-comes-closest-to-sun-every-year-in-early-january/ |
| La distancia del perihelio es ≈ 3 % menor que la del afelio | USNO — https://aa.usno.navy.mil/faq/seasons_orbit · cálculo propio: 5,0 / 152,1 = 3,3 % |
| Excentricidad de la órbita 0,0167; inclinación del eje 23,44°; velocidad orbital máxima 30,29 km/s y mínima 29,29 km/s | NASA NSSDC, Earth Fact Sheet — https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html |
| En el perihelio la Tierra va ≈ 1 km/s más rápido; el verano del hemisferio norte dura casi cinco días más que su invierno (y en el sur, al revés) | EarthSky — https://earthsky.org/tonight/earth-comes-closest-to-sun-every-year-in-early-january/ |
| Las estaciones se deben a la inclinación del eje, que apunta siempre en la misma dirección; la Tierra está más cerca del Sol a principios de enero, en el invierno del norte | NASA Space Place, "What Causes the Seasons?" — https://spaceplace.nasa.gov/seasons/en/ · NOAA NESDIS — https://www.nesdis.noaa.gov/about/k-12-education/understanding-our-planet/why-does-earth-have-seasons |
| Solsticios en el punto de máxima inclinación hacia el Sol o en contra | NASA, "Helio and You: Seasons on Earth, Mars and Beyond" — https://science.nasa.gov/helio-and-you-seasons-on-earth-mars-and-beyond/ |
| ≈ 7 % más de luz en enero que en julio | Cálculo propio con la ley del cuadrado inverso: (152,1 / 147,1)² = 1,069 · coincide con National Geographic — https://www.nationalgeographic.com/science/article/what-is-perihelion-earth-orbit |
| Buenos Aires: máxima media de diciembre 29,0 °C y de enero 30,1 °C (Observatorio Central, 1991–2020) | Wikipedia, "Buenos Aires", tabla de clima con datos del Servicio Meteorológico Nacional — https://en.wikipedia.org/wiki/Buenos_Aires |
| Madrid: máxima media de diciembre 10,3 °C (Retiro, 1991–2020) | Wikipedia, "Madrid", tabla de clima con datos de AEMET — https://en.wikipedia.org/wiki/Madrid |
| Altura del Sol al mediodía en los solsticios: Buenos Aires 78,8° (dic) y 32,0° (jun); Madrid 26,2° (dic); Quito ≈ 66–67° en los solsticios y vertical en los equinoccios. Energía por metro cuadrado en Buenos Aires, diciembre ÷ junio = 1,85 | Cálculo propio: altura = 90° − latitud ± 23,44°; energía proporcional al seno de la altura |
| Duración del día en los solsticios: Buenos Aires 14 h 29 min y 9 h 50 min; Ushuaia 17 h 20 min y 7 h 12 min; Madrid 9 h 17 min (dic); Quito 12 h 8 min y 12 h 7 min; Bogotá 11 h 51 min y 12 h 24 min | Cálculo propio con la fórmula de salida y puesta del Sol (con refracción, −0,833°); coinciden con las tablas de timeanddate |
| Cerca del ecuador no hay el mismo patrón de estaciones; ahí las estaciones se definen más por el tiempo que se repite | timeanddate, "The 4 Seasons" — https://www.timeanddate.com/calendar/aboutseasons.html |
| El día más caluroso llega semanas después del solsticio porque el suelo y el aire tardan en calentarse | EarthSky — https://earthsky.org/earth/why-isnt-the-longest-day-of-the-year-the-hottest-day · NOAA Climate.gov — https://www.climate.gov/news-features/featured-images/heat-isoff-most-us-warmest-day-year-has-probably-passed |
| Urano: eje inclinado 97,77°; año de ≈ 84 años terrestres; durante casi un cuarto del año el Sol da sobre cada polo y la otra mitad pasa un invierno oscuro de 21 años | NASA, "Uranus: Facts" — https://science.nasa.gov/uranus/facts/ |

**Datos que se dejaron fuera** porque no se pudieron confirmar el 2026-12-08: el documental "A Private Universe"
(Harvard, 1987) y su "21 de 23 graduados explicaron mal las estaciones" (la página de Annenberg Learner no responde), y
que el mar del hemisferio sur "amortigua" ese 7 % extra (la nota de la NASA de 2001 ya no está en línea).

**Para revisar antes de narrar:** comparar la duración del día de cada ciudad con las tablas de timeanddate (la
fórmula puede diferir en uno o dos minutos).

## Recursos externos y licencias

| Recurso | Fuente | Licencia |
|---------|--------|----------|
| Narración (voz Santiago, `eleven_v4`) | ElevenLabs | Plan Starter: uso comercial permitido |
| Música de fondo | ElevenLabs Music (a generar) o la música única de los Shorts | Plan Starter: uso comercial permitido |
| Efectos de sonido | ElevenLabs Sound Effects (a generar, si se usan) | Plan Starter: uso comercial permitido |
| Tipografías Fredoka y Nunito | Google Fonts (`@remotion/google-fonts`) | SIL Open Font License 1.1 |

Nada de terceros en la imagen: todo se ilustra desde cero. Usa `Sol`, `Tierra`, `Planeta`, `MapaPlano` y `Estrellas`
del canal; gráficos y relojes dibujados con los datos de las fuentes.

## Shorts posibles (a confirmar con `yt-shorts` sobre el video terminado)

1. Escenas 6 y 7: "Por qué hace calor en verano (y no es la distancia)", con la linterna. Para el solsticio del 21 de
   diciembre.
2. Escena 13: "Urano: 21 años de noche".
3. Escena 10: "¿Por qué enero es más caluroso que el día más largo?".

## Descripción de YouTube (borrador)

El 2 de enero de 2027 la Tierra pasa lo más cerca del Sol de todo el año, y aun así medio planeta está en invierno.
Mientras en Buenos Aires la Navidad es con calor, en Madrid es con bufanda. ¿Qué decide de verdad las estaciones? Te lo
explicamos con Ajo: una órbita casi redonda, un eje torcido, una linterna, los solsticios, el ecuador y un planeta que
gira acostado.

(Fuentes, capítulos y descripción completa con `yt-seo` y `yt-chapters` cuando el video esté exportado.)

## Notas

- **Fecha:** tiene sentido publicarlo antes del 2 de enero, y mejor alrededor del solsticio del 21 de diciembre (el
  Short de la linterna puede salir ese día). Para llegar: guion aprobado esta semana, voz (**gasta créditos**, se
  pregunta antes) y animación en la semana siguiente.
- **Los dos hemisferios:** el guion no da por hecho de qué lado vive quien mira. Usa Buenos Aires, Ushuaia y Madrid
  como ejemplos de los extremos y Quito, Bogotá y Guayaquil para el ecuador. En español neutro, sin modismos.
- **Reutiliza:** `Sol`, `Tierra` (falta comprobar si admite el eje inclinado; si no, se agrega una variante dentro del
  episodio), `Planeta` (Urano), `MapaPlano`, `Estrellas`, `Termómetro`, `Calendario`, la olla del 002 v1 y Ajo. Hay que
  dibujar: la linterna, la pared y el suelo con el metro cuadrado, el transportador, los relojes de día y noche, la
  reposera, la sombrilla, la bufanda y el gorro de dormir.
- **Ajo aparece** en las escenas 1, 2, 3, 5, 6, 7, 10, 11, 13, 14, 15 y 16.
- **Pronunciación a vigilar:** "Ushuaia" ("u-suái-a"), "Guayaquil", "equinoccios". Si la voz las lee mal, se escriben
  como se pronuncian en el texto que va a ElevenLabs.
- **Apto para anunciantes:** sin temas sensibles.
