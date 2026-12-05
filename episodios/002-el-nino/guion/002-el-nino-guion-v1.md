# 002 · El Niño más fuerte desde 1950 — Guion v1

- **Estado:** borrador
- **Fecha:** 2026-12-05
- **Formato:** horizontal 1920×1080 (+ Shorts derivados)
- **Duración estimada:** 8:59 de narración a 150 palabras por minuto (1347 palabras). La voz Santiago
  leyó el 001 a ≈ 155 por minuto, así que el audio real rondaría 8:41. Con las pausas entre escenas
  y la pantalla final de 20 s, el video quedaría cerca de 9:18 (más de 8 minutos: permite anuncios
  en el medio; menos de 10). La duración real sale del audio generado.
- **Narrador:** voz sintética Santiago, español neutro, tuteo (ver `canal/voz.md`).
- **Basado en:** — (tema elegido por el usuario el 2026-12-05 a partir del análisis de tendencias; ver `ESTADO.md`)

## Idea en una frase

Un poco de agua tibia en el Pacífico cambia la lluvia de medio planeta: explicamos cómo funciona
El Niño, qué le hace a cada región de Latinoamérica y por qué el de 2026–27 es, según la OMM, el más
fuerte desde 1950.

## Público y gancho

- **Para quién:** cualquier persona curiosa de Latinoamérica que escucha "El Niño" en las noticias y
  no sabe bien qué es. Sin conocimientos previos.
- **Qué lo hace hacer clic:** un tema que está en las noticias ahora (la OMM lo llamó "el más fuerte
  desde 1950" el 3 de diciembre) y que le afecta a su propio clima.
- **Qué lo retiene:** el gancho le dice que un mar lejano decide cuánto llueve en su ciudad y abre la
  pregunta "¿cómo puede un poco de agua tibia hacer tanto?". La escena 2 promete tres cosas (cómo
  funciona, qué le hace a su país, por qué este es el más fuerte) y la escena 11 empieza a contestar la
  que más le importa: "depende de dónde vivas".

### Los dos mejores ganchos (de quince probados en tres rondas)

Puntaje de `hookscore.py` sobre una traducción fiel al inglés, porque el script no entiende
español. Es una guía, no una predicción. La primera ronda (ganchos largos) sacó entre 20 y 35: el
problema era el largo.

**A · ELEGIDO — 72/100, STRONG — fórmula "La pregunta"**

> Un mar que quizá nunca viste puede decidir cuánto llueve en tu ciudad. Y ahora mismo, partes de
> ese mar están más de tres grados más calientes que lo normal. ¿Cómo puede un poco de agua tibia
> hacer tanto?

| Concreción | Le habla a "tú" | Qué está en juego | Intriga | Brevedad |
|---|---|---|---|---|
| 68 | 96 | 62 | 76 | 93 |

Funciona porque convierte una noticia lejana ("El Niño") en algo que le pasa al espectador en su
ciudad, da una cifra concreta y abre una pregunta que el video contesta. "Más de tres grados" es
exacto: en la discusión de la NOAA del 12 de noviembre, la región Niño 3 estaba a +3,6 °C y la costa
de Sudamérica (Niño 1+2) a +4,4 °C.
No dice "El Niño" en la primera frase a propósito: lo nombra la escena 2, a los 10 segundos, y el
título ya lo dice.

**B · 52/100, WEAK — fórmula "La pregunta"**

> Ahora mismo, una parte del Pacífico está tres grados más caliente que lo normal. Parece poco.
> ¿Por qué alcanza para inundar un desierto y cambiar tu clima?

Más visual ("inundar un desierto"), pero le habla menos al espectador y pone menos en juego.

Descartados (20–51): "en Lima casi nunca llueve…", "cerca de Navidad, los pescadores de Perú…",
"El Niño no es una tormenta, es agua tibia…", "si vives en Latinoamérica, tu clima depende…".
El de Navidad y el de Lima quedaron dentro del guion (escenas 3 y 5).

## Título y portada (propuestas)

Largo revisado con `title.py` (YouTube corta cerca de 60 caracteres en escritorio y 40 en celular).

- **Título 1:** El Niño más fuerte desde 1950: así cambia tu clima — 50 caracteres, 98/100. En celular
  se ve "El Niño más fuerte desde 1950: así…", y se entiende.
- **Título 2:** ¿Qué es El Niño? El de este año es el más fuerte desde 1950 — 59 caracteres, 98/100.
  Más búsqueda ("qué es El Niño"), pero en celular se corta antes de "desde 1950".
- **Portada:** Ajo bajo un paraguas, sudando, parado sobre una franja de mar que brilla en Coral y
  Ámbar; detrás, el Pacífico oscuro con una nube de lluvia que se corre hacia Sudamérica. Texto
  (distinto del título): **"+3 °C"**. Fondo Noche, todo lo demás en colores cálidos para que se lea
  a tamaño miniatura.

Se terminan de pulir con la skill `yt-package` cuando el guion esté aprobado.

## Guion por escenas

Tiempos estimados a 150 palabras por minuto.

### Escena 1 · Gancho · 0:00–0:16 (39 palabras)

> Un mar que quizá nunca viste puede decidir cuánto llueve en tu ciudad. Y ahora mismo, partes de ese mar están más de tres grados más calientes que lo normal. ¿Cómo puede un poco de agua tibia hacer tanto?

- **En pantalla:** Ajo en una calle de ciudad, mirando al cielo con la lupa; le cae una gota en la
  nariz y abre un paraguas. Zoom out continuo: calle → ciudad → Sudamérica → el océano Pacífico. Una
  franja de mar sobre el ecuador empieza a brillar en Coral y Ámbar, y aparece un termómetro: "+3 °C".
- **Sonido:** lluvia suave en la calle → "whoosh" del zoom → zumbido cálido cuando brilla el mar.

### Escena 2 · La promesa · 0:16–0:36 (51 palabras)

> Ese mar es el océano Pacífico, frente a Perú y Ecuador. Y lo que le está pasando tiene nombre: El Niño. Hoy vamos a entender cómo funciona, qué le hace al clima de tu país… y por qué el de este año es el más fuerte desde que hay mediciones modernas.

- **En pantalla:** mapa del Pacífico con Perú y Ecuador marcados. Título grande: "EL NIÑO". Tres
  fichas entran una tras otra: "Cómo funciona", "Qué le hace a tu país", "Por qué este es el más
  fuerte". La última lleva un sello "2026–27".
- **Sonido:** entra la música de fondo.

### Escena 3 · Un nombre de Navidad · 0:36–1:08 (79 palabras)

> Empecemos por el nombre. A fines del siglo diecinueve, los marineros del puerto de Paita, en el norte de Perú, ya conocían el fenómeno. Algunos años, pasada la Navidad, el mar se ponía más tibio de lo normal y la pesca se volvía escasa. Ellos lo llamaban la corriente del Niño, por el Niño Jesús. En mil ochocientos noventa y dos, el capitán peruano Camilo Carrillo lo contó ante la Sociedad Geográfica de Lima. Y el nombre se quedó.

- **En pantalla:** ilustración de época, en tonos sepia dentro de la paleta: un puerto pequeño con
  barcas de pesca. Un calendario en "25 de diciembre". Un termómetro en el agua que sube; las redes
  salen casi vacías. Texto: "La corriente del Niño". En "mil ochocientos noventa y dos": una ficha
  "1892 · Capitán Camilo Carrillo · Sociedad Geográfica de Lima". **Sin retrato** de Carrillo
  (no tenemos una imagen con licencia): solo la ficha.
- **Sonido:** olas y gaviotas suaves.

### Escena 4 · Un océano en pendiente · 1:08–1:44 (90 palabras)

> Primero, veamos un año normal. Sobre el ecuador soplan los vientos alisios, de este a oeste: de Sudamérica hacia Asia. Y van empujando el agua de la superficie, que es la más tibia. Como cuando soplas la sopa y se te va hacia el otro lado del plato. Tanto la empujan que el agua tibia se amontona del lado de Asia. Frente a Indonesia, el mar está unos ocho grados más caliente que frente a Sudamérica. Y su nivel está medio metro más alto. Sí: el océano tiene una pendiente.

- **En pantalla:** corte transversal del Pacífico (Sudamérica a la derecha, Asia a la izquierda).
  Flechas de viento "ALISIOS ←". Inserto: Ajo sopla su taza y el líquido se corre hacia el borde.
  De vuelta al corte: una capa tibia (Ámbar) se acumula a la izquierda. Dos termómetros: "≈ 28–30 °C"
  junto a Indonesia y "≈ 20 °C" junto a Sudamérica, con "8 °C de diferencia". Una cota "+0,5 m" en el
  lado de Asia: la superficie del mar inclinada, exagerada.
- **Sonido:** viento constante; "sorbo" cómico en el inserto de la taza.

### Escena 5 · El regalo del agua fría · 1:44–2:20 (91 palabras)

> ¿Y del lado de Sudamérica? Si el viento se lleva el agua de arriba, alguien tiene que ocupar su lugar. Así que sube agua fría desde lo profundo. A eso se le llama afloramiento, y es un regalo: esa agua viene cargada de nutrientes. Por eso el mar de Perú está lleno de anchovetas, peces pequeños que alimentan a aves, a lobos marinos y a toda una industria pesquera. Y ese mar frío explica algo más: Lima, a su lado, recibe menos de un centímetro de lluvia en todo un año.

- **En pantalla:** mismo corte, ahora con zoom a la costa de Perú: flechas que suben desde el fondo
  (Turquesa), con puntitos brillantes de nutrientes. Texto: "Afloramiento". Un cardumen de anchovetas,
  un pelícano y un lobo marino. Corte: Lima ilustrada bajo un cielo gris pero seco; un pluviómetro casi
  vacío con la marca "< 1 cm al año".
- **Sonido:** burbujeo grave; graznido de pelícano.

### Escena 6 · La lluvia sigue al calor · 2:20–2:50 (75 palabras)

> Y ahora, la clave de todo: la lluvia sigue al agua tibia. Sobre un mar caliente, el aire se calienta, sube, se enfría allá arriba y forma nubes enormes. Por eso en Indonesia llueve tanto. Sobre el mar frío pasa lo contrario: el aire baja, seco, y casi no se forman nubes de lluvia. Así que, en un año normal, el Pacífico tiene un lado lluvioso, el de Asia, y un lado seco: el nuestro.

- **En pantalla:** el corte completo con la atmósfera encima: sobre el agua tibia, flechas de aire
  que suben y nubes grandes con lluvia; sobre el agua fría, flechas que bajan y cielo despejado. Un
  gran circuito de aire cierra el dibujo. Etiquetas: "Lado lluvioso" (Asia) y "Lado seco" (Sudamérica).
- **Sonido:** trueno lejano del lado de Asia.

### Escena 7 · Llega El Niño · 2:50–3:23 (82 palabras)

> ¿Y qué pasa cuando llega El Niño? Cada dos a siete años, más o menos, los alisios se debilitan. Y el agua tibia amontonada en Asia hace lo mismo que la sopa cuando dejas de soplar: vuelve. Una enorme masa de agua caliente cruza el Pacífico hacia Sudamérica. El agua fría deja de subir, y los nutrientes se quedan abajo. Y las nubes, que siguen al calor, se mudan con ella. Los lugares secos se mojan. Y los lugares lluviosos se secan.

- **En pantalla:** las flechas de los alisios se achican. Ajo deja de soplar la taza y el líquido
  vuelve al centro. En el corte, la capa Ámbar se desliza hacia la derecha, hasta Sudamérica; las
  flechas Turquesa de afloramiento se apagan; las nubes de lluvia viajan con el agua tibia y quedan
  sobre la costa de Perú. Del lado de Asia, el suelo se agrieta.
- **Sonido:** la música cambia a un tono más intenso; agua que se desliza.

### Escena 8 · Un círculo que se alimenta solo · 3:23–3:54 (79 palabras)

> Lo más curioso es que El Niño se alimenta a sí mismo. Los alisios soplan, en parte, porque un lado del Pacífico está más frío que el otro. Si el agua del este se calienta, esa diferencia se achica, y el viento se debilita todavía más. Y con menos viento, llega más agua tibia. El meteorólogo Jacob Bjerknes describió este círculo en mil novecientos sesenta y nueve. Por eso, una vez que arranca, El Niño puede crecer durante meses.

- **En pantalla:** infografía de ciclo con tres pasos y flechas que giran cada vez más rápido:
  "Menos viento" → "Más agua tibia en el este" → "Menos diferencia de temperatura" → (vuelve). Ajo
  persigue su propia cola alrededor del ciclo. Ficha: "Jacob Bjerknes · 1969". Sin retrato.
- **Sonido:** "whoosh" circular que acelera.

### Escena 9 · Cómo se mide · 3:54–4:22 (70 palabras)

> ¿Y cómo saben los científicos que llegó? Vigilan, día a día, una franja del Pacífico justo sobre el ecuador, de más de cinco mil kilómetros de largo. Si el agua ahí se mantiene medio grado por encima de lo normal durante varios meses, hay Niño. Y cuanto más se calienta, más fuerte es. Medio grado parece nada. Pero en un océano de ese tamaño, es una cantidad enorme de calor.

- **En pantalla:** mapa del Pacífico con un rectángulo sobre el ecuador: "Región Niño 3.4", con una
  regla "≈ 5.500 km" (de 170° O a 120° O). Un termómetro que marca "+0,5 °C" → "hay Niño". Escala de
  colores: débil, moderado, fuerte, muy fuerte. Ajo, chiquito, al lado del rectángulo, para dar escala.
- **Sonido:** "bip" de instrumento.

### Escena 10 · El más fuerte desde 1950 · 4:22–5:00 (95 palabras)

> Ahora mira el de este año. Desde mil novecientos cincuenta hubo tres Niños gigantes: el de mil novecientos ochenta y dos, el de mil novecientos noventa y siete y el de dos mil quince. Según la Organización Meteorológica Mundial, el de ahora ya los superó a todos: es el más fuerte desde que hay registros modernos. En las últimas mediciones, esa franja llegó a dos grados y medio por encima de lo normal. Y cerca de la costa de Sudamérica, a más de cuatro. Su clasificación es muy fuerte: no existe una categoría más alta.

- **En pantalla:** línea de tiempo 1950 → 2026 con montañas que suben en cada Niño; tres picos
  etiquetados "1982–83", "1997–98", "2015–16", y un cuarto pico que los supera, en Coral: "2026–27".
  Termómetros: "Niño 3.4: +2,5 °C" y "Costa de Sudamérica: +4,4 °C". Sello: "MUY FUERTE · OMM".
  Ajo se sube a una escalera para alcanzar la punta del último pico.
- **Sonido:** redoble corto; "ding" en el sello.
- **Ojo:** las cifras de esta escena se actualizan antes de narrar (ver Notas).

### Escena 11 · Lluvia en el desierto · 5:00–5:34 (84 palabras)

> ¿Y qué significa todo esto para ti? Depende de dónde vivas. Empecemos donde empezó todo: la costa de Perú y Ecuador. Ahí, el mar caliente trae lluvia a un desierto que no está preparado para recibirla. En Perú, la comisión que estudia El Niño espera lluvias por encima de lo normal en toda la costa durante este verano, y en el norte podrían batir récords. Mientras tanto, las anchovetas buscan el agua fría que les queda: más cerca de la costa y más abajo.

- **En pantalla:** mapa de Latinoamérica (`MapaPlano`) con zoom en la costa de Perú y Ecuador; nubes
  de lluvia sobre el desierto costero. Ficha: "ENFEN (Perú): lluvias sobre lo
  normal en toda la costa; posibles récords en el norte". El cardumen de anchovetas baja y se acerca a
  la costa. **Sin imágenes de daños ni personas afectadas.**
- **Sonido:** lluvia sobre arena.

### Escena 12 · El resto de Latinoamérica · 5:34–6:14 (100 palabras)

> Más al norte, el efecto se invierte. En Colombia, El Niño suele traer menos lluvia y más calor. En el Corredor Seco de Centroamérica, la pausa de lluvias de mitad de año, la canícula, se alarga, y las cosechas sufren. En la Amazonía, el Niño anterior, sumado a un Atlántico muy caliente, ayudó a provocar una de las peores sequías registradas. Más al sur, cambia otra vez: el sur de Brasil, Uruguay y el noreste de Argentina suelen recibir más lluvia en primavera y verano. Y en México, un Niño fuerte suele traer inviernos más lluviosos… y veranos más secos.

- **En pantalla:** el mismo mapa, región por región, con íconos que aparecen al nombrarlas: sol y
  gota tachada en Colombia; espiga seca en Centroamérica ("canícula más larga"); río que se achica en
  la Amazonía ("2023–24"); nubes y gotas en el sur de Brasil, Uruguay y el noreste de Argentina
  ("primavera y verano"); en México, dos fichas: "Invierno: más lluvia" y "Verano: más seco". Al final,
  el mapa completo con todos los íconos: Ajo lo mira con la lupa.
- **Sonido:** "pop" suave por cada región.

### Escena 13 · Del otro lado del mundo · 6:14–6:45 (77 palabras)

> Y no termina en nuestro continente. Del otro lado del Pacífico, Indonesia y Australia tienden a sufrir sequías, igual que el sur de África. En el Atlántico suele haber menos huracanes. Y bajo el agua, los corales sufren. Cuando el mar se calienta demasiado, expulsan las algas que les dan color y alimento, y se quedan blancos. Desde mil novecientos noventa y ocho, cada Niño fuerte vino acompañado de un blanqueamiento de corales en todo el mundo.

- **En pantalla:** la Tierra (`Tierra`) gira y muestra Indonesia, Australia y el sur de África con
  íconos de sequía; el Atlántico con un huracán que se achica ("menos huracanes"). Corte bajo el agua:
  un arrecife de colores pierde sus algas (puntitos que se van) y se pone blanco. Ficha: "Blanqueamientos
  mundiales: 1998 · 2010 · 2014–17 · 2023–25".
- **Sonido:** ambiente submarino apagado.

### Escena 14 · Un empujón de calor · 6:45–7:33 (120 palabras)

> Y hay un efecto que sí llega a todo el planeta: el calor. Durante El Niño, parte del calor que guarda el Pacífico pasa del mar al aire, como cuando destapas una olla. La NASA calculó que el gran Niño de dos mil quince le sumó al planeta, en dos mil dieciséis, poco más de una décima de grado. Y en dos mil veinticuatro, después de un Niño fuerte pero no excepcional, el mundo tuvo el año más caliente desde que hay registros. Según el servicio europeo Copernicus, fue el primero en pasar un grado y medio por encima de la época preindustrial. Ojo: el calentamiento de fondo lo ponemos los humanos. El Niño solo le da un empujón extra.

- **En pantalla:** una olla con tapa sobre el Pacífico; Ajo levanta la tapa y sale vapor que se
  reparte por la atmósfera de la Tierra. Gráfico de temperatura global de los últimos años: una línea
  que sube despacio (etiqueta "calentamiento de fondo") con saltos encima en 2016 y 2024 (etiqueta
  "empujón de El Niño"). Fichas: "2016: +0,12 °C por El Niño (NASA)" y "2024: +1,6 °C sobre la
  época preindustrial (Copernicus)".
- **Sonido:** tapa de olla; vapor.

### Escena 15 · La gran incógnita · 7:33–8:06 (84 palabras)

> Por eso la Organización Meteorológica Mundial ya avisó que este Niño probablemente va a subir todavía más el calor en dos mil veintisiete. Y aquí viene la gran pregunta: ¿el cambio climático está fabricando Niños más fuertes? Honestamente, todavía se discute. Los modelos del clima no se ponen de acuerdo sobre si serán más fuertes o más frecuentes. Pero sí coinciden en algo: en un mundo más caliente, las lluvias que trae El Niño sobre el Pacífico muy probablemente van a ser más extremas.

- **En pantalla:** calendario "2027" con un termómetro que sube. Después, Ajo frente a un pizarrón con
  varias curvas de modelos que se separan en direcciones distintas; se encoge de hombros bajo un gran
  signo de pregunta. Al final, las curvas de lluvia se ensanchan juntas: "lluvias más extremas (IPCC)".
- **Sonido:** —

### Escena 16 · ¿Cuánto va a durar? · 8:06–8:42 (89 palabras)

> ¿Y cuánto va a durar? El Niño suele llegar a su punto máximo entre noviembre y febrero. O sea, cerca de Navidad, como decían los marineros de Paita. Según la NOAA, este empezaría a debilitarse a principios de dos mil veintisiete. Y en la costa de Perú, sus efectos podrían durar hasta julio. Después, el Pacífico vuelve a la calma… hasta que, unos años más tarde, El Niño regresa. Aunque a veces, en su lugar, llega su hermana: La Niña, que hace lo contrario y enfría ese mismo mar.

- **En pantalla:** línea de tiempo de nov 2026 a jul 2027: pico en "nov–feb" con un pequeño gorro
  de Navidad dibujado sobre la curva; "NOAA: se debilita a comienzos de 2027"; "ENFEN: costa de
  Perú, hasta julio". Al final, la franja del Pacífico pasa de Coral a Turquesa y aparece un segundo personaje-ícono, una gota azul con trenzas: "La Niña".
- **Sonido:** la música baja.
- **Ojo:** estas fechas se revisan antes de narrar (ver Notas).

### Escena 17 · Cierre · 8:42–8:59 (42 palabras)

> Así que, si esta Navidad llueve donde casi nunca llueve, hace un calor raro o el río de tu ciudad está más bajo que nunca, ya sabes quién llegó. ¿Cómo se está sintiendo El Niño en tu país? Cuéntanos en los comentarios.

- **En pantalla:** vuelta a la calle del principio (cierra el círculo del gancho): Ajo bajo su
  paraguas, ahora con un gorro de Navidad, mira cómo pasa una nube con forma de bebé que saluda.
  Texto final: "¿Cómo se siente El Niño en tu país?"
- **Sonido:** la música cierra.

## Fuentes de los datos

Consultadas el 2026-12-05.

| Dato | Fuente |
|------|--------|
| Estado actual: aviso de El Niño; Niño 3.4 en +2,5 °C, Niño 3 en +3,6 °C, Niño 1+2 (costa de Sudamérica) en +4,4 °C; fuerte a muy fuerte hasta ene–mar 2027 (> 79 %); se debilita a comienzos de 2027; próxima discusión el 10-dic-2026 | NOAA CPC, discusión diagnóstica ENSO del 12-nov-2026 — https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_advisory/ensodisc.shtml (versión en español: …/ensodisc_Sp.shtml) |
| El Niño: índice de tres meses ≥ +0,5 °C en la región Niño 3.4 (5° N–5° S, 170° O–120° O); picos de 1982–83, 1997–98, 2015–16 y 2023–24 | NOAA CPC, tablas ONI v6 y RONI — https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/oni/v6/ · https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/ |
| "El Niño más fuerte desde el comienzo de los registros modernos en 1950"; "muy fuerte" es la categoría más alta; seguirá al menos hasta marzo de 2027; se espera que suba aún más el calor en 2027; El Niño sube temporalmente la temperatura global al pasar calor del Pacífico a la atmósfera | OMM, 3-dic-2026, "Record-breaking El Niño set to continue until at least March 2027" — https://wmo.int/media/news/record-breaking-el-nino-set-continue-until-least-march-2027 |
| Pico típico entre noviembre y febrero; puede durar hasta 18 meses; sequía en Australia, Indonesia y el sur de África; menos huracanes en el Atlántico; nombre: corriente tibia ligada a menos pesca | OMM, El Niño/La Niña — https://wmo.int/topics/el-nino-la-nina |
| Año normal: alisios hacia el oeste; mar ≈ 8 °C más caliente frente a Asia; nivel del mar ≈ 0,5 m más alto en Indonesia que en Ecuador; afloramiento de agua fría en el este; en El Niño los alisios se relajan y la lluvia sigue al agua tibia hacia el este (inundaciones en Perú, sequía en Indonesia y Australia); nombre: pescadores, Niño Jesús, cerca de Navidad; La Niña es el caso frío | NOAA PMEL, "What is El Niño?" — https://www.pmel.noaa.gov/elnino/what-is-el-nino |
| 28–30 °C en el Pacífico oeste y ≈ 20 °C frente a Sudamérica; ciclo cada 2 a 7 años; 1892: el capitán Camilo Carrillo ante la Sociedad Geográfica de Lima; los marineros de Paita la llamaban "corriente del Niño", visible "después de la Pascua de Navidad" | Wikipedia, "El Niño" (cita a Carrillo 1892) — https://en.wikipedia.org/wiki/El_Ni%C3%B1o |
| Retroalimentación océano–atmósfera descrita por Jacob Bjerknes en 1969; la circulación de aire del Pacífico (sube sobre el agua tibia, baja sobre la fría) | Bjerknes, J. (1969), "Atmospheric teleconnections from the equatorial Pacific", *Monthly Weather Review* 97(3): 163–172, doi:10.1175/1520-0493(1969)097<0163:ATFTEP>2.3.CO;2 · Wikipedia, "El Niño–Southern Oscillation" — https://en.wikipedia.org/wiki/El_Ni%C3%B1o%E2%80%93Southern_Oscillation |
| El agua que aflora es más fría y rica en nutrientes; buenas zonas de pesca donde hay afloramiento | NOAA Ocean Service, "What is upwelling?" — https://oceanservice.noaa.gov/facts/upwelling.html |
| El Niño debilita el afloramiento frente a Perú y golpea la pesca; más lluvia en las costas del oeste de América | IRI, Universidad de Columbia — https://iri.columbia.edu/our-expertise/climate/enso/why-do-we-care-about-el-nino-and-la-nina/ |
| Lima: ≈ 6,4 mm de lluvia al año (aeropuerto, normales 1991–2020, datos de SENAMHI); tan seca por el agua fría de la costa y la corriente de Humboldt | Wikipedia, "Lima" (tabla de clima con datos de SENAMHI) — https://en.wikipedia.org/wiki/Lima |
| ENFEN (Perú): Niño costero de magnitud extraordinaria hasta febrero de 2027, fuerte hasta mayo, efectos hasta julio; lluvias sobre lo normal en toda la costa, posibles récords en el norte; anchoveta más cerca de la costa y a más profundidad | Andina, 1-dic-2026 — https://andina.pe/agencia/noticia-peru-enfen-confirms-coastal-nino-to-maintain-extraordinary-intensity-through-february-1102071.aspx |
| Colombia: menos lluvia y más temperatura | IDEAM, actualizado 30-nov-2026 — https://www.ideam.gov.co/fenomeno-del-nino |
| Centroamérica: canícula más larga y menos lluvia en el Corredor Seco; mayores daños a las siembras en años de El Niño fuerte | La Prensa (Panamá), columna de un oficial de la FAO — https://www.prensa.com/opinion/el-nino-el-valor-de-actuar-con-anticipacion/ · Revista Agronomía Mesoamericana (UCR) — https://revistas.ucr.ac.cr/index.php/agromeso/article/view/30828/34173 |
| Amazonía: sequía récord de 2023–24 impulsada por el paso de La Niña a El Niño junto con un Atlántico muy caliente | *Scientific Reports* (2024) — https://www.nature.com/articles/s41598-024-58782-5 · NASA Earth Observatory — https://earthobservatory.nasa.gov/images/153447/intense-widespread-drought-grips-south-america |
| Sur de Brasil, Uruguay y noreste argentino: más lluvia en primavera y verano con El Niño | Chequeado, con datos del SMN de Argentina — https://chequeado.com/el-explicador/el-nino-se-intensifica-que-se-espera-para-las-lluvias-en-argentina-durante-la-primavera/ · El Observador, con datos de INUMET — https://www.elobservador.com.uy/nacional/el-nino-ya-empezo-como-puede-cambiar-la-vida-uruguay-los-proximos-meses-n6052338 · SINAE (Uruguay) — https://www.gub.uy/sistema-nacional-emergencias/comunicacion/publicaciones/es-nino |
| México: con Niño fuerte, invierno con más lluvia en casi todo el país; verano con déficit de lluvia | SMN/CONAGUA, "Estatus de El Niño" — https://smn.conagua.gob.mx/es/climatologia/diagnostico-climatico/estatus-del-nino |
| Corales: las algas les dan alimento y color; con calor las expulsan y se ponen blancos | NOAA Ocean Service, "What is coral bleaching?" — https://oceanservice.noaa.gov/facts/coral_bleach.html |
| Desde 1998, cada Niño fuerte coincidió con un blanqueamiento mundial de corales (1998, 2010, 2014–17, 2023–25) | NOAA NESDIS, 2-jun-2026 — https://www.nesdis.noaa.gov/news/worlds-fourth-mass-coral-bleaching-event-likely-ended-2025 |
| El Niño sumó 0,12 °C a la anomalía de 2016 | NASA, 18-ene-2017 — https://www.nasa.gov/news-release/nasa-noaa-data-show-2016-warmest-year-on-record-globally/ |
| 2024: el año más caliente del registro, 1,60 °C sobre 1850–1900 (ERA5), primer año calendario sobre 1,5 °C; el Niño de 2023–24 fue "fuerte pero no excepcional"; la causa principal del calentamiento es humana | Copernicus, Global Climate Highlights 2024 — https://climate.copernicus.eu/global-climate-highlights-2024 |
| IPCC AR6: baja confianza en cómo cambiará la intensidad de El Niño; muy probable que aumente la variabilidad de la lluvia ligada a El Niño | Resumen de NOAA Climate.gov — https://www.climate.gov/news-features/blogs/enso/enso-and-climate-change-what-does-new-ipcc-report-say · IPCC AR6 WG1, figura 4.10 — https://www.ipcc.ch/report/ar6/wg1/figures/chapter-4/figure-4-10 |
| Largo de la región Niño 3.4 (≈ 5.500 km) | Cálculo propio: 50° de longitud sobre el ecuador × 111,3 km |

## Recursos externos y licencias

| Recurso | Fuente | Licencia |
|---------|--------|----------|
| Narración (voz Santiago, `eleven_v4`) | ElevenLabs | Plan Starter: uso comercial permitido |
| Música de fondo | ElevenLabs Music (a generar) | Plan Starter: uso comercial permitido |
| Efectos de sonido | ElevenLabs Sound Effects (a generar, si se usan) | Plan Starter: uso comercial permitido |
| Tipografías Fredoka y Nunito | Google Fonts (`@remotion/google-fonts`) | SIL Open Font License 1.1 |

Nada de terceros en la imagen: todo se ilustra desde cero. Los mapas usan `MapaPlano` y `Tierra`
del canal (continentes trazados a mano). Las curvas de la escena 14 y los picos de la escena 10 se
dibujan con los datos de las fuentes, sin copiar gráficos de NOAA, NASA ni Copernicus.

## Shorts posibles (a confirmar con `yt-shorts` sobre el video terminado)

1. Escena 3: "¿Por qué se llama El Niño?" (Navidad, Paita, 1892). Ideal para publicar cerca del 25 de
   diciembre.
2. Escenas 4 y 7: "El océano tiene una pendiente… y El Niño la derrumba."
3. Escenas 11 y 12: "Qué le hace El Niño a tu país", con el mapa región por región.

## Descripción de YouTube (borrador)

El Niño 2026–27 es el más fuerte desde que hay registros modernos. Pero ¿qué es, y cómo puede un poco
de agua tibia frente a Perú cambiar la lluvia de medio planeta? Te lo explicamos con Ajo: el océano
en pendiente, el agua fría de Perú, por qué la lluvia sigue al calor y qué le hace El Niño a cada
región de Latinoamérica.

(Fuentes, capítulos y descripción completa con `yt-seo` y `yt-chapters` cuando el video
esté exportado.)

## Notas

- **Actualizar antes de narrar.** El Niño cambia mes a mes. Antes de generar la voz hay que revisar:
  la discusión de NOAA del 10 de diciembre de 2026 (y la de enero, si se narra después), el próximo
  comunicado del ENFEN y el IDEAM. Las cifras que dependen de eso están en las escenas 1 ("más de
  tres grados"), 10 ("dos grados y medio", "más de cuatro"), 11 (pronóstico del ENFEN) y 16 (fechas).
- **"El más fuerte desde 1950" lo dice la OMM, no todavía el índice oficial de la NOAA.** Con el
  índice que usa ahora la NOAA (RONI), set–nov 2026 está en 2,2, por debajo del pico de 1982–83 (2,4);
  la NOAA daba (12-nov) ≈ 60 % de que supere los 2,5 y sea "histórico". Con el índice anterior (ONI v6)
  ya está en 2,7, por encima de 2015–16 (2,6). Por eso el guion atribuye el récord a la OMM ("según la
  Organización Meteorológica Mundial…"). Si la NOAA lo confirma el 10 de diciembre, se puede decir sin
  atribuir. Los picos de la escena 10 se dibujan con el ONI v6 (1982–83: 2,1 · 1997–98: 2,4 ·
  2015–16: 2,6 · 2026: 2,7 y subiendo), que es coherente con lo que dice la OMM.
- **Conviene publicarlo pronto:** El Niño llega a su máximo entre noviembre y febrero, y es cuando
  más se busca. El Short de la escena 3 encaja con Navidad.
- **Datos que se dejaron fuera** porque no se pudieron confirmar en una fuente confiable: que las
  iguanas marinas de Galápagos se achican durante El Niño (el artículo de *Nature* no es de acceso
  libre), por qué El Niño reduce los huracanes del Atlántico, y cifras de daños de 1982–83 y 1997–98.
- **Apto para anunciantes:** inundaciones, sequías y hambre se muestran con íconos y mapas, nunca
  con personas afectadas ni destrucción.
- **Reutiliza** piezas del canal: Ajo (lupa, taza, paraguas nuevo), `Tierra`, `MapaPlano`,
  `Termómetro`, `Calendario`, la taza de `Hogar.tsx`. Hay que dibujar: corte transversal del Pacífico,
  anchovetas, pelícano, lobo marino, corales, paraguas, gorro de Navidad, olla y La Niña.
- **Ajo aparece** en las escenas 1, 4, 7, 8, 9, 10, 12, 14, 15 y 17.
- Para la voz, la narración se genera por escena, con `previous_text`/`next_text`.
- Pronunciación a vigilar en la voz sintética: "Bjerknes" (se pronuncia "biérk-nes"), "NOAA" (se dice "noa")
  y "Copernicus". Si la voz las lee mal, se escriben como se pronuncian en el texto que va a ElevenLabs.
