# 003 · Voyager 1: lo más lejos que llegamos — Guion v1

- **Estado:** aprobado por el usuario el 2026-12-05 (solo lectura; una variante va en `v2`)
- **Fecha:** 2026-12-05
- **Formato:** horizontal 1920×1080 (+ Shorts derivados)
- **Duración estimada:** 8:36 de narración a 150 palabras por minuto (1289 palabras). Santiago lee a ≈ 155
  por minuto, así que el audio rondaría 8:19. Con pausas cortas entre escenas y la pantalla final de 20 s,
  el video quedaría cerca de 8:55: más de 8 minutos (permite anuncios en el medio) y menos de 10.
  La duración real sale del audio generado.
- **Narrador:** voz sintética Santiago, español neutro, tuteo (ver `canal/voz.md`).
- **Basado en:** — (tema elegido por el usuario el 2026-12-05 en la segunda ronda de ideas, después de
  pedir "algo más interesante" que El Niño; ver `ESTADO.md`)
- **Número de episodio:** 003, porque el 002 lo ocupa El Niño (en pausa). Su código ya está
  registrado como `Ep002-…` en `src/Root.tsx`. El número es interno y no tiene que coincidir con el
  orden de publicación.

## Idea en una frase

La Voyager 1 salió en 1977 con menos memoria que una foto de celular. El 18 de noviembre de 2026
llegó a un día luz de la Tierra, lo más lejos que llegó algo hecho por humanos. Y justo antes dejó de
mandar datos. Contamos cómo llegó, qué encontró, qué lleva y qué le está pasando.

## Público y gancho

- **Para quién:** cualquier persona curiosa que vio el titular del "día luz" o que nunca oyó hablar
  de la Voyager. No hace falta saber nada de astronomía.
- **Qué lo hace hacer clic:** es noticia de hace tres semanas y tiene un final abierto: la nave más
  lejana está fallando ahora mismo.
- **Qué lo retiene:** el gancho convierte "un día luz" en algo que se siente ("esperarías dos días la
  respuesta"). Después abre la pregunta "¿podemos perderla?", que la escena 15 contesta. La escena 2
  promete cuatro cosas: cómo llegó, qué descubrió, qué lleva y qué le pasa ahora.

### Los dos mejores ganchos (de diecinueve probados en cuatro rondas)

El puntaje sale de `hookscore.py` sobre una traducción fiel al inglés, porque el programa no
entiende español. Es una guía, no una predicción.

**A · ELEGIDO — 70/100, WORKABLE — fórmula "La pregunta"**

> Si hoy le mandaras un "hola" a la Voyager 1, esperarías dos días la respuesta. Pero el catorce de
> noviembre dejó de mandarnos datos. ¿Podemos perderla?

| Concreción | Le habla a "tú" | Qué está en juego | Intriga | Brevedad |
|---|---|---|---|---|
| 100 | 96 | 62 | 59 | 72 |

Funciona por tres cosas:

- Confirma el título en la primera frase.
- Hace que la distancia se sienta: es tu mensaje y tu espera.
- Termina con algo que está en juego de verdad: la nave falla ahora, y la escena 15 contesta la
  pregunta honestamente.

Es exacto: la señal tarda 24 horas en ir y 24 en volver, y desde el 14 de noviembre llega la señal
de la nave pero sin datos (NASA). "¿Podemos perderla?" es una pregunta, no una afirmación, y el video
la contesta: a la larga sí, por la energía.

**B · 53/100, WEAK — fórmula "Lo imposible"**

> Nunca viste nada tan lejos: un mensaje tarda un día entero en llegar. Y cuatro días antes de llegar
> ahí, dejó de mandar datos.

Más misteriosa, pero menos concreta: no dice qué es ni cuándo pasó.

Descartados (22–68): "una máquina con menos memoria que una foto de tu celular…", "¿qué tan lejos
puede llegar algo que construimos?", "el 18 de noviembre, una nave de 1977…" y variantes del ganador.
El ganador mejoró al agregar "tú" al principio, la fecha y la pregunta final.

## Título y portada (propuestas)

`title.py` revisa el largo, que no depende del idioma. Los dos títulos dan 98/100 y miden menos de 60
caracteres, así que en una computadora se ven enteros. En el celular se corta cerca de los 40, pero
"Voyager 1" queda a la vista.

- **Título 1 (si al publicar sigue sin datos):** "La Voyager 1 llegó a un día luz… y dejó de mandar
  datos" (55 caracteres). Va con el gancho A.
- **Título 2 (sirve pase lo que pase):** "La Voyager 1 está tan lejos que un mensaje tarda un día"
  (55 caracteres). Si la NASA recupera los datos antes de publicar, este título va con el gancho de
  repuesto (ver "Notas").
- **Idea de portada:** fondo Noche con estrellas. A la izquierda, Ajo con auriculares grandes y una
  antena en la mano, con cara de esperar. A la derecha, muy chiquita y lejos, la Voyager con su
  antena blanca. Entre los dos, una línea punteada larga. Texto en Ámbar, grande: **"¿HOLA?"**. No
  repite palabras del título y se lee en tamaño chico.

## Guion por escenas

La narración está escrita como la lee la voz: números y fechas en palabras. Las cifras van en
**En pantalla**.

### Escena 1 · Gancho · 0:00–0:10 (26 palabras)

> Si hoy le mandaras un "hola" a la Voyager 1, esperarías dos días la respuesta. Pero el catorce de
> noviembre dejó de mandarnos datos. ¿Podemos perderla?

- **En pantalla:** fondo Noche con estrellas. Ajo, a la izquierda, habla por una radio: "¿Hola?". Un
  globo de texto sale hacia la derecha y viaja por una línea punteada que cruza la pantalla. Un reloj
  arriba gira rápido: **24 h** de ida y **24 h** de vuelta. Al final de la línea, una sonda diminuta.
  Con "dejó de mandarnos datos", la línea de vuelta se corta en estática y aparece **14 nov 2026**.
  Ajo baja la radio, preocupado.
- **Sonido:** música tranquila que empieza en el primer cuadro. Pitido de radio suave y estática
  breve en el corte.

### Escena 2 · La promesa · 0:10–0:32 (55 palabras)

> La Voyager 1 es el objeto hecho por humanos que más lejos llegó. Salió de la Tierra en mil
> novecientos setenta y siete, y todavía funciona. En este video vas a ver cómo llegó tan lejos, qué
> descubrió en el camino, qué lleva guardado por si alguien la encuentra, y qué le está pasando ahora.

- **En pantalla:** la sonda Voyager en primer plano, dibujada en estilo plano: antena parabólica
  blanca, cuerpo de diez lados, brazos largos con instrumentos. Texto: **Voyager 1 · 1977**. Cuatro
  íconos aparecen uno por uno con cada promesa: una trayectoria, un planeta, un disco dorado, un signo
  de pregunta.
- **Sonido:** la música toma ritmo.

### Escena 3 · ¿Qué tan lejos es un día luz? · 0:32–1:05 (81 palabras)

> Empecemos por la distancia. La luz es lo más rápido que existe: en un segundo le da siete vueltas y
> media a la Tierra. Desde la Luna, tarda poco más de un segundo en llegar. Desde el Sol, unos ocho
> minutos. Y desde la Voyager 1, tarda un día entero. Eso es un día luz: unos veinticinco mil
> novecientos millones de kilómetros. El dieciocho de noviembre de dos mil veintiséis, la Voyager fue
> lo primero que construimos en llegar tan lejos.

- **En pantalla:** Ajo prende una linterna. Un rayo de luz da 7,5 vueltas a la Tierra en un segundo
  (contador **1 s**). Luego una regla que se estira, con tres marcas: Luna **1,3 s**, Sol **8 min**,
  Voyager 1 **24 h**. La regla se aleja tanto que el Sol queda como un punto. Cifra grande:
  **25.900 millones de km** y la fecha **18 nov 2026**.
- **Sonido:** "zum" suave cuando la regla se estira.

### Escena 4 · Una oportunidad cada ciento setenta y cinco años · 1:05–1:41 (90 palabras)

> ¿Y cómo llegó hasta ahí? Con cálculo y con suerte. En mil novecientos sesenta y cinco, un estudiante
> que trabajaba para la NASA, Gary Flandro, notó algo: a fines de los setenta, Júpiter, Saturno, Urano
> y Neptuno iban a quedar ubicados de una forma que se repite más o menos cada ciento setenta y cinco
> años. Una nave podía pasar cerca de uno y usar su gravedad para salir disparada hacia el siguiente,
> como cuando te agarras de la mano de alguien que corre y te suelta con más velocidad.

- **En pantalla:** esquema del sistema solar visto desde arriba, con los cuatro planetas gigantes
  avanzando por sus órbitas hasta quedar en una curva. Texto: **1965** y **≈ cada 175 años**. Una
  línea de trayectoria salta de planeta en planeta, acelerando en cada uno. Al final, dos figuras de
  Ajo se toman de la mano: una corre y lanza a la otra.
- **Sonido:** un "whoosh" cada vez que la línea pasa por un planeta.

### Escena 5 · Dos naves gemelas · 1:41–2:12 (77 palabras)

> Así que se construyeron dos naves gemelas. La Voyager 2 despegó primero, el veinte de agosto de mil
> novecientos setenta y siete. La Voyager 1 salió dos semanas después, el cinco de septiembre, pero
> por un camino más corto y más rápido. Por eso, aunque salió segunda, llegó primero a Júpiter. Hoy
> viaja a unos sesenta y un mil kilómetros por hora. A esa velocidad, le darías la vuelta entera a la
> Tierra en unos cuarenta minutos.

- **En pantalla:** dos cohetes despegan uno después del otro, con sus fechas: **Voyager 2 · 20 ago
  1977** y **Voyager 1 · 5 sep 1977**. Dos líneas hacia Júpiter: la de la Voyager 1 es más corta y
  llega antes. Luego, el velocímetro del canal marca **≈ 61.000 km/h** y un punto da la vuelta a la
  Tierra con un reloj que marca **≈ 40 min**.
- **Sonido:** despegue suave (sin estruendo).

### Escena 6 · Un volcán en otra luna · 2:12–2:45 (84 palabras)

> En marzo de mil novecientos setenta y nueve, la Voyager 1 pasó junto a Júpiter. Días después, una
> ingeniera de navegación, Linda Morabito, revisaba una foto de Ío, una de sus lunas, para calcular
> dónde estaba la nave. En el borde vio una nube con forma de paraguas. Era un volcán en erupción. Fue
> la primera vez que alguien veía un volcán activo fuera de la Tierra. Y no era uno solo: Ío resultó
> ser el mundo con más actividad volcánica del sistema solar.

- **En pantalla:** Júpiter enorme con sus franjas; la Voyager pasa al lado. Una foto en blanco y
  negro (dibujada) de Ío con estrellas de fondo. Una lupa (la de Ajo) se acerca al borde y aparece la
  nube con forma de paraguas. Texto: **marzo 1979 · Ío**. Luego Ío en color con varios penachos
  saliendo a la vez.
- **Sonido:** "clic" de cámara; un retumbo grave y suave cuando se ve el volcán.

### Escena 7 · La decisión de Saturno · 2:45–3:20 (86 palabras)

> En noviembre de mil novecientos ochenta llegó a Saturno. Ahí la NASA tuvo que elegir. Podía mandar
> la nave hacia Plutón o hacerla pasar muy cerca de Titán, la luna más grande de Saturno, que tiene
> una atmósfera espesa. Eligió Titán. La nave pasó a unos seis mil quinientos kilómetros, y la
> gravedad de Saturno la desvió hacia el norte, fuera del plano donde giran los planetas. Desde ese
> día, la Voyager 1 no volvió a pasar cerca de ningún planeta. Su viaje era hacia afuera.

- **En pantalla:** Saturno con sus anillos. Una bifurcación con dos carteles: **Plutón** y
  **Titán**. Ajo, con la lupa, elige Titán (una bola naranja con bruma). Texto: **nov 1980 · 6.490 km
  de Titán**. Vista de costado del sistema solar: todos los planetas en un plano, y la línea de la
  Voyager 1 se dobla hacia arriba y sale de él.
- **Sonido:** dos notas de "elección"; "whoosh" al doblar.

### Escena 8 · El punto azul pálido · 3:20–3:56 (92 palabras)

> Diez años después, el catorce de febrero de mil novecientos noventa, a unos seis mil millones de
> kilómetros, la nave giró su cámara por última vez hacia casa. La idea la propuso el astrónomo Carl Sagan.
> La nave sacó una serie de fotos de los planetas, y en una de ellas está la Tierra: un puntito que ni siquiera
> ocupa un píxel entero, en medio de un rayo de luz del Sol. Treinta y cuatro minutos después, la
> Voyager 1 apagó sus cámaras para siempre, para ahorrar energía. Fueron sus últimas fotos.

- **En pantalla:** la sonda gira hacia atrás. Fondo negro con una franja de luz difusa en diagonal
  (nuestra versión dibujada de la foto, no la original). Ajo acerca la lupa y aparece un punto
  azulado minúsculo dentro de la franja. Textos: **14 feb 1990**, **≈ 6.000 millones de km** y
  **< 1 píxel**. Al final, un reloj **+34 min** y la cámara de la sonda se apaga con un "clic".
- **Sonido:** la música baja casi a nada. Un "clic" seco al apagar la cámara.

### Escena 9 · Un mensaje en una botella · 3:56–4:28 (80 palabras)

> La Voyager lleva algo más: un disco de cobre bañado en oro, de unos treinta centímetros. Tiene
> saludos en cincuenta y cinco idiomas. En español dice: "Hola y saludos a todos". También tiene
> ciento quince imágenes, sonidos de la Tierra, como olas, viento, truenos, pájaros y ballenas, y
> noventa minutos de música. En la tapa hay dibujos que explican cómo reproducirlo y cómo encontrar
> la Tierra. Es como un mensaje en una botella, tirado al océano más grande que existe.

- **En pantalla:** el disco dorado gira despacio (dibujo propio). Aparecen íconos alrededor:
  **55 idiomas**, **115 imágenes**, olas, una nube con rayo, un pájaro, una ballena, notas musicales
  con **90 min**. Con "En español dice", el texto **"Hola y saludos a todos"** en grande. Luego la tapa
  con dibujos geométricos simples (nuestra versión, sin copiar los diagramas exactos). Al final, una
  botella con un rollo de papel flotando entre estrellas.
- **Sonido:** la música vuelve con calidez. No se usa ningún audio del disco original.

### Escena 10 · Fuera de la burbuja del Sol · 4:28–5:02 (85 palabras)

> Durante décadas siguió alejándose. El Sol no solo da luz: también sopla un viento de partículas que
> forma una burbuja enorme alrededor de los planetas. El veinticinco de agosto de dos mil doce, la
> Voyager 1 salió de esa burbuja. Fue lo primero hecho por humanos en llegar al espacio entre las
> estrellas. Ojo: eso no quiere decir que haya salido del sistema solar. Más allá habría una nube de
> cuerpos helados que todavía nadie vio directamente, y le faltan unos trescientos años para llegar.

- **En pantalla:** el Sol en el centro sopla partículas que forman una burbuja translúcida (Turquesa).
  La Voyager cruza el borde y el fondo cambia de tono. Texto: **25 ago 2012**. Ajo levanta un dedo
  ("Ojo"). La cámara se aleja y aparece una nube de puntos helados lejísimos, dibujada con línea
  punteada (porque no se vio nunca). Texto: **≈ 300 años**.
- **Sonido:** zumbido suave que cambia al cruzar el borde.

### Escena 11 · Una computadora de los setenta · 5:02–5:39 (92 palabras)

> Lo más llamativo es con qué hace todo esto. Su computadora tiene menos de setenta kilobytes de
> memoria: una sola foto de tu celular ocupa mucho más. Guarda los datos en una cinta magnética, como
> la de un casete. Y los manda a ciento sesenta bits por segundo: un mensaje de texto corto tardaría
> unos ocho segundos en salir. Su transmisor tiene la potencia del foco de un refrigerador. Cuando esa
> señal llega, es tan débil que hay que escucharla con antenas de setenta metros, en California, en
> Australia y en España.

- **En pantalla:** comparación lado a lado: un celular con una foto (**≈ 3 MB**) y un chip viejo
  (**< 70 KB**); la barra del chip es una rayita al lado de la del celular. Una cinta que gira. Una
  burbuja de mensaje que se llena letra por letra con un contador **8 s** (**160 bits/s**). Un
  refrigerador abierto con su foco encendido. Al final, un mapa plano con tres antenas parabólicas
  enormes: **California, Australia, Madrid** (**70 m**).
- **Sonido:** tecleo lento, al ritmo de las letras.

### Escena 12 · Una batería que se apaga · 5:39–6:20 (103 palabras)

> ¿Y de dónde saca energía, tan lejos del Sol? De un poco de plutonio. El plutonio se desintegra
> despacio y da calor, y ese calor se convierte en electricidad. Al despegar tenía unos cuatrocientos
> setenta vatios. Pero cada año pierde unos cuatro, y hoy le queda menos de la mitad. Por eso la NASA va apagando instrumentos, como
> cuando cierras aplicaciones para que te dure la batería del celular. En abril de dos mil veintiséis
> apagó uno más. A la Voyager 1 le quedan dos encendidos: uno mide campos magnéticos y el otro escucha
> las ondas del gas que hay entre las estrellas.

- **En pantalla:** un cilindro con aletas (el generador de la sonda) brilla en Coral: calor que pasa a
  un rayo de electricidad. Una batería grande con **≈ 470 W (1977)** que baja **−4 W por año**. Ajo
  cierra aplicaciones en un celular. Una fila de instrumentos que se apagan uno por uno hasta quedar
  dos encendidos, con el texto **abril 2026**.
- **Sonido:** un "clic" por cada instrumento que se apaga.

### Escena 13 · Arreglar una computadora a veinticuatro mil millones de kilómetros · 6:20–6:56 (89 palabras)

> Y cuando algo se rompe, nadie puede ir a arreglarlo. En noviembre de dos mil veintitrés, la Voyager
> 1 empezó a mandar datos sin sentido. Los ingenieros tardaron meses en descubrir por qué: se había
> dañado un chip de memoria de una de sus computadoras. Como no podían cambiarlo, reescribieron el
> programa en pedacitos y los acomodaron en la memoria que sí funcionaba. Cada prueba tardaba casi
> dos días en ir y volver. En abril de dos mil veinticuatro, la nave volvió a mandar datos que se podían
> leer.

- **En pantalla:** una pantalla de control llena de símbolos sin sentido. Texto: **nov 2023**. Una
  cuadrícula de memoria con un casillero roto (Coral). Bloques de código que se mueven y esquivan el
  casillero roto, como piezas de un rompecabezas. Ajo, con lentes de ingeniero, espera mirando un reloj
  que avanza **≈ 45 h**. La pantalla se limpia: **abril 2024 ✓**.
- **Sonido:** estática que se ordena en un pitido limpio.

### Escena 14 · Lo que está pasando ahora · 6:56–7:28 (81 palabras)

> Esa historia importa ahora. En octubre de dos mil veintiséis, la nave estuvo dos días sin dar señales
> y volvió sola. Y el catorce de noviembre, una antena en Australia volvió a recibir su señal… pero sin
> datos. Los ingenieros sospechan de la computadora que junta la información de toda la nave. Con un
> día de ida y otro de vuelta, encontrar el problema puede llevar semanas. Así llegó al día luz, el
> dieciocho de noviembre: hablándonos, pero sin decirnos nada.

- **En pantalla:** una línea de tiempo: **18–20 oct 2026** (silencio de 48 h, luego vuelve),
  **14 nov 2026** (antena de Australia: llega la señal, la caja de datos está vacía), **18 nov 2026**
  (día luz). Ajo, con auriculares, escucha un tono parejo y muestra una hoja en blanco. Cartel chico
  abajo: **"Al momento de hacer este video"**.
- **Sonido:** un tono de portadora suave y parejo, sin pitidos de datos.

### Escena 15 · ¿Podemos perderla? · 7:28–7:51 (57 palabras)

> Entonces, ¿podemos perderla? Tarde o temprano, sí. Aunque arreglen esta falla, el plutonio se
> sigue agotando. La NASA espera mantener al menos un instrumento funcionando hasta la década de dos
> mil treinta. Después, la Voyager 1 se va a quedar en silencio. Pero no se va a detener. Va a seguir
> viajando, sin nadie que la escuche.

- **En pantalla:** la batería de la escena 12 baja hasta casi cero; texto **años 2030**. La señal de
  la sonda se va apagando como un eco. La sonda sigue avanzando, sola, entre estrellas.
- **Sonido:** la música se reduce a una sola línea.

### Escena 16 · Un viaje de cuarenta mil años · 7:51–8:20 (72 palabras)

> En unos trescientos años llegará a esa nube helada, y tardará unos treinta mil años más en cruzarla.
> En unos cuarenta mil años pasará a menos de dos años luz de una estrella pequeña de la constelación
> de la Jirafa. Para entonces será lo que en la NASA llaman un embajador silencioso: un objeto que viaja
> entre las estrellas con un mensaje nuestro. Y entre sus saludos, hay un "hola" en español.

- **En pantalla:** línea de tiempo que se estira con saltos grandes: **+300 años**, **+30.000
  años**, **+40.000 años**. Una estrella roja pequeña se acerca; texto **< 2 años luz**. Ajo, mucho
  más chico, saluda con la mano a la sonda que se aleja. Primer plano del disco dorado con
  **"Hola y saludos a todos"**.
- **Sonido:** la música vuelve a crecer, cálida.

### Escena 17 · Cierre · 8:20–8:36 (39 palabras)

> Cada día, la Voyager 1 se aleja casi un millón y medio de kilómetros más. Y por ahora, sigue
> mandando su señal. Si tú pudieras agregar algo a ese disco de oro, ¿qué le pondrías? Cuéntanos en
> los comentarios.

- **En pantalla:** contador de distancia que sube sin parar (**+1,47 millones de km por día**). Ajo,
  sentado con su radio, mira hacia arriba. Aparece el disco dorado con un espacio vacío marcado con
  "¿?". Pregunta en pantalla: **¿Qué le agregarías al disco de oro?**
- **Sonido:** la música cierra; un último pitido de radio.

### Pantalla final (20 s)

Ajo y dos espacios para videos sugeridos (el 001 y el que esté publicado), más el botón de
suscripción. Sin narración.

## Fuentes de los datos

Todo consultado el 2026-12-05.

| Dato | Fuente |
|------|--------|
| Llegó a un día luz el 18 de noviembre de 2026; ≈ 25.900 millones de km; 24 h de ida y 24 de vuelta; ≈ 61.155 km/h; pierde ≈ 4 W por año; "embajador silencioso" (Suzanne Dodd); sin datos desde el 14 de noviembre | [NASA, 19-nov-2026, "NASA's Voyager 1 Makes History…"](https://www.nasa.gov/news-release/nasas-voyager-1-makes-history-reaching-one-light-day-from-earth/) |
| 14 de noviembre: la antena de Canberra recibe la señal pero sin datos; sospechan de la computadora que junta los datos; el diagnóstico puede llevar "semanas o más" | [NASA, blog de la Voyager, 18-nov-2026](https://science.nasa.gov/blogs/voyager/2026/11/18/voyager-1-engineers-analyze-data-issue-ready-to-confirm-light-day/) |
| Silencio del 18 y 19 de octubre de 2026, la señal vuelve sola el 20; cambio automático de propulsores; ahorro de energía de septiembre ("Big Bang") | [NASA, blog de la Voyager, 29-oct-2026](https://science.nasa.gov/blogs/voyager/2026/10/29/nasas-voyager-1-conserves-power-resolves-brief-communications-pause/) |
| Primer objeto hecho por humanos en llegar a un día luz; explicación del día luz | [NASA SVS, "How Far Away Is Voyager 1? One Light-Day, Explained"](https://svs.gsfc.nasa.gov/15120) |
| Velocidad de la luz (299.792 km/s). Las vueltas a la Tierra, la Luna (1,3 s), el Sol (≈ 8 min 19 s) y las ≈ 40 min por vuelta a la Tierra son cálculos propios con esa velocidad, 40.075 km de circunferencia terrestre, 384.400 km a la Luna y 149,6 millones de km al Sol | [NIST, constante c](https://physics.nist.gov/cgi-bin/cuu/Value?c) |
| Flandro (1965) y la alineación cada ≈ 175 años; Voyager 2 sale el 20-ago-1977 y Voyager 1 el 5-sep-1977 por un camino más rápido; la Voyager 1 llega antes a Júpiter | [NASA, "Voyager 1 and 2: planetary voyage"](https://science.nasa.gov/mission/voyager/planetary-voyage) · [NASA, "45 years ago, Voyager 1 begins its epic journey"](https://www.nasa.gov/technology/45-years-ago-voyager-1-begins-its-epic-journey-to-the-outer-planets-and-beyond) |
| Linda Morabito descubre el volcán de Ío en una imagen de navegación (marzo de 1979); primeros volcanes activos vistos fuera de la Tierra | [ESA, "8 March"](https://esa.int/Science_Exploration/Space_Science/8_March) · [JPL, PIA00373](https://www.jpl.nasa.gov/images/pia00373-io-volcanic-eruption/) |
| Ío, "el mundo con más actividad volcánica del sistema solar" | [NASA, "Io: facts"](https://science.nasa.gov/jupiter/moons/io/facts) |
| Titán en vez de Plutón; paso a ≈ 6.490 km el 12-nov-1980; la gravedad de Saturno la saca del plano de los planetas hacia el norte | [NASA, "40 years ago, Voyager 1 explores Saturn"](https://www.nasa.gov/history/40-years-ago-voyager-1-explores-saturn) · [Astronomy, "Why didn't Voyager visit Pluto?"](https://www.astronomy.com/science/why-didnt-voyager-visit-pluto/) |
| Punto azul pálido: 14-feb-1990, ≈ 6.000 millones de km, la Tierra ocupa ≈ 0,12 píxel, Carl Sagan propuso la foto en 1981 (Carolyn Porco también la impulsó), cámaras apagadas 34 minutos después | [NASA, "10 things you might not know about Voyager's Pale Blue Dot"](https://science.nasa.gov/solar-system/10-things-you-might-not-know-about-voyagers-famous-pale-blue-dot-photo/) · [NASA Photojournal](https://science.nasa.gov/photojournal/solar-system-portrait-earth-as-pale-blue-dot) |
| Disco de oro: cobre bañado en oro, 12 pulgadas (≈ 30 cm), saludos en 55 idiomas, 115 imágenes, sonidos (olas, viento, truenos, pájaros, ballenas), 90 minutos de música, instrucciones en la tapa | [NASA, "Golden Record contents"](https://science.nasa.gov/mission/voyager/golden-record-contents/) |
| Saludo en español: "Hola y saludos a todos" | [NASA, "Greetings to the Universe in 55 Different Languages"](https://science.nasa.gov/mission/voyager/golden-record-contents/greetings/) |
| Sale de la heliosfera el 25-ago-2012 (estudio de 2013); primer objeto humano en el espacio interestelar | [JPL, "NASA spacecraft embarks on historic journey into interstellar space"](https://www.jpl.nasa.gov/news/nasa-spacecraft-embarks-on-historic-journey-into-interstellar-space) · [Science News](https://sciencenews.org/article/last-voyager-1-slips-interstellar-space) |
| Nube de Oort: ≈ 300 años para llegar, ≈ 30.000 para cruzarla; su existencia no se observó directamente | [NASA, "Oort Cloud: facts"](https://science.nasa.gov/solar-system/oort-cloud/facts) · [JPL, "How do we know when Voyager reaches interstellar space?"](https://www.jpl.nasa.gov/news/how-do-we-know-when-voyager-reaches-interstellar-space/) |
| Computadora de ≈ 68–69,6 KB; cinta de 8 pistas; 160 bits por segundo | [NASA, historia de las computadoras de vuelo, cap. 6](https://www.nasa.gov/wp-content/uploads/static/history/computers/Ch6-2.html) · [IFLScience](https://www.iflscience.com/50-year-old-computers-with-just-68-kilobytes-of-memory-are-still-powering-nasas-voyager-probes-83090) · [Hackaday](https://hackaday.com/2018/11/29/interstellar-8-track-the-low-tech-data-recorders-of-voyager/) |
| Mensaje de 160 caracteres en ≈ 8 s: cálculo propio (160 × 8 bits ÷ 160 bits/s) | — |
| Transmisor de ≈ 22 W, como el foco de un refrigerador | [JPL, "Two Voyagers taught us how to listen to space"](https://www.jpl.nasa.gov/news/two-voyagers-taught-us-how-to-listen-to-space/) |
| Red de Espacio Profundo: antenas de 70 m en Goldstone (California), Madrid y Canberra | [JPL, "NASA contacts Voyager 2 using upgraded Deep Space Network dish"](https://www.jpl.nasa.gov/news/nasa-contacts-voyager-2-using-upgraded-deep-space-network-dish/) · [NASA Space Place, "DSN antennas"](https://spaceplace.nasa.gov/dsn-antennas/) |
| Generadores de plutonio: ≈ 158 W cada uno al despegar (tres por nave, ≈ 470 W); 225 W en noviembre de 2023, o sea menos de la mitad | [NASA, "Radioisotope Thermoelectric Generators"](https://science.nasa.gov/planetary-science/programs/radioisotope-power-systems/power-radioisotope-thermoelectric-generators/) · [PBS, The Farthest](https://www.pbs.org/the-farthest/about) |
| Apagado del instrumento LECP el 17-abr-2026; quedan el magnetómetro y el de ondas de plasma | [NASA, blog de la Voyager, 17-abr-2026](https://science.nasa.gov/blogs/voyager/2026/04/17/nasa-shuts-off-instrument-on-voyager-1-to-keep-spacecraft-operating/) · [Scientific American](https://www.scientificamerican.com/article/nasas-voyager-1-spacecraft-down-to-just-two-working-science-instruments/) |
| Falla de noviembre de 2023: un chip de memoria de la computadora de datos; código reubicado; datos legibles en abril de 2024 | [JPL, "NASA's Voyager 1 resumes sending engineering updates to Earth"](https://www.jpl.nasa.gov/news/nasas-voyager-1-resumes-sending-engineering-updates-to-earth) · [NASA, blog, 4-abr-2024](https://science.nasa.gov/blogs/voyager/2024/04/04/engineers-pinpoint-cause-of-voyager-1-issue-are-working-on-solution/) |
| Al menos un instrumento hasta la década de 2030 | [JPL, "NASA turns off two Voyager science instruments to extend mission"](https://www.jpl.nasa.gov/news/nasa-turns-off-two-voyager-science-instruments-to-extend-mission/) |
| En ≈ 40.000 años pasa a ≈ 1,6–1,7 años luz de Gliese 445 (AC +79 3888), en la constelación de la Jirafa | [NASA, "Reaching for the stars"](https://www.nasa.gov/image-article/reaching-stars) · [JPL, PIA17461](https://www.jpl.nasa.gov/images/pia17461-heading-toward-gliese-445/) |
| Se aleja ≈ 1,47 millones de km por día: cálculo propio (61.155 km/h × 24) | — |

## Recursos externos y licencias

| Recurso | Fuente | Licencia |
|---------|--------|----------|
| Narración (voz Santiago) | ElevenLabs, plan Starter | Uso comercial incluido en el plan |
| Música y efectos | ElevenLabs (skills `music` y `sound-effects`), plan Starter | Uso comercial incluido en el plan |
| Fuentes Fredoka y Nunito | Google Fonts | SIL Open Font License |
| Imágenes reales de la NASA (opcional, no previsto) | NASA/JPL | En general sin derechos de autor, pero no se puede usar el logo de la NASA ni sugerir que la NASA respalda el video. Plan: dibujar todo en el estilo del canal, incluidos el punto azul pálido y el disco de oro. |
| Audio del disco de oro | — | **No se usa**: incluye grabaciones y música con derechos de terceros. El saludo en español lo dice el narrador. |

## Shorts posibles (a confirmar con `yt-shorts` sobre el video terminado)

1. **"Si le mandas un hola, contesta en dos días"** (escenas 1 y 3): el día luz explicado en menos de
   un minuto.
2. **"La foto donde la Tierra no ocupa ni un píxel"** (escena 8).
3. **"Una computadora de 1977 que arreglaron a 24.000 millones de km"** (escenas 11 y 13).
4. **"Lo que dice en español el disco de oro"** (escena 9).

## Descripción de YouTube (borrador)

La Voyager 1 salió de la Tierra en 1977. El 18 de noviembre de 2026 llegó a un día luz: tan lejos que
un mensaje tarda 24 horas en llegar. Es lo más lejos que llegó algo hecho por humanos. En este video:
cómo llegó tan lejos, el volcán que encontró en Ío, la foto del punto azul pálido, el disco de oro que
lleva y por qué, desde el 14 de noviembre, no manda datos.

Fuentes: NASA, JPL, ESA y las demás de la tabla de arriba (se copian al publicar).

(Capítulos: se escriben con `yt-chapters` sobre el video terminado.)

## Notas

- **Antes de narrar, revisar el estado de la nave** en el
  [blog de la Voyager](https://science.nasa.gov/blogs/voyager/). Lo que cambia según el estado:
  - **Sigue sin datos:** no se cambia nada, salvo actualizar en la escena 14 lo que la NASA haya
    encontrado.
  - **La NASA recuperó los datos:**
    - Gancho de repuesto: "Si hoy le mandaras un 'hola' a la Voyager 1, esperarías dos días la
      respuesta. En noviembre, estuvo días sin mandarnos datos. ¿Podemos perderla?"
    - La escena 14 termina contando cómo lo arreglaron.
    - La escena 17 dice "y sigue mandando su señal" sin "por ahora".
    - Usar el título 2.
  - **Se perdió el contacto:** hay que reescribir las escenas 1, 14, 15 y 17. Preguntar al usuario
    antes de seguir.
- **El dato "lo más lejos que llegó algo hecho por humanos"** se refiere a la distancia a la Tierra.
  La NASA lo dice así. La Voyager 2 viene detrás.
- **Datos que quedaron fuera** por fuentes que no coinciden o no encontradas:
  - **Cuánto llega de la señal a la Tierra:** las fuentes difieren unas diez mil veces.
  - **El tamaño y el peso de la nave.**
  - **Que la New Horizons nunca la alcanzará.**
  - **Por qué se llama "1" si salió segunda.**
- **Apto para anunciantes:** sin violencia ni temas sensibles. "¿Podemos perderla?" se contesta con
  datos, sin dramatizar.
- **Pronunciación para la voz:**
  - **"Voyager":** probar cómo la dice Santiago. Si sale "voyáguer" o en inglés, decidir con el
    usuario si se escribe "Voyayer" en la narración.
  - **"Morabito", "Flandro" y "Ío":** "Ío" con acento en la i.
  - **"Gliese":** no se nombra la estrella a propósito, solo "una estrella pequeña de la constelación
    de la Jirafa".
- **Piezas reutilizables de `src/comun/`:** `Ajo` (lupa, radio y auriculares nuevos si hacen falta),
  `Estrellas`, `Sol`, `Tierra`, `Luna`, `MapaPlano` (escena 11), `Velocimetro` (escena 5), `Ficha`,
  `Texto`, `Barra` (escenas 11 y 12) y `Fondo`.
- **Dibujos nuevos:** la sonda Voyager; Júpiter; Ío con volcanes; Saturno; Titán; el disco dorado y su
  tapa (versión propia); la burbuja del Sol; una antena parabólica de 70 m; la cinta; el generador de
  plutonio; un refrigerador; una botella; una radio y auriculares para Ajo. La sonda y los planetas
  sirven para futuros videos de espacio, así que conviene ponerlos en `src/comun/espacio/`.
- **Narración:** con `herramientas/narrar.mjs 003-voyager-1 v1`, una escena por archivo, después de
  que el usuario apruebe el guion (gasta créditos; preguntar antes).
