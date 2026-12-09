# 002 · El Niño más fuerte desde 1950 — Guion v2

- **Estado:** aprobado el 2026-12-09 ("aprobados ambos")
- **Fecha:** 2026-12-08
- **Formato:** horizontal 1920×1080 (+ Shorts derivados)
- **Duración estimada:** 8:47 de narración a 150 palabras por minuto (1.318 palabras). Santiago lee a ≈ 155 por
  minuto, así que el audio rondaría 8:30. Con las pausas entre escenas y la pantalla final de 20 s, el video quedaría
  cerca de 9:10: más de 8 minutos (anuncios en el medio) y menos de 10. La duración real sale del audio.
- **Narrador:** voz sintética Santiago, español neutro, tuteo (ver `canal/voz.md`).
- **Basado en:** `002-el-nino-guion-v1.md` (borrador, nunca aprobado; narrado y animado por otro asistente el
  2026-12-05, ver `ESTADO.md`). El usuario pidió rehacerlo el 2026-12-08 ("rehace el tema del niño").

## Qué cambia respecto de la v1

El usuario había pausado la v1 pidiendo "algo más interesante". El análisis del nicho del 2026-12-08
(`canal/analisis-canal-2026-12-08.md`) mostró que en ciencia en español rinden los temas reales con consecuencia
para quien mira, y que "Se viene un Súper El Niño: ¿qué lo hace diferente esta vez?" sacó 5 veces la mediana de su
canal. La v2 se arma con eso:

1. **Gancho nuevo** con el récord y la pregunta sobre tu ciudad (73/100, el de la v1 sacaba 72).
2. **La historia del nombre pasa al final.** En la v1 era la escena 3 (0:36): un rodeo histórico antes de explicar
   nada. Ahora la promesa la deja abierta ("…y por qué tiene nombre de Navidad") y se contesta al cierre, cerca de
   Navidad, que es cuando sale el video.
3. **El récord, con datos nuevos y honesto:** la OMM pronostica casi 4 °C para enero (sería récord), y se dice que la
   NOAA todavía no lo confirma (le da unas seis chances en diez).
4. **"Si vives en…":** el recorrido por países le habla a cada uno y termina en el sur (Uruguay, sur de Brasil y
   noreste de Argentina), donde la lluvia extra cae justo ahora, en primavera y verano.
5. **Se reutiliza lo que sigue sirviendo:** 9 de las 16 escenas tienen el mismo texto que la v1, así que su voz y su
   animación se pueden reutilizar. Se narran de nuevo 7 escenas (614 palabras), no el video entero.

## Idea en una frase

Un poco de agua tibia en el Pacífico cambia la lluvia de medio planeta: cómo funciona El Niño, por qué el de 2026–27
es el más fuerte desde 1950 según la OMM, qué le hace a cada región de Latinoamérica y por qué tiene nombre de Navidad.

## Público y gancho

- **Para quién:** cualquier persona curiosa de Latinoamérica que escucha "El Niño" en las noticias y no sabe bien qué
  es. Sin conocimientos previos.
- **Qué lo hace hacer clic:** un récord que está en las noticias ahora y que le afecta al clima de su ciudad.
- **Qué lo retiene:** el gancho abre "¿cómo puede un mar lejano decidir mi lluvia?"; la promesa suma tres preguntas
  más (qué lo hace distinto, qué le hace a tu país, por qué ese nombre). La del nombre queda abierta hasta el final.

### Los dos mejores ganchos (de diez probados en dos rondas)

Puntaje de `hookscore.py` sobre una traducción fiel al inglés, porque el script no entiende español. Es una guía,
no una predicción. Los cinco de la primera ronda sacaron entre 29 y 54.

**A · ELEGIDO — 73/100, STRONG — fórmula "La pregunta"**

> Un mar que quizá nunca viste acaba de romper un récord que se mide desde mil novecientos cincuenta. ¿Cómo puede ese
> mar decidir cuánto llueve en tu ciudad?

| Concreción | Le habla a "tú" | Qué está en juego | Intriga | Brevedad |
|---|---|---|---|---|
| 57 | 96 | 88 | 76 | 100 |

Junta el récord (la noticia), a quien mira ("tu ciudad") y una pregunta que el video contesta. No dice "El Niño" en
la primera frase a propósito: lo nombra la escena 2 y el título ya lo dice.

**B · 70/100, WORKABLE — sin fórmula clara**

> Este Niño ya superó a los de mil novecientos ochenta y dos, noventa y siete y dos mil quince. Antes de que llegue a
> tu ciudad, conviene saber qué lo hace distinto.

Más concreto (tres fechas), pero menos intriga y afirma como hecho algo que la NOAA todavía no confirma.

Descartados (29–61): "este enero, una franja del Pacífico podría estar casi cuatro grados más caliente…", "si llueve en
el desierto de Perú mientras en Colombia se secan los ríos…", "¿por qué la OMM dice que este Niño es el más fuerte…?",
"vas a sentir este Niño en tu ciudad…".

## Título y portada (propuestas)

Revisados con `title.py` (YouTube corta cerca de 60 caracteres en escritorio y 40 en celular).

- **Título 1:** El Niño más fuerte desde 1950: así cambia tu clima — 50 caracteres, 94/100 (el de la v1).
- **Título 2:** El Niño más fuerte desde 1950: qué le hará a tu país — 52 caracteres, 94/100. Más personal; en
  celular se ve "El Niño más fuerte desde 1950: qué le…".
- **Portada:** Ajo bajo un paraguas, sudando, sobre una franja de mar que brilla en Coral y Ámbar; detrás, el Pacífico
  oscuro con una nube de lluvia que se corre hacia Sudamérica. Texto (distinto del título): **"+4 °C"** (lo medido
  junto a la costa de Sudamérica, NOAA, 12-nov). Fondo Noche, todo lo demás en colores cálidos para que se lea chico.

Se terminan de pulir con `yt-package` cuando el guion esté aprobado.

## Guion por escenas

Tiempos estimados a 150 palabras por minuto. **"Igual a la v1"** = mismo texto que la escena indicada de la v1: se
puede reutilizar su voz y su animación.

### Escena 1 · Gancho · 0:00–0:11 (28 palabras) · nueva

> Un mar que quizá nunca viste acaba de romper un récord que se mide desde mil novecientos cincuenta. ¿Cómo puede ese mar decidir cuánto llueve en tu ciudad?

- **En pantalla:** la animación de la escena 1 de la v1: Ajo en una calle mirando al cielo con la lupa, le cae una
  gota y abre el paraguas; zoom out a Sudamérica y al Pacífico; la franja del ecuador brilla en Coral y Ámbar. Cambia
  el rótulo: en lugar del termómetro "+3 °C", un sello que cae sobre la franja: "RÉCORD · desde 1950".
- **Sonido:** lluvia suave → "whoosh" del zoom → golpe seco del sello.

### Escena 2 · La promesa · 0:11–0:37 (64 palabras) · nueva

> Ese mar es el océano Pacífico, frente a Perú y Ecuador. Lo que le está pasando se llama El Niño. Y según la Organización Meteorológica Mundial, el de este año es el más fuerte desde que hay mediciones modernas. Vamos a ver cómo funciona, qué lo hace tan distinto, qué puede hacerle al clima de tu país… y por qué tiene nombre de Navidad.

- **En pantalla:** mapa del Pacífico con Perú y Ecuador marcados; título grande "EL NIÑO". Cuatro fichas entran una
  tras otra: "Cómo funciona", "Por qué este es distinto", "Qué le hace a tu país" y "¿Por qué ese nombre?"; la última
  tiene un gorrito de Navidad y queda con un signo de pregunta (se contesta en la escena 15).
- **Sonido:** entra la música de fondo.

### Escena 3 · Un océano en pendiente · 0:37–1:13 (90 palabras) · igual a la escena 4 de la v1

> Primero, veamos un año normal. Sobre el ecuador soplan los vientos alisios, de este a oeste: de Sudamérica hacia Asia. Y van empujando el agua de la superficie, que es la más tibia. Como cuando soplas la sopa y se te va hacia el otro lado del plato. Tanto la empujan que el agua tibia se amontona del lado de Asia. Frente a Indonesia, el mar está unos ocho grados más caliente que frente a Sudamérica. Y su nivel está medio metro más alto. Sí: el océano tiene una pendiente.

- **En pantalla:** como en la v1: corte transversal del Pacífico, flechas "ALISIOS ←", Ajo soplando su taza, la capa
  tibia que se acumula a la izquierda, termómetros "≈ 28–30 °C" y "≈ 20 °C", cota "+0,5 m".
- **Sonido:** viento constante; "sorbo" cómico en el inserto de la taza.

### Escena 4 · El regalo del agua fría · 1:13–1:49 (91 palabras) · igual a la escena 5 de la v1

> ¿Y del lado de Sudamérica? Si el viento se lleva el agua de arriba, alguien tiene que ocupar su lugar. Así que sube agua fría desde lo profundo. A eso se le llama afloramiento, y es un regalo: esa agua viene cargada de nutrientes. Por eso el mar de Perú está lleno de anchovetas, peces pequeños que alimentan a aves, a lobos marinos y a toda una industria pesquera. Y ese mar frío explica algo más: Lima, a su lado, recibe menos de un centímetro de lluvia en todo un año.

- **En pantalla:** como en la v1: afloramiento con nutrientes, anchovetas, pelícano y lobo marino; Lima con el
  pluviómetro "< 1 cm al año".
- **Sonido:** burbujeo grave; graznido de pelícano.

### Escena 5 · La lluvia sigue al calor · 1:49–2:19 (75 palabras) · igual a la escena 6 de la v1

> Y ahora, la clave de todo: la lluvia sigue al agua tibia. Sobre un mar caliente, el aire se calienta, sube, se enfría allá arriba y forma nubes enormes. Por eso en Indonesia llueve tanto. Sobre el mar frío pasa lo contrario: el aire baja, seco, y casi no se forman nubes de lluvia. Así que, en un año normal, el Pacífico tiene un lado lluvioso, el de Asia, y un lado seco: el nuestro.

- **En pantalla:** como en la v1: el circuito de aire sobre el Pacífico, "Lado lluvioso" y "Lado seco".
- **Sonido:** trueno lejano del lado de Asia.

### Escena 6 · Llega El Niño · 2:19–2:52 (82 palabras) · igual a la escena 7 de la v1

> ¿Y qué pasa cuando llega El Niño? Cada dos a siete años, más o menos, los alisios se debilitan. Y el agua tibia amontonada en Asia hace lo mismo que la sopa cuando dejas de soplar: vuelve. Una enorme masa de agua caliente cruza el Pacífico hacia Sudamérica. El agua fría deja de subir, y los nutrientes se quedan abajo. Y las nubes, que siguen al calor, se mudan con ella. Los lugares secos se mojan. Y los lugares lluviosos se secan.

- **En pantalla:** como en la v1: los alisios se achican, la capa Ámbar viaja hasta Sudamérica, las nubes la siguen y
  del lado de Asia el suelo se agrieta.
- **Sonido:** la música se pone más intensa; agua que se desliza.

### Escena 7 · Un círculo que se alimenta solo · 2:52–3:24 (79 palabras) · igual a la escena 8 de la v1

> Lo más curioso es que El Niño se alimenta a sí mismo. Los alisios soplan, en parte, porque un lado del Pacífico está más frío que el otro. Si el agua del este se calienta, esa diferencia se achica, y el viento se debilita todavía más. Y con menos viento, llega más agua tibia. El meteorólogo Jacob Bjerknes describió este círculo en mil novecientos sesenta y nueve. Por eso, una vez que arranca, El Niño puede crecer durante meses.

- **En pantalla:** como en la v1: el ciclo que gira cada vez más rápido, Ajo persiguiendo su cola, ficha "Jacob
  Bjerknes · 1969".
- **Sonido:** "whoosh" circular que acelera.

### Escena 8 · El más fuerte desde 1950 · 3:24–4:14 (127 palabras) · nueva (junta las escenas 9 y 10 de la v1)

> ¿Y cómo se sabe qué tan fuerte es? Los científicos vigilan una franja del Pacífico, justo sobre el ecuador, de más de cinco mil kilómetros de largo. Si el agua ahí se mantiene medio grado por encima de lo normal durante varios meses, hay Niño. Desde mil novecientos cincuenta hubo tres gigantes: el de mil novecientos ochenta y dos, el de mil novecientos noventa y siete y el de dos mil quince. Este ya llegó a dos grados y medio, y la Organización Meteorológica Mundial calcula que en enero podría rondar los cuatro. Sería un récord. Eso sí: la NOAA, la agencia de Estados Unidos que lleva el índice más usado, todavía no lo confirma. Le da unas seis chances en diez de que termine siendo histórico.

- **En pantalla:** primero la animación de la escena 9 de la v1 (rectángulo "Región Niño 3.4", regla "≈ 5.500 km",
  termómetro "+0,5 °C → hay Niño", Ajo chiquito para dar escala). Después la línea de tiempo de la escena 10 de la v1:
  picos "1982–83", "1997–98", "2015–16" y el cuarto, en Coral, "2026–27", que sigue creciendo con una línea punteada
  hacia "≈ +3,8 °C en enero (pronóstico OMM)". Al final, una balanza con "6 de 10" y el rótulo "NOAA: todavía sin
  confirmar". Ajo, subido a la escalera junto al último pico, se queda mirando la línea punteada.
- **Sonido:** "bip" de instrumento; redoble corto en el récord.
- **Ojo:** cifras a actualizar con la discusión de la NOAA del 10 de diciembre antes de narrar (ver Notas).

### Escena 9 · Si vives en Perú o Ecuador · 4:14–4:48 (84 palabras) · igual a la escena 11 de la v1

> ¿Y qué significa todo esto para ti? Depende de dónde vivas. Empecemos donde empezó todo: la costa de Perú y Ecuador. Ahí, el mar caliente trae lluvia a un desierto que no está preparado para recibirla. En Perú, la comisión que estudia El Niño espera lluvias por encima de lo normal en toda la costa durante este verano, y en el norte podrían batir récords. Mientras tanto, las anchovetas buscan el agua fría que les queda: más cerca de la costa y más abajo.

- **En pantalla:** como en la v1: mapa de Latinoamérica con zoom en la costa de Perú y Ecuador, nubes sobre el
  desierto, ficha del ENFEN, anchovetas que bajan. **Sin imágenes de daños ni personas afectadas.**
- **Sonido:** lluvia sobre arena.
- **Ojo:** si el comunicado nuevo del ENFEN cambia el pronóstico, esta escena se reescribe y se narra de nuevo.

### Escena 10 · Si vives en otro lugar de Latinoamérica · 4:48–5:31 (108 palabras) · nueva (reordena la escena 12 de la v1)

> Si vives más al norte, el efecto se invierte. En Colombia, El Niño suele traer menos lluvia y más calor. En el Corredor Seco de Centroamérica, la pausa de lluvias de mitad de año, la canícula, se alarga, y las cosechas sufren. En México, un Niño fuerte suele traer inviernos más lluviosos y veranos más secos. En la Amazonía, el Niño anterior, sumado a un Atlántico muy caliente, ayudó a provocar una de las peores sequías registradas. Y si vives en el sur, cambia otra vez: el sur de Brasil, Uruguay y el noreste de Argentina suelen recibir más lluvia en primavera y verano. O sea, justo ahora.

- **En pantalla:** el mismo mapa de la v1, región por región de norte a sur, con sus íconos: sol y gota tachada en
  Colombia; espiga seca en Centroamérica ("canícula más larga"); en México, "Invierno: más lluvia" y "Verano: más
  seco"; río que se achica en la Amazonía ("2023–24"); nubes y gotas en el sur de Brasil, Uruguay y el noreste de
  Argentina ("primavera y verano"). En "justo ahora", un calendario de diciembre sobre el sur del mapa. Al final, el
  mapa completo: Ajo lo mira con la lupa.
- **Sonido:** "pop" suave por cada región.

### Escena 11 · Del otro lado del mundo · 5:31–6:02 (77 palabras) · igual a la escena 13 de la v1

> Y no termina en nuestro continente. Del otro lado del Pacífico, Indonesia y Australia tienden a sufrir sequías, igual que el sur de África. En el Atlántico suele haber menos huracanes. Y bajo el agua, los corales sufren. Cuando el mar se calienta demasiado, expulsan las algas que les dan color y alimento, y se quedan blancos. Desde mil novecientos noventa y ocho, cada Niño fuerte vino acompañado de un blanqueamiento de corales en todo el mundo.

- **En pantalla:** como en la v1: la Tierra gira con íconos de sequía, el huracán que se achica y el arrecife que se
  pone blanco; ficha "Blanqueamientos mundiales: 1998 · 2010 · 2014–17 · 2023–25".
- **Sonido:** ambiente submarino apagado.

### Escena 12 · Un empujón de calor · 6:02–6:46 (109 palabras) · nueva (ajusta la escena 14 de la v1)

> Y hay un efecto que sí llega a todo el planeta: el calor. Durante El Niño, parte del calor que guarda el Pacífico pasa del mar al aire, como cuando destapas una olla. La NASA calculó que el gran Niño de dos mil quince le sumó al planeta, en dos mil dieciséis, poco más de una décima de grado. Y dos mil veinticuatro, después de un Niño fuerte pero no excepcional, fue el primer año en pasar un grado y medio por encima de la época preindustrial, según el servicio europeo Copernicus. Ojo: el calentamiento de fondo lo ponemos los humanos. El Niño solo le da un empujón extra.

- **En pantalla:** como en la v1: Ajo levanta la tapa de una olla sobre el Pacífico y el vapor se reparte por la
  Tierra; gráfico de temperatura global con la línea de fondo que sube y los saltos de 2016 y 2024. Fichas: "2016:
  +0,12 °C por El Niño (NASA)" y "2024: +1,6 °C sobre la época preindustrial (Copernicus)".
- **Sonido:** tapa de olla; vapor.
- **Por qué cambia:** la v1 decía que 2024 fue "el año más caliente desde que hay registros". Si 2026 lo supera, esa
  frase queda vieja; esta versión dice lo que ya no cambia (el primero en pasar 1,5 °C).

### Escena 13 · La gran incógnita · 6:46–7:19 (84 palabras) · igual a la escena 15 de la v1

> Por eso la Organización Meteorológica Mundial ya avisó que este Niño probablemente va a subir todavía más el calor en dos mil veintisiete. Y aquí viene la gran pregunta: ¿el cambio climático está fabricando Niños más fuertes? Honestamente, todavía se discute. Los modelos del clima no se ponen de acuerdo sobre si serán más fuertes o más frecuentes. Pero sí coinciden en algo: en un mundo más caliente, las lluvias que trae El Niño sobre el Pacífico muy probablemente van a ser más extremas.

- **En pantalla:** como en la v1: calendario "2027" con un termómetro que sube; Ajo frente al pizarrón con curvas de
  modelos que se separan y se encoge de hombros; las curvas de lluvia se ensanchan juntas: "lluvias más extremas (IPCC)".
- **Sonido:** —

### Escena 14 · ¿Cuánto va a durar? · 7:19–7:56 (92 palabras) · nueva (ajusta la escena 16 de la v1)

> ¿Y cuánto va a durar? El Niño suele llegar a su punto máximo entre noviembre y febrero. Según la Organización Meteorológica Mundial, este va a seguir por lo menos hasta marzo, y la NOAA espera que empiece a debilitarse a principios de dos mil veintisiete. En la costa de Perú, sus efectos podrían durar hasta julio. Después, el Pacífico vuelve a la calma… hasta que, unos años más tarde, El Niño regresa. Aunque a veces, en su lugar, llega su hermana: La Niña, que hace lo contrario y enfría ese mismo mar.

- **En pantalla:** línea de tiempo de noviembre de 2026 a julio de 2027: pico en "nov–feb"; "OMM: por lo menos hasta
  marzo"; "NOAA: se debilita a comienzos de 2027"; "ENFEN: costa de Perú, hasta julio". Al final la franja pasa de
  Coral a Turquesa y aparece La Niña, la gota azul con trenzas de la v1.
- **Sonido:** la música baja.
- **Por qué cambia:** la v1 decía "cerca de Navidad, como decían los marineros de Paita", pero en la v2 Paita
  aparece después (escena 15).

### Escena 15 · Por qué se llama El Niño · 7:56–8:30 (86 palabras) · nueva (la escena 3 de la v1, movida al final)

> ¿Y por qué se llama El Niño? Porque llega cerca de Navidad. A fines del siglo diecinueve, los marineros del puerto de Paita, en el norte de Perú, ya lo conocían. Algunos años, pasada la Navidad, el mar se ponía más tibio de lo normal y la pesca se volvía escasa. Ellos lo llamaban la corriente del Niño, por el Niño Jesús. En mil ochocientos noventa y dos, el capitán peruano Camilo Carrillo lo contó ante la Sociedad Geográfica de Lima. Y el nombre se quedó.

- **En pantalla:** la ilustración de época de la escena 3 de la v1 (puerto de Paita, calendario en "25 de diciembre",
  redes casi vacías, ficha "1892 · Capitán Camilo Carrillo · Sociedad Geográfica de Lima", sin retrato). Al empezar,
  vuelve la ficha "¿Por qué ese nombre?" de la escena 2 y se le cae el signo de pregunta.
- **Sonido:** olas y gaviotas suaves.

### Escena 16 · Cierre · 8:30–8:47 (42 palabras) · igual a la escena 17 de la v1

> Así que, si esta Navidad llueve donde casi nunca llueve, hace un calor raro o el río de tu ciudad está más bajo que nunca, ya sabes quién llegó. ¿Cómo se está sintiendo El Niño en tu país? Cuéntanos en los comentarios.

- **En pantalla:** como en la v1: vuelta a la calle del principio, Ajo bajo el paraguas con gorro de Navidad, una nube
  con forma de bebé que saluda; texto final "¿Cómo se siente El Niño en tu país?".
- **Sonido:** la música cierra.

## Fuentes de los datos

Las de la v1 siguen valiendo (consultadas el 2026-12-05, tabla en `002-el-nino-guion-v1.md`). Esta tabla repite las que
usa la v2 y suma las nuevas; consultadas el 2026-12-08.

| Dato | Fuente |
|------|--------|
| Aviso de El Niño; Niño 3.4 en +2,5 °C, Niño 3 en +3,6 °C, Niño 1+2 (costa de Sudamérica) en +4,4 °C; fuerte a muy fuerte hasta ene–mar 2027 (> 79 %); ≈ 60 % de que el índice de tres meses llegue a +2,5 °C ("histórico") en oct–dic y nov–ene; seguirá creciendo y empezará a debilitarse a comienzos de 2027; próxima discusión el 10-dic-2026 | NOAA CPC, discusión diagnóstica ENSO del 12-nov-2026 — https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_advisory/ensodisc.shtml |
| Índice RONI de la NOAA: 2026 en 2,0 (ago–oct) y 2,2 (sep–nov); picos de 2,4 (1982–83), 2,3 (1997–98) y 2,3 (2015–16) | NOAA CPC, tabla RONI — https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/ |
| "El Niño más fuerte desde el comienzo de los registros modernos en 1950" (Celeste Saulo, secretaria general de la OMM); pronóstico récord de +3,6 °C en dic–feb, ≈ 3,7 °C en diciembre, 3,8 °C en enero y 3,4 °C en febrero; condiciones de El Niño casi seguras hasta marzo de 2027 (90 % feb–abr, 80 % mar–may); "se espera que suba aún más el calor en 2027"; 2026 va camino a ser uno de los años más calientes registrados | OMM, 3-dic-2026, "Record-breaking El Niño set to continue until at least March 2027" — https://wmo.int/media/news/record-breaking-el-nino-set-continue-until-least-march-2027 |
| Pico típico entre noviembre y febrero; sequía en Australia, Indonesia y el sur de África; menos huracanes en el Atlántico; nombre: corriente tibia cerca de Navidad ligada a menos pesca | OMM, El Niño/La Niña — https://wmo.int/topics/el-nino-la-nina |
| Año normal: alisios hacia el oeste; mar ≈ 8 °C más caliente frente a Asia; nivel ≈ 0,5 m más alto en Indonesia; afloramiento en el este; en El Niño la lluvia sigue al agua tibia hacia el este | NOAA PMEL, "What is El Niño?" — https://www.pmel.noaa.gov/elnino/what-is-el-nino |
| 28–30 °C en el oeste y ≈ 20 °C frente a Sudamérica; ciclo cada 2 a 7 años; Paita, "corriente del Niño", Camilo Carrillo ante la Sociedad Geográfica de Lima en 1892 | Wikipedia, "El Niño" (cita a Carrillo 1892) — https://en.wikipedia.org/wiki/El_Ni%C3%B1o |
| Retroalimentación de Bjerknes (1969) | Bjerknes, J. (1969), *Monthly Weather Review* 97(3): 163–172 |
| Afloramiento: agua fría y con nutrientes | NOAA Ocean Service — https://oceanservice.noaa.gov/facts/upwelling.html |
| Lima: ≈ 6,4 mm de lluvia al año | Wikipedia, "Lima" (datos de SENAMHI) — https://en.wikipedia.org/wiki/Lima |
| ENFEN (Perú): Niño costero extraordinario hasta febrero de 2027, efectos hasta julio; lluvias sobre lo normal en toda la costa, posibles récords en el norte; anchoveta más cerca de la costa y más profunda | Andina, 1-dic-2026 — https://andina.pe/agencia/noticia-peru-enfen-confirms-coastal-nino-to-maintain-extraordinary-intensity-through-february-1102071.aspx (el sitio del ENFEN no respondió el 2026-12-08: revisar su comunicado más nuevo antes de narrar) |
| Colombia: menos lluvia y más temperatura | IDEAM — https://www.ideam.gov.co/fenomeno-del-nino |
| Centroamérica: canícula más larga en el Corredor Seco | La Prensa (Panamá), columna de un oficial de la FAO — https://www.prensa.com/opinion/el-nino-el-valor-de-actuar-con-anticipacion/ · Agronomía Mesoamericana (UCR) — https://revistas.ucr.ac.cr/index.php/agromeso/article/view/30828/34173 |
| México: invierno más lluvioso y verano con déficit de lluvia con Niño fuerte | SMN/CONAGUA — https://smn.conagua.gob.mx/es/climatologia/diagnostico-climatico/estatus-del-nino |
| Amazonía: sequía récord de 2023–24 | *Scientific Reports* (2024) — https://www.nature.com/articles/s41598-024-58782-5 · NASA Earth Observatory — https://earthobservatory.nasa.gov/images/153447/intense-widespread-drought-grips-south-america |
| Sur de Brasil, Uruguay y noreste argentino: más lluvia en primavera y verano | Chequeado, con datos del SMN — https://chequeado.com/el-explicador/el-nino-se-intensifica-que-se-espera-para-las-lluvias-en-argentina-durante-la-primavera/ · El Observador, con datos de INUMET — https://www.elobservador.com.uy/nacional/el-nino-ya-empezo-como-puede-cambiar-la-vida-uruguay-los-proximos-meses-n6052338 |
| Corales: blanqueamiento; blanqueamientos mundiales 1998, 2010, 2014–17, 2023–25 | NOAA Ocean Service — https://oceanservice.noaa.gov/facts/coral_bleach.html · NOAA NESDIS, 2-jun-2026 — https://www.nesdis.noaa.gov/news/worlds-fourth-mass-coral-bleaching-event-likely-ended-2025 |
| El Niño sumó 0,12 °C a la anomalía de 2016 | NASA, 18-ene-2017 — https://www.nasa.gov/news-release/nasa-noaa-data-show-2016-warmest-year-on-record-globally/ |
| 2024: 1,60 °C sobre 1850–1900, primer año calendario sobre 1,5 °C; El Niño 2023–24 "fuerte pero no excepcional"; causa principal humana | Copernicus, Global Climate Highlights 2024 — https://climate.copernicus.eu/global-climate-highlights-2024 |
| IPCC AR6: baja confianza sobre la intensidad futura de El Niño; muy probable más variabilidad de la lluvia ligada a El Niño | NOAA Climate.gov — https://www.climate.gov/news-features/blogs/enso/enso-and-climate-change-what-does-new-ipcc-report-say |
| Largo de la región Niño 3.4 (≈ 5.500 km) | Cálculo propio: 50° de longitud sobre el ecuador × 111,3 km |

## Recursos externos y licencias

| Recurso | Fuente | Licencia |
|---------|--------|----------|
| Narración (voz Santiago, `eleven_v4`) | ElevenLabs | Plan Starter: uso comercial permitido |
| Música de fondo | La del 001 (como la v1) o una nueva de ElevenLabs Music | Plan Starter: uso comercial permitido |
| Tipografías Fredoka y Nunito | Google Fonts (`@remotion/google-fonts`) | SIL Open Font License 1.1 |

Nada de terceros en la imagen: todo se ilustra desde cero, como en la v1. Los picos de la escena 8 y las curvas de la
escena 12 se dibujan con los datos de las fuentes, sin copiar gráficos.

## Shorts posibles (a confirmar con `yt-shorts` sobre el video terminado)

1. Escena 15: "¿Por qué se llama El Niño?" (Navidad, Paita, 1892). Para publicar cerca del 25 de diciembre.
2. Escenas 9 y 10: "Qué le hace El Niño a tu país", región por región.
3. Escenas 3 y 6: "El océano tiene una pendiente… y El Niño la derrumba".

## Descripción de YouTube (borrador)

El Niño 2026–27 es el más fuerte desde que hay registros modernos, según la Organización Meteorológica Mundial. Pero
¿qué es, y cómo puede un poco de agua tibia frente a Perú cambiar la lluvia de medio planeta? Te lo explicamos con Ajo:
el océano en pendiente, el agua fría de Perú, por qué la lluvia sigue al calor, qué le hace El Niño a cada región de
Latinoamérica y por qué tiene nombre de Navidad.

(Fuentes, capítulos y descripción completa con `yt-seo` y `yt-chapters` cuando el video esté exportado.)

## Notas

- **Actualizar antes de narrar.** El 10 de diciembre sale la discusión nueva de la NOAA. Antes de generar la voz hay
  que revisarla junto con el comunicado más nuevo del ENFEN. Dependen de eso: escena 8 ("dos grados y medio", "seis
  chances en diez", y si la NOAA ya confirma el récord), escena 9 (pronóstico del ENFEN) y escena 14 (fechas). Si la
  NOAA confirma el récord, la escena 8 se simplifica: se dice sin el "eso sí".
- **Producción (cuando el guion esté aprobado):**
  - Voz: se narran solo las escenas nuevas (1, 2, 8, 10, 12, 14 y 15, 614 palabras; **gasta créditos**, se pregunta
    antes). Las otras nueve reutilizan la voz de la v1 (`public/002-el-nino/voz-v1/`, mismo texto). Esa voz la
    generó otro asistente sin guion aprobado: al aprobar la v2, el usuario aprueba también ese texto.
  - Animación: copiar `src/episodios/002-el-nino/v1/` a `v2/`, registrar `Ep002-Video-v2` y cambiar solo lo nuevo
    (rótulos de las escenas 1 y 2, la escena 8 armada con las 9 y 10 de la v1, el orden de las regiones en la 10, las
    fichas de la 12 y la 14, y el regreso de la ficha del nombre en la 15). La v1 queda como está.
  - Música: la v1 usó la del 001 (falta que el usuario la escuche y decida); se puede usar la música única de los
    Shorts o pedir una nueva.
- **Apto para anunciantes:** inundaciones, sequías y corales se muestran con íconos y mapas, nunca con personas
  afectadas ni destrucción.
- **Ajo aparece** en las escenas 1, 3, 6, 7, 8, 10, 12, 13 y 16.
- **Pronunciación a vigilar:** "Bjerknes" ("biérk-nes"), "NOAA" ("noa"), "Copernicus" y "Paita". Si la voz las lee
  mal, se escriben como se pronuncian en el texto que va a ElevenLabs.
- **Conviene publicarlo antes de Navidad:** El Niño está en su máximo y la escena 15 cierra con la Navidad.
