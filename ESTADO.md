# Estado del proyecto

_Última actualización: 2026-12-17 · Lo leen Claude Code, Codex y otros asistentes al empezar cada sesión (ver `AGENTS.md`).
Las reglas del canal están en `CLAUDE.md`; este archivo solo dice dónde estamos._

## En una línea

**Corrección del brazo · prueba v2 (2026-12-07):** al usuario le gustó la animación,
pero señaló que el brazo que toca la esfera se veía raro. Se creó una v2 conservando
la v1 para comparación: curva suave en lugar de dos segmentos rectos, flexión por
debajo del hombro, mano con palma y giro de muñeca, y retirada menos brusca.
El resto de la escena y la música se conservaron. Entregable:
`episodios/000-prueba-skills/exportado/000-prueba-skills-v2.mp4` (2.640.064 bytes),
10,000 s de imagen, 1920×1080 a 30 fps, H.264/AAC. Composición
`Ep000-PruebaSkills-v2`; código en `src/episodios/000-prueba-skills/v2/`.
Pruebas: lint/TypeScript, autocomprobación de 300 poses (alcance, contacto y
continuidad de mano), 9 fotogramas clave y 45 consecutivos de contacto/retirada,
metadatos y decodificación completa correctos. Hoja: `revision-v2-hoja.jpg`.
Pendiente: revisión del usuario en reproducción; no se hizo escucha ni se cambió
el Ajo compartido. La v2 sigue en borrador, sin aprobación final.

**Prueba de skills (2026-12-06):** se instalaron `animated-video` y
`svg-character-animation` en `.agents/skills/`, enlazadas desde `.claude/skills/`,
y se produjo la prueba solicitada de **10 segundos** con Ajo y una esfera luminosa.
MP4: `episodios/000-prueba-skills/exportado/000-prueba-skills-v1.mp4` (2.666.088 bytes).
Composición: `Ep000-PruebaSkills-v1`; código en `src/episodios/000-prueba-skills/v1/`.
Usa música del 001, sin nuevas generaciones ni gasto de créditos. Ajo es una variante
experimental local: el componente aprobado no cambió. Sigue en **borrador**.

Validación: ESLint y TypeScript sin errores; autocomprobación de las 300 poses,
alcance del brazo y contacto antes de encender la esfera; 11 fotogramas clave y
30 consecutivos de la reacción revisados. Una revisión independiente sin audio
entendió la acción; se corrigieron el codo, la mirada y la bajada de la esfera.
FFprobe confirmó H.264 1920×1080, 30 fps, 300 cuadros = 10,000 s y AAC estéreo
48 kHz (contenedor 10,005 s). Decodificación completa sin errores; audio mono de
control: RMS −21,3 dBFS y pico −8,7 dBFS. No se hizo reproducción audiovisual
en tiempo real ni revisión de oído. Recursos y procedencias en
`episodios/000-prueba-skills/recursos.md`; hoja en `revision-v1-hoja.jpg`.

Próximo paso de esta prueba: el usuario revisa el MP4 y decide si le gusta esta
actuación para el canal. Idea pendiente, no implementada: trasladar mejoras al Ajo
compartido o a episodios existentes; requiere una nueva versión del personaje.

**Actualización del hilo de producción de El Niño (2026-12-05):** el usuario pidió
realizar `002-el-nino-guion-v1.md` y eligió «Solo voz; reutilizar música del canal».
Se completaron las 17 escenas y la pantalla final (9:13,33, voz Santiago y música
del 001). MP4 exportado en `episodios/002-el-nino/exportado/002-el-nino-v1.mp4`
(66.662.160 bytes, H.264 Full HD a 30 fps, AAC estéreo a 48 kHz; metadatos verificados).
Decodificación completa con FFmpeg sin errores y fotograma del MP4 revisado a los 300 s.
Código en `src/episodios/002-el-nino/v1/`;
verificación y licencias en `episodios/002-el-nino/recursos.md`. Sigue en borrador.
Las notas de pausa y prioridades de otra sesión que aparecen debajo se conservan;
esta actualización documenta lo producido en este hilo, sin cambiar esas decisiones.

Próximo paso de este hilo: el usuario revisa el MP4, especialmente pronunciación y
mezcla de oído, y pide cambios o lo aprueba. Las skills recomendadas se instalaron
y se probaron posteriormente en `000-prueba-skills` (ver actualización anterior).

El video **001 "¿Qué pasaría si la Tierra dejara de girar?"** está animado completo (8:07, con
narración y música) y exportado a MP4. Es un **borrador**: al usuario le gustó, pero todavía no
lo aprobó.

El **002 sobre El Niño 2026–27 está en pausa**: el 2026-12-05 el usuario pidió cambiar de tema por
"algo más interesante". Su guion v1, su narración v1 y una animación a medias quedan guardados
(ver "Problemas conocidos").

El video **003 "Voyager 1"** (elegido por el usuario el 2026-12-05 en lugar de El Niño) tiene su
**guion v1 y narración v1 aprobados** (2026-12-05). La **animación v1 está completa en borrador**
(17 escenas + pantalla final, 8:57, todavía sin música ni efectos) y espera la revisión del usuario.

Cuatro **Shorts originales "¿Qué pasaría si…?" de 30 s** (004 a 007, elegidos por el usuario el
2026-12-05) tienen su **guion v1** y su **narración v1 aprobados** (2026-12-05) y su **animación v1 en
borrador** (2026-12-05), que espera la revisión del usuario.

El **canal de YouTube** se llama **Curiosolote** (@Curiosolote). Su identidad v1 está **aprobada**
(2026-12-05): foto de perfil turquesa, banner, marca de agua, descripción, palabras clave, hashtags y valores
de subida, en `canal/youtube/`. El canal **ya existe y está configurado** con la v1 (2026-12-05):
https://www.youtube.com/@Curiosolote, sin videos todavía. Después el usuario pidió sacar la promesa "Cada
semana, una pregunta nueva" y eligió el lema **"Tú preguntas, Ajo investiga"**: la **v2** (banner y textos) está
**aprobada** (2026-12-05) y **cargada en el canal** en lugar de la v1.

## Próxima tarea

**Antes de escribir o animar un Short nuevo, leer esto** (lecciones de la revisión de los Shorts 014, 015 y 016 del
2026-12-10; el 013 no se revisó). Son recomendaciones, todavía no reglas aprobadas por el usuario. Se suman a las reglas
de Shorts de `canal/voz.md` (tres textos distintos, imagen a pantalla completa desde el cuadro 0, cierre con pregunta).
Detalle y datos en `canal/ideas-por-dentro-2026-12-10.md`.

1. **Mostrar el objeto por dentro, no un diagrama al lado.** En 014–016 se explica con tarjetas, ondas, carriles y
   estantes, pero nunca se abre el auricular, el celular ni el disco. Los Shorts del nicho que más rinden (27×, 18×, 14×
   su mediana) muestran el interior: corte, zoom o rayos X. Es lo que promete el nombre "POR DENTRO". Propuesta para la
   serie: la lupa de rayos X de Ajo (el objeto gigante desde el cuadro 0 y, dentro de la lupa, el interior en vivo).
2. **Lo que se explica ocupa la pantalla.** En 014–016 queda en una franja chica arriba, con Ajo quieto en el centro y
   mucho fondo vacío abajo.
3. **Cada Short arranca distinto.** Los tres primeros cuadros de 014–016 se parecen: mismo azul noche, una caja con
   íconos y Ajo en el medio; en el feed pueden parecer el mismo video. Usar un color dominante (Coral, Turquesa, Ámbar,
   Violeta) y un objeto grande propios en cada uno.
4. **Ajo actúa, no solo mira.** Que entre al objeto, reciba la onda o viaje con el mensaje, en lugar de quedarse en el
   mismo lugar todo el Short.
5. **Abrir con lo más sorprendente y concreto, no con un número abstracto.** El 015 abre con "1.600 SALTOS / SEG"; lo
   que más llama la atención del tema es que el Bluetooth usa la misma frecuencia que el microondas, y la pantalla no
   lo muestra.
6. **Lo que sí funcionó y se mantiene:** el texto en pantalla como paradoja ("RUIDO + RUIDO = 0", "SIGUE AHÍ") y la
   duración de 37 a 41 s (el objetivo es 30–40 s).
7. **El "Suscríbete" hablado al final lo pidió el usuario** (2026-12-09); `canal/voz.md` recomendaba cerrar solo con la
   pregunta para que el Short se repita sin corte. No cambiarlo sin medir: cuando 013–016 estén públicos, comparar en
   Studio "Se quedaron para mirar" y la retención del final con 004–011, que cierran sin "Suscríbete".
8. **013–016 están aprobados y no se tocan.** Ya están programados en YouTube (del 10 al 13 de diciembre;
   horarios en el Historial) y se miden así; la referencia es el 01 v2 del 001
   (54 % se quedaron a mirarlo). Si alguno arranca bastante peor, se hace una `v2` solo del primer segundo: la narración
   queda igual y no gasta créditos.

**Lo que dicen los números de los 9 Shorts públicos** (YouTube Studio, 2026-12-10; detalle en
`canal/analisis-shorts-2026-12-10.md`):

- **YouTube les da a todos una primera prueba de unas 1.000–1.350 vistas; solo la pasó el túnel (005)**, con 7.243
  vistas. Fue el único que tuvo a la vez la mayor retención al principio (64,5 % "se quedaron para mirar") y gente que
  lo repitió (118 % de promedio visto). El del Sol retuvo casi igual (62,9 %), pero no se repitió (78 %) y se frenó.
  Hipótesis: hacen falta las dos cosas.
- **Receta a probar en los próximos:** "tú" en una situación física imposible, una cifra grande en pantalla, imagen a
  pantalla completa que ya muestra el peligro en el cuadro 0, entre 30 y 35 s, y un final que empalme con el principio.
- **Los recortes del largo con la escena en una caja retienen la mitad** (30–32 %) que los hechos a pantalla
  completa (49–65 %). No volver a usar la caja.
- **Los suscriptores vienen de otros Shorts que las vistas:** ajolote +5, Saturno +4 y nubes +4, con unas 1.000 vistas
  cada uno, contra +2 del túnel con 7.243. Pista (números chicos): Ajo como protagonista dentro de la escena.
- **Casi nadie comenta** (5 comentarios en 9 Shorts) y el canal todavía no publicó la pregunta como comentario en
  ninguno (`subir.mjs --comentar` y fijarla a mano en Studio).

**Videos largos 012 (estaciones) y 002 v2 (El Niño): guiones aprobados el 2026-12-09** ("aprobados ambos"), en solo
lectura. Siguen, preguntando antes porque gastan créditos:

- **012 · "2 de enero: más cerca del Sol… ¿y hace frío?"** (`episodios/012-mas-cerca-del-sol-en-enero/guion/…-guion-v1.md`):
  **narración v1 generada el 2026-12-09** ("Sí, narrar el 012"): **6:50**, en `public/012-mas-cerca-del-sol-en-enero/voz-v1/`
  y junta en `episodios/012-mas-cerca-del-sol-en-enero/narracion/012-mas-cerca-del-sol-en-enero-narracion-v1.mp3`.
  **Aprobada el 2026-12-09** ("Sí, la apruebo"), en solo lectura. **Animación v1 hecha el 2026-12-09** (borrador):
  `Ep012-Video-v1` en `src/episodios/012-mas-cerca-del-sol-en-enero/v1/`, 16 escenas + pantalla final, **13.312
  fotogramas = 7:24**, con la música del 001 reutilizada (decisión del usuario el 2026-12-09, "Reutilizar una"; sin
  gastar créditos; detalle en `episodios/012-mas-cerca-del-sol-en-enero/recursos.md`); revisada con fotogramas de todas
  las escenas y midiendo el audio. **MP4 exportado el 2026-12-09** (pedido del usuario: "exportalo") y **video
  aprobado el 2026-12-09** ("Sí, lo apruebo"):
  `episodios/012-mas-cerca-del-sol-en-enero/exportado/012-mas-cerca-del-sol-en-enero-v1.mp4` (55,1 MB, verificado,
  solo lectura). `src/episodios/012-mas-cerca-del-sol-en-enero/v1/` ya no se modifica: un cambio va a una v2.
  **Título y portada v1 hechos el 2026-12-09** (borrador):
  "2 de enero: más cerca del Sol… ¿y hace frío?" + portada "¿DISTANCIA? NO"
  (`episodios/012-mas-cerca-del-sol-en-enero/portada/…-portada-v1.png`, textos en `publicacion/titulo-v1.txt`),
  **aprobados el 2026-12-09** ("Sí, apruebo") y en solo lectura. Commit `ace8b93` (guiones, narración, título,
  portada y código). **Subido el 2026-12-09 como Privado y programado** (pedido del usuario: "subelo con portada, y en
  privado, programado para el 11 de diciembre"): **se publica solo el viernes 11 de diciembre de 2026 a las 17:00**
  (hora de Argentina; 14:00 en México, 21:00 en España; la hora sale del plan de publicación). Enlace
  https://youtu.be/qQMz4Ygngpo · Studio https://studio.youtube.com/video/qQMz4Ygngpo/edit · con portada, subtítulos
  (es-419), descripción con 15 capítulos y fuentes, 15 etiquetas; sin lista de reproducción. Registro en
  `episodios/012-mas-cerca-del-sol-en-enero/publicacion/subidas-v1.json`. **Le queda al usuario en Studio, antes del
  11-dic:** la pantalla final (los últimos 20 s: dos videos sugeridos y el botón de suscripción) y, si quiere, tarjetas.
  Para cambiar la fecha: `node subir.mjs 012-mas-cerca-del-sol-en-enero v1 video --programar "AAAA-MM-DD HH:MM"`.
  Cuando sea público: `--comentar` publica el comentario del canal (solo si el usuario lo pide). Después: Shorts del
  012 (el guion propone la linterna para el solsticio).
  **El usuario decidió dejarlo por debajo de 8 minutos** el 2026-12-09 ("Dejarlo en 7:26"): sin guion v2 ni pausas
  largas para llegar a 8:00 (no lleva anuncios en el medio).
- **002 v2 · El Niño** (`episodios/002-el-nino/guion/002-el-nino-guion-v2.md`): antes de narrar, leer la discusión de la
  NOAA del **10-dic** y el último comunicado del ENFEN; si cambia alguna cifra del texto aprobado, va a un guion v3.
  Después: copiar la voz de las 9 escenas que no cambian desde `voz-v1/` (renumeradas) y narrar solo las 7 nuevas
  (E1, E2, E8, E10, E12, E14, E15; 3.327 caracteres); copiar `src/episodios/002-el-nino/v1/` a `v2/` y registrar
  `Ep002-Video-v2`.
- **Créditos:** quedan **18.615** hasta el 2027-01-03. La narración del 012 costó 2.325 (≈ 0,4 por carácter); las 7
  escenas nuevas de El Niño costarían ≈ 1.330. No alcanzan para música nueva de 8 minutos en los dos videos (≈ 6.000 cada una):
  la v1 de El Niño usó la música del 001.

**Shorts 009–011 "¿Qué pasaría si…?" (pedidos el 2026-12-08: "ideas de shorts, hazlas").** **Aprobados el
2026-12-08** ("Apruebo los tres"), exportados y en solo lectura: `episodios/<NNN-slug>/exportado/<NNN-slug>-short-v1.mp4`
para **009** ¿Y si aterrizaras en Saturno? (0:51,8), **010** ¿Y si bajaras al fondo del océano? (0:43,3) y **011** ¿Y si
midieras 1 centímetro? (0:48,6). Subtítulos en `subtitulos/` y textos de subida en `publicacion/subida-v1.json`;
`node subir.mjs <NNN-slug> v1` dice "listo para subir" en los tres. Commit `3a3c162` ("Aprobado: 009 v1, 010 v1 y 011 v1").
**Subidos como Privado el 2026-12-08** a pedido del usuario ("sube los otros videos"), con subtítulos y las descripciones
cortas: 009 https://youtu.be/GL60nz5jXT8 · 010 https://youtu.be/Cu30PF5C2zE · 011 https://youtu.be/UoIQTktSoyI (registro en
`publicacion/subidas-v1.json`). **El usuario los programó en Studio** (visto con la API el 2026-12-08, hora de la PC):
009 el miércoles 9 de diciembre a las 19:00, junto con el 006 y el 007, y 010 y 011 el jueves 10 a las 19:00. El usuario
decidió dejarlos así ("Déjalos así"). **Le queda al usuario:** ya públicos, publicar y fijar la pregunta (`node subir.mjs <NNN-slug> v1 short --comentar`, a pedido). **Falta:**
guardar una copia de los MP4 fuera de git. Sin efectos de sonido (los guiones los
sugieren; gastan créditos y se preguntan antes). Las ideas salieron de `canal/ideas-reels-largos-2026-12-07.md` (1, 3 y 4).

**Short navideño 008 · "Entregar todos los regalos de Navidad a 970 km/s".** La v1 quedó aprobada el 2026-12-07 y
exportada (commit `fc88f7b`), pero al usuario no le gustó la música: se oía "como una persona que habla" (ver "Problemas
conocidos"). **La v2 se aprobó el 2026-12-08** ("me gusta"): igual a la v1 cuadro por cuadro, con música nueva solo
instrumental; exportada a `episodios/008-repartir-todos-los-regalos/exportado/008-repartir-todos-los-regalos-short-v2.mp4`
y en solo lectura; commit `3ef937c`. **Subida como Privado el 2026-12-08** a pedido del usuario ("apruebo y subelo"):
https://youtu.be/tPNa7GGM_7E, con subtítulos (Studio: https://studio.youtube.com/video/tPNa7GGM_7E/edit). La v1 no se
subió. **Le queda al usuario:** revisarla en Studio, publicarla cuando quiera (propuesta: miércoles 23 de diciembre) y
fijar como comentario la pregunta del final ("¿Quién trae los regalos en tu casa?").

**Plan de publicación de 12 semanas (borrador, 2026-12-07):** `canal/plan-publicacion-v1.md`. Calendario del
7 de diciembre al 28 de febrero: largo los jueves y Shorts martes y sábados a las 14:00 (CDMX); 11 largos (001,
003 y nuevos 008–016) y unos 23 Shorts; puntos de control con métricas el 15 de enero y el 26 de febrero.
**Falta que el usuario lo apruebe y elija los temas 008–012** (el guion del 008 tendría que estar aprobado antes
del 14 de diciembre). Desde el 1 de febrero de 2027 YouTube pide 8.000 horas de reproducción (o 20 millones
de vistas en Shorts) para cobrar por anuncios.

**Canal de YouTube · Curiosolote** (v1 **aprobada** el 2026-12-05):

- ~~El usuario elige la foto de perfil y aprueba~~ → eligió la **B, turquesa**, y aprobó todo ("turquesa y
  apruebo todo"). Archivos de `canal/youtube/` en solo lectura · commit `4433b31` ("Aprobado: canal YouTube v1").
  El registro `<CanalYouTube />` en `src/Root.tsx` todavía no está en git: ese archivo tiene trabajo sin guardar de
  otras sesiones (002 y Shorts 004–005); entra en el próximo commit que lo incluya.
- ~~El usuario crea el canal~~ → lo creó el 2026-12-05 con una cuenta de Google propia del canal (no la
  personal), y subió él la foto turquesa. ID `UCJQUnu0V1hmCYEnJdISzSvw`, https://www.youtube.com/@Curiosolote.
  Esa cuenta está abierta en el Chrome del usuario junto a la personal: en YouTube Studio, revisar arriba a
  la izquierda que diga "Curiosolote" antes de cambiar algo.
- **Cargado por Claude en YouTube Studio el 2026-12-05** (a pedido del usuario): banner, marca de agua (todo el
  video), descripción (igual al texto aprobado, verificada carácter por carácter), 16 palabras clave, audiencia
  "No creado para niños" y valores predeterminados de subida (plantilla de descripción, visibilidad Privado,
  etiquetas, Ciencia y tecnología, Español (Latinoamérica) para video y textos, licencia estándar, comentarios
  activados con moderación básica). Lo demás quedó como venía (mejoras de calidad activadas, entrenamiento de
  IA de terceros desactivado).
- **Le queda al usuario** (piden datos personales o decisiones suyas): verificar el teléfono en Configuración →
  Canal → Acceso a funciones (las funciones intermedias, que incluyen las portadas personalizadas, figuran
  "Disponibles", no habilitadas); activar la verificación en dos pasos de esa cuenta de Google; elegir el país
  de residencia (Configuración → Canal → Información básica); opcional, un correo de contacto.
- Cuando haya videos: listas "¿Qué pasaría si…?" y "El espacio", tráiler del canal, y en cada subida marcar
  "Contenido alterado o sintético: Sí" (ver sección 7 de `canal/youtube/canal-youtube-v1.md`).
- **v2 aprobada y cargada (2026-12-05, "Sí, apruebo y carga"):** lema "Tú preguntas, Ajo investiga" en lugar
  de "Cada semana, una pregunta nueva". Banner `canal/youtube/banner-v2.png` (composición `Canal-Banner-v2`,
  código en `src/canal/youtube-v2/`) y textos en `canal/youtube/canal-youtube-v2.md`, los dos en solo lectura.
  Claude cargó en Studio el banner v2, la descripción v2 (la página pública la muestra igual al texto aprobado,
  más un salto de línea invisible al final que pone el editor de Studio) y la plantilla de descripción de los
  valores de subida (verificada después de guardar). Lo demás de la v1 sigue igual en el canal. Commit
  `3428d7e` (junto con los borradores de 001 a 007, a pedido del usuario).
- País de residencia: se le explicó al usuario que va el país donde vive de verdad, sin VPN (sección 7 de la v2).
- ~~Sumar `#Curiosolote` y el enlace de suscripción a las descripciones del 001~~ → hecho el 2026-12-07.
  Falta en el 003 cuando se prepare. `subir.mjs` avisa si falta `#Curiosolote`.
- **Subida automática a YouTube (2026-12-07, borrador):** `herramientas/subir.mjs` sube las piezas aprobadas con
  la API oficial (siempre como Privado; publica solo si se le da fecha con `--programar`). Qué subir de cada
  episodio va en `episodios/<slug>/publicacion/subida-v<N>.json` (plantilla `plantillas/subida.json`; el del 001
  ya está). **Configuración hecha el 2026-12-07** (Claude guió y completó formularios; el usuario aceptó las
  condiciones de Google Cloud y la política de datos, creó y descargó la credencial y autorizó): proyecto
  `curiosolote-subidas` de la cuenta del canal, YouTube Data API v3 habilitada, pantalla de consentimiento
  externa en modo "Prueba" con la cuenta del canal como usuaria de prueba, credencial en
  `herramientas/credenciales-youtube/cliente.json` y autorización en `token.json` (los dos fuera de git).
  `node subir.mjs --verificar` responde "Autorización vigente: canal Curiosolote". En modo "Prueba" Google
  vence la autorización a los 7 días (cerca del 2026-12-14): repetir `--autorizar` o publicar la app en
  Google Auth Platform → Público. Primera subida real: el 001 (video y tres Shorts) el 2026-12-07, ver abajo.
  Desde el 2026-12-08 también cambia videos ya subidos: `--actualizar` (textos), `--visibilidad no-listado|privado`
  y `--comentar` (comentario del canal; fijarlo sigue siendo a mano). Con `--simular` muestra el antes y el después.

**003 · Voyager 1** (lo más urgente: el día luz fue noticia el 18 de noviembre y la nave está
fallando ahora):

- ~~El usuario revisa el guion v1~~ → **aprobado el 2026-12-05** (solo lectura, commit `7e94991`).
- **Antes de narrar, revisar el estado de la nave** en el blog de la NASA
  (https://science.nasa.gov/blogs/voyager/). Desde el 14 de noviembre de 2026 manda su señal pero sin
  datos. El guion trae en "Notas" qué cambiar si la NASA recupera los datos o si se pierde el contacto
  (escenas 1, 14, 15 y 17 y el título).
- **Narración v1 aprobada** (2026-12-05): 17 escenas, 8:22, en `public/003-voyager-1/voz-v1/` y
  `episodios/003-voyager-1/narracion/` (solo lectura).
- **Animación v1 (borrador, 2026-12-05):** `Ep003-Video-v1` (16.120 fotogramas = 8:57) y cada escena
  suelta en la carpeta `Ep003-v1-escenas` de Studio (`npm run dev`). Código en
  `src/episodios/003-voyager-1/v1/`. Hojas con 48 fotogramas de revisión en
  `episodios/003-voyager-1/revision-v1/`. **Siguiente: el usuario la mira y pide ajustes.**
- **Título y portada v1 (borrador, 2026-12-05):** "¿Podemos perder la Voyager 1?" con la portada
  `episodios/003-voyager-1/portada/003-voyager-1-portada-v1.png` (composición `Ep003-Portada-v1`, Ajo
  preocupado diciendo "¿HOLA?"). Detalle y alternativas en `episodios/003-voyager-1/publicacion/titulo-v1.txt`.
  Falta que el usuario los apruebe.
- Después, preguntando antes porque gastan créditos: música (como la del 001, ≈ 12,5 créditos por
  segundo: ≈ 6.700 para 8:57) y efectos de sonido. Sin créditos: descripción y capítulos.
- Si la NASA informa algo nuevo antes de publicar, ver "Notas" del guion (cambiar escenas exige guion v2
  y volver a narrar esas escenas). La escena 14 (`E14Ahora.tsx`) es la que cuenta la falla actual.
- **Número de episodio:** es el **003** porque el código del 002 El Niño ya está registrado como
  `Ep002-…` en `src/Root.tsx`. El número es interno: no tiene que coincidir con el orden de publicación.
- **El Niño:** retomado con el guion v2, **aprobado el 2026-12-09** (ver arriba). La v1 sigue: guion v1 (borrador, nunca aprobado), narración v1 y animación en
  `episodios/002-el-nino/`, `public/002-el-nino/` y `src/episodios/002-el-nino/v1/`. No borrar nada sin
  que el usuario lo diga. Si se retoma: actualizar cifras con la NOAA del 10 de diciembre y el ENFEN.

**Shorts "¿Qué pasaría si…?" 004–007** (guiones v1 **aprobados el 2026-12-05**, solo lectura):

- El usuario eligió las ideas 1, 2, 6 y 8. Cada una tiene su guion de ≈ 30 s (70–73 palabras, tres
  escenas: gancho, respuesta y remate que empalma con el principio para el loop):
  - `episodios/004-si-el-sol-desapareciera/guion/004-si-el-sol-desapareciera-guion-v1.md`
  - `episodios/005-tunel-a-traves-de-la-tierra/guion/005-tunel-a-traves-de-la-tierra-guion-v1.md`
  - `episodios/006-tocar-una-nube/guion/006-tocar-una-nube-guion-v1.md`
  - `episodios/007-regenerarte-como-un-ajolote/guion/007-regenerarte-como-un-ajolote-guion-v1.md`
- ~~El usuario revisa los cuatro guiones~~ → **aprobados los cuatro el 2026-12-05**. Al aprobarlos
  respondió a "¿Apruebas los cuatro guiones para narrarlos?" (≈ 645 créditos), así que se narraron.
- **Narración v1 aprobada el 2026-12-05** (solo lectura): 004 = 0:33 · 005 = 0:29 · 006 = 0:27 ·
  007 = 0:29. Cada una en `public/<slug>/voz-v1/` (tres escenas con tiempos por palabra) y todo junto
  en `episodios/<slug>/narracion/<slug>-narracion-v1.mp3`.
- **Animación v1 (borrador, 2026-12-05):** el usuario pidió que sean "entretenidas y con un fondo
  correspondiente a lo que se habla". Verticales 1080×1920 a 30 fps, con el rótulo **¿QUÉ PASARÍA SI…?**,
  el texto del gancho, subtítulos grandes palabra por palabra y un final que empalma con el primer cuadro:
  - `Ep004-Short-v1` (0:34): espacio; la Tierra en órbita, el Sol desaparece, luz y gravedad llegan juntas,
    cuenta regresiva de 8:20, la Tierra sale en línea recta (honda) y se "rebobina".
  - `Ep005-Short-v1` (0:30): la Tierra cortada al medio con sus capas; la cámara se aleja desde el borde
    del túnel, Ajo cae con velocímetro y minutero, asoma del otro lado y vuelve.
  - `Ep006-Short-v1` (0:29): cielo de día; Ajo en globo mete la mano en una nube con cara, la cámara baja a
    una calle con niebla ("niebla = nube"), cubo de 1 km, lupa con gotitas que flotan, gota de lluvia que cae
    sobre el paraguas de Ajo.
  - `Ep007-Short-v1` (0:31): bajo el agua de un canal; silueta con el hígado que se vacía y vuelve con otra
    forma, la pata de Ajo que se rellena, corazón y cerebro; la cámara sube a Xochimilco (chinampas,
    ahuejotes, trajinera), mapa de México y ajolotes silvestres oscuros.
  - Código en `src/episodios/<slug>/v1/` (`Short.tsx` y `Registro.tsx`); piezas comunes en
    `src/comun/shorts/`. Hojas de revisión en `episodios/<slug>/revision-v1/<slug>-short-v1-hoja.jpg`.
  - Música: un tramo de la pista del 001 bajo la voz (sin gastar créditos). Sin efectos de sonido: costarían
    créditos y se preguntan antes.
  - **Siguiente: el usuario los mira en Studio (`npm run dev`, carpetas EP004–EP007) y pide ajustes o los
    aprueba.** Después: exportar (`<slug>-short-v1.mp4`), título y descripción.
- La idea 1 cambió de "se apagara" a "desapareciera": si el Sol solo se apagara, su masa seguiría ahí y
  la Tierra seguiría en órbita, así que lo de la gravedad no sería cierto.

**001** · **video v1 y sus tres Shorts aprobados el 2026-12-07** (el usuario: "001: video y 3 Shorts", al pedir
que se empiece a subir). MP4 en solo lectura; se agregó a las descripciones el cierre del canal ("Tú preguntas, Ajo
investiga…" con el enlace de suscripción en el largo y `#Curiosolote` en los cuatro). Se suben como Privados con
`herramientas/subir.mjs`; publicarlos lo decide el usuario. Commit `e434b91` ("Aprobado: 001 v1").

**Subidos a Curiosolote como Privados el 2026-12-07** (registro en
`episodios/001-si-la-tierra-dejara-de-girar/publicacion/subidas-v1.json`). **Nada está publicado todavía.**

| Pieza | Título | Enlace | Studio |
|---|---|---|---|
| Video | ¿Y si la Tierra dejara de girar? | https://youtu.be/mLkC38EyUDE | https://studio.youtube.com/video/mLkC38EyUDE/edit |
| Short 01 | La Tierra gira. ¿Por qué no lo sientes? | https://youtu.be/qeHkFHrVgt8 | https://studio.youtube.com/video/qeHkFHrVgt8/edit |
| Short 02 | Si la Tierra no girara, el mar se mudaría | https://youtu.be/arN93yDOcMc | https://studio.youtube.com/video/arN93yDOcMc/edit |
| Short 03 | La Luna frena la Tierra: una concha guarda la prueba | https://youtu.be/zT6HRIag780 | https://studio.youtube.com/video/zT6HRIag780/edit |
| **Short 02 v2** (subido el 2026-12-07) | El mapa del mundo si la Tierra no girara | https://youtu.be/sW-_rjupp8E | https://studio.youtube.com/video/sW-_rjupp8E/edit |
| **Short 03 v2** (subido el 2026-12-07) | Los dinosaurios tenían días más cortos | https://youtu.be/Ka8zdBK2Yfc | https://studio.youtube.com/video/Ka8zdBK2Yfc/edit |
| **Short 01 v2** (subido el 2026-12-07) | ¿A cuántos km/h gira tu ciudad? | https://youtu.be/h8neCGvlgmk | https://studio.youtube.com/video/h8neCGvlgmk/edit |

- Los cuatro llevan título, descripción, etiquetas, subtítulos en español (listos), Ciencia y tecnología,
  Español (Latinoamérica), "no es para niños" y "contenido alterado o sintético: sí".
- El video se agregó a la lista **"¿Qué pasaría si…?"**, que no existía y se creó **privada**.
- **La portada ya está puesta (2026-12-09):** el 2026-12-07 YouTube había respondido 403 porque faltaba verificar el
  teléfono. El 2026-12-09 el usuario ya había verificado el teléfono y publicado el video 001 (`https://youtu.be/mLkC38EyUDE`,
  **Público**); a pedido del usuario se sumó `--portada` a `herramientas/subir.mjs` y se subió
  `episodios/001-si-la-tierra-dejara-de-girar/portada/001-si-la-tierra-dejara-de-girar-portada-v1.png` (684 KB) por API
  (`publicacion/subidas-v1.json` actualizado con `"portada": "lista"`).
- **Short 01 publicado por el usuario** (fecha exacta a confirmar). Primer dato, del análisis de Studio que
  pegó el usuario el 2026-12-07: **30,53 % "vistas frente a deslizamientos"** (casi 7 de cada 10 lo pasaron
  de largo). Studio recomendó no repetir el título en la primera frase y cerrar con una pregunta para
  comentar. Además, el primer cuadro muestra el título escrito en grande y la escena horizontal en una caja
  chica con Ajo solo sobre fondo oscuro (el Short 02 y el 03 arrancan igual, y también a mitad de frase). Se
  sumaron reglas para los Shorts en `canal/voz.md`. El usuario pidió la **v2 de los Shorts 02 y 03** ("Sí, haz
  la v2") y la **aprobó el 2026-12-07** ("Sí, apruébalos"): exportados y en solo lectura (ver la tabla
  "Aprobado por el usuario"). **Subidos como Privados el 2026-12-07** a pedido del usuario ("súbelos al
  canal"), con títulos nuevos, descripción con la pregunta del final y subtítulos (enlaces en la tabla de arriba;
  textos en `publicacion/subida-v2.json`, registro en `publicacion/subidas-v2.json`). Le queda al usuario:
  revisarlos en Studio, publicarlos cuando quiera (el plan los ponía el sábado 19 de diciembre y el sábado 2 de
  enero) y fijar como comentario la pregunta del final. Los 02 y 03 v1 siguen subidos como Privados: conviene no
  publicarlos (o borrarlos de Studio, lo decide el usuario). El usuario pidió lo mismo para los otros Shorts ("haz lo
  mismo con los otros reels"): el **Short 01 v2** (`Ep001-Short01-v2`) fue aprobado y **subido como Privado el 2026-12-07**
  (enlace en la tabla de arriba). El 01 v1 ya está publicado: el usuario decide si el v2 sale además o en su lugar. **Otras decisiones pendientes:** títulos de los Shorts 004–007 que no
  repitan su primera frase; comentario fijado con una pregunta.
- **Short 01 v2 publicado por el usuario el 2026-12-08 a las 19:00**. El v1 también tiene vistas. Con menos de 3
  horas: 814 vistas, **55,43 % se quedaron a mirarlo** (el v1, 26,20 % en sus primeras 2 horas), 24 s de duración
  media (49,94 % de 49 s), 12 Me gusta, 2 suscriptores y 0 comentarios. Detalle en el historial "2026-12-08 ·
  Primeras métricas de los Shorts". Pendiente del usuario: fijar el comentario con la pregunta y decidir si el v1
  sigue público.
- **Le queda al usuario en Studio, antes de publicar:**
  1. ~~Verificar el teléfono y subir la portada~~ → hecho el 2026-12-09 (el video 001 ya está **Público** y con su portada v1 puesta por API).
  2. Pantalla final y tarjetas del video (la API no las permite).
  3. Mirar cada pieza en Studio (los subtítulos y que los Shorts figuren como Shorts).
  4. Publicar cuando quiera (Contenido → Visibilidad) y hacer pública la lista "¿Qué pasaría si…?".
  5. Al publicarse, anotar aquí la fecha.

**Shorts 004–007 "¿Qué pasaría si…?"**: aprobados por el usuario el 2026-12-07 ("Apruebo los cinco") y **subidos como
Privados el 2026-12-07** con título, descripción con fuentes y pregunta, subtítulos, Ciencia y tecnología, "no es para
niños" y contenido sintético marcado (textos en `episodios/<slug>/publicacion/subida-v1.json`, registro en
`subidas-v1.json`). **El 004 y el 005 ya están publicados**: el usuario los publicó y tienen vistas en el análisis de Studio
del 2026-12-08 (ver el historial "Primeras métricas de los Shorts"). **El 006 y el 007 están programados** para el
2026-12-09 a las 19:00 (lo programó el usuario; se vio con la API el 2026-12-08).

| Short | Título | Enlace | Studio |
|---|---|---|---|
| 004 Sol | La luz del Sol que ves tiene 8 minutos | https://youtu.be/yl0Qi2bYkiY | https://studio.youtube.com/video/yl0Qi2bYkiY/edit |
| 005 Túnel | Caerías para siempre en este túnel | https://youtu.be/e7NAbWS7AR8 | https://studio.youtube.com/video/e7NAbWS7AR8/edit |
| 006 Nube | Por qué las nubes no se caen | https://youtu.be/sxQ1IPhrvPg | https://studio.youtube.com/video/sxQ1IPhrvPg/edit |
| 007 Ajolote | Tu cuerpo ya puede regenerar un órgano | https://youtu.be/LPnRTpb6DVw | https://studio.youtube.com/video/LPnRTpb6DVw/edit |

Le queda al usuario: revisarlos en Studio, publicarlos cuando quiera (las fechas están en `canal/plan-publicacion-v1.md`) y,
al publicar cada uno, fijar como comentario la pregunta del final.

**Short navideño 008 v2**: aprobado por el usuario el 2026-12-08 ("me gusta") y **subido como Privado el 2026-12-08**
("apruebo y subelo"), con los mismos ajustes que los 004–007 (textos en
`episodios/008-repartir-todos-los-regalos/publicacion/subida-v2.json`, registro en `subidas-v2.json`). La v1 (música con
voz) no se subió. **Nada está publicado.**

| Short | Título | Enlace | Studio |
|---|---|---|---|
| 008 Navidad (v2) | Entregar todos los regalos de Navidad a 970 km/s | https://youtu.be/tPNa7GGM_7E | https://studio.youtube.com/video/tPNa7GGM_7E/edit |

**Programado por el usuario para el 2026-12-23 a las 17:00** (se vio con la API el 2026-12-08).
Le queda al usuario: revisarlo en Studio, publicarlo cuando quiera (propuesta: miércoles 23 de diciembre) y fijar como
comentario la pregunta del final ("¿Quién trae los regalos en tu casa?").

Lo que sigue es el historial de cómo se llegó:

1. ~~**El usuario mira el MP4 y decide si lo aprueba**~~ (aprobado el 2026-12-07)
   (`episodios/001-si-la-tierra-dejara-de-girar/exportado/001-si-la-tierra-dejara-de-girar-v1.mp4`,
   ya exportado y verificado).
   Si pide cambios, se editan los borradores y se vuelve a exportar con `--overwrite` (sigue siendo borrador).
2. **Si lo aprueba**, seguir "Versiones y aprobación" de `CLAUDE.md`: marcarlo aquí con fecha, `attrib +R` sobre el MP4 y commit `Aprobado: 001 v1`.
3. **Preparar la publicación** (no gasta créditos). El usuario preguntó dónde encontrar el video
   para subirlo, así que esto es lo más urgente:
   - portada `Ep001-Portada-v1` (skill `yt-package`);
   - título final, descripción con las fuentes (`yt-seo`) y capítulos (`yt-chapters`).
   Se ofreció hacerlo y el usuario todavía no respondió.
4. Opcionales, solo si el usuario los pide: efectos de sonido (gastan créditos), subtítulos y
   música hasta el final de la pantalla final (ver "Problemas conocidos").

## Implementado

### Aprobado por el usuario (no se modifica: una variante es una versión nueva)

| Pieza | Ruta | Aprobado | Protección |
|---|---|---|---|
| **Video 001 v1** "¿Y si la Tierra dejara de girar?": 8:01,1, 1920×1080 a 30 fps, H.264 + AAC (75,9 MB), con portada, descripción con capítulos y fuentes, etiquetas y subtítulos de `publicacion/` · **Shorts 001 v1**: 01 "La Tierra gira. ¿Por qué no lo sientes?" (26,4 s), 02 "Si la Tierra no girara, el mar se mudaría" (45,8 s), 03 "La Luna frena la Tierra: una concha guarda la prueba" (45,7 s), 1080×1920 | `episodios/001-si-la-tierra-dejara-de-girar/exportado/001-si-la-tierra-dejara-de-girar-v1.mp4`, `…-short-v1.mp4`, `…-short-02-v1.mp4`, `…-short-03-v1.mp4` · composiciones `Ep001-Video-v1`, `Ep001-Short-v1`, `Ep001-Short02-v1`, `Ep001-Short03-v1` · textos en `publicacion/` (`subida-v1.json`) | 2026-12-07 | Los 4 MP4 en solo lectura (no van a git) · commit `e434b91` · **subidos como Privados el 2026-12-07, sin publicar** (enlaces en `publicacion/subidas-v1.json` y en "Próxima tarea") |
| **Shorts 001 v2**: 02 "el mar se muda" (41,0 s, 8,8 MB) y 03 "ya está pasando" (48,8 s, 9,9 MB), 1080×1920 a 30 fps, H.264 + AAC estéreo 48 kHz, RMS −18,3 dBFS; verticales a pantalla completa, en bucle, con pregunta al final; voz = tramos de la narración aprobada del 001 | `episodios/001-si-la-tierra-dejara-de-girar/exportado/001-si-la-tierra-dejara-de-girar-short-02-v2.mp4` y `…-short-03-v2.mp4` · composiciones `Ep001-Short02-v2`, `Ep001-Short03-v2` (`src/episodios/001-si-la-tierra-dejara-de-girar/v2/`) · subtítulos `subtitulos/…-short-02-v2.srt` y `…-short-03-v2.srt` | 2026-12-07 | Los 2 MP4 en solo lectura (no van a git) · commit `5ecb33b` ("Aprobado: 001 v2") · **subidos como Privados el 2026-12-07, sin publicar** (enlaces en "Próxima tarea" → 001) |
| **Short 01 del 001, v2** "no lo sientes": 48,8 s (10,5 MB), 1080×1920 a 30 fps, H.264 + AAC estéreo 48 kHz, RMS −18,1 dBFS; vertical, en bucle, con pregunta al final; voz = tramos de la narración aprobada del 001 (escenas 1, 4 y 3) | `episodios/001-si-la-tierra-dejara-de-girar/exportado/001-si-la-tierra-dejara-de-girar-short-01-v2.mp4` · composición `Ep001-Short01-v2` (`src/episodios/001-si-la-tierra-dejara-de-girar/v2/Short01.tsx`) · subtítulos `subtitulos/…-short-01-v2.srt` · textos en `publicacion/subida-v2.json` | 2026-12-07 | MP4 en solo lectura (no va a git) · commit `a17729a` · **subido como Privado el 2026-12-07, sin publicar** |
| **Shorts 004–007 v1** ("¿Qué pasaría si…?" originales): 004 Sol 37,0 s (10,9 MB) · 005 túnel 33,0 s (7,7 MB) · 006 nube 31,5 s (10,5 MB) · 007 ajolote 33,5 s (13,8 MB); 1080×1920 a 30 fps, H.264 + AAC estéreo 48 kHz, RMS −18,4 a −18,7 dBFS; en bucle, con pregunta al final | `episodios/<slug>/exportado/<slug>-short-v1.mp4` · composiciones `Ep004-Short-v1` … `Ep007-Short-v1` (`src/episodios/<slug>/v1/Short.tsx`) · subtítulos `episodios/<slug>/subtitulos/<slug>-short-v1.srt` · textos en `episodios/<slug>/publicacion/subida-v1.json` | 2026-12-07 | Los 4 MP4 en solo lectura (no van a git) · commit `a17729a` · **subidos como Privados el 2026-12-07, sin publicar** (enlaces en "Próxima tarea") |
| Guion 001 v1 | `episodios/001-si-la-tierra-dejara-de-girar/guion/001-si-la-tierra-dejara-de-girar-guion-v1.md` | 2026-12-03 | Solo lectura · commit `3ba0af0` |
| Guion 003 v1, "Voyager 1: lo más lejos que llegamos" (17 escenas, 1.289 palabras, ≈ 8:55 de video estimado; gancho 70/100; 24 datos con fuente o cálculo) | `episodios/003-voyager-1/guion/003-voyager-1-guion-v1.md` | 2026-12-05 | Solo lectura · commit `7e94991` |
| Narración 003 v1 (17 escenas, 8:22, voz Santiago; niveles parejos: −17,7 a −18,2 dBFS RMS, picos ≤ −2,2 dBFS) | `public/003-voyager-1/voz-v1/` (`escena-NN.mp3`, `escena-NN.json`, `narracion.json`) · todo junto en `episodios/003-voyager-1/narracion/003-voyager-1-narracion-v1.mp3` | 2026-12-05 | Solo lectura · commit `66ba24b` |
| Guiones v1 de los Shorts 004–007 "¿Qué pasaría si…?" de 30 s: Sol que desaparece (73 palabras), túnel que atraviesa la Tierra (73), tocar una nube (73), regenerarte como un ajolote (70) | `episodios/004-si-el-sol-desapareciera/guion/004-si-el-sol-desapareciera-guion-v1.md` · `episodios/005-tunel-a-traves-de-la-tierra/guion/005-tunel-a-traves-de-la-tierra-guion-v1.md` · `episodios/006-tocar-una-nube/guion/006-tocar-una-nube-guion-v1.md` · `episodios/007-regenerarte-como-un-ajolote/guion/007-regenerarte-como-un-ajolote-guion-v1.md` | 2026-12-05 | Solo lectura · commit `b5cb4df` |
| Narración v1 de los Shorts 004–007 (voz Santiago, tres escenas cada uno): 004 = 32,99 s · 005 = 28,97 s · 006 = 27,48 s · 007 = 29,49 s; niveles parejos (−17,6 a −18,7 dBFS RMS, picos ≤ −2,4 dBFS) | `public/004-si-el-sol-desapareciera/voz-v1/` … `public/007-regenerarte-como-un-ajolote/voz-v1/` (`escena-NN.mp3`, `escena-NN.json`, `narracion.json`) · todo junto en `episodios/<slug>/narracion/<slug>-narracion-v1.mp3` | 2026-12-05 | Solo lectura · commit `e6d4377` |
| Guion 008 v1, Short navideño "¿Y si repartieras tú todos los regalos de Navidad?" (3 escenas, 98 palabras, ≈ 42 s con el cierre; gancho 57/100; título "Entregar todos los regalos de Navidad a 970 km/s", 98/100; 5 fuentes) | `episodios/008-repartir-todos-los-regalos/guion/008-repartir-todos-los-regalos-guion-v1.md` | 2026-12-07 ("Navideña nueva") | Solo lectura · commit `fc88f7b` |
| **Short 008 v1** navideño "Hoy repartes tú": 42,8 s (15,6 MB), 1080×1920 a 30 fps, 1.284 fotogramas, H.264 + AAC estéreo 48 kHz, RMS −18,3 dBFS, pico −2,7 dBFS; en bucle, con pregunta al final, sin efectos de sonido · con su narración v1 (voz Santiago, 0:38,8) y su música navideña v1 (44 s, original) | `episodios/008-repartir-todos-los-regalos/exportado/008-repartir-todos-los-regalos-short-v1.mp4` · composición `Ep008-Short-v1` (carpeta EP008) → `src/episodios/008-repartir-todos-los-regalos/v1/` · voz `public/008-repartir-todos-los-regalos/voz-v1/` · música `public/008-repartir-todos-los-regalos/musica/musica-v1.mp3` · subtítulos `episodios/008-repartir-todos-los-regalos/subtitulos/008-repartir-todos-los-regalos-short-v1.srt` · textos en `publicacion/subida-v1.json` | 2026-12-07 | MP4 en solo lectura (no va a git) · commit `fc88f7b` ("Aprobado: 008 v1") · sin subir: su música trae una voz y la reemplaza la v2 (aprobada y subida) |
| **Short 008 v2** navideño "Hoy repartes tú": la v1 con música v2 solo instrumental (44 s, original); 42,8 s (15,6 MB), 1080×1920 a 30 fps, 1.284 fotogramas, H.264 + AAC estéreo 48 kHz, RMS −18,3 dBFS, pico −2,4 dBFS; en bucle, sin efectos de sonido. **Es la que se sube** | `episodios/008-repartir-todos-los-regalos/exportado/008-repartir-todos-los-regalos-short-v2.mp4` · composición `Ep008-Short-v2` (carpeta EP008-v2) → `src/episodios/008-repartir-todos-los-regalos/v2/` · música `public/008-repartir-todos-los-regalos/musica/musica-v2.mp3` · subtítulos `…/subtitulos/008-repartir-todos-los-regalos-short-v2.srt` · textos en `publicacion/subida-v2.json` | 2026-12-08 ("me gusta") | MP4 en solo lectura (no va a git) · commit `3ef937c` ("Aprobado: 008 v2") · **subido como Privado el 2026-12-08**: https://youtu.be/tPNa7GGM_7E |
| Guion 009 v1, Short "¿Y si aterrizaras en Saturno?" (4 escenas, 115 palabras, ≈ 50 s con el cierre; gancho 58/100; título 98/100; fuentes NASA, NSSDC y la hipótesis de Delitsky y Baines de 2013). Ajo baja en una nave chica y no encuentra suelo; cierra con la lluvia de diamantes, presentada como hipótesis, y la pregunta "¿Crees que en Saturno llueven diamantes?" | `episodios/009-aterrizar-en-saturno/guion/009-aterrizar-en-saturno-guion-v1.md` | 2026-12-08 ("Sí, apruebo") | Solo lectura · commit `3a3c162` |
| Guion 010 v1, Short "¿Y si bajaras al fondo del océano?" (3 escenas, 105 palabras, ≈ 46 s; gancho 56/100; título 98/100; fuentes NOAA, medición del Everest 2020, Trieste, anfípodos del Challenger Deep). Ajo baja en un ascensor-esfera | `episodios/010-bajar-al-fondo-del-oceano/guion/010-bajar-al-fondo-del-oceano-guion-v1.md` | 2026-12-08 ("Sí, apruebo") | Solo lectura · commit `3a3c162` |
| Guion 011 v1, Short "¿Y si midieras 1 centímetro?" (4 escenas, 108 palabras, ≈ 47 s; gancho 72/100; título 100/100; fuente principal: Haldane, *On Being the Right Size*, 1926). Experimento imaginario: caer no duele, el agua atrapa y da hambre | `episodios/011-medir-un-centimetro/guion/011-medir-un-centimetro-guion-v1.md` | 2026-12-08 ("Sí, apruebo") | Solo lectura · commit `3a3c162` |
| Guion 002 v2, "El Niño más fuerte desde 1950: así cambia tu clima" (16 escenas, 1.318 palabras, ≈ 9:10 de video estimado; gancho 73/100; 9 escenas con el mismo texto que la v1, 7 nuevas; datos de la OMM del 3-dic y la NOAA) | `episodios/002-el-nino/guion/002-el-nino-guion-v2.md` | 2026-12-09 ("aprobados ambos") | Solo lectura · commit `ace8b93` |
| Guion 012 v1, "2 de enero: más cerca del Sol… ¿y hace frío?" (16 escenas, 1.097 palabras, ≈ 7:40 de video estimado; gancho 66/100; título 98/100; fuentes NASA, NSSDC, USNO, timeanddate, EarthSky, SMN y AEMET, más cálculos propios) | `episodios/012-mas-cerca-del-sol-en-enero/guion/012-mas-cerca-del-sol-en-enero-guion-v1.md` | 2026-12-09 ("aprobados ambos") | Solo lectura · commit `ace8b93` |
| Narración 012 v1, voz Santiago, 16 escenas, 6:50 (≈ 160 palabras por minuto); RMS −18,0 dBFS, pico −2,2 dBFS | `public/012-mas-cerca-del-sol-en-enero/voz-v1/` (`escena-NN.mp3`, `escena-NN.json`, `narracion.json`) · todo junto en `episodios/012-mas-cerca-del-sol-en-enero/narracion/012-mas-cerca-del-sol-en-enero-narracion-v1.mp3` | 2026-12-09 ("Sí, la apruebo") | Solo lectura · commit `ace8b93` |
| Título y portada 012 v1: "2 de enero: más cerca del Sol… ¿y hace frío?" (44 caracteres, 98/100 en `title.py`; 100/100 con la portada) + portada 1280×720 con la Tierra torcida (norte nevado, sur en verano), el Sol y Ajo con lupa que dice "¿DISTANCIA? NO" (665 KB, se lee a 168×94) | `episodios/012-mas-cerca-del-sol-en-enero/portada/012-mas-cerca-del-sol-en-enero-portada-v1.png` · `src/episodios/012-mas-cerca-del-sol-en-enero/v1/Portada.tsx` (composición `Ep012-Portada-v1`) · `episodios/012-mas-cerca-del-sol-en-enero/publicacion/titulo-v1.txt` y `titulos-candidatos-v1.txt` | 2026-12-09 ("Sí, apruebo") | Solo lectura (`attrib +R` en el PNG y en `titulo-v1.txt`) · commit `ace8b93`. `Portada.tsx` usa `TierraEje` de `v1/objetos/`, que sigue en borrador con el video: si se cambia, comprobar que la portada se siga viendo igual |
| **Video 012 v1** "2 de enero: más cerca del Sol… ¿y hace frío?": 7:23,7 (13.312 fotogramas), 1920×1080 a 30 fps, H.264 + AAC estéreo 48 kHz (55,1 MB), RMS −18,3 dBFS, pico −2,1 dBFS; 16 escenas + pantalla final de 20 s, con la narración v1 y la música del 001 reutilizada; sin efectos | `episodios/012-mas-cerca-del-sol-en-enero/exportado/012-mas-cerca-del-sol-en-enero-v1.mp4` · composición `Ep012-Video-v1` (`src/episodios/012-mas-cerca-del-sol-en-enero/v1/`) | 2026-12-09 ("Sí, lo apruebo") | MP4 en solo lectura (no va a git) · código en el commit `ace8b93` |
| Narración v1 de los Shorts 009–011 (voz de `canal/voz.md`, `eleven_v4`): 009 = 4 escenas, 47,5 s; 010 = 3 escenas, 39,3 s; 011 = 4 escenas, 44,3 s; nivel parejo (−18,0 a −18,2 dBFS) | `public/<NNN-slug>/voz-v1/` (escenas, tiempos por palabra y `narracion.json`) · juntas para escuchar en `episodios/<NNN-slug>/narracion/` | 2026-12-08 (con los Shorts: "Apruebo los tres") | Commit `3a3c162` |
| Música única de los Shorts v1 (60 s, original, solo instrumental; la usan los Shorts desde el 009) | `public/comun/musica/musica-shorts-v1.mp3` (pedido en `pedido-shorts-v1.json`) | 2026-12-08 ("Sí, apruebo") | Commit `3a3c162` |
| **Short 009 v1** "¿Y si aterrizaras en Saturno?", 1080×1920, 1.554 fotogramas (0:51,8). Ajo en su nave sobre las nubes: balanza de las 95 Tierras, radar "SUELO: NO HAY", hidrógeno y helio, bajada con viento de 1.800 km/h, presión y calor, corte del planeta con sus capas, la nave que se aplasta y se derrite, el peso ≈ 91 %, Saturno y la Tierra a escala (× 9), "gravedad: sí · suelo: no", sello **HIPÓTESIS**, lluvia de diamantes con rayos y hollín, y el paraguas. Gancho "SIN SUELO"; pregunta "¿Crees que en Saturno llueven diamantes?" · exportado: 51,8 s (20,6 MB), H.264 + AAC, RMS −18,2 dBFS, pico −2,7 dBFS; en bucle, sin efectos de sonido | `episodios/009-aterrizar-en-saturno/exportado/009-aterrizar-en-saturno-short-v1.mp4` · Composición `Ep009-Short-v1` → `src/episodios/009-aterrizar-en-saturno/v1/` (`Short.tsx`, `objetos.tsx`, `Registro.tsx`) · subtítulos `subtitulos/009-aterrizar-en-saturno-short-v1.srt` · textos en `publicacion/subida-v1.json` | 2026-12-08 ("Apruebo los tres") | MP4 en solo lectura (no va a git) · commit `3a3c162` ("Aprobado: 009 v1, 010 v1 y 011 v1") · **subido como Privado el 2026-12-08, sin publicar** (https://youtu.be/GL60nz5jXT8) |
| **Short 010 v1** "¿Y si bajaras al fondo del océano?", 1080×1920, 1.300 fotogramas (0:43,3). Ajo en una cabina-esfera colgada de un cable: tablero "PISO −10.935", regla de profundidad (200 m, 1.000 m, 10.935 m) y lectura en metros, agua de Turquesa a negro, brillitos, "toc toc", corte de la fosa con el Everest (8.849 m) y 2 km de agua encima, manómetro (+1 atmósfera cada 10 m, × 1.000), el vaso de espuma que se encoge, "> 1 t por cm²" con un auto sobre la uña, "13 cm de acero", el fondo con anfípodos y el rebobinado final. Pregunta "¿Hasta qué profundidad bajarías tú?" · exportado: 43,3 s (16,8 MB), H.264 + AAC, RMS −18,4 dBFS, pico −3,3 dBFS; en bucle, sin efectos de sonido | `episodios/010-bajar-al-fondo-del-oceano/exportado/010-bajar-al-fondo-del-oceano-short-v1.mp4` · Composición `Ep010-Short-v1` → `src/episodios/010-bajar-al-fondo-del-oceano/v1/` · subtítulos `subtitulos/010-bajar-al-fondo-del-oceano-short-v1.srt` · textos en `publicacion/subida-v1.json` | 2026-12-08 ("Apruebo los tres") | MP4 en solo lectura (no va a git) · commit `3a3c162` ("Aprobado: 009 v1, 010 v1 y 011 v1") · **subido como Privado el 2026-12-08, sin publicar** (https://youtu.be/Cu30PF5C2zE) |
| **Short 011 v1** "¿Y si midieras 1 centímetro?", 1080×1920, 1.458 fotogramas (0:48,6). Ajo de 1 cm en una hoja, con regla y una gota más grande que él: recuadro de la caída suave, barras "peso ÷ 4,9 millones" y "superficie ÷ 29.000", caída despacio junto a un edificio, la "piel" de la gota (tensión superficial), la mano pegada, balanza "tú ≈ 14 mg · agua pegada ≈ 30 mg", la mosca, el frío, el ratón y su 15 %, la persona de 70 kg y sus 10 kg por día, y la miga que Ajo se come. Gancho "TAMAÑO HORMIGA"; pregunta "¿Qué harías primero si midieras un centímetro?" · exportado: 48,6 s (12,1 MB), H.264 + AAC, RMS −18,5 dBFS, pico −2,6 dBFS; en bucle, sin efectos de sonido | `episodios/011-medir-un-centimetro/exportado/011-medir-un-centimetro-short-v1.mp4` · Composición `Ep011-Short-v1` → `src/episodios/011-medir-un-centimetro/v1/` · subtítulos `subtitulos/011-medir-un-centimetro-short-v1.srt` · textos en `publicacion/subida-v1.json` | 2026-12-08 ("Apruebo los tres") | MP4 en solo lectura (no va a git) · commit `3a3c162` ("Aprobado: 009 v1, 010 v1 y 011 v1") · **subido como Privado el 2026-12-08, sin publicar** (https://youtu.be/UoIQTktSoyI) |
| Narración 001 v1 (18 escenas, 7:30, voz Santiago) | `public/001-si-la-tierra-dejara-de-girar/voz-v1/` (`escena-NN.mp3`, `escena-NN.json` con el tiempo de cada palabra, `narracion.json` con las duraciones) · todo junto en `episodios/001-si-la-tierra-dejara-de-girar/narracion/001-si-la-tierra-dejara-de-girar-narracion-v1.mp3` | 2026-12-03 | Solo lectura · commit `3ba0af0` |
| Personaje Ajo v1 (6 expresiones, 6 poses, movimientos propios) | `src/comun/ajo/Ajo.tsx` · hoja `canal/personaje/ajo-hoja-v1.png` · hoja y demostración en `src/canal/personaje/ajo-v1/` (composiciones `Canal-Personaje-Ajo-Hoja-v1`, `Canal-Personaje-Ajo-Animacion-v1`) | 2026-12-03 | PNG solo lectura · commit `bfa78b7` |
| Paleta del canal | `src/comun/paleta.ts` (colores también en `CLAUDE.md`) | 2026-12-03 | Commit `bfa78b7` |
| Propuestas de personaje (se eligió la B, Ajo) | `canal/personaje/propuestas-personaje-v1.png` · código en `src/canal/personaje/propuestas-v1/` | 2026-12-03 | Solo lectura · commit `bfa78b7` |
| **Canal de YouTube v2 (Curiosolote)**: lema "Tú preguntas, Ajo investiga" en lugar de la promesa semanal; cambian el banner (franja amarilla), la descripción (792 caracteres), el texto corto y la plantilla de subida. Foto de perfil, marca de agua, palabras clave y hashtags siguen siendo los de la v1 | Banner `canal/youtube/banner-v2.png` · textos `canal/youtube/canal-youtube-v2.md` · código en `src/canal/youtube-v2/` (composición `Canal-Banner-v2`, carpeta `Canal-YouTube-v2` de Studio) | 2026-12-05 | Solo lectura · commit `3428d7e` |
| **Canal de YouTube v1 (Curiosolote)**: foto de perfil **B turquesa** (la elegida; la A, noche, queda como referencia), banner (2560 × 1440, 2,9 MB, texto dentro de la zona segura de 1546 × 423), marca de agua (300 × 300, transparente) y lámina de revisión; descripción (816 caracteres), texto corto, palabras clave, reglas de hashtags, valores predeterminados de subida y lista de configuración | Imágenes en `canal/youtube/` (`perfil-turquesa-v1.png`, `perfil-v1.png`, `banner-v1.png`, `marca-de-agua-v1.png`, `vista-previa-v1.png`) · textos en `canal/youtube/canal-youtube-v1.md` · código en `src/canal/youtube-v1/` (composiciones `Canal-PerfilTurquesa-v1`, `Canal-Perfil-v1`, `Canal-Banner-v1`, `Canal-MarcaDeAgua-v1`, `Canal-YouTube-Vista-v1`, carpeta `Canal-YouTube-v1` de Studio) | 2026-12-05 | Todo `canal/youtube/` en solo lectura · commit `4433b31` |
| Estilo de música del 001: muestra A, "electrónica curiosa" | Muestra en `canal/pruebas-de-musica/a-electronica-curiosa.mp3` | 2026-12-03 (elegida) | — |
| **Shorts 017–021 v1** ("POR DENTRO" con `LupaRayosX` y Ajo protagonizando cada acción; 1080×1920 a 30 fps, voz Santiago, música `musica-shorts-v1.mp3` a 0,18, en bucle): **017** Arañas hidráulicas (29,2 s, 16,81 MB, RMS −18,3 dBFS) · **018** Dos libros vs. dos camiones (28,6 s, 14,72 MB, RMS −18,4 dBFS) · **019** El objeto más filoso (32,1 s, 15,46 MB, RMS −18,0 dBFS) · **020** Por qué tu hielo sale blanco (29,0 s, 15,27 MB, RMS −18,2 dBFS) · **021** Galio prohibido en aviones (27,5 s, 8,25 MB, RMS −18,1 dBFS) | `episodios/017-…` a `021-…/exportado/*-short-v1.mp4` · composiciones `Ep017-Short-v1` … `Ep021-Short-v1` (`src/episodios/017-…` a `021-…/v1/`) · `src/comun/shorts/LupaRayosX.tsx` · guiones `…/guion/*-guion-v1.md` · voces `public/017-…` a `021-…/voz-v1/` · subtítulos `…/subtitulos/*-short-v1.srt` · registros `…/publicacion/subidas-v1.json` | 2026-12-10 ("aprobados todos y programalos para subir") | MP4 y guiones en solo lectura (`attrib +R`, los MP4 no van a git) · **subidos y programados en YouTube (reacomodados sin choques)**: 017 https://youtu.be/dDC4y1wHswk (18-dic 15:00) · 018 https://youtu.be/cehCwNxB9hA (19-dic 15:00) · 019 https://youtu.be/-rt66nPqIW4 (20-dic 15:00) · 020 https://youtu.be/h6QcopTG4f0 (21-dic 15:00) · 021 https://youtu.be/opv74wsFe7w (22-dic 22:00) · commit pendiente |
| **Shorts 022–024 v1** (alto engagement: cuerpo humano + prueba interactiva en celular + QR real nivel H; 1080×1920 a 30 fps, voz Santiago, música `musica-shorts-v1.mp3` a 0,18, en bucle): **022** Punto ciego en vivo (27,6 s, 9,17 MB, RMS −18,1 dBFS) · **023** Por qué tu voz grabada suena rara (27,7 s, 8,50 MB, RMS −18,2 dBFS) · **024** Tapa este código QR y funciona (27,7 s, 9,06 MB, RMS −18,2 dBFS) | `episodios/022-…` a `024-…/exportado/*-short-v1.mp4` · composiciones `Ep022-Short-v1` … `Ep024-Short-v1` (`src/episodios/022-…` a `024-…/v1/`) · guiones `…/guion/*-guion-v1.md` · voces `public/022-…` a `024-…/voz-v1/` · subtítulos `…/subtitulos/*-short-v1.srt` · registros `…/publicacion/subidas-v1.json` | 2026-12-10 ("estan aprobados, subelos") | MP4 y guiones en solo lectura (`attrib +R`, los MP4 no van a git) · **subidos y programados en YouTube**: 022 https://youtu.be/ngWKVHkQkcw (23-dic 15:00) · 023 https://youtu.be/Qu19nL4ppNQ (24-dic 15:00) · 024 https://youtu.be/btQBud_9w4k (25-dic 15:00) · commit pendiente |

### En borrador (se edita directamente)

| Pieza | Ruta | Estado |
|---|---|---|
| **Video 001 v1** completo: 18 escenas + pantalla final de 20 s, fundidos de 12 fotogramas, 14.613 fotogramas = 8:07,1 a 30 fps, 1920×1080 | Composición `Ep001-Video-v1` → `src/episodios/001-si-la-tierra-dejara-de-girar/v1/Video.tsx` | **Aprobado el 2026-12-07** (ver tabla de arriba): no se modifica; un cambio va a una v2 |
| Escenas sueltas del 001 (cada una con su voz y sin música, para revisarlas solas) | `src/episodios/001-si-la-tierra-dejara-de-girar/v1/escenas/E01Gancho.tsx` … `E18Cierre.tsx` y `Final.tsx`; composiciones `Ep001-v1-E01` … `Ep001-v1-E18` y `Ep001-v1-Final` (carpeta `Ep001-v1-escenas` en Studio) | Borrador |
| Objetos propios del 001 | `src/episodios/001-si-la-tierra-dejara-de-girar/v1/objetos/` (`Vehiculos.tsx`: cabina de avión, auto · `Calle.tsx`: calle, silla, mar, viento · `Naturaleza.tsx`: tornado, huracán, pingüino, trompo, dinosaurio, concha fósil) | Borrador |
| Música del 001 v1 (8:07, instrumental, 10 tramos que siguen el arco del video) | Pista `public/001-si-la-tierra-dejara-de-girar/musica/musica-v1.mp3` · plan con el que se generó `public/001-si-la-tierra-dejara-de-girar/musica/plan-v1.json` · mezcla en `src/episodios/001-si-la-tierra-dejara-de-girar/v1/Musica.tsx` | Integrada en `Ep001-Video-v1` |
| Exportación del 001 v1 (84,1 MB, H.264 + AAC estéreo 48 kHz) | `episodios/001-si-la-tierra-dejara-de-girar/exportado/001-si-la-tierra-dejara-de-girar-v1.mp4` | **Aprobada el 2026-12-07** y en solo lectura; dura 8:01,1 y pesa 75,9 MB (la pantalla final se recortó al preparar la publicación); no está en git |
| Recursos externos y licencias del 001 (narración, tipografías, música) | `episodios/001-si-la-tierra-dejara-de-girar/recursos.md` | Al día |
| Piezas compartidas del canal | `src/comun/espacio/` (`Tierra.tsx` con giro y proyección esférica, `proyeccion.ts`, `continentes.ts`, `Luna.tsx` con caras, `Sol.tsx`, `Estrellas.tsx`, `MapaPlano.tsx`) · `src/comun/graficos/` (`Texto`, `Barra`, `Velocimetro`, `Ficha`, `Fondo`) · `src/comun/objetos/` (`Hogar.tsx`: sala y taza · `Accesorios.tsx`: gorros de Ajo · `Instrumentos.tsx`: reloj, calendario, termómetro, balanza, celular) · `src/comun/fuentes.ts` (tipografías y `formatearNumero`) | Borrador · lámina de referencia en la composición `Canal-Piezas-v1` (`src/canal/piezas-v1/Piezas.tsx`) |
| **Video 003 v1** completo: 17 escenas + pantalla final de 20 s (dos videos sugeridos y botón de suscripción), fundidos de 12 fotogramas, 16.120 fotogramas = 8:57 a 30 fps, 1920×1080; sin música ni efectos todavía | Composición `Ep003-Video-v1` → `src/episodios/003-voyager-1/v1/Video.tsx`; registro de todas sus composiciones en `v1/Registro.tsx` | Borrador (2026-12-05); falta la revisión del usuario |
| Escenas sueltas del 003 (cada una con su voz) | `src/episodios/003-voyager-1/v1/escenas/E01Gancho.tsx` … `E17Cierre.tsx` y `Final.tsx`; composiciones `Ep003-v1-E01` … `Ep003-v1-E17` y `Ep003-v1-Final` (carpeta `Ep003-v1-escenas`) | Borrador |
| Título y portada 003 v1: "¿Podemos perder la Voyager 1?" (29 caracteres, 100/100 en `title.py`) + portada 1280×720 con "¿HOLA?" (592 KB, se lee a 168×94) | `episodios/003-voyager-1/portada/003-voyager-1-portada-v1.png` · `src/episodios/003-voyager-1/v1/Portada.tsx` (composición `Ep003-Portada-v1`) · `episodios/003-voyager-1/publicacion/titulo-v1.txt` y `titulos-candidatos-v1.txt` | Borrador (2026-12-05) |
| Objetos y ayudas propios del 003 | `src/episodios/003-voyager-1/v1/objetos/Objetos.tsx` (disco de oro y su tapa, cohete, antena de 70 m, cinta, generador de plutonio, refrigerador, botella, íconos) · `v1/animar.ts` (aparecer, entrar con rebote, avanzar, punto de una curva) | Borrador |
| Piezas compartidas nuevas (2026-12-05) | `src/comun/espacio/Voyager.tsx` (la sonda, con señal, disco y cámara) · `src/comun/espacio/Planeta.tsx` (Júpiter, Saturno con anillos, Titán, etc.) · `Auriculares` y `Radio` en `src/comun/objetos/Accesorios.tsx` | Borrador · no cambian nada de lo que ya usaba el 001 |
| **Guion 002 v1**, "El Niño más fuerte desde 1950" (17 escenas, 1.347 palabras, ≈ 9:20 de video estimado; gancho 72/100; 22 datos con fuente) | `episodios/002-el-nino/guion/002-el-nino-guion-v1.md` | Borrador (2026-12-05), nunca aprobado; lo reemplaza el **guion v2, aprobado el 2026-12-09** |
| **Animación 002 v1 completa**, 17 escenas + pantalla final, 16.600 fotogramas = 9:13,33, 1920×1080 a 30 fps | `src/episodios/002-el-nino/v1/` · `Ep002-Video-v1` y composiciones sueltas `Ep002-v1-E01`…`E17`; MP4 en `episodios/002-el-nino/exportado/002-el-nino-v1.mp4` | Borrador exportado y verificado; sin aprobación final |
| **Narración 002 v1**, Santiago, 17 escenas, 8:32,68 | `public/002-el-nino/voz-v1/` · `episodios/002-el-nino/narracion/002-el-nino-narracion-v1.mp3` | Generación autorizada en este hilo; revisión auditiva pendiente. No generar música: se reutilizó la del 001 por elección del usuario |
| Verificación de sincronización del 002 | `herramientas/preparar-002.mjs` → `public/002-el-nino/sincronia-v1.json` · `episodios/002-el-nino/recursos.md` | 17 textos idénticos al guion, alineaciones válidas, 66 marcas; lint sin errores; fotogramas de todas las escenas revisados; muestra final de audio: RMS −18,6 / pico −1,3 dBFS |
| **Shorts 004–007 v1** animados, 1080×1920 a 30 fps: 004 = 1.110 fotogramas (0:37,0) · 005 = 989 (0:33,0) · 006 = 944 (0:31,5) · 007 = 1.004 (0:33,5) (el 2026-12-07 se alargó el final 78 fotogramas para la pregunta del cierre: 004 "¿Qué harías en esos 8 minutos?", 005 "¿A qué país llegarías si cavaras desde tu casa?", 006 "¿Alguna vez caminaste dentro de una nube?", 007 "¿Qué te gustaría poder regenerar?", con `PreguntaCierre` de `src/comun/shorts/MarcoShort.tsx`); voz aprobada, música = tramo de la pista del 001 (004 desde 303 s, 005 desde 95 s, 006 desde 234 s, 007 desde 372 s) | Composiciones `Ep004-Short-v1` … `Ep007-Short-v1` (carpetas EP004–EP007) → `src/episodios/<slug>/v1/Short.tsx` · hojas en `episodios/<slug>/revision-v1/` | **Aprobados el 2026-12-07** (ver tabla de arriba): no se modifican; un cambio va a una v2. Tienen subtítulos `episodios/<slug>/subtitulos/<slug>-short-v1.srt` y textos de subida `episodios/<slug>/publicacion/subida-v1.json` con títulos propuestos: 004 "La luz del Sol que ves tiene 8 minutos", 005 "Caerías para siempre en este túnel", 006 "Por qué las nubes no se caen", 007 "Tu cuerpo ya puede regenerar un órgano" |
| Piezas comunes de los Shorts "¿Qué pasaría si…?" | `src/comun/shorts/`: `tiempos.ts` (duración y `cue()`: el fotograma en que la voz dice cada palabra), `MarcoShort.tsx` (rótulo de la serie, subtítulos palabra por palabra, voz por escenas, tramo de música), `animar.ts` (aparecer, entrar con rebote, avanzar), `bucle.tsx` (desde el 2026-12-08: `faseBucle` para que lo que oscila dé vueltas enteras y `RelojDelFinal` para que Ajo termine igual que empezó) | Borrador · no cambian nada de lo anterior |
| **Short 01 del 001, v2** (2026-12-07) "no lo sientes", 1080×1920 a 30 fps, 1.465 fotogramas (0:48,8), vertical a pantalla completa y en bucle. Arranca con la Tierra girando, Ajo tomando café encima y la voz "Ahora mismo te mueves a más de mil kilómetros por hora… y nunca lo sentiste" (escena 1); sigue con las velocidades de Quito, Ciudad de México, Buenos Aires y Madrid en barras (escena 4) y con "Si vamos tan rápido, ¿por qué no lo notamos?…" hasta "sin dar un solo frenazo" (escena 3: el avión y el vaso, arranques, curvas y frenazos). Gancho en pantalla "Vas más rápido que un avión", rótulo "SIN QUE LO NOTES", pregunta "¿Desde qué ciudad giras tú?". Voz = tramos de la narración aprobada (**sin créditos**); música desde 20 s; audio −18,1 dBFS | Composición `Ep001-Short01-v2` (carpeta "EP001-Shorts-v2") → `src/episodios/001-si-la-tierra-dejara-de-girar/v2/Short01.tsx` · hoja `revision-v2/short-01-v2-hoja.jpg` · subtítulos `subtitulos/…-short-01-v2.srt` · textos de subida en `publicacion/subida-v2.json` (título propuesto "¿A cuántos km/h gira tu ciudad?") | **Aprobado el 2026-12-07** (ver tabla de arriba): no se modifica; un cambio va a una v3 |
| **Shorts 02 y 03 del 001, v2** (2026-12-07), 1080×1920 a 30 fps, verticales a pantalla completa y en bucle (el último cuadro es igual al primero). **02** "el mar se muda": 1.231 fotogramas (0:41,0); arranca con la Tierra de hoy que se convierte en el mundo sin giro y la voz "Dos océanos enormes, uno en cada polo"; después la Tierra que se ensancha (Ajo pizzero), el agua que corre a los polos y el cierre "el océano del sur sería el más grande"; pregunta en pantalla "¿Tu país quedaría en tierra firme o bajo el mar?". **03** "ya está pasando": 1.463 fotogramas (0:48,8); arranca con el paisaje de dinosaurios y "Hace setenta millones de años…", sigue con la concha fósil (372 capas), la Luna que frena la Tierra (+1,7 ms por siglo, +3,8 cm por año) y cierra con "Parece nada, pero se acumula", que empalma con el principio; pregunta "¿Qué harías con media hora más de día?". Voz = tramos de la narración aprobada del 001 (escenas 11, 12, 15 y 16, **sin créditos**); música = pista del 001 desde 150 s y 330 s; audio revisado (voz entre −16 y −23 dB, sin saltos en los empalmes) | Composiciones `Ep001-Short02-v2` y `Ep001-Short03-v2` (carpeta "EP001-Shorts-v2") → `src/episodios/001-si-la-tierra-dejara-de-girar/v2/` (`Short02.tsx`, `Short03.tsx`, `Registro.tsx`) · pieza común nueva `src/comun/shorts/tramos.tsx` (arma un Short con tramos de la voz de un video largo) · hojas de revisión en `episodios/001-si-la-tierra-dejara-de-girar/revision-v2/` · subtítulos `episodios/001-si-la-tierra-dejara-de-girar/subtitulos/…-short-02-v2.srt` y `…-short-03-v2.srt` (con `herramientas/subtitulos-shorts.mjs`) | **Aprobado el 2026-12-07** (ver tabla de arriba): no se modifica; un cambio va a una v3. Los v1 no se tocaron |
| Plan de publicación de 12 semanas (7 dic 2026 – 28 feb 2027): calendario, temas, fechas límite de guion y animación, métricas y puntos de control | `canal/plan-publicacion-v1.md` | Borrador (2026-12-07); falta que el usuario lo apruebe y elija los temas |
| **Short 008 v1** navideño "Hoy repartes tú", 1080×1920 a 30 fps, 1.284 fotogramas (0:42,8), en bucle (el último cuadro empalma con el primero: el titileo de las guirnaldas y el reloj propio de Ajo en el final están calculados para eso). Ajo con gorrito en el techo, reloj de 33 h y contador de 1.150 millones de casas; la lista de 2.300 millones de niños; la Tierra con la franja de noche entre UTC+14 y UTC−11 (25 h + 8 h = 33 h); cuadrícula de ≈ 9.700 casas por segundo; 100 m entre casas y contador hasta ≈ 970 km/s (≈ 3,5 millones de km/h); carrera con la sonda Parker (192 km/s, récord del 24/12/2024, × 5); Ajo estrella fugaz, el gorrito que sale volando y vuelve a caerle en la cabeza; pregunta "¿Quién trae los regalos en tu casa?". Voz y música propias del 008; audio −18,3 dBFS RMS, picos −2,7 dBFS | Composición `Ep008-Short-v1` (carpeta EP008) → `src/episodios/008-repartir-todos-los-regalos/v1/` (`Short.tsx`, `objetos.tsx`, `Registro.tsx`) · hoja `episodios/008-repartir-todos-los-regalos/revision-v1/hoja-short-v1.jpg` · subtítulos `episodios/008-repartir-todos-los-regalos/subtitulos/008-repartir-todos-los-regalos-short-v1.srt` · textos de subida `episodios/008-repartir-todos-los-regalos/publicacion/subida-v1.json` | **Aprobado el 2026-12-07** (ver tabla de arriba): no se modifica; un cambio va a una v2 |
| Narración 008 v1 (voz Santiago, `eleven_v4`): escena 1 = 8,83 s · 2 = 13,87 s · 3 = 16,12 s (0:38,8) | `public/008-repartir-todos-los-regalos/voz-v1/` · todo junto en `episodios/008-repartir-todos-los-regalos/narracion/008-repartir-todos-los-regalos-narracion-v1.mp3` | **Aprobada con el Short el 2026-12-07** |
| Música 008 v1: navideña original de 44 s (celesta, pizzicato y cascabeles, sin melodías conocidas; 4 tramos, uno por escena y el cierre) | `public/008-repartir-todos-los-regalos/musica/musica-v1.mp3` · plan `plan-v1.json` · licencia en `episodios/008-repartir-todos-los-regalos/recursos.md` | **Aprobada con el Short el 2026-12-07** |
| **Short 008 v2** (2026-12-08): la v1 aprobada con otra música; imagen idéntica (cuadros 0 y 990 iguales byte a byte), misma voz y subtítulos. Música v2 navideña original de 44 s, **solo instrumental** (modo `muestra`, con instrumental garantizado; celesta, glockenspiel, pizzicato y cascabeles), a volumen 0,26 porque tiene 2,3 dB menos de nivel propio que la v1; mezcla −18,3 dBFS RMS, pico −2,4 dBFS, igual que la v1 | Composición `Ep008-Short-v2` (carpeta EP008-v2) → `src/episodios/008-repartir-todos-los-regalos/v2/` · música `public/008-repartir-todos-los-regalos/musica/musica-v2.mp3` (pedido en `pedido-v2.json`) · subtítulos `episodios/008-repartir-todos-los-regalos/subtitulos/008-repartir-todos-los-regalos-short-v2.srt` · textos `publicacion/subida-v2.json` · licencia en `recursos.md` | **Aprobado el 2026-12-08** (ver tabla de arriba): no se modifica; un cambio va a una v3 |
| **Gorro de Navidad de Ajo** (`GorroNavidad`): cono Coral con la punta caída, ribete y pompón Crema; deja las cejas a la vista, respira con Ajo, la punta se balancea sola y `viento` la levanta | `src/comun/objetos/Accesorios.tsx` · lámina `canal/personaje/ajo-navidad-hoja-v1.png` (composición `Canal-Personaje-AjoNavidad-Hoja-v1`) · prueba en movimiento `Canal-Personaje-AjoNavidad-Animacion-v1` → `src/canal/personaje/ajo-navidad-v1/HojaAjoNavidad.tsx` | Borrador · no cambió nada de lo aprobado (fotogramas del Short 02 v2 idénticos). **Lo usa el Short 008 v1 aprobado:** si se cambia, comprobar que el 008 se siga viendo igual o copiar la pieza dentro del episodio |
| **Animación 012 v1 completa**, 16 escenas + pantalla final de 20 s, fundidos de 12 fotogramas, 13.312 fotogramas = 7:23,7 a 30 fps, 1920×1080; con la narración aprobada y la música del 001 reutilizada en cuatro tramos (`v1/Musica.tsx`; mezcla RMS −18,2 dBFS, pico −2,1 dBFS); sin efectos | Composición `Ep012-Video-v1` → `src/episodios/012-mas-cerca-del-sol-en-enero/v1/Video.tsx`; registro en `v1/Registro.tsx`; escenas sueltas `Ep012-v1-E01` … `Ep012-v1-E16` y `Ep012-v1-Final` (carpeta `Ep012-v1-escenas`) | **Aprobado el 2026-12-09** (ver tabla de arriba): no se modifica; un cambio va a una v2 |
| Objetos y ayudas propios del 012 | `src/episodios/012-mas-cerca-del-sol-en-enero/v1/objetos/Objetos.tsx` (Tierra con eje, lado de noche y hemisferios de invierno y de verano; reloj de 24 h con la duración del día; altura del Sol al mediodía; linterna; olla; anteojos de sol, bufanda, gorro de dormir, paraguas, sombrilla, despertador; íconos de sol y copo) · `v1/orbita.ts` (punto de una órbita en perspectiva y hacia dónde queda el Sol) · `v1/tiempos.ts` (duración de cada escena y fotograma en que se dice cada palabra) · `v1/animar.ts` | Aprobados con el video 012 v1 (2026-12-09): no se modifican · no cambian nada de `src/comun/` |
| Perfil de voz del narrador | `canal/voz.md` | Borrador, en uso por los guiones |
| Prueba técnica 000 (no se publica) | `src/episodios/000-prueba-canal/v1/` · `episodios/000-prueba-canal/exportado/000-prueba-canal-v1.mp4` | Prueba |
| Pieza compartida nueva: **Lupa de rayos X de Ajo** (`LupaRayosX`) | `src/comun/shorts/LupaRayosX.tsx` (doble capa exterior/interior con `clipPath: circle(...)`, aro brillante, escáner rotativo, etiqueta dinámica y mango orientable) | Borrador (2026-12-10); no modifica ninguna versión aprobada |
| **Shorts 017–021 v1** ("POR DENTRO" con lupa de rayos X y Ajo protagonizando cada acción, 27,5–32,1 s, 1080×1920 a 30 fps, voz Santiago, música `musica-shorts-v1.mp3` a 0,18): **017** Arañas hidráulicas (29,2 s, 16,81 MB, RMS −18,3 dBFS, Ajo en excavadora) · **018** Dos libros vs. dos camiones (28,6 s, 14,72 MB, RMS −18,4 dBFS, Ajo manejando ambos camiones) · **019** El objeto más filoso (32,1 s, 15,46 MB, RMS −18,0 dBFS, Ajo cocinando → afeitándose → cirujano → físico atómico) · **020** Por qué tu hielo sale blanco (29,0 s, 15,27 MB, RMS −18,2 dBFS, Ajo con gorro de lana) · **021** Galio prohibido en aviones (27,5 s, 8,25 MB, RMS −18,1 dBFS, Ajo reaccionando a la fractura) | Composiciones `Ep017-Short-v1` … `Ep021-Short-v1` (`src/episodios/017-…` a `021-…/v1/`) · guiones aprobados en solo lectura (`episodios/017-…` a `021-…/guion/`) · voces `public/017-…` a `021-…/voz-v1/` · subtítulos `…/subtitulos/*-short-v1.srt` · manifiestos `…/publicacion/subida-v1.json` · MP4 borradores en `…/exportado/*-short-v1.mp4` | **Aprobados el 2026-12-10** (ver tabla de arriba): no se modifican; subidos y programados en YouTube (15–17 dic) |
| **Shorts 022–024 v1** (mini-lote de alto engagement: cuerpo humano + prueba interactiva en celular + Ajo actuando en cada escena; 27,6–27,7 s, 1080×1920 a 30 fps, voz Santiago, música `musica-shorts-v1.mp3` a 0,18, en bucle): **022** Punto ciego en vivo (27,6 s, 9,17 MB, RMS −18,1 dBFS, Ajo con parche pirata → lupa retina → pintor con boina) · **023** Por qué tu voz grabada suena rara (27,7 s, 8,50 MB, RMS −18,2 dBFS, Ajo con celular espantado → rayos X cráneo → auriculares y mic) · **024** Tapa este código QR y funciona (27,7 s, 9,06 MB, RMS −18,2 dBFS, QR real v4 nivel H de `@Curiosolote` + Ajo tapándolo → rayos X Reed-Solomon → escaneando) | Composiciones `Ep022-Short-v1` … `Ep024-Short-v1` (`src/episodios/022-…` a `024-…/v1/`) · guiones aprobados en solo lectura (`episodios/022-…` a `024-…/guion/`) · voces `public/022-…` a `024-…/voz-v1/` · subtítulos `…/subtitulos/*-short-v1.srt` · manifiestos `…/publicacion/subida-v1.json` · MP4 borradores en `…/exportado/*-short-v1.mp4` | **Aprobados el 2026-12-10** (ver tabla de arriba): no se modifican; subidos y programados en YouTube (23–25 dic) |

### Herramientas

| Para qué | Ruta | Gasta créditos |
|---|---|---|
| Cliente de ElevenLabs compartido (lee la clave de `herramientas/.env`) | `herramientas/elevenlabs.mjs` | No |
| Buscar voces | `herramientas/buscar-voces.mjs` | No |
| Muestras de voz | `herramientas/muestras-voz.mjs` | Sí |
| Narración de un guion, una escena por archivo, con tiempos por palabra (`--forzar 5,7` regenera escenas; `--solo 1` narra solo esas, para probar pronunciación) | `herramientas/narrar.mjs` | Sí |
| Música: muestras cortas o pista completa desde un plan por tramos; no pisa archivos; informa los créditos que gastó. La muestra es instrumental garantizada; en un plan, desde el 2026-12-08 solo se manda el nombre de cada sección (el resto del texto se tomaba como letra) y se suman estilos negativos de voz | `herramientas/musica.mjs` | Sí (≈ 12,5 créditos por segundo) |
| Exportar varios fotogramas en JPEG empaquetando una sola vez | `herramientas/revision/fotogramas.mjs` | No |
| Hoja de contacto con esos fotogramas (ancho y alto de cada cuadro opcionales: `… <salida.jpg> 6 270 480` para Shorts verticales) | `herramientas/revision/hoja.ps1` | No |
| Nivel de audio de un WAV (RMS total, o cada N segundos) | `herramientas/revision/rms.mjs`, `herramientas/revision/perfil.mjs` | No |
| Subtítulos (.srt) de cualquier Short vertical, leídos de su código (`armarTiempos` o `armarTramos`); reemplaza a `subtitulos-shorts-001-v2.mjs`. Desde el 2026-12-07 corta mejor: no deja sola la última palabra de una frase ("tú."), prefiere cortar en una coma y no termina un renglón en "de", "y", "mil"… (los .srt ya subidos de 001 y 004–007 no se regeneraron) | `herramientas/subtitulos-shorts.mjs` | No |
| Subida de Shorts aprobados a TikTok (Content Posting API v2, `video.upload` → Borradores/Inbox; nunca publica solo; imprime el texto listo para pegar; guía en `herramientas/subir-tiktok.md`) | `herramientas/subir-tiktok.mjs` | No |

Los comandos exactos están en la tabla "Comandos" de `CLAUDE.md`.

### Repositorio

- GitHub, **privado**: https://github.com/Fedecardetti/CANAL-ANIMADO (remoto `origin`).
- Ramas: `produccion` (todo el trabajo; se trabaja aquí) y `main` (solo el commit inicial).
- Para trabajar en otra terminal o computadora:
  1. `git clone -b produccion https://github.com/Fedecardetti/CANAL-ANIMADO.git canal-animado`
  2. `npm install` en la raíz y también en `herramientas/`.
  3. La clave de ElevenLabs no viaja con el repositorio: crear `herramientas/.env` con
     `cd herramientas; npx -y @elevenlabs/cli@latest onboard init` (lo corre el usuario).
  4. Leer `AGENTS.md`, `CLAUDE.md` y este archivo.
- No van a GitHub (están en `.gitignore`): los `.env`, `node_modules` y los videos exportados.

### Créditos de ElevenLabs (plan Starter, 40.000 por mes, se renueva el 2027-01-03)

Usados: **21.385 de 40.000** (consultado a la cuenta el 2026-12-09, después de narrar el 012; quedan **18.615**).
Antes: 19.060 el 2026-12-08 (después de narrar los Shorts 009–011), 18.342 el 2026-12-08 (después de la música única de los Shorts), 17.592 el 2026-12-08 (después de la música v2 del 008), 17.042 el 2026-12-07 y 16.284 el 2026-12-05. Desglose conocido: muestras de voz 424 · narración 001 v1 ≈ 2.530 · dos muestras
de música 750 · música completa del 001 6.089 · narración 002 v1 (otro asistente) · narración 003 v1
(7.158 caracteres) · narración de los Shorts 004–007 (1.598 caracteres en total) · narración del Short 008 · música v1 del Short 008 (550) · música v2 del Short 008 (550) · música única de los Shorts (750) · narración de los Shorts 009–011 (718) · narración 012 v1 (5.814 caracteres, 2.325 créditos).

## Ideas y pendientes que NO están implementados

- **Análisis del canal y del nicho (2026-12-08)** en `canal/analisis-canal-2026-12-08.md`. La corrección más importante:
  publicar el largo 001 (la pestaña Videos está vacía; falta verificar el teléfono para la portada). En el nicho rinden
  los temas reales con consecuencia para quien mira (tu cuerpo, algo que te puede pasar, una noticia, un superlativo);
  los "¿qué pasaría si…?" sueltos rinden poco. Ideas para el próximo largo, en orden: **1. ¿Por qué hace frío si en
  enero estamos más cerca del Sol?** (perihelio el 2 de enero; recomendada), 2. ¿Y si tuvieras una cucharada de
  estrella de neutrones?, 3. ¿Por qué nadie puede predecir un terremoto?, 4. ¿Qué le hace el café a tu cerebro?
  Falta que el usuario elija.
- **Idea de Short salida del primer comentario del canal** (2026-12-08, en el Short 005 del túnel: si la velocidad podía
  seguir subiendo "hasta tener el efecto de un acelerador de partículas"): **"¿Y si viajaras casi a la velocidad de la
  luz?"**. Con un empujón constante nunca llegarías al 100 % (los protones del CERN llegan al 99,9999991 %), y cerca de la
  luz los átomos sueltos del espacio serían radiación (Edelstein, 2012). No se le prometió el video. La respuesta
  aprobada por el usuario (≈ 60 palabras) la publica él: gravedad hacia el centro "como un columpio", empujón constante
  sin llegar a la luz, "lo que lastima es frenar de golpe". Ojo: el Short 005 dice "unos 8 km/s" en el centro; con la
  densidad real de la Tierra el máximo se acerca a 10 km/s (cuenta propia; Klotz dice "más de 8 km/s").
- **Portada** `Ep001-Portada-v1`: no existe la composición.
- **Título final, descripción y capítulos.** En el guion hay un borrador de descripción y títulos
  posibles; faltan la versión final con las fuentes y los capítulos con tiempos del video exportado.
- **Efectos de sonido** (skill `sound-effects`; gastan créditos). No se propusieron todavía.
- **Subtítulos**: un SRT armado con los `escena-NN.json` (tiempos por palabra) o con `remotion-captions`.
- **Shorts**: hay tres ideas en el guion (escenas 3–4, 11–12 y 15–16); nada armado.
- **Música en las escenas sueltas**: hoy solo suena en `Ep001-Video-v1`.
- ~~Decisiones del canal todavía abiertas: nombre del canal y frecuencia de publicación~~ → decididas el
  2026-12-05: **Curiosolote**, y el canal no promete frecuencia; lema "Tú preguntas, Ajo investiga" (ver "Decisiones").
- **Ideas para próximos videos** (análisis de tendencias del 2026-12-05; la 1 se eligió para el 002):
  1. **El Niño 2026–27** → **elegida para el 002** (guion v1 en borrador). Señales: AsapSCIENCE
     "Nobody has EVER seen an El Niño like this" 10,5× su mediana; CdeCiencia "El SuperNiño de 2026"
     2,2×. NOAA (12-nov) da ≈ 60 % de que sea el más fuerte desde 1950; ENFEN (Perú) lo mantiene
     "extraordinario" hasta febrero de 2027. Publicar en diciembre o enero. Verificar cifras en NOAA CPC y ENFEN.
  2. **Eclipse anular ("anillo de fuego") del 6 de febrero de 2027**, visible en Chile, Argentina,
     Uruguay y Brasil: por qué la Luna a veces no tapa todo el Sol y cómo mirarlo sin dañarse la vista.
     Usa `Sol`, `Luna`, `Tierra` y `MapaPlano`. Publicar a fines de enero.
  3. **"En enero la Tierra está más cerca del Sol… ¿y por qué hace frío en el norte?"** (perihelio:
     3 de enero de 2027, 02:33 UTC; Navidad con verano en el sur y con invierno en el norte). Mejor como
     Short antes del 2 de enero, o como video largo para el año que viene.
  4. Sin fecha: "¿Qué le hace X a tu cuerpo?" (el tipo de video que más rinde en el nicho: CuriosaMente
     "bebidas energéticas" 5,6×, TED-Ed "comida con moho" 8×). Hace falta ilustrar el cuerpo humano desde cero.
- **Segunda ronda de ideas** (2026-12-05, después de que el usuario pidió "algo más interesante" que
  El Niño; mismos datos de tendencias). Cifras de las ideas sacadas de búsquedas rápidas: volver a
  verificarlas en la fuente al escribir el guion.
  1. **Voyager 1: lo más lejos que llegó algo hecho por humanos** → **elegida para el 003** (guion v1 aprobado el 2026-12-05). Gancho: "Hay algo que
     construimos nosotros tan lejos que un mensaje tarda un día entero en llegar." El 18 de noviembre
     de 2026 llegó a un día luz de la Tierra (≈ 25.900 millones de km, NASA). Lanzada en 1977, con una
     computadora de unos 69 KB, transmite a 160 bits por segundo y pierde unos 4 W de energía por año;
     en abril de 2026 la NASA apagó otro instrumento y le quedan dos. Próximo gancho de fecha: el
     4 de febrero de 2027 queda a un día luz del Sol (EarthSky); en septiembre de 2027 cumple 50 años.
     Señales: Short de QuantumFracture sobre el día luz 3,1×; espacio rinde (Astrum "Hubble" 4,9×,
     Kurzgesagt "asteroide" 2,3×). Se dibuja con fondos oscuros y estrellas, como la paleta del canal.
  2. **"¿Por qué Ajo puede regenerar su cuerpo y tú no?"** El ajolote regenera patas, médula y
     partes del corazón y del cerebro. Su genoma es diez veces más grande que el humano (Nature,
     2018). En 2025 se publicaron estudios sobre cómo la pata "recuerda" qué parte le falta. En
     Xochimilco pasaron de unos 6.000 por km² (1998) a 36 (2014). Sin fecha: refuerza la marca porque
     el protagonista es de la especie de Ajo. Sigue el patrón "qué pasa en tu cuerpo".
  3. **"¿Por qué todavía nadie puede predecir un terremoto?"** El USGS dice que nadie predijo nunca
     un gran terremoto; lo que existe son probabilidades y alertas de segundos. Muy cercano para
     México, Chile, Perú y Ecuador. Señal: "Los 16 terremotos más destructivos" 6,5×. Para que sea
     apto para anunciantes: ciencia de placas y ondas, sin víctimas ni destrucción.
  4. **"¿Qué le hace el café a tu cerebro?"** Patrón "¿Qué le hace X a tu cuerpo?" (5,6×, 8× y
     2,3× en el nicho). Hay que dibujar el cuerpo humano desde cero.
  - Método: feed RSS público (últimos 15 videos) de 17 canales; solo videos de 7 días o más; Shorts
    aparte; cada video contra la mediana de su canal (skill `yt-viral`). Canales en español:
    CuriosaMente, QuantumFracture, CdeCiencia, Date un Vlog, La Hiperactina, El Robot de Platón,
    Astrum Español, Doctor Fisión, CienciaDeSofa, En Pocas Palabras – Kurzgesagt, Pero eso es otra
    Historia. En inglés: Kurzgesagt, Veritasium, AsapSCIENCE, MinuteEarth, MinutePhysics, TED-Ed.
- **Shorts "¿Qué pasaría si…?" de 30 s** (pedidos por el usuario el 2026-12-05; **eligió la 1, la 2,
  la 6 y la 8**, que ya tienen guion como 004, 005, 006 y 007; las demás quedan para más adelante). Son Shorts originales, no recortes de un video largo: cada uno necesita su propio guion
  (CLAUDE.md lo exige para no caer en "contenido repetitivo"). Forma: pregunta en pantalla con Ajo
  reaccionando (0–2 s), respuesta en dos o tres pasos con un número cada uno (2–22 s) y un remate que
  vuelve al principio para que el loop funcione (22–30 s). Unas 70 palabras, ≈ 450 caracteres de
  narración (≈ 180 créditos cada uno). Las cifras se vuelven a verificar al escribir cada guion.
  1. **¿Y si el Sol se apagara ahora?** Durante 8 minutos y 20 segundos no notarías nada: la luz y la
     gravedad tardan eso en llegar. Después, la Tierra sale derecho, como una piedra que suelta una
     honda. Usa `Sol`, `Tierra`, `Reloj`. Fuentes: NASA (8 min 20 s) · LIGO, 2017 (la gravedad viaja a la
     velocidad de la luz).
  2. **¿Y si cayeras por un túnel que atraviesa la Tierra?** Llegarías al otro lado en unos 38 minutos y
     volverías a caer: irías y vendrías para siempre (sin aire en el túnel). Usa `Tierra`, `Reloj`.
     Fuente: Klotz, American Journal of Physics, 2015 (https://arxiv.org/abs/1308.1342).
  3. **¿Y si la Luna desapareciera?** Mareas mucho más chicas (quedarían solo las del Sol, menos de la
     mitad) y noches mucho más oscuras. Remate: ya se está yendo, 3,8 cm por año. Usa `Luna` (con
     caras), `Tierra`. Fuentes: NOAA (mareas), NASA (3,8 cm por año).
  4. **¿Y si llamaras a alguien a Marte?** Tu "hola" tardaría entre 3 y 22 minutos, según dónde estén
     los planetas. Remate: a la Voyager 1, un día entero → lleva al video 003. Usa `Tierra`, `Planeta`,
     `Voyager`. Fuente: NASA.
  5. **¿Y si saltaras en la Luna?** La gravedad es un sexto de la de la Tierra: subirías unas seis veces
     más alto y tardarías mucho más en bajar. Remate: con el traje puesto, los astronautas casi no
     saltaban (verificar el peso del traje). Usa `Luna`, `Ajo`.
  6. **¿Y si tocaras una nube?** Solo te mojarías: es niebla. Pero una nube chica de 1 km³ tiene unas
     500 toneladas de agua, repartida en gotitas diminutas. Hay que dibujar la nube. Fuente: USGS
     (https://www.usgs.gov/water-science-school/science/how-much-does-a-cloud-weigh).
  7. **¿Y si la Tierra girara el doble de rápido?** Días de 12 horas y pesarías alrededor de 1 % menos en
     el ecuador (cálculo con datos de la NASA). Es la continuación al revés del 001 y lleva a ese video.
     Usa `Tierra`, `Reloj`, `Balanza`.
  8. **¿Y si pudieras regenerarte como Ajo?** El ajolote regenera patas, médula y partes del corazón;
     tú solo el hígado (y en parte). Refuerza la marca. Hay que dibujar el proceso.
  - Recomendados para empezar: 1, 2 y 4. Usan piezas que ya existen y el 4 empuja al 003.
- **Temas del plan de 12 semanas** (2026-12-07, a elegir por el usuario; detalle en `canal/plan-publicacion-v1.md`):
  008 "¿Por qué hace frío si en enero estamos más cerca del Sol?" (estaciones y perihelio del 3 de enero),
  009 "¿Qué pasaría si la Luna desapareciera?", 010 "¿Por qué Ajo puede regenerar su cuerpo y tú no?",
  011 terremotos, 012 eclipse anular del 6 de febrero, 014 "¿Qué le pasa a tu cerebro cuando te enamoras?"
  (San Valentín; exige dibujar el cuerpo humano). Candidatos según los datos: agujero negro, café, dormir,
  "¿Por qué cada año se pasa más rápido?". Shorts originales nuevos: ideas 4, 5 y 7 de la lista de arriba.

## Problemas conocidos

- **Música con "voz" (2026-12-07).** El usuario escuchó en la música del Short 008 v1 algo "como una persona que
  habla". Causa: en el modo `plan` de `herramientas/musica.mjs`, el `text` de cada sección es la **letra** (cada renglón
  se canta o se dice) y la API no deja forzar instrumental con un plan; los planes tenían descripciones en inglés en ese
  campo. Arreglado en la herramienta (solo manda "[Sección]" y suma estilos negativos de voz; el modo `muestra` sí es
  instrumental garantizado). **La música del 001 (`public/001-si-la-tierra-dejara-de-girar/musica/musica-v1.mp3`) se
  generó igual**: la usan el video 001 v1, sus Shorts y los Shorts 004–007, todos aprobados y subidos como Privados. Falta
  que el usuario la escuche y decida. El 008 v1 queda aprobado; su música se reemplazó en la v2 (aprobada y subida como Privado, 2026-12-08).
- **Esta bitácora no registra parte del trabajo del 001.** Al 2026-12-05 hay carpetas y archivos sin
  commit que este archivo no menciona: `episodios/001-…/portada/`, `publicacion/`,
  `revision-publicacion-v1/`, `subtitulos/`, `public/001-…/efectos/`, `shorts-v1/`, `subtitulos-v1/`,
  `src/episodios/001-…/v1/Portada.tsx`, `Short.tsx`, `Efectos.tsx` y dos herramientas nuevas. Quien los
  hizo debería anotar aquí su estado.
- **El 002 El Niño se narró y se empezó a animar sin que quedara anotado.** El 2026-12-05, entre
  las 11:01 y las 11:20, otro asistente generó `public/002-el-nino/voz-v1/` (17 escenas, **créditos
  gastados**) y `episodios/002-el-nino/narracion/002-el-nino-narracion-v1.mp3`. También hizo
  `herramientas/preparar-002.mjs`, `public/002-el-nino/sincronia-v1.json`, el código en
  `src/episodios/002-el-nino/v1/` y fotogramas en `episodios/002-el-nino/revision-v1/`. A esa hora
  había procesos de Codex abiertos, así que probablemente fue Codex. El guion nunca se aprobó (la
  regla es narrar solo guiones aprobados). La sesión de Claude Code que escribió el guion no
  generó audio.

  **Aclaración del hilo de Codex (2026-12-05):** aquí el usuario indicó
  `C:\Users\pablo\Downloads\002-el-nino-guion-v1.md ahora realiza este video` y,
  ante la consulta concreta sobre créditos, respondió **«Solo voz; reutilizar música
  del canal»**. La producción y el gasto de voz sí estaban autorizados en este hilo;
  eso no marca el guion ni el video como aprobados para publicación. La animación
  ya está completa, con pruebas registradas en `episodios/002-el-nino/recursos.md`.

- **Los últimos 6 s de la pantalla final quedan en silencio**: la pista generada termina con su
  propio fundido a los 8:01 y el video dura 8:07. Arreglarlo requiere regenerar o extender la
  música (gasta créditos) o acortar la pantalla final.
- **Duraciones duplicadas**: la duración de cada escena está escrita en `src/Root.tsx`
  (composiciones sueltas) y en `ESCENAS_001_V1` de `v1/Video.tsx`. Si cambia una, cambiar la otra.
- **Los MP4 no están en git ni en GitHub** (pesan mucho). El del 001 v1 solo existe en la
  computadora donde se exportó; en otra máquina hay que volver a exportarlo
  (`npx remotion render Ep001-Video-v1 …`) o copiarlo aparte.
- **En GitHub la rama por defecto es `main`, que solo tiene el commit inicial.** Todo el trabajo
  está en `produccion`: clonar con `-b produccion` o cambiar la rama por defecto en
  Settings → General → Default branch.
- El ffmpeg que trae Remotion es mínimo: no tiene filtros de video `scale`, `tile` ni `xstack`, ni el
  filtro de audio `volumedetect`, ni salida `s16le`. Por eso las hojas de contacto se arman con
  PowerShell (System.Drawing) y los niveles de audio se miden pasando a WAV y leyéndolo con Node.
- Los scripts de Python de las skills `yt-*` están hechos para inglés: sus puntajes en español
  son orientativos.
- Las "Notas" del guion v1 dicen que el personaje no tenía diseño ni nombre. Ya no es así (es Ajo),
  pero el guion está aprobado y es de solo lectura: se deja como está.
- Claude no puede escuchar audio: la música se eligió y se juzga de oído por el usuario. Lo que sí
  se verificó son los niveles medidos (ver Pruebas).

## Pruebas realizadas

| Qué | Resultado |
|---|---|
| `npm run lint` (ESLint + TypeScript), después del último cambio de código | Sin errores |
| `npx remotion compositions` | `Ep001-Video-v1`: 30 fps, 1920×1080, 14.613 fotogramas (487,1 s) |
| Fotogramas de muestra de las 18 escenas y la pantalla final, revisados en hojas de contacto | Se corrigieron: textos cortados o superpuestos (escenas 4, 5, 6, 11, 14, 17, 18), contador ilegible sobre la calle (5), costa de la ola (8), ficha que tapaba la Tierra (9), órbita contra el título (10), marea corrida de la Tierra (15), líneas fuera de la concha (16). Revisados de nuevo después de corregir |
| Video completo en fotogramas sueltos (300, 1712, 7605, 14100) | Las escenas y los fundidos se arman bien |
| Audio de prueba del video completo (WAV de los fotogramas 0–899 y 13800–14612), medido cada 0,5–1 s | Voz ≈ −17 dBFS, música bajo la voz ≈ −30 dBFS; silencio entre 9,5 s y 10,5 s (corte en "¡DE GOLPE!"); la música vuelve con la escena 2; pantalla final con música a ≈ −22/−28 dBFS hasta el fundido de la pista a los 8:01 |
| Niveles de las muestras de música | A −15,8 dBFS · B −19,8 dBFS; se mezclaron bajo la voz de la escena 3 al mismo nivel para compararlas |
| Narración v1 | Cada escena dice exactamente el texto del guion; ritmo entre 139 y 170 palabras por minuto; sin cortes |
| Clave de ElevenLabs | Verificada con `onboard check` |
| MP4 exportado (`ffprobe` + audio medido cada 15 s + un fotograma) | 1920×1080, 30 fps, 14.613 fotogramas, 487,1 s; audio AAC estéreo presente en todo el video (≈ −18 dBFS) y fundido al final; el fotograma de los 200 s muestra la escena 9 como corresponde |
| **No probado todavía** | Que el usuario lo vea completo y lo apruebe |

## Decisiones

### Tomadas o aprobadas por el usuario

| Fecha | Decisión | Motivo |
|---|---|---|
| 2026-12-03 | Temática: curiosidades y ciencia explicadas, para público general (no infantil) | Elección del usuario para el canal |
| 2026-12-03 | Videos largos de 6–10 min (mejor 8 o más) + Shorts derivados | Desde 8 minutos YouTube permite anuncios a mitad del video (anotado en `CLAUDE.md`) |
| 2026-12-03 | Narración con voz sintética, en español neutro latinoamericano y tuteando | Producción 100 % desde la computadora; un español neutro llega a todo el público hispanohablante |
| 2026-12-03 | Estilo visual: ilustración plana + personaje recurrente + infografía animada | Elección del usuario entre las opciones propuestas |
| 2026-12-03 | ElevenLabs para voz, música y efectos, plan Starter (contratado por el usuario) | Permite uso comercial, que es obligatorio en un canal monetizado |
| 2026-12-03 | Video 001: "¿Qué pasaría si la Tierra dejara de girar?" | Elección del usuario |
| 2026-12-03 | Voz del canal: **Santiago** (`w7IU2bIH6xHcyfkUUWi3`), `eleven_v4`, estabilidad 0.7, similitud 0.5 | Elegida por el usuario después de escuchar cuatro muestras |
| 2026-12-03 | Guion v1 y narración v1 del 001 aprobados | Revisados por el usuario |
| 2026-12-03 | Personaje: **Ajo**, ajolote científico con lupa; Ajo v1 aprobado | Elegido entre tres propuestas (Nico, Ajo, Bit) |
| 2026-12-03 | Paleta del canal aprobada (Noche, Índigo, Ámbar, Turquesa, Coral, Violeta, Crema) | Toma los colores de la prueba 000; el usuario la aprobó junto con la elección de Ajo |
| 2026-12-03 | Música del 001: estilo A, "electrónica curiosa" | El usuario pidió música "atrapante, no tan invasiva" y eligió entre dos muestras |
| 2026-12-05 | Video 002: El Niño 2026–27 (slug `002-el-nino`) | Elegido por el usuario entre cuatro ideas del análisis de tendencias; era la recomendada |
| 2026-12-05 | El Niño queda en pausa: el usuario pidió cambiar de tema por "algo más interesante" | Se propuso una segunda ronda de ideas |
| 2026-12-05 | Próximo video: Voyager 1 a un día luz (slug `003-voyager-1`) | Elegido por el usuario entre las cuatro ideas de la segunda ronda; era la recomendada. Número 003 porque el 002 ya está ocupado por El Niño en `Root.tsx` |
| 2026-12-05 | Guion 003 v1 aprobado | Revisado por el usuario |
| 2026-12-05 | Narración 003 v1 aprobada | Escuchada por el usuario |
| 2026-12-05 | Shorts originales "¿Qué pasaría si…?" de 30 s: ideas 1 (Sol), 2 (túnel), 6 (nube) y 8 (ajolote) | Elegidas por el usuario entre ocho ideas |
| 2026-12-05 | Guiones v1 de los Shorts 004, 005, 006 y 007 aprobados | Revisados por el usuario ("apruebo los 4") |
| 2026-12-05 | Narración v1 de los Shorts 004–007 aprobada; animarlos "entretenidos y con un fondo correspondiente a lo que se habla" | Escuchada por el usuario ("apruebo las 4 genera las animaciones…") |
| 2026-12-05 | Nombre del canal: **Curiosolote**, identificador **@Curiosolote** | Elegido por el usuario entre Ajolote Sapiens (la recomendada), Curiosolote y La Lupa de Ajo. "Ajolab" y "El Ajolote Curioso" ya existían en YouTube; "Ciencia con Ajo" se confundía con canales de cocina |
| 2026-12-05 | La descripción del canal promete "Cada semana, una pregunta nueva" (vale un video largo o un Short) | Elegida por el usuario; los créditos de ElevenLabs alcanzan para unos 4 videos largos con música por mes |
| 2026-12-05 | Identidad del canal v1 aprobada, con la foto de perfil B (fondo turquesa) | Revisada por el usuario en la lámina de vista previa ("turquesa y apruebo todo"); la B se distingue en los temas claro y oscuro de YouTube y a 24 px |
| 2026-12-05 | Se saca la promesa "Cada semana, una pregunta nueva" (reemplaza la decisión de arriba); lema nuevo: **"Tú preguntas, Ajo investiga"** | Al usuario no le gustó prometer un video por semana; eligió el lema entre cuatro opciones (era el recomendado). Invita a dejar preguntas en los comentarios |
| 2026-12-07 | **Video 001 v1 y sus tres Shorts aprobados**; se suben como Privados con `subir.mjs` y se agrega a sus descripciones el cierre del canal ("Tú preguntas, Ajo investiga…" + suscripción) y `#Curiosolote` | El usuario pidió empezar a subir; eligió "001: video y 3 Shorts" y "Sí, agregarlo" |
| 2026-12-08 | **Una sola música instrumental para todos los Shorts** (desde el 009), generada en modo `muestra`; y en el Short de Saturno, la lluvia de diamantes **como hipótesis** | Pedido del usuario al revisar los guiones 009–011 ("quiero que generes una sola instrumental y usarla para todos los shorts, y en el de saturno agregar la lluvia de diamantes como hipotesis"). Los Shorts ya aprobados no cambian |
| 2026-12-08 | Próximo video largo: idea 1 del análisis, "¿Por qué hace frío si en enero estamos más cerca del Sol?" (012), y rehacer El Niño (002 v2) | Pedido del usuario ("rehace el tema del niño y despues escribe el tema 1"); el usuario vive en Argentina: los guiones miran desde los dos hemisferios, en español neutro |
| 2026-12-09 | Guiones 002 v2 y 012 v1 aprobados | Revisados por el usuario ("aprobados ambos") |
| 2026-12-09 | El 012 queda en ≈ 7:26, por debajo de 8 minutos: no se suman escenas (Marte, Sol de medianoche) ni pausas largas | Decisión del usuario ("Dejarlo en 7:26"); el canal todavía no cobra anuncios |
| 2026-12-09 | Narración 012 v1 aprobada; se empieza la animación | Escuchada por el usuario ("Sí, la apruebo") |
| 2026-12-09 | Video 012 v1 aprobado (7:24, música del 001) | Revisado por el usuario ("Sí, lo apruebo") |
| 2026-12-09 | El 012 se publica el viernes 11-dic a las 17:00 (hora de Argentina), programado desde la subida | Fecha pedida por el usuario; la hora es la del plan de publicación (17:00 en Argentina, 14:00 en México) |
| 2026-12-09 | Título y portada 012 v1 aprobados: "2 de enero: más cerca del Sol… ¿y hace frío?" + "¿DISTANCIA? NO" | Revisados por el usuario ("Sí, apruebo") |
| 2026-12-09 | El 012 reutiliza la música del 001 ("electrónica curiosa") en lugar de generar una nueva | Decisión del usuario ("Reutilizar una"); una nueva costaba ≈ 5.550 créditos de los 18.615 que quedan |

### Técnicas (tomadas durante el trabajo, sin objeción del usuario)

| Fecha | Decisión | Motivo |
|---|---|---|
| 2026-12-03 | Remotion 4 (React/TypeScript) con vista previa en Remotion Studio | Todo se produce desde la computadora y se puede editar como código |
| 2026-12-03 | Entregables en `episodios/<NNN-slug>/` y código en `src/episodios/<NNN-slug>/v<N>/`; sufijo `-v<N>`; lo aprobado no se modifica | Poder volver a exportar exactamente lo aprobado |
| 2026-12-03 | Exportar no pisa archivos (`setOverwriteOutput(false)`); `--overwrite` solo para borradores | Proteger los videos aprobados |
| 2026-12-03 | Los MP4 no van a git | Son pesados; se respaldan aparte |
| 2026-12-03 | El episodio `000` queda reservado para pruebas | Separar pruebas técnicas de videos reales |
| 2026-12-03 | La clave de ElevenLabs va en `herramientas/.env` y las herramientas de audio viven en `herramientas/` | Remotion pasa las variables del `.env` de la raíz a la página de vista previa y al paquete exportado |
| 2026-12-03 | El perfil de voz vive en `canal/voz.md` y no en la carpeta global que piden las skills `yt-*` | Que quede dentro del proyecto |
| 2026-12-03 | Guiones con un bloque por escena y narración escrita como se pronuncia (números en palabras) | La voz sintética lee mejor los números escritos en palabras |
| 2026-12-03 | No se usan los efectos de `remotion.media` | Licencia poco clara; varios son sonidos de memes o programas de terceros |
| 2026-12-03 | Para llegar a 8 minutos se usan pausas entre escenas y la pantalla final, no texto de relleno | YouTube no monetiza contenido de relleno o repetitivo |
| 2026-12-03 | Tipografías **Fredoka** (títulos y cifras) y **Nunito** (textos), de Google Fonts, licencia OFL | Licencia OFL: permiten uso comercial |
| 2026-12-03 | Cada escena es una composición propia con su voz; el video completo las une con fundidos de 12 fotogramas; cada escena dura su narración + 12 fotogramas antes + una pausa al final | Revisar y ajustar cada escena sola; la duración la marca la narración aprobada |
| 2026-12-03 | Las animaciones se sincronizan con los tiempos por palabra de `escena-NN.json` | Que cada imagen aparezca cuando la voz la nombra |
| 2026-12-03 | Recursos externos que aparecen después del guion aprobado se anotan en `episodios/<NNN-slug>/recursos.md` | El guion aprobado es de solo lectura |
| 2026-12-03 | Música: una pista completa generada por tramos (no un loop), nivelada por tramo, unos 13 dB debajo de la voz, +5 dB en las pausas, corte en seco en "¡DE GOLPE!" | "No tan invasiva" y sin repetición; el corte refuerza el frenazo |
| 2026-12-05 | Cada Short original (no recortado de un video largo) lleva su propio número de episodio: 004–007. Guion `<NNN-slug>-guion-v1.md`, composición `Ep<NNN>-Short-v1`, exportado `<NNN-slug>-short-v1.mp4` | Así `narrar.mjs` y la estructura de carpetas funcionan igual que con los videos largos. El número es interno |
| 2026-12-05 | Shorts 004–007: duración = narración + 6 fotogramas antes, 8 entre escenas y 18 al final; zona segura vertical (nada importante abajo de 1.500 ni a la derecha de 950); el último cuadro repite el primero | El loop de los Shorts y los botones de YouTube |
| 2026-12-08 | Loop de los Shorts 009–011: lo que oscila usa `faseBucle` (vueltas enteras en todo el Short) y Ajo pasa a `RelojDelFinal` en un momento en que otra vista lo tapa; se comprueba midiendo que el primer y el último cuadro sean idénticos | Sus ciclos propios (respirar, parpadear, saludar) se repiten cada 2.400 fotogramas; así el salto no se ve y el loop no corta |
| 2026-12-08 | Lo que usan varios episodios y no es código va en `public/comun/` (como `src/comun/`): la música única de los Shorts está en `public/comun/musica/` | Así no depende de la carpeta de un episodio |
| 2026-12-05 | Música de los Shorts 004–007: tramos de la pista del 001 (generada con el plan Starter) | Música con licencia sin gastar créditos; si el usuario quiere una propia, se genera preguntando antes |

## Historial

### 2026-12-03
- Se creó el proyecto Remotion y una animación de prueba de 8 segundos (tres puertas y
  una llave), exportada como MP4.
- Se organizó el proyecto: la prueba pasó a `src/episodios/000-prueba-canal/v1/` y su
  video a `episodios/000-prueba-canal/exportado/` (antes estaba en `out/`). La composición
  `PruebaCanal` pasó a llamarse `Ep000-Video-v1`.
- Se crearon `CLAUDE.md` (instrucciones y comandos), `ESTADO.md` (esta bitácora) y
  `plantillas/guion.md`.
- Se definió la identidad del canal (temática, narración, formato y estilo) y se agregó
  a `CLAUDE.md`. La plantilla de guion ahora incluye una tabla de fuentes de los datos.
- Se instaló la skill `video-editor` del repositorio `nelsonelagunar/obs-ai-workflow`
  (versión del commit `20733d3`) en `.agents/skills/video-editor/`, enlazada desde
  `.claude/skills/`. Está pensada para editar grabaciones de pantalla + cámara hechas con
  OBS, no para animación; su script `edit.py` todavía es un esqueleto que no edita nada.
  No se agregó a `skills-lock.json` (se instaló a mano), así que `npx skills update` no la actualiza.
- Se instalaron, después de revisar todo su contenido:
  - Las 11 skills `yt-*` de `Jakeschincariol/youtube-agent-skill` (commit `a2feb21`):
    guion, título y portada, SEO, capítulos, Shorts, competencia, plan, retención,
    comentarios, auditoría y edición. Sus scripts de Python solo leen archivos e imprimen;
    están pensados para inglés, así que sus puntajes en español son orientativos.
  - 5 skills oficiales de ElevenLabs (`elevenlabs/skills`, commit `6be8ff2`), porque
    faltaba cómo producir la voz: `text-to-speech`, `music`, `sound-effects`, `onboarding`
    y `setup-api-key`. No se instalaron las de agentes telefónicos, doblaje, etc.
  - Todas a mano en `.agents/skills/`, enlazadas desde `.claude/skills/`.
- Se creó `canal/voz.md` (perfil del narrador) y se agregó a `CLAUDE.md` qué skill se usa en
  cada paso y cómo adaptarlas al canal.
- Se decidió narrador en español neutro y el tema del 001; el usuario contrató ElevenLabs Starter.
- Se escribió el guion v1 del 001 (18 escenas, 1.160 palabras, ~7:44 de narración; con pausas,
  algo más de 8 minutos), con todos los datos verificados y sus fuentes. Gancho elegido entre
  cinco con `hookscore.py` (puntuado sobre traducción al inglés, porque el script no entiende español).
- Se creó `herramientas/` para los programas de audio. El inicio de sesión en ElevenLabs
  (`onboard init`) fue bloqueado por los permisos de Claude Code; lo corrió el usuario.
- La plantilla de guion pasó a un bloque por escena.
- El usuario conectó ElevenLabs (clave en `herramientas/.env`, verificada con `onboard check`).
- Se instaló `@elevenlabs/elevenlabs-js` 2.81.0 en `herramientas/` (no en el proyecto de Remotion)
  y se crearon `elevenlabs.mjs` (cliente), `buscar-voces.mjs` (busca sin gastar créditos) y
  `muestras-voz.mjs` (genera muestras; gasta créditos).
- Se generaron las 4 muestras de voz (`canal/pruebas-de-voz/`; 424 créditos). Ritmo medido:
  entre 147 (Ninoska) y 161 (Mateo) palabras por minuto.
- El usuario eligió la voz Santiago y aprobó el guion v1 (marcado como aprobado y de solo lectura).
- Se creó `herramientas/narrar.mjs` y se generó la narración v1: 18 escenas, 6.324 caracteres,
  7:30. Créditos usados hasta ahí: 2.954.
- El usuario aprobó la narración v1 (archivos marcados como solo lectura).
- Commit `3ba0af0` en la rama nueva `produccion` ("Aprobado: 001 guion v1 y narración v1").
  `main` quedó en el commit inicial.
- Se dibujaron tres propuestas de personaje (Nico, Ajo, Bit) como componentes SVG editables
  de Remotion, con la paleta tomada de la prueba 000. Lámina exportada en `canal/personaje/`.
- El usuario eligió a Ajo como personaje y aprobó la paleta.
- Ajo quedó como componente compartido en `src/comun/ajo/Ajo.tsx` (paleta en `src/comun/paleta.ts`):
  6 expresiones (feliz, sorprendido, pensativo, asustado, guiño, dudoso) y 6 poses (reposo, lupa,
  saludo, brazos arriba, hombros, taza), combinables y editables desde Studio. Respira, parpadea y
  mueve branquias y cola solo (se puede apagar con `animado`); `voltear` lo hace mirar al otro lado.
- El usuario aprobó a Ajo v1 (hoja y demostración). Commit `bfa78b7` ("Aprobado: personaje Ajo v1
  y paleta del canal").
- Se animó el 001 v1 completo: 18 escenas + pantalla final de 20 s, 8:07 en total. Cada momento
  está sincronizado con la palabra que lo nombra. Ajo aparece en las escenas 1, 2, 3, 4, 5, 6, 11,
  13, 14, 17, 18 y en la pantalla final. Se crearon las piezas compartidas de `src/comun/` y los
  objetos propios del 001. Se revisaron fotogramas de todas las escenas y se corrigió lo que fallaba.
- Al usuario le gustó la animación v1 y pidió música de fondo "atrapante, no tan invasiva".
- Se creó `herramientas/musica.mjs` y dos muestras de 30 s en `canal/pruebas-de-musica/` (A:
  electrónica curiosa, B: pizzicato curioso), cada una también mezclada bajo la voz de la escena 3.
  Costaron 750 créditos.
- El usuario eligió la A. Se generó la música completa del 001 (6.089 créditos) y se sumó al
  video completo en `v1/Musica.tsx`.
- El usuario preguntó dónde encontrar el video para subirlo: se exportó el MP4 a
  `episodios/001-si-la-tierra-dejara-de-girar/exportado/001-si-la-tierra-dejara-de-girar-v1.mp4`
  (84,1 MB) y se verificó (duración, resolución, audio y un fotograma).
- El usuario va a seguir el proyecto con Codex: se creó `AGENTS.md`, se reescribió esta bitácora
  separando lo implementado de lo pendiente y se pasaron las herramientas de revisión de
  fotogramas y de audio a `herramientas/revision/`.
- Commit `5c281e5` en `produccion` con todo el trabajo del 001 v1 (todavía borrador).
- El usuario creó el repositorio privado https://github.com/Fedecardetti/CANAL-ANIMADO y se
  subieron las ramas `produccion` y `main`.

### 2026-12-05
- El usuario pidió analizar tendencias e ideas para el próximo video. Se compararon 280 videos de
  17 canales del nicho y los eventos científicos de diciembre de 2026 a febrero de 2027. Las cuatro
  ideas están en "Ideas y pendientes" (recomendada: El Niño 2026–27).
- El usuario eligió El Niño para el 002. Se escribió el guion v1 con la skill `yt-script`: quince
  ganchos probados en tres rondas (el elegido sacó 72/100 sobre su traducción al inglés), datos
  verificados en NOAA, OMM, ENFEN, IDEAM, SMN de México, NASA, Copernicus y otras (tabla de fuentes
  en el guion). Se dejaron fuera tres datos que no se pudieron confirmar (iguanas marinas, mecanismo
  de los huracanes, cifras de daños). El récord "desde 1950" se le atribuye a la OMM porque el índice
  oficial de la NOAA todavía no lo muestra.
- El usuario pidió "cambiemos de temática… algo más interesante". El Niño quedó en pausa (no se
  borró nada) y se propusieron cuatro ideas nuevas con búsquedas rápidas: Voyager 1 a un día luz
  (recomendada), la regeneración del ajolote, por qué no se pueden predecir los terremotos y el café
  en el cerebro. Se encontró que el 002 ya estaba narrado y a medio animar por otro asistente
  (ver "Problemas conocidos").
- El usuario eligió la Voyager 1. Se escribió el guion v1 del 003 con la skill `yt-script`: diecinueve
  ganchos en cuatro rondas (el elegido sacó 70/100 sobre su traducción al inglés) y datos verificados
  en NASA, JPL, ESA y NIST. Al investigar apareció que la nave no manda datos desde el 14 de noviembre
  (solo la señal); el guion lo cuenta como "al momento de hacer este video" y trae instrucciones por si
  cambia. Se dejaron fuera cinco datos sin fuente firme (potencia de la señal que llega, tamaño y peso,
  New Horizons, por qué se llama "1").
- El usuario aprobó el guion v1 del 003 (marcado como aprobado y de solo lectura). Se comprobó, sin
  gastar créditos, que `narrar.mjs` lee bien sus 17 escenas (7.158 caracteres).
- Commit `7e94991` ("Aprobado: 003 guion v1"). Se agregó a `narrar.mjs` la opción `--solo` y se narró
  solo el gancho del 003 para probar cómo pronuncia Santiago "Voyager" (151 caracteres, ≈ 60 créditos).
- Al usuario le sonó bien y se narraron las otras 16 escenas (7.007 caracteres). Narración v1 completa:
  8:22, palabras alineadas en las 17 escenas, sin cortes ni pausas raras (la más larga, 0,64 s) y niveles
  parejos. Créditos de la cuenta: **15.644 de 40.000** usados al 2026-12-05 (incluye lo que gastó el otro
  asistente con El Niño); se renuevan el 2027-01-03.
- El usuario aprobó la narración v1 del 003 (MP3 y JSON marcados como solo lectura). Commit `66ba24b`.
- Se animó el 003 v1 completo (borrador, sin música): 17 escenas + pantalla final de 20 s, 8:57 en
  total, cada momento sincronizado con la palabra que lo nombra. Piezas nuevas compartidas: la sonda
  (`Voyager.tsx`), planetas (`Planeta.tsx`), auriculares y radio para Ajo. Las "fotos" de Ío y del
  punto azul pálido son dibujos propios (se aclara en pantalla), no las imágenes de la NASA. La escena 14
  lleva el cartel "al momento de hacer este video". Las composiciones del 003 se registran en
  `v1/Registro.tsx` (como hizo el otro asistente con el 002), así `Root.tsx` solo suma una línea.
  Se revisaron 48 fotogramas (hojas en `episodios/003-voyager-1/revision-v1/`) y se corrigieron textos
  encimados en las escenas 3, 4 y 10 y la cara de Ajo en el cierre. `npm run lint` pasa sin errores.
- El usuario va a revisar la animación. Pidió el título, la portada e ideas de Shorts "¿qué pasaría si…?"
  de 30 s. Con la skill `yt-package` se probaron diez títulos y se eligió "¿Podemos perder la Voyager 1?"
  (sirve aunque la NASA recupere los datos). La portada lleva una sola palabra, "¿HOLA?". Se comprobó que
  al 2026-12-05 la nave sigue sin mandar datos. Las ocho ideas de Shorts están en "Ideas y pendientes".
  Se agregó `.claude/launch.json` para abrir Remotion Studio desde el panel del navegador.
- El usuario eligió los Shorts 1, 2, 6 y 8. Se escribieron sus guiones v1 (004 a 007), en borrador, sin
  gastar créditos. Cada uno tiene ≈ 30 s en tres escenas y el remate empalma con el principio para el
  loop. Para cada uno se puntuaron de 5 a 11 ganchos con `hookscore.py`, sobre traducciones al inglés, y
  se presentan los dos mejores. Los títulos se revisaron con `title.py` (98/100 los cuatro) y cada
  guion tiene su texto para los primeros 2 s. Datos verificados en NASA, Smithsonian, LIGO (2017),
  Klotz (2015), USGS, NOAA, Universidad de Wisconsin-Madison, Live Science, Conservation International,
  NewYork-Presbyterian y EvoDevo (2019). En la idea 1, "se apagara" pasó a "desapareciera" para que
  lo de la gravedad sea cierto.
- El usuario aprobó los cuatro guiones ("apruebo los 4"). Se marcaron como aprobados, se protegieron
  como solo lectura (`attrib +R`) y se hizo el commit "Aprobado: 004–007 guiones v1".
- Se narraron los cuatro Shorts con `narrar.mjs` (1.598 caracteres; la cuenta lleva 16.284 de 40.000
  créditos del mes). Duraciones: 004 = 0:33, 005 = 0:29, 006 = 0:27, 007 = 0:29. El 004 quedó más
  largo porque la voz respeta las pausas de los "…". Niveles parejos entre escenas: −17,6 a
  −18,7 dBFS RMS, picos ≤ −2,4 dBFS. "Xochimilco" dura 0,84 s en la escena 3 del 007; la pronunciación
  la tiene que confirmar el usuario de oído. Narración en borrador hasta que la apruebe.
- El usuario aprobó las cuatro narraciones y pidió las animaciones, "entretenidas y con un fondo
  correspondiente a lo que se habla". Narraciones protegidas como solo lectura y commit
  "Aprobado: 004–007 narración v1".
- El usuario pidió centrarse en armar el canal de YouTube (nombre, descripción, foto, portada, hashtags).
  Se revisó en YouTube qué nombres estaban libres y el usuario eligió **Curiosolote** (@Curiosolote) y la
  promesa "Cada semana, una pregunta nueva". Se dibujaron en Remotion la foto de perfil (Ajo con lupa
  llenando el círculo, en dos fondos), el banner (nombre, Ajo, lema y promesa dentro de la zona segura;
  Tierra, Luna y Saturno a los costados; Sol y Voyager solo en televisor) y la marca de agua, con una lámina
  que muestra cada recorte y la foto a 98, 40 y 24 px en los temas claro y oscuro de YouTube. Se escribieron
  la descripción, el texto corto, las palabras clave, las reglas de hashtags, los valores de subida y la
  lista de configuración (`canal/youtube/canal-youtube-v1.md`). No se gastaron créditos. `npm run lint`
  pasa sin errores. Todo en borrador.
- El usuario eligió la foto de perfil turquesa y aprobó todo ("turquesa y apruebo todo"). Se marcó como
  aprobado y se protegieron como solo lectura (`attrib +R`) todos los archivos de `canal/youtube/`.
  Commit `4433b31` ("Aprobado: canal YouTube v1") solo con `canal/youtube/`, `src/canal/youtube-v1/` y
  `CLAUDE.md`; `src/Root.tsx` y esta bitácora quedaron afuera porque mezclan trabajo de otras sesiones.
- El usuario pidió configurar el canal en YouTube Studio desde su Chrome. Su cuenta personal solo tenía su
  canal propio; se empezó a crear ahí un canal nuevo, pero el usuario frenó antes de confirmar (no se creó
  nada) porque tenía una cuenta de Google dedicada. Con esa cuenta ya había creado "Curiosolote"
  (@Curiosolote) y subido la foto. Entró él con su contraseña y Claude cargó el resto (detalle en "Próxima
  tarea"). La página pública del canal muestra banner, foto, nombre, identificador y descripción.
- Al usuario no le gustó prometer un video por semana y eligió el lema "Tú preguntas, Ajo investiga". Se hizo
  la v2 (borrador) del banner y de los textos sin tocar la v1 aprobada; `npm run lint` pasa sin errores. Preguntó
  qué país de residencia poner y si conviene una VPN: el país real, sin VPN.
- El usuario aprobó la v2 y pidió cargarla ("Sí, apruebo y carga"). Se marcó como aprobada, Claude cargó en
  YouTube Studio el banner v2, la descripción del canal y la plantilla de descripción de subida, y se comprobó
  en la página pública y en la configuración guardada. `banner-v2.png` y `canal-youtube-v2.md` quedaron en
  solo lectura. A pedido del usuario se hizo un solo commit con todo el árbol de trabajo (`3428d7e`): la v2
  del canal y los borradores pendientes de 001 a 007, skills y herramientas. Quedaron afuera los dos WAV de
  revisión del 002 (`episodios/002-el-nino/revision-v1/mezcla-final*.wav`, 45 MB, solo para medir niveles).
- Se animaron los cuatro Shorts (004–007, v1 en borrador): composiciones `Ep004-Short-v1` a
  `Ep007-Short-v1`, cada una con su fondo (espacio, la Tierra cortada al medio, cielo y calle con niebla,
  canal de Xochimilco), Ajo como protagonista y animaciones sincronizadas con cada palabra de la
  narración aprobada. Piezas comunes nuevas en `src/comun/shorts/`; `hoja.ps1` acepta ancho y alto
  de cuadro para hojas verticales. Música: tramos de la pista del 001; sin efectos (gastarían créditos).
  Se revisaron fotogramas de los cuatro (hojas en `episodios/<slug>/revision-v1/`) y se corrigieron
  textos encimados o cortados y tamaños de Ajo. `npm run lint` pasa sin errores. No se exportó ningún MP4.

### 2026-12-07

- El usuario pidió una carpeta con todo lo necesario para pasársela a un colega con quien trabaja. Se copió
  el proyecto a `C:UserspabloCuriosolote-para-colegacanal-animado` (fuera del proyecto, para que
  git, ESLint y TypeScript no lo lean dos veces) con una guía `LEEME.md` al lado: qué mirar sin instalar
  nada, estado de cada video, cómo abrir Studio y qué no viene. Comprimida en
  `C:UserspabloCuriosolote-para-colega.zip` (281 MB, 1.198 archivos, igual que la carpeta).
  No incluye la clave de ElevenLabs (`herramientas/.env`), `node_modules`, `out/` ni el historial de git.
  Las skills van como carpetas reales en `.claude/skills/` (en el original son enlaces). La copia compila
  con TypeScript sin errores. Es una foto del 2026-12-07: lo que cambie después no está ahí.
- A pedido del usuario ("Sí, súbelos") se subieron a GitHub los 7 commits que faltaban (`fae4284..217b01f`,
  rama `produccion`); `origin/produccion` quedó igual a la rama local. Siguen sin commit (y por eso no están
  en GitHub, aunque sí en la carpeta del colega) los cambios del 000-prueba-skills v2, `src/Root.tsx` y
  este `ESTADO.md`.
- El usuario no podía abrir los videos en Remotion Studio. Causa: en una ventana normal de PowerShell
  `npm run dev` falla con "la ejecución de scripts está deshabilitada en este sistema" (política de
  scripts de Windows en "Restricted"; las sesiones de Claude no lo notan porque corren con Bypass).
  Studio en sí funciona: abre y reproduce los Shorts y el 001. Solución sin cambiar la seguridad de
  Windows: `abrir-studio.cmd` en la raíz (doble clic; usa `npm.cmd` e instala dependencias si faltan) y
  nota en la tabla "Comandos" de `CLAUDE.md` (`npm.cmd`/`npx.cmd`).
- A pedido del usuario se sumó lo mismo a la carpeta del colega: `abrir-studio.cmd`, la fila de `CLAUDE.md` y
  la guía `LEEME.md` (doble clic, o `npm.cmd` en PowerShell). ZIP rehecho: 281 MB, 1.199 archivos, sin `.env`.
- El usuario preguntó si se puede automatizar la subida de videos y pidió armar el programa. Se hizo
  `herramientas/subir.mjs` sin dependencias nuevas (API oficial de YouTube; Google sacó el 2026-11-02 el bloqueo
  que dejaba privados los videos subidos desde proyectos no verificados). Sube el video con título,
  descripción, etiquetas, portada, subtítulos (`es-419`), categoría, "no es para niños", "contenido
  sintético: sí" y listas; siempre como Privado, solo videos en solo lectura (aprobados), solo al canal
  Curiosolote, sin repetir subidas, y retoma la subida si se corta la conexión. Guía de configuración en
  `herramientas/subir-youtube.md`; credenciales en `herramientas/credenciales-youtube/` (en `.gitignore`);
  plantilla `plantillas/subida.json` y la del 001 (`subida-v1.json`). Probado con `--simular` sobre el 001
  (lo frena por no estar aprobado) y contra una API falsa local con dos cortes de conexión: el archivo llegó
  idéntico y todos los datos enviados fueron los esperados. Falta la configuración inicial del usuario y la
  primera subida real.
- El usuario pidió que Claude lo guiara en la configuración de Google Cloud para `subir.mjs`. Con la cuenta
  de Curiosolote: el usuario aceptó las condiciones de Google Cloud (no pidió verificación en dos pasos);
  Claude creó el proyecto `curiosolote-subidas`, habilitó YouTube Data API v3 y completó la pantalla de
  consentimiento (externa, en prueba); el usuario aceptó la política de datos; Claude agregó la cuenta del
  canal como usuaria de prueba y dejó listo el formulario de la credencial; el usuario la creó y la descargó,
  y Claude la movió sin abrirla a `herramientas/credenciales-youtube/cliente.json`. El usuario autorizó
  (`--autorizar`) y el programa confirmó el canal Curiosolote. Se agregó `--verificar`, que lo comprueba sin
  subir nada.
- A pedido del usuario, commit `7445409` con todo el árbol de trabajo: `subir.mjs` y su guía, plantilla de
  subida, el 000-prueba-skills v2, `abrir-studio.cmd`, `src/Root.tsx`, `CLAUDE.md` y esta bitácora. Quedaron
  afuera los dos WAV de revisión del 002 (45 MB). La credencial de YouTube no entra en git. Rama `produccion`,
  sin subir a GitHub.
- El usuario pidió "empieza a subir". Respondió "001: video y 3 Shorts" (aprobación de los cuatro MP4, que
  quedaron en solo lectura) y "Sí, agregarlo" (cierre del canal con enlace de suscripción en la descripción del
  video y `#Curiosolote` en los cuatro). `subir.mjs` subió los cuatro como Privados al canal Curiosolote, con
  subtítulos, y creó la lista privada "¿Qué pasaría si…?" con el video. La portada falló (403: falta verificar el
  teléfono del canal). Enlaces en "Próxima tarea" → 001. Nada se publicó.
- A pedido del usuario, commit `e434b91` ("Aprobado: 001 v1") con las descripciones del 001, `subida-v1.json`,
  el registro `subidas-v1.json` y esta bitácora. Quedaron afuera los dos WAV de revisión del 002 (45 MB).
- A pedido del usuario ("Sí, súbelos") se subieron a GitHub los 4 commits que faltaban (`7445409..59bf89e`,
  rama `produccion`, incluido `subir.mjs`; sin credenciales: `herramientas/credenciales-youtube/` está en
  `.gitignore`). `origin/produccion` quedó igual a la rama local. Esta nota todavía no tiene commit.
- El usuario preguntó cuánto puede tardar el canal en tener éxito. Estimación dada: 1 a 2 años para monetizar y
  2 a 3 para un ingreso que importe, si se sostiene el ritmo. Dato nuevo: YouTube anunció el 10 de agosto de 2026
  que desde el **1 de febrero de 2027** los canales nuevos necesitan **8.000 horas de reproducción en 12 meses o
  20 millones de vistas de Shorts en 90 días** para el reparto de anuncios (antes 4.000 horas o 10 millones);
  los requisitos de apoyo de fans no cambian (blog de YouTube). Después pidió el plan: se escribió
  `canal/plan-publicacion-v1.md` (skill `yt-plan`), en borrador.
- El usuario pegó el análisis de Studio del Short 01 del 001 (ya publicado): 30,53 % de "vistas frente a
  deslizamientos"; recomendaciones: no repetir el título en la primera frase y cerrar con una pregunta. Se revisó
  el primer cuadro de los Shorts del 001 (título repetido en pantalla, escena horizontal en una caja, primer
  cuadro casi vacío) y la primera frase de los 004–007 (empiezan con "¿Y si…?" seguido del dato; su texto en
  pantalla ya es el dato: "8:20 sin saberlo", "38 minutos cayendo", "500 toneladas flotando", "Vuelve a
  crecer"; son verticales a pantalla completa). Se agregó la sección "Shorts: el primer segundo y el cierre" a
  `canal/voz.md`. No se cambió ningún video.
- El usuario pidió la v2 de los Shorts 02 y 03 del 001 ("Sí, haz la v2"). Se hicieron como composiciones nuevas
  (`Ep001-Short02-v2`, `Ep001-Short03-v2`) en `src/episodios/001-si-la-tierra-dejara-de-girar/v2/`: verticales a
  pantalla completa, arrancan con el dato (no con el título), cierran con una pregunta en pantalla y vuelven al
  primer cuadro para repetirse en bucle. La voz son tramos de la narración aprobada del 001, reordenados para que
  la primera frase sea la más llamativa (pieza común nueva `src/comun/shorts/tramos.tsx`); no se gastaron
  créditos. Se revisaron fotogramas (hojas en `revision-v2/`) y el nivel de audio, y se generaron los `.srt`.
  Lint sin errores. Los Shorts v1 y sus MP4 no se tocaron. Falta que el usuario los revise en Studio.
- El usuario aprobó los Shorts 02 y 03 v2 del 001 ("Sí, apruébalos"). Se exportaron a
  `episodios/001-si-la-tierra-dejara-de-girar/exportado/…-short-02-v2.mp4` (1.231 fotogramas, 8,8 MB) y `…-short-03-v2.mp4`
  (1.463 fotogramas, 9,9 MB); se verificaron códecs, resolución, cantidad de fotogramas, nivel de audio y que el primer
  cuadro coincida con el último; quedaron en solo lectura. Falta preparar títulos y `subida-v2.json` antes de subirlos.
- Commit `5ecb33b` ("Aprobado: 001 v2") en la rama `produccion`, sin push: Shorts 02 y 03 v2, `tramos.tsx`, subtítulos,
  hojas de revisión, plan de publicación v1 (borrador), reglas de Shorts en `canal/voz.md` y ESTADO. Quedaron fuera
  `episodios/002-el-nino/revision-v1/mezcla-final.wav` y `mezcla-final-mono.wav` (45 MB de audio de medición que se
  puede regenerar).
- El usuario pidió subir los Shorts 02 y 03 v2 ("súbelos al canal"). Se escribió
  `episodios/001-si-la-tierra-dejara-de-girar/publicacion/subida-v2.json` con títulos nuevos que no repiten la
  primera frase ni el texto en pantalla ("El mapa del mundo si la Tierra no girara", 40 caracteres; "Los dinosaurios
  tenían días más cortos", 38) y la pregunta del final en la descripción. Simulación correcta; el primer intento
  falló antes de subir (tiempo de espera al conectar con Google) y el segundo funcionó. Subidos como Privados:
  https://youtu.be/sW-_rjupp8E y https://youtu.be/Ka8zdBK2Yfc, con subtítulos. Nada se publicó.
- El usuario pidió hacer lo mismo con los otros Shorts ("haz lo mismo con los otros reels"). Se revisaron el Short 01 del 001
  y los 004–007 contra las reglas de `canal/voz.md`. El 01 tenía los mismos problemas que el 02 y el 03: se hizo el **Short 01
  v2** (`src/episodios/001-si-la-tierra-dejara-de-girar/v2/Short01.tsx`) con tramos de la narración aprobada (escenas 1, 4 y 3),
  sin créditos. `tramos.tsx` admite `mayuscula: true` para un tramo que empieza a mitad de frase (no cambia nada de los 02 y 03
  v2: sus .srt salen idénticos). Los 004–007 ya eran verticales, arrancaban con el dato y volvían al primer cuadro: se editaron
  directamente (son borradores) para sumar la pregunta del cierre con la pieza común nueva `PreguntaCierre`
  (`src/comun/shorts/MarcoShort.tsx`) y un final más largo. Se revisaron fotogramas y audio; `herramientas/subtitulos-shorts.mjs`
  (reemplaza al de los 02 y 03) generó los .srt de los cinco, y se escribieron los textos de subida con títulos propuestos. Nada
  se exportó ni se subió: falta que el usuario los revise y los apruebe. Lint sin errores.
- El usuario aprobó los cinco ("Apruebo los cinco"): Short 01 v2 del 001 y Shorts 004–007 v1. Se exportaron (MP4 con
  los mismos fotogramas que cada composición, audio entre −18,1 y −18,7 dBFS, último cuadro igual al primero), quedaron en
  solo lectura y se subieron como Privados con `herramientas/subir.mjs`: https://youtu.be/h8neCGvlgmk (001 S01 v2),
  https://youtu.be/yl0Qi2bYkiY (004), https://youtu.be/e7NAbWS7AR8 (005), https://youtu.be/sxQ1IPhrvPg (006) y
  https://youtu.be/LPnRTpb6DVw (007), todos con subtítulos. Nada se publicó.
- Commit `a17729a` ("Aprobado: 001 v2 (Short 01) y 004–007 v1") en la rama `produccion`, sin push: Short 01 v2, cambios de
  los 004–007, `PreguntaCierre` y `mayuscula` en `src/comun/shorts/`, `herramientas/subtitulos-shorts.mjs`, los .srt, textos y
  registros de subida, hojas de revisión, CLAUDE.md y ESTADO. Quedaron fuera los WAV de medición del 002.

### 2026-12-07 · Ideas para reels y videos largos

- A pedido del usuario se revisaron el estado, el perfil de voz y el calendario; se consultaron listados públicos de CuriosaMente y What If y fuentes NASA/NOAA. Entregable: canal/ideas-reels-largos-2026-12-07.md.
- Se propusieron ocho reels y cinco largos, diferenciando señales públicas, hipótesis editoriales y ciencia pendiente de verificar. Prioridad: probar Saturno, océano y miniaturización; largo del océano para diversificar o Saturno por facilidad de producción.
- Se tuvo en cuenta el 30,53 % de vistas frente a deslizamientos registrado, sin atribuir causalidad a un solo dato. No se accedió a Analytics ni se midió Instagram. No se produjo audio/video, no se modificaron aprobados ni el calendario. Próximo paso: el usuario elige temas para guionizar.


### 2026-12-07 · Short navideño 008

- El usuario pidió un "¿Qué pasaría si…?" en versión navideña, usando las skills de animación, con Ajo de gorrito de Navidad.
  Se leyeron `animated-video` y `svg-character-animation` (las dos instaladas el 2026-12-05; no hay otras nuevas). De la
  primera se tomó el método: el concepto y las imágenes de cada frase se aprueban antes de animar, cada frase tiene un evento
  en pantalla que se entiende sin sonido y las cifras en pantalla son las mismas que dice la voz. La lluvia de ideas se hizo en
  esta misma sesión, sin agentes aparte. De la segunda: la punta del gorro gira alrededor de un pivote fijo en el doblez, se
  mueve por fotograma y respira con Ajo.
- Tema: repartir tú un regalo a cada niño del mundo en una noche. Datos verificados el 2026-12-07 (2.300 millones de niños,
  25 h entre UTC+14 y UTC−11, sonda Parker a 192,22 km/s el 24/12/2024, meteoros de 11 a 72 km/s). Número 008, el siguiente
  libre: los números provisorios de los largos del plan corren uno cuando se elijan (nota en `canal/plan-publicacion-v1.md`).
- Entregables: guion v1, `GorroNavidad` y la lámina `canal/personaje/ajo-navidad-hoja-v1.png`. Lint sin errores; tres
  fotogramas del Short 02 v2 (que usa `Accesorios.tsx`) salen idénticos a los de su revisión. No se generó audio ni se gastaron
  créditos. Próximo paso: el usuario aprueba el guion y elige la música.
- El usuario respondió **"Navideña nueva"**: aprobó el guion v1 (marcado y en solo lectura) y eligió música navideña nueva.
  Se narró con `narrar.mjs` (3 escenas, 0:38,8) y se generó la música con `musica.mjs` desde `plan-v1.json` (44 s, 550
  créditos; el primer intento lo rechazó la API sin cobrar porque cada renglón del texto admite 200 caracteres). La cuenta
  lleva 17.042 de 40.000 créditos. Efectos de sonido: no se generaron (quedan para que el usuario decida).
- Animación `Ep008-Short-v1` en `src/episodios/008-repartir-todos-los-regalos/v1/` con las piezas del 004–007
  (`armarTiempos`, `cue()`, `MarcoShort`) y dibujos propios en `objetos.tsx` (techo, pueblo, guirnaldas, bolsa, lista,
  sonda Parker, cuadrícula de casas, franja de noche). Revisión por hojas de contacto: se corrigieron el techo (parecía una
  ruta), el contador que mostraba cifras sin sentido, el anillo de "1 s" que tapaba el encabezado, el gorro que se separaba
  en el borde, la lista que tapaba el rótulo y la carrera, que quedaba chica y se pasaba de x = 950. La pregunta del cierre
  usa espacios que no se cortan para que "en tu casa?" baje junta.
- Bucle: el primer y el último cuadro diferían (media 1,5 de 255) por el titileo de las guirnaldas y la respiración, el
  parpadeo y el bamboleo del gorro de Ajo. Ahora el titileo da 37 vueltas justas en todo el Short y Ajo y el gorro usan en el
  final un reloj desfasado (todos sus ciclos se repiten cada 2.400 cuadros): diferencia media 0,15, solo estrellas sueltas, y
  el gorro no salta al posarse. Audio: −18,3 dBFS RMS y −2,7 dBFS de pico, como los otros Shorts.
- `herramientas/subtitulos-shorts.mjs` corta mejor los renglones (ver "Herramientas"); se probó con los ocho Shorts (001 v2, 004–008) y no
  falla. Se escribieron los subtítulos, `publicacion/subida-v1.json` (título y descripción del guion más las fuentes, como el
  004–007; `subir.mjs --simular` solo marca que falta el MP4) y `recursos.md` con la licencia de la música. Lint sin errores.
  No se exportó, no se subió nada y no se hizo commit. Próximo paso: el usuario revisa y aprueba la animación.
- El usuario **aprobó el Short 008 v1** ("apruebo", a la pregunta de aprobarlo así, sin efectos, para exportarlo). Se exportó
  `Ep008-Short-v1` a `exportado/008-repartir-todos-los-regalos-short-v1.mp4`: 1080×1920, 30 fps, 1.284 cuadros, 42,816 s,
  H.264 + AAC estéreo 48 kHz, 15,6 MB; audio del MP4 −18,3 dBFS RMS y −2,7 dBFS de pico; cuatro cuadros sacados del MP4
  (0, 10, 33 y 42,75 s) coinciden con la revisión. Quedó en solo lectura (`attrib +R`). Narración y música v1 se aprueban
  con él. No se subió nada.
- Con el sí del usuario se hizo el commit `fc88f7b` ("Aprobado: 008 v1"; local, sin push). Quedaron fuera los WAV de
  revisión del 002 y `canal/ideas-reels-largos-2026-12-07.md` (de otra sesión). Próximo paso: la subida como Privado
  cuando el usuario la pida.

### 2026-12-08 · Short 008 v2 (música solo instrumental)

- El usuario dijo que la música del 008 "se escucha como una persona que habla". Causa (de la documentación del SDK): en
  un plan de ElevenLabs Music, el `text` de cada sección es la letra, y los planes del 001 y del 008 tenían ahí
  descripciones en inglés; además la API no deja forzar instrumental con un plan. Se arregló `herramientas/musica.mjs`
  (sin probarlo con la API: no se gastaron créditos para eso) y se anotó en "Problemas conocidos", con el aviso de que la
  música del 001 se generó igual.
- Con el pedido del usuario ("genera otra instrumental") se generó `musica-v2.mp3` en modo `muestra` (prompt con
  instrumental garantizado, 44 s, 550 créditos; la cuenta lleva 17.592 de 40.000). El prompt está en `pedido-v2.json`.
- `src/episodios/008-repartir-todos-los-regalos/v2/` es una copia de la v1 con la música v2 a volumen 0,26 (la v1 no se
  tocó). Imagen idéntica a la v1, mezcla −18,3 dBFS RMS y −2,4 dBFS de pico. Subtítulos v2 (iguales a los de la v1),
  `publicacion/subida-v2.json` y `recursos.md` actualizados. Lint sin errores. No se exportó, no se subió y no se hizo
  commit. Próximo paso: el usuario escucha la v2 en Studio y la aprueba.
- El usuario **aprobó la v2** ("me gusta", a la pregunta de si le gustaba la música y aprobaba exportarla). Se exportó
  `Ep008-Short-v2` a `exportado/008-repartir-todos-los-regalos-short-v2.mp4`: 1080×1920, 30 fps, 1.284 cuadros, 42,816 s,
  H.264 + AAC estéreo 48 kHz, 15,6 MB; audio −18,3 dBFS RMS y −2,4 dBFS de pico, distinto del de la v1 (se comprobó); cuatro
  cuadros del MP4 (0, 21, 38 y 42,75 s) bien. Quedó en solo lectura. No se subió nada. Próximo paso: commit
  `Aprobado: 008 v2` y la subida de la v2 cuando el usuario la pida.
- El usuario respondió "apruebo y subelo": se hizo el commit `3ef937c` ("Aprobado: 008 v2"; local, sin push; fuera los WAV
  de revisión del 002 y `canal/ideas-reels-largos-2026-12-07.md`) y se subió la v2 como Privado con `herramientas/subir.mjs`:
  https://youtu.be/tPNa7GGM_7E, con subtítulos (registro en `publicacion/subidas-v2.json`). Nada se publicó.

### 2026-12-08 · Guiones de los Shorts 009–011

- El usuario pidió tres Shorts ("¿Y si aterrizaras en Saturno? ¿Y si bajaras al fondo del océano? Y si midieras un
  centímetro? ideas de shorts, hazlas"): son las ideas 1, 3 y 4 de `canal/ideas-reels-largos-2026-12-07.md`. Tomaron los
  números libres siguientes: 009, 010 y 011 (los largos del plan de 12 semanas toman el número libre cuando se elijan).
- Se escribieron los tres guiones v1 con el formato del 008: cinco ganchos o más por Short puntuados con `hookscore.py`
  (en una traducción al inglés), títulos con `title.py`, regla de `canal/voz.md` (título, texto en pantalla y primera
  frase distintos), cuentas y fuentes consultadas el mismo día. Datos que se descartaron por no tener fuente firme: la
  "lluvia de diamantes" de Saturno (hipótesis), la sonda Cassini "quemada como un meteoro" (la NASA no lo dice así), el
  peso de un grano de arroz y el "un cuarto de su peso" que come un ratón según Haldane (se usó el 15 % de fuentes
  actuales). No se generó audio ni se gastaron créditos. Próximo paso: que el usuario apruebe los guiones.
- El usuario pidió cambios: "quiero que generes una sola instrumental y usarla para todos los shorts, y en el de saturno
  agregar la lluvia de diamantes como hipotesis". El guion 009 suma la escena 4 (hipótesis de Delitsky y Baines, 2013,
  con el sello **HIPÓTESIS** en pantalla y "algunos científicos creen" en la voz) y la pregunta final pasa a ser
  "¿Crees que en Saturno llueven diamantes?"; para que no se alargue de más se acortó la escena 2 (115 palabras,
  ≈ 50 s). Se generó la música única de los Shorts: `public/comun/musica/musica-shorts-v1.mp3`, 60 s, modo `muestra`
  (instrumental garantizado), 750 créditos (la cuenta lleva 18.342 de 40.000); RMS −16,7 dBFS, pico −1,3 dBFS, nivel
  parejo de −20 a −15 dBFS cada 5 s y cierre suave a partir de los 55 s. Pedido en `pedido-shorts-v1.json`. Los tres
  guiones la anotan, con volumen de partida ≈ 0,18. Próximo paso: que el usuario escuche la música y apruebe los
  guiones.

### 2026-12-08 · Narración y animación de los Shorts 009–011

- El usuario aprobó la música única y los tres guiones ("Sí, apruebo"). Se generó la narración con `narrar.mjs` (un
  corte de red con ElevenLabs a mitad de camino: se volvió a correr y no repitió escenas). Costó 718 créditos; la cuenta
  lleva 19.060 de 40.000.
- Se animaron los tres Shorts (`Ep009-Short-v1`, `Ep010-Short-v1`, `Ep011-Short-v1`), con las mismas piezas que el 008
  (`armarTiempos`, `cue`, `MarcoShort`) y dibujos propios de cada uno en su `objetos.tsx`. Pieza común nueva:
  `src/comun/shorts/bucle.tsx`. Cada imagen entra con la palabra que la nombra.
- Revisión: hojas de fotogramas de cada Short (en la carpeta temporal de la sesión), `npm run lint` sin errores, los tres
  cargan en Studio sin errores de consola, y el primer y el último cuadro de cada uno son idénticos (diferencia 0).
  Cambios hechos al revisar: nave de Saturno más grande, franjas de Saturno recortadas al disco, rótulos del corte más
  grandes, un tinte rojo que quedaba prendido desde el principio en el 009, el auto del 010 ahora apoyado sobre la uña
  (visto desde arriba), el gancho del 011 más chico y la etiqueta "1 cm" que se cortaba con el zoom.
- Sin efectos de sonido (los guiones los sugieren; gastan créditos y se preguntan antes). Próximo paso: que el usuario
  los mire en Studio y los apruebe o pida cambios.
- **El usuario aprobó los tres** ("Apruebo los tres"). Se exportaron (009: 51,8 s y 20,6 MB · 010: 43,3 s y 16,8 MB ·
  011: 48,6 s y 12,1 MB; 1080×1920 a 30 fps con la cantidad de fotogramas de cada composición), se revisaron cuadros de los
  MP4 y el audio (RMS −18,2 a −18,5 dBFS; parejo cada 4 s, más bajo solo en el cierre con música) y se protegieron como
  solo lectura. Se generaron los subtítulos con `subtitulos-shorts.mjs` (22, 18 y 19 renglones) y los textos de subida
  (`publicacion/subida-v1.json`, con el título y la descripción del borrador de cada guion y las fuentes en enlaces
  completos). No se subió nada.
- Commit `3a3c162` "Aprobado: 009 v1, 010 v1 y 011 v1" (pedido por el usuario: "Sí, hazlo"); no incluye los WAV del 002
  ni `canal/ideas-reels-largos-2026-12-07.md`. No se hizo push.

### 2026-12-08 · Primeras métricas de los Shorts

- El usuario pegó el análisis de Studio del **Short 01 v2 del 001** ("¿A cuántos km/h gira tu ciudad?",
  https://youtu.be/h8neCGvlgmk, publicado el 2026-12-08 a las 19:00). Datos con menos de 3 horas: 814 vistas (96,1 % desde
  el feed de Shorts y 2,7 % desde la búsqueda), 388 vistas interesadas, **55,43 % se quedaron a mirarlo**, duración media
  24 s (49,94 % de 49 s), 12 Me gusta, 2 suscriptores y 0 comentarios. La curva de retención todavía no estaba procesada.
- Primeras 2 horas de cada Short publicado:

  | Short | Vistas (2 h) | Se quedaron a mirarlo | Otros datos |
  |---|---|---|---|
  | 001 Short 01 v2 · ¿A cuántos km/h gira tu ciudad? (49 s) | 534 | 54,32 % | — |
  | 005 · Caerías para siempre en este túnel (33 s) | 610 | 46,53 % | 71,30 % del video visto en promedio |
  | 004 · La luz del Sol que ves tiene 8 minutos (37 s) | 561 | 54,67 % | — |
  | 001 Short 01 v1 · La Tierra gira. ¿Por qué no lo sientes? (26 s) | 524 | 26,20 % | — |

- **Lectura:**
  - El 01 v1 y el 01 v2 cuentan lo mismo con la misma voz, y el v2 retuvo el doble (26,2 % → 54,3 %). Cambiaron el
    primer cuadro (vertical a pantalla completa y en movimiento), la primera frase (el dato, no la pregunta del título) y
    el título. Es la primera prueba de que las reglas de Shorts de `canal/voz.md` funcionan; se anotó ahí.
  - El 01 v2 se mira en promedio unos 24 s, igual que el 005: en 49 s es la mitad y en 33 s, el 71 %. Hipótesis a
    revisar cuando Studio procese la curva: ¿la caída está alrededor de 0:20–0:24? Ahí termina la lista de ciudades y
    empieza la explicación del avión ("Si vamos tan rápido, ¿por qué no lo notamos?"). Si se confirma, los próximos
    guiones de Shorts apuntan a 30–40 s. Los 009–011 (aprobados, de 43 a 52 s) no se tocan y sirven para comprobarlo.
  - 0 comentarios, aunque el Short cierra con "¿Desde qué ciudad giras tú?" en pantalla y en la descripción. Falta el
    comentario fijado: lo publica y lo fija el usuario en Studio (la API de YouTube no permite fijar comentarios).
    Texto propuesto: "¿Desde qué ciudad giras tú? Escríbela y Ajo te calcula a cuántos km/h vas". Para contestar:
    velocidad ≈ 1.670 × cos(latitud) km/h (con eso salen las cuatro ciudades del Short).
  - Datos de menos de 3 horas y de pocas vistas: sirven para comparar entre Shorts, no para sacar conclusiones firmes.
- Pendiente del usuario: decidir si el 01 v1 sigue público. Es el mismo contenido que el v2: compiten en el feed y
  suman contenido repetido para la revisión de monetización. Se puede pasar a Privado o No listado en Studio.
- No se cambió ningún video, no se publicó nada y no se hizo commit.

### 2026-12-08 · Descripciones cortas de los Shorts y cambios sobre videos subidos

- El usuario preguntó si alguna API puede hacer lo que quedaba a mano (comentario fijado, visibilidad del 01 v1) y dijo
  que las descripciones de los Shorts son muy largas y les faltan hashtags. Se le explicó qué permite la API de YouTube y
  qué no (fijar comentarios, pantalla final y tarjetas no). Respondió "Sí, hazlo".
- `herramientas/subir.mjs` suma tres órdenes para videos ya subidos: `--actualizar` (título, descripción y etiquetas del
  manifiesto; manda el "snippet" completo y conserva idiomas, categoría y, si la pieza no trae "etiquetas", las que ya
  tiene), `--visibilidad no-listado|privado` (nunca Público; conserva los demás ajustes; avisa que pasar a Privado
  cancela una programación) y `--comentar` (publica el campo nuevo "comentario" de la pieza; no deja en videos Privados ni
  dos veces sin `--repetir`). Antes de tocar nada lee el video y comprueba que sea de Curiosolote; con `--simular` muestra
  el antes y el después. El registro `subidas-v<N>.json` anota los cambios. También avisa si un Short tiene enlaces en la
  descripción y si los hashtags no siguen la regla del canal. Probado contra una API falsa local (15 casos: cambios,
  rechazos y registro) y con `--simular` contra YouTube (solo lectura). Guía, plantilla y `CLAUDE.md` al día.
- Descripciones cortas en los `subida-v<N>.json` de los Shorts 001 S01 v1, 001 S01–S03 v2, 004–007, 008 v2 y 009–011:
  el dato en una o dos frases, la pregunta del final, la fuente nombrada sin enlace (en los Shorts los enlaces no se pueden
  tocar; los enlaces siguen en los guiones) y 5 hashtags según la regla aprobada de `canal/youtube/canal-youtube-v2.md`
  (sin tildes, `#Ciencia` primero, `#QuePasariaSi` o `#DatosCuriosos`, dos del tema, `#Curiosolote` al final; sin
  `#Shorts`). Pasaron de 209–1.062 a 186–336 caracteres. Cada pieza tiene un "comentario" con la pregunta para
  `--comentar`. No se tocaron los 001 S02 y S03 v1 (privados y reemplazados por la v2) ni el 008 v1 (no subido).
- Lo que vio la simulación en YouTube (2026-12-08): 001 S01 v1, 001 S01 v2, 004 y 005 son públicos; 006 y 007 están
  programados para el 2026-12-09 a las 19:00 y el 008 v2 para el 2026-12-23 a las 17:00. **YouTube no encuentra los
  Shorts 02 y 03 v2 del 001** (`sW-_rjupp8E` y `Ka8zdBK2Yfc`): quizás se borraron en Studio; falta que el usuario lo
  confirme.
- No se cambió nada en YouTube todavía: aplicar los textos, cambiar la visibilidad del 01 v1 y publicar comentarios
  espera el sí del usuario. No se hizo commit.

### 2026-12-08 · Subida de los Shorts 009–011 (Privado)

- El usuario pidió "sube los otros videos". Se simularon las tres subidas y después se subieron con `subir.mjs` como
  **Privado**, con subtítulos (es-419) y las descripciones cortas nuevas: 009 https://youtu.be/GL60nz5jXT8 · 010
  https://youtu.be/Cu30PF5C2zE · 011 https://youtu.be/UoIQTktSoyI. Registro en `publicacion/subidas-v1.json` de cada uno.
- No se publicó ni se programó nada. El comentario con la pregunta (campo "comentario") se puede publicar con `--comentar`
  cuando cada Short deje de ser Privado; fijarlo es a mano en Studio. No se hizo commit.

### 2026-12-08 · Programar videos ya subidos

- El usuario preguntó si se podían subir ya programados. Como ya estaban subidos, `subir.mjs` ahora acepta `--programar`
  sobre una pieza que figura en `subidas-v<N>.json`: si el video es Privado, le pone la fecha (o se la cambia) sin
  volver a subirlo; con `--simular` muestra el antes y el después. Rechaza videos Públicos o No listados, fechas
  inválidas o a menos de 15 minutos, y combinarlo con `--visibilidad` o `--comentar`. El registro anota cada cambio en
  "programaciones". Guía (`herramientas/subir-youtube.md`) y `CLAUDE.md` al día. Probado con los casos de error y con
  `--simular` contra YouTube (solo lectura).
- La simulación mostró que el usuario ya los había programado en Studio: 006, 007 y 009 el 2026-12-09 a las 19:00;
  010 y 011 el 2026-12-10 a las 19:00; 008 v2 el 2026-12-23 a las 17:00 (hora de la PC). No se cambió nada en
  YouTube. No se hizo commit.
- Se le propuso separarlos (uno por día del 9 al 13); respondió "Déjalos así". Quedan como los programó.

### 2026-12-08 · Análisis del canal y del nicho

- El usuario pidió analizar el canal, ver qué funcionó y las tendencias, y dar ideas para el próximo largo. Skills
  `yt-audit` y `yt-viral`. No se pudo instalar yt-dlp (lo bloqueó el modo automático); se leyeron las páginas públicas
  de YouTube con un programa temporal, sin sesión.
- Canal: 10 suscriptores y 6 Shorts públicos, de 698 a 1.208 vistas (primer lote de prueba: no sirve para elegir temas).
  **Públicos: 001 S01 v1, S02 v1 y S03 v1, S01 v2, 004 y 005**; los S02 y S03 v2 no aparecen. Ningún largo público.
- Nicho: 225 videos de 8 canales, ordenados por veces su mediana. Detalle, ideas y fuentes en
  `canal/analisis-canal-2026-12-08.md`. No se eligió tema ni se cambió el plan. No se hizo commit.

### 2026-12-08 · Guion v2 de El Niño y guion v1 del 012 (estaciones)

- El usuario pidió "rehace el tema del niño y despues escribe el tema 1" y avisó que vive en Argentina (anotado en la
  memoria del asistente: no dar por hechas las estaciones del norte; el canal sigue en español neutro).
- **`episodios/002-el-nino/guion/002-el-nino-guion-v2.md`** (borrador): gancho nuevo (73/100), récord con datos de la OMM
  del 3-dic (≈ +3,8 °C en enero, pronóstico) y la aclaración de que la NOAA todavía no lo confirma (≈ 60 %), recorrido
  "si vives en…" que termina en el sur, y el origen del nombre al final, cerca de Navidad. 16 escenas, 1.318 palabras
  (≈ 9:10 de video); 9 escenas tienen el mismo texto que la v1 (se reutiliza su voz y su animación) y 7 se narran de
  nuevo (614 palabras, gasta créditos). Antes de narrar: discusión de la NOAA del 10-dic y comunicado nuevo del ENFEN.
- **`episodios/012-mas-cerca-del-sol-en-enero/guion/012-mas-cerca-del-sol-en-enero-guion-v1.md`** (borrador): "2 de enero:
  más cerca del Sol… ¿y hace frío?" (perihelio el 2 de enero a las 23:32, hora de Argentina). 16 escenas, 1.097
  palabras: ≈ 7:20 de narración y ≈ 7:40 de video, **menos de 8 minutos**. Para pasar los 8 se propone sumar una
  escena de Marte (eje de 25,19° y año de 686,98 días, NASA NSSDC: cada estación dura casi el doble) y el Sol de
  medianoche en la Antártida (cálculo propio: al sur de ≈ 66,6° el 21 de diciembre el Sol no se pone).
- Ninguno está aprobado. No se generó audio ni se hizo commit.

### 2026-12-09 · Guiones 002 v2 y 012 v1 aprobados

- El usuario aprobó los dos ("aprobados ambos"). Se marcaron como aprobados en el propio guion y en las tablas, y se
  protegieron como solo lectura (`attrib +R`). En el 012 se corrigió antes la nota de duración de la cabecera (decía
  1.213 palabras y 8:35; son 1.097 y ≈ 7:40); el texto narrado no cambió.
- El usuario pidió narrar el 012 ("Sí, narrar el 012"; el commit no se hizo). `node narrar.mjs
  012-mas-cerca-del-sol-en-enero v1`: 16 escenas, 5.814 caracteres, **2.325 créditos** (de 19.060 a 21.385 usados),
  **6:50** en total, más corto que lo estimado (Santiago leyó a ≈ 160 palabras por minuto). Nivel parejo: RMS −18,0
  dBFS, pico −2,2 dBFS. No se pudo comprobar la pronunciación sin escucharla (no hay Whisper local instalado).
- Con 6:50 de voz, el video quedaría en ≈ 7:26. Se propuso un guion v2 con Marte y el Sol de medianoche para pasar los
  8 minutos; el usuario decidió dejarlo así ("Dejarlo en 7:26").
- El usuario aprobó la narración ("Sí, la apruebo"): marcada como aprobada y en solo lectura (`attrib +R` en `voz-v1/` y
  en el MP3 de `narracion/`). Se empieza la animación v1.

### 2026-12-09 · Animación 012 v1 (borrador)

- `src/episodios/012-mas-cerca-del-sol-en-enero/v1/`: 16 escenas + pantalla final (copiada del 003), registradas en
  `Root.tsx` con `Registro.tsx`. Duración: 13.312 fotogramas = **7:24** (cada escena dura su voz + 12 fotogramas antes y
  24 después; fundidos de 12). Cada animación sigue a la palabra que se dice, con los tiempos de `escena-NN.json`.
- Recorrido: el 2 de enero con la Tierra en el punto más cercano y los dos hemisferios (invierno y verano) · Buenos Aires
  (29 °C) y Madrid (10 °C) en diciembre · la órbita real, casi un círculo (3 %) · el mapa de enero · el eje de 23,4° ·
  la linterna (al mediodía, en Buenos Aires, cada metro cuadrado recibe ≈ 1,85 veces más luz en diciembre que en junio) · la duración del día (Buenos Aires y
  Ushuaia) · solsticios y equinoccios · Buenos Aires contra Madrid el 21 de diciembre · el retraso del calor (máxima
  media de Buenos Aires, SMN 1991–2020: dic 29,0, ene 30,1, feb 28,9 °C) · el ecuador (Quito) · lo que sí hace la
  distancia (+7 % de luz, ≈ 1 km/s más rápido, verano del sur ≈ 5 días más corto) · Urano · la Tierra derecha · el 2 de
  enero otra vez · cierre con Ajo navideño, mitad verano y mitad invierno.
- Revisión: `npm run lint` sin errores; fotogramas de las 16 escenas en hojas de contacto. Se corrigieron textos que se
  cortaban o se pisaban, un Ajo en el borde y los hemisferios de invierno y verano (antes una capa semitransparente que
  sobre el océano quedaba gris; ahora cada mitad se pinta de nuevo, nevada o ámbar).
- No se exportó el MP4 ni se hizo commit (no se pidió).
- Música: el usuario eligió reutilizar una existente ("Reutilizar una"). Va la del 001 (la que también usa el 002 v1),
  en cuatro tramos que saltan su parte de urgencia y de tensión, con fundidos cruzados de 4 s (`v1/Musica.tsx`). Se
  exportó solo el audio a una carpeta temporal para medirlo: RMS −18,2 dBFS, pico −2,1 dBFS. En la primera prueba la
  música se apagaba 6 s antes del final; se corrió el tramo 3 para que el cierre de la pista termine con el video y se
  subió el volumen de la pantalla final. Licencia anotada en `episodios/012-mas-cerca-del-sol-en-enero/recursos.md`.
- Título y portada (pedido del usuario: "Sí, la portada"), con la skill `yt-package`: diez títulos revisados con
  `title.py`; queda el título 1 del guion, "2 de enero: más cerca del Sol… ¿y hace frío?" (98/100). Se descartó "…que
  nunca" porque el perihelio se repite cada año. Portada `Ep012-Portada-v1` con el texto del guion, "¿DISTANCIA? NO",
  pero con un solo Ajo (con lupa, guiñando) en lugar de dos: a tamaño de feed se lee mejor. Exportada a
  `episodios/012-mas-cerca-del-sol-en-enero/portada/012-mas-cerca-del-sol-en-enero-portada-v1.png` (665 KB) y probada a
  246×138 y 168×94.
- El usuario aprobó el título y la portada ("Sí, apruebo"): marcados en `publicacion/titulo-v1.txt` y en las tablas, y
  protegidos como solo lectura (`attrib +R` en el PNG y en `titulo-v1.txt`). El video 012 v1 sigue en borrador.
- El usuario pidió el commit y exportar ("Sí, haz el commit y exportalo"). Commit `ace8b93` en `produccion`, sin push:
  guion y narración 012 v1, título y portada 012 v1, código de la animación 012 v1, `recursos.md`, guion 002 v2,
  `Root.tsx` y `ESTADO.md`; quedaron afuera los WAV de revisión del 002, `canal/ideas-reels-largos-2026-12-07.md`,
  `GEMINI.md` y los cambios de subida de otros episodios.
- MP4 exportado: `episodios/012-mas-cerca-del-sol-en-enero/exportado/012-mas-cerca-del-sol-en-enero-v1.mp4`, 55,1 MB,
  H.264 1920×1080 a 30 fps, **13.312 fotogramas** (contados), 443,73 s, audio AAC estéreo a 48 kHz, RMS −18,3 dBFS y
  pico −2,1 dBFS; se decodificó entero sin errores y se revisaron fotogramas de los segundos 20, 150, 300 y 430.
  Queda en borrador (sin `attrib +R`) hasta que el usuario lo apruebe.
- El usuario aprobó el video ("Sí, lo apruebo"): marcado como aprobado en las tablas y el MP4 en solo lectura
  (`attrib +R`). El código de `src/episodios/012-mas-cerca-del-sol-en-enero/v1/` ya está en el commit `ace8b93` y no se
  modifica más.
- El usuario preguntó si hay una API para subir los Shorts a TikTok: existe (Content Posting API), pero sin una
  auditoría de TikTok solo publica en privado (cuentas privadas, hasta 5 usuarios por día); también puede mandar el
  video como borrador a la app. Creator Rewards pide videos de 1 minuto o más (los Shorts duran 30–50 s) y no se
  confirmó que Argentina sea elegible. Se recomendó subirlos a mano por ahora; no se decidió nada.

### 2026-12-09 · 012 v1 subido y programado para el 11 de diciembre

- Pedido del usuario: "haz la descripción y los subtítulos del 012 subelo con portada, y en privado, programado para el
  11 de diciembre".
- `herramientas/preparar-publicacion-012.mjs` (nuevo, no gasta créditos): calcula los tiempos igual que `Video.tsx`
  (comprueba los 13.312 fotogramas del MP4), genera los subtítulos
  `episodios/012-mas-cerca-del-sol-en-enero/subtitulos/012-mas-cerca-del-sol-en-enero-subtitulos-v1.srt` (191 renglones,
  con el mismo corte que los Shorts), `publicacion/capitulos-v1.txt` (15 capítulos, todos de 10 s o más) y
  `publicacion/tiempos-v1.json`.
- Con la skill `yt-seo`: `publicacion/descripcion-v1.txt` (3.883 caracteres; las dos primeras líneas dicen "perihelio",
  "más cerca del Sol", "frío", "estaciones" e "inclinación del eje"; capítulos; fuentes del guion con enlace, se
  comprobó que respondan las que parecían dudosas; aclara qué datos son cálculos propios; hashtags #Ciencia
  #Astronomia #Estaciones #Curiosolote) y `publicacion/etiquetas-v1.txt` (15). `publicacion/subida-v1.json` lleva el
  título escrito (porque `titulo-v1.txt` tiene también las notas) y el comentario del canal para `--comentar`.
- Simulación y subida con `node subir.mjs 012-mas-cerca-del-sol-en-enero v1 video --programar "2026-12-11 17:00"`:
  https://youtu.be/qQMz4Ygngpo, Privado, con portada y subtítulos listos; YouTube confirma la publicación programada
  para el 11-dic a las 17:00 (20:00 UTC). La hora no la dio el usuario: es la del plan de publicación (17:00 de
  Argentina). Nada se publicó todavía.
- Commit en `produccion`, sin push (pedido del usuario: "Haz commit de los cambios del árbol de trabajo"): la publicación
  del 012 y los cambios que estaban pendientes (`subir.mjs` con `--actualizar`, `--portada`, `--visibilidad` y
  `--comentar`, y su documentación; descripciones cortas y comentarios de los Shorts; registros de subida del 009–011;
  `canal/voz.md`, el plan y el análisis del 2026-12-08; `.gitignore`). Quedaron afuera, como en los commits anteriores,
  los WAV de revisión del 002, `canal/ideas-reels-largos-2026-12-07.md` y `GEMINI.md`.

### 2026-12-09 · Portada del video 001 subida a YouTube (`--portada` en `subir.mjs`)

- El usuario pidió subir la portada al video 001 en YouTube (`https://youtu.be/mLkC38EyUDE`).
- Se agregó la opción `--portada` a `herramientas/subir.mjs` para subir o reemplazar la portada de un video largo ya
  subido (con soporte para `--simular`, validación del archivo y rechazo en Shorts). Documentación actualizada en
  `herramientas/subir-youtube.md` y `CLAUDE.md`.
- Pruebas: `--portada --simular` sobre `001-si-la-tierra-dejara-de-girar v1 video` (detectó que el video ya figuraba
  **Público** en YouTube) y sobre `short-01` (rechazó correctamente por ser Short).
- Subida real: `node subir.mjs 001-si-la-tierra-dejara-de-girar v1 video --portada` subió
  `episodios/001-si-la-tierra-dejara-de-girar/portada/001-si-la-tierra-dejara-de-girar-portada-v1.png` (684 KB) sin
  errores (la verificación de teléfono del canal ya estaba activa). Registro actualizado en
  `episodios/001-si-la-tierra-dejara-de-girar/publicacion/subidas-v1.json` (`"privacidad": "public"`,
  `"portada": "lista"`). No se hizo commit.

### 2026-12-09 · Herramienta oficial para subir Shorts a TikTok (`herramientas/subir-tiktok.mjs`)

- El usuario pidió armar la integración con la API oficial de TikTok para subir Shorts.
- Se creó `herramientas/subir-tiktok.mjs` (Content Posting API v2, OAuth 2.0 Desktop con PKCE SHA-256 en hexadecimal y
  `redirect_uri` `http://127.0.0.1:3455/callback`) y su guía paso a paso `herramientas/subir-tiktok.md`.
  - Usa `video.upload` (`/v2/post/publish/inbox/video/init/`, `FILE_UPLOAD` con `Math.floor` para archivos > 64 MB o 1
    bloque para ≤ 64 MB) para enviar Shorts aprobados (en solo lectura) a la bandeja de **Borradores/Inbox** de TikTok
    sin publicar nada automáticamente y sin exigir cuenta privada ni auditoría de *Direct Post*.
  - Reutiliza `episodios/<slug>/publicacion/subida-v<N>.json` (solo piezas `tipo === "short"`), imprime el texto y
    hashtags listos para pegar en la app y guarda el registro en `subidas-tiktok-v<N>.json`.
  - Se protegió `herramientas/credenciales-tiktok/` en `.gitignore` y se documentó en `CLAUDE.md`.
- Pruebas realizadas: `node --check`, pruebas unitarias de `generarPkce()` y `planificarTrozos()` (de 1 KB a 105 MB),
  listado en `001 v2`, `--simular` en Short aprobado `009 v1` (OK) y `--simular` en video largo `001 v1` (rechazado por
  no ser Short).
- **Autorización completada y verificada (2026-12-09):** el usuario creó la app en TikTok Developers (Sandbox, ícono
  `canal/tiktok/icono-app-1024.png`), guardó sus credenciales con `node subir-tiktok.mjs --configurar` y autorizó con
  `--autorizar`. `node subir-tiktok.mjs --verificar` respondió: `Autorización vigente: cuenta "Curiosolote"`.
- **Primer lote de 5 Shorts enviado a Borradores (Inbox) de TikTok (2026-12-09)** a pedido del usuario ("manda el lote
  de 5 de una vez"), todos con estado `SEND_TO_USER_INBOX` (nada publicado automáticamente; registros en
  `publicacion/subidas-tiktok-v*.json` de cada episodio):
  - `001 v2 short-01` "¿A cuántos km/h gira tu ciudad?" (`v_inbox_file~v2.7717441710892009524`)
  - `004 v1 short` "La luz del Sol que ves tiene 8 minutos" (`v_inbox_file~v2.7717440584512571412`)
  - `005 v1 short` "Caerías para siempre en este túnel" (`v_inbox_file~v2.7717441889598785588`)
  - `006 v1 short` "Por qué las nubes no se caen" (`v_inbox_file~v2.7717441729070385173`)
  - `007 v1 short` "Tu cuerpo ya puede regenerar un órgano" (`v_inbox_file~v2.7717442040589715477`)
- Pendiente para TikTok: el usuario abre cada notificación en la app de TikTok, pega el texto con hashtags y publica (o
  guarda en borradores). Quedan 6 Shorts aprobados para enviar en los próximos días (`001 v2` S02–S03, `009`, `010`,
  `011` y el navideño `008 v2`). También se creó `canal/tiktok/para-tiktok-studio.md` con las rutas exactas de los 11
  MP4 y sus descripciones con hashtags listos para cargar/programar desde TikTok Studio web. No se hizo commit.

### 2026-12-09 · Análisis amplio de YouTube (ES + EN) e ideas innovadoras

- El usuario pidió analizar YouTube en nuestro nicho para proponer ideas interesantes e innovadoras.
- Con la metodología `yt-viral` (`swipe.py`), se analizaron **658 videos largos** (> 14 días) de **23 canales**
  (11 en español + 12 en inglés, páginas públicas sin sesión) para detectar múltiplos sobre la mediana propia y brechas
  de formato aún poco explotadas en español.
- Documento guardado en `canal/analisis-nicho-ideas-2026-12-09.md`: top de outliers globales (hasta 18,9×), 5 brechas
  de formato (serie "Ajo se mete adentro" de ingeniería cotidiana, cámara continua con escala en vivo, ciencia
  interactiva en pantalla, biología cotidiana y buenas noticias científicas), **10 ideas de videos largos** y **5 ideas
  de Shorts** (30–40 s). Quedan como **ideas**, sin guion ni aprobación todavía. No se hizo commit.

### 2026-12-09 · Shorts 010, 011 y 008 v2 programados en TikTok Studio

- Pedido del usuario: subir a TikTok Studio los Shorts que faltaban, desde la extensión de Claude en Chrome
  ("Prográmalos"; "¿no puedes hacer todo?"). Horario: uno por día a las 19:00 y el navideño el 23-dic.
- Al abrir TikTok Studio (cuenta Curiosolote) ya estaban, subidos por el usuario: `001 v2` S02 y S03 y `009`
  publicados el 9-dic (20:12, 20:14 y 20:15), y `005` y `006` programados para el 10-dic a las 17:35.
- Programados desde TikTok Studio web, con la descripción y los hashtags de `canal/tiktok/para-tiktok-studio.md`
  (cada hashtag elegido de la lista de TikTok para que quede enlazado), la etiqueta "Contenido generado por IA" activada
  y visibilidad "Todo el mundo":
  - `010 v1` "¿Y si bajaras al fondo del océano?": viernes 11-dic a las 19:00 (GMT−3).
  - `011 v1` "¿Y si midieras 1 centímetro?": sábado 12-dic a las 19:00.
  - `008 v2` "Entregar todos los regalos de Navidad a 970 km/s": miércoles 23-dic a las 19:00.
- Cómo se cargaron los archivos: la extensión pasa como mucho ~10,4 MB por llamada y estos MP4 pesan 12–17 MB. Se
  partieron en trozos de 9 MB (en la carpeta temporal de la sesión, fuera del proyecto), se pasaron por la extensión a
  un campo auxiliar de la página y se volvieron a unir ahí; la huella SHA-256 coincidió con la del original antes de
  entregarlo a TikTok. No se recodificó nada.
- Si se programa antes de que TikTok termine su "Revisión del contenido simplificada" (unos 5–10 minutos), pide
  confirmar con un botón "Publicar ahora". Se canceló ese aviso y se esperó a que terminara la revisión, para no
  arriesgar una publicación inmediata. En el `008` la revisión dio "Algo salió mal" a los 13 minutos; con "Reintentar"
  pasó en un minuto.
- Siguen en la bandeja de la app de TikTok (enviados por la API): `001 v2` S01, `004` y `007`. No se hizo commit.

### 2026-12-09 · Serie "POR DENTRO" — Guiones y animaciones v1 de los Shorts 013–016 (borrador, sin narración)

- El usuario eligió enfocarse en Shorts de ingeniería cotidiana con los primeros 4 temas ("empieza con los primeros 4,
  genera guion y animacion, despues vemos la narracion, me gustaria que al final digan que se subscriban").
- **0 créditos gastados:** no se generó narración todavía. Se crearon dos piezas comunes nuevas (sin tocar nada de lo
  aprobado):
  - `src/comun/shorts/estimados.ts` (`armarTiemposEstimados` a ≈ 155 ppm para previsualizar en Studio con subtítulos y
    `cue()` antes de narrar; al aprobar y narrar, se reemplaza por `armarTiempos` con los JSON reales).
  - `src/comun/shorts/seriePorDentro.tsx` (`RotuloPorDentro` + `CierreSuscripcion` con botón visual **SUSCRÍBETE ·
    @Curiosolote** y pregunta para comentarios).
- **Cuatro guiones v1 (borradores, todos con CTA hablado de suscripción en la escena 4 y fuentes verificadas):**
  - `episodios/013-como-funciona-pantalla-tactil/guion/013-como-funciona-pantalla-tactil-guion-v1.md` ("Por qué tu pantalla ignora un guante", 89 palabras)
  - `episodios/014-cancelacion-de-ruido/guion/014-cancelacion-de-ruido-guion-v1.md` ("Cómo tus auriculares fabrican silencio", 90 palabras)
  - `episodios/015-como-funciona-bluetooth/guion/015-como-funciona-bluetooth-guion-v1.md` ("Por qué tu Bluetooth no se mezcla con nadie", 88 palabras)
  - `episodios/016-que-pasa-al-borrar-un-archivo/guion/016-que-pasa-al-borrar-un-archivo-guion-v1.md` ("Cuando borras un archivo, ¿desaparece?", 90 palabras)
- **Cuatro animaciones v1 (borradores, 1080×1920 a 30 fps, música única `musica-shorts-v1.mp3`, registradas en `src/Root.tsx`):**
  - `Ep013-Short-v1` (1.319 fotogramas estimados ≈ 44,0 s) → `src/episodios/013-como-funciona-pantalla-tactil/v1/`
  - `Ep014-Short-v1` (1.334 fotogramas estimados ≈ 44,5 s) → `src/episodios/014-cancelacion-de-ruido/v1/`
  - `Ep015-Short-v1` (1.309 fotogramas estimados ≈ 43,6 s) → `src/episodios/015-como-funciona-bluetooth/v1/`
  - `Ep016-Short-v1` (1.362 fotogramas estimados ≈ 45,4 s) → `src/episodios/016-que-pasa-al-borrar-un-archivo/v1/`
- **Pruebas:** `npm run lint` (`eslint src && tsc`) sin errores; `npx remotion compositions` confirma las 4
  composiciones; 20 fotogramas revisados en hoja de contacto (se corrigieron 3 detalles visuales: posición de `X:4 · Y:3`
  y margen de Ajo en el 013, cruce de `MIC` con `RUIDO (+1)` en el 014, y separación de `CH 79` con `CELULAR/AUDIO` en
  el 015). Sin MP4 exportado ni commit.
- **Próximo paso:** el usuario revisa los 4 guiones y las 4 animaciones en Remotion Studio (`npm.cmd run dev`, carpetas
  `EP013`–`EP016`), pide cambios o aprueba los guiones para generar la narración con `narrar.mjs` (≈ 850–950 créditos
  en total por los 4).

### 2026-12-09 · Shorts 013–016: guiones aprobados, narración generada, animaciones dinámicas y MP4 borradores

- El usuario aprobó generar la narración con Santiago y pidió enriquecer visualmente los 4 Shorts ("me gustaron, pero
  le agregaria mas contenido visual, ya que me parecen muy estaticos los reels, y genera la narracion con santiago").
- **Guiones 013–016 v1 aprobados** y protegidos como solo lectura (`attrib +R`).
- **Narración v1 generada con Santiago (`herramientas/narrar.mjs`, 2.065 caracteres en total):**
  - `013`: 503 caracteres, **0:35** (`public/013-como-funciona-pantalla-tactil/voz-v1/` + `episodios/013-…/narracion/`)
  - `014`: 515 caracteres, **0:37** (`public/014-cancelacion-de-ruido/voz-v1/` + `episodios/014-…/narracion/`)
  - `015`: 506 caracteres, **0:33** (`public/015-como-funciona-bluetooth/voz-v1/` + `episodios/015-…/narracion/`)
  - `016`: 541 caracteres, **0:37** (`public/016-que-pasa-al-borrar-un-archivo/voz-v1/` + `episodios/016-…/narracion/`)
- **Animaciones renovadas y sincronizadas a la voz real (`armarTiempos` + `VozShort` + `MusicaShort` a 0,18):**
  - `Ep013-Short-v1` (**38,97 s**, 1.169 fotogramas): zoom dinámico, capas 3D explotadas (Vidrio / Rejilla ITO / OLED),
    iones flotando hacia el toque, escáner láser `X/Y` con temporizador `0,001 s`, golpe del guante con sacudida,
    salchicha con chispas/confeti y Ajo saltando, y botón `▶ SUSCRÍBETE` en pantalla al cierre.
  - `Ep014-Short-v1` (**40,97 s**, 1.229 fotogramas): avión volando con ondas de ruido hacia auriculares, corte interno
    con micrófono + pulso hacia chip `180°` invirtiendo la onda en vivo, colisión con destello dorado a línea cero, y
    comparativa animada con turbina girando vs globos de voz rebotando sobre espuma.
  - `Ep015-Short-v1` (**37,67 s**, 1.130 fotogramas): caos animado en `2,4 GHz` (router Wi-Fi, microondas, vecinos),
    autopista de 79 carriles con contador en vivo `0 → 1.600 saltos/s`, estelas de salto, sincronía `CELULAR ↔ AUDIO`
    y muros rojos `WI-FI OCUPADO` esquivados por AFH; Ajo con auriculares.
  - `Ep016-Short-v1` (**41,07 s**, 1.232 fotogramas): papelera abriéndose y tragando `FOTO.JPG` con rayos X a la bóveda
    de memoria, biblioteca/índice con sello `MARCADO "LIBRE"` y sacudida, y duelo visual disco clásico girando
    (`APP.DAT` tapa la foto) vs chip SSD con escáner láser `TRIM` limpiando a `0000`.
- **Entregables borradores exportados (1080×1920, 30 fps, H.264 + AAC; todavía sin `attrib +R` ni subida):**
  - `episodios/013-como-funciona-pantalla-tactil/exportado/013-como-funciona-pantalla-tactil-short-v1.mp4` (13,4 MB · RMS −18,3 dBFS · pico −2,2 dBFS · 14 subtítulos `.srt`)
  - `episodios/014-cancelacion-de-ruido/exportado/014-cancelacion-de-ruido-short-v1.mp4` (16,2 MB · RMS −18,3 dBFS · pico −2,8 dBFS · 16 subtítulos `.srt`)
  - `episodios/015-como-funciona-bluetooth/exportado/015-como-funciona-bluetooth-short-v1.mp4` (12,4 MB · RMS −18,0 dBFS · pico −2,7 dBFS · 14 subtítulos `.srt`)
  - `episodios/016-que-pasa-al-borrar-un-archivo/exportado/016-que-pasa-al-borrar-un-archivo-short-v1.mp4` (8,5 MB · RMS −18,2 dBFS · pico −2,8 dBFS · 17 subtítulos `.srt`)
  - Textos de publicación preparados en `episodios/013..016/publicacion/subida-v1.json`.
- **Pruebas:** `npm run lint` sin errores, 20 fotogramas revisados en hoja de contacto tras la renovación, niveles de
  audio parejos en los 4 MP4.
- **Aprobados y subidos a YouTube como Privados (2026-12-09)** a pedido del usuario ("subelos como privado a yt"),
  MP4 y narraciones protegidos como solo lectura (`attrib +R`), con subtítulos en español (`es-419`), Ciencia y
  tecnología, "no es para niños" y contenido sintético marcado (registros en `publicacion/subidas-v1.json` de cada
  episodio; **nada publicado todavía**):
  - `013 v1` · Por qué tu pantalla ignora un guante: https://youtu.be/OpuDL1ubIO0 · Studio: https://studio.youtube.com/video/OpuDL1ubIO0/edit
  - `014 v1` · Cómo tus auriculares fabrican silencio: https://youtu.be/-B-T5n13dPc · Studio: https://studio.youtube.com/video/-B-T5n13dPc/edit
  - `015 v1` · Por qué tu Bluetooth no se mezcla con nadie: https://youtu.be/d4xv5Dgkofw · Studio: https://studio.youtube.com/video/d4xv5Dgkofw/edit
  - `016 v1` · Cuando borras un archivo, ¿desaparece?: https://youtu.be/Eos0D0Ajvhc · Studio: https://studio.youtube.com/video/Eos0D0Ajvhc/edit
- **Pendiente:** programar o publicar cuando el usuario decida (y, ya públicos, publicar y fijar la pregunta con
  `--comentar`), guardar copia externa de los MP4 (no van a git) y hacer commit `Aprobado: 013 v1, 014 v1, 015 v1 y 016 v1`.

### 2026-12-10 · Reprogramación de Shorts en YouTube (2 por día: 15:00 y 22:00 AR)

- A pedido del usuario ("programa shorts dos por dia, uno a las 19hs arg y otro a las 23 horas args"), se
  reprogramaron sin huecos los **11 Shorts activos** que estaban Privados en `@Curiosolote` (los 3 de "Parte 1/2/3"
  ya no figuraban en el canal; el largo `012` sigue el 11-dic 17:00 y el navideño `008 v2` el 23-dic 17:00):
  - **10-dic:** 15:00 `010` Océano (`Cu30PF5C2zE`) · 22:00 `013` Pantalla táctil (`OpuDL1ubIO0`)
  - **11-dic:** 15:00 `011` 1 centímetro (`UoIQTktSoyI`) · *(17:00 largo `012`)* · 22:00 `014` Cancelación de ruido (`-B-T5n13dPc`)
  - **12-dic:** 15:00 ¿Y si todos saltáramos al mismo tiempo? (`y-oEoidfh7E`) · 22:00 `015` Bluetooth (`d4xv5Dgkofw`)
  - **13-dic:** 15:00 ¿Por qué un golpe en el codo da corriente? (`AobrthRP5aw`) · 22:00 `016` Borrar archivo (`Eos0D0Ajvhc`)
  - **14-dic:** 15:00 ¿Cuánto tardarías en caminar hasta la Luna? (`2DJSF06pfVc`) · 22:00 ¿Por qué la tostada cae del lado de la mantequilla? (`6rtFtVsV3B4`)
  - **15-dic:** 15:00 ¿Cuántos globos necesitas para salir volando? (`Tq5UXi78B3k`)
- Los 6 del repositorio (`010`, `011`, `013`–`016`) quedaron actualizados en sus `publicacion/subidas-v1.json` vía
  `herramientas/subir.mjs --programar`. No se publicó nada inmediatamente ni se hizo commit.

### 2026-12-10 · Investigación del nicho POR DENTRO e ideas para la serie (sin guion ni aprobación)

- Pedido del usuario: "fíjate los shorts 14, 15 y 16, quiero que busques más información sobre ese nicho y me des ideas
  innovadoras que la puedan pegar y llamar la atención".
- Se leyeron 1.030 Shorts públicos de 29 canales (16 en inglés y 13 en español, sin sesión) y se los ordenó por cuántas
  veces superaron la mediana de su propio canal (método `yt-viral`). Se revisaron fotogramas de los MP4 de 014–016.
- Documento: `canal/ideas-por-dentro-2026-12-10.md` (qué funciona en el nicho, mirada a 014–016, 6 cambios de formato
  para la serie y 12 temas nuevos con su gancho).
- Hallazgos principales: los Shorts que más rinden muestran el interior del objeto (corte, zoom, rayos X) y no un
  diagrama al lado. Ningún canal grande en español hace esta serie. En 014–016 nunca se abre el objeto, lo importante
  ocupa una franja chica arriba y los tres primeros cuadros se parecen.
- Recomendación: publicar 013–016 como están y medir. Para la próxima tanda, estrenar "la lupa de rayos X de Ajo" con el
  microondas (sigue al 015), el QR "tápalo y funciona" y Face ID. Nada se cambió en los videos. No se hizo commit.

### 2026-12-10 · Recomendaciones consolidadas de auditoría y audiencia (asentadas para todas las sesiones)

- A pedido del usuario ("quiero que tambien tengamos las tuyas muy presente por eso me gustaria que las dejes asentadas
  en la otra sesion"), se integraron las conclusiones de la auditoría en vivo del canal (`yt-audit`, 20 subs, ~15.976
  vistas acumuladas, 398 Shorts + 658 largos analizados) junto con el estudio visual de `POR DENTRO`, en **dos lugares
  comunes que leen todas las sesiones**: `canal/voz.md` (sección Shorts) y `canal/ideas-por-dentro-2026-12-10.md`
  (nueva sección 6).
- **Reglas operativas clave para la próxima tanda (`017`+) y para crecer en audiencia:**
  1. **Duración de Shorts: 28–34 s (≈ 65–75 palabras).** Dato real de `@Curiosolote`: `005` (34 s, 71,3 % visto) llegó
     a **7.099 vistas** (6× el resto), mientras los de 45–52 s (~50 % visto) frenaron en ~1.000–1.270 vistas.
  2. **Visual de `POR DENTRO` (`017`+):** objeto real a pantalla completa desde el cuadro 0 + **lupa de rayos X de Ajo**
     abriendo el interior en vivo + un color dominante propio por episodio + Ajo participando en la acción.
  3. **Cadencia y horarios:** **2 Shorts por día a las `15:00` y `22:00` AR** (7 h de separación, cubre España + LATAM +
     EE. UU. hispano; ya aplicado del 10 al 15-dic; revisar en 7 días en Studio → Audiencia). Nunca apilar 2–3 a la
     misma hora.
  4. **Palancas de distribución pendientes (cero créditos):** publicar y fijar primer comentario con pregunta
     (`subir.mjs --comentar`), conectar **"Video relacionado"** en Studio hacia los videos largos, evitar `"Parte 1/2/3"`
     en títulos de Shorts y pasar el duplicado `001 S01 v1` a **No listado**.
  5. **Medición (`yt-retention`):** exportar CSV de retención de `005` y de `013`–`016` al publicarse para medir fuga por
     segundo y comparar el impacto del "Suscríbete" hablado al final.
  6. **Banco ampliado de temas validados:** a los 12 de `ideas-por-dentro-2026-12-10.md` (microondas, QR, Face ID,
     ascensor, control remoto, tarjeta NFC, etc.) se sumaron 7 en la sección 6B (`0,1 + 0,2 ≠ 0,3` 4,7×, airbag 0,03 s,
     cierre/cremallera, GPS + Einstein, aviones en curva 4,6×, péndulo de Foucault 27,3× y molinos de 3 aspas 3,0×).

### 2026-12-10 · Análisis de los Shorts publicados y recomendaciones (sin cambios en YouTube)

- Pedido del usuario: "analizando el resto de shorts que subimos, y los que vamos generando, me gustaría saber qué
  recomendarías".
- Se leyeron, sin cambiar nada, YouTube Studio (los 9 Shorts públicos, el largo 001 y la lista de programados) y TikTok
  Studio (lista de publicaciones), y se comparó el primer cuadro de cada Short. Documento:
  `canal/analisis-shorts-2026-12-10.md`.
- Resultados: el túnel (005) es el único que pasó la primera prueba del feed (7.243 vistas; los demás, 1.000–1.350).
  Los recortes en caja retienen 30–32 % y los verticales 49–65 %. Los suscriptores vinieron más del ajolote, Saturno y
  las nubes que del túnel. El largo 001 tiene 20 vistas. Nadie fijó todavía las preguntas como comentario.
- TikTok: Saturno, dinosaurios y el mapa del mundo (publicados el 9-dic a las 20:12–20:15) marcaban 0 visualizaciones;
  las "Parte 1–7" del mismo día, entre 8 y 11. Revisar el 11-dic si siguen en 0 (puede ser demora o una restricción).
- Los 5 Shorts programados del 12 al 15 de diciembre que no están en el proyecto (saltar, codo, Luna, tostada, globos)
  no se pudieron revisar: no hay guion, fuentes ni licencias en el repositorio.
- Recomendaciones (detalle en el documento):
  1. Receta del túnel en los próximos Shorts.
  2. Publicar y fijar las preguntas.
  3. "Video relacionado" de los Shorts del 001 hacia el largo (a mano en Studio).
  4. Reemplazar los recortes en caja del 001 por las v2 verticales: YouTube no encuentra las 02 v2 y 03 v2.
  5. Medir el cierre con "Suscríbete" de 013–016.
  6. Pasar al proyecto los 5 Shorts hechos por fuera.
  7. Revisar TikTok.
- Las lecciones quedaron también al principio de "Próxima tarea". No se hizo commit.

### 2026-12-10 · Lote POR DENTRO 017–021 (guiones, narración Santiago, lupa de rayos X, regla de Ajo activo y borradores MP4)

- **Pedido del usuario:** a partir de la investigación de temas virales (`017`–`021`), generar guion, narración y animación hasta el #5, hacer que Ajo participe activamente en cada acción mencionada (subirse a la excavadora en `017`, manejar los camiones en `018`, cambiar de acción por cada filo en `019`: cuchillo, afeitadora, bisturí de obsidiana y aguja atómica) y **guardar esta regla para todas las futuras animaciones**.
- **Regla permanente guardada:** se asentó en `CLAUDE.md` (fuente única de reglas del canal, bajo *Estilo visual → Personaje recurrente: Ajo*) y en `canal/voz.md` que **Ajo nunca queda quieto en una esquina; debe protagonizar cada acción o situación mencionada por la narración**, cambiando de vestuario, utilería y acción en cada tramo del guion.
- **Implementado y verificado:**
  - **Guiones `017`–`021` v1** verificados con fuentes, aprobados y protegidos en solo lectura (`attrib +R`): 68–70 palabras cada uno, apuntando al punto óptimo de 28–34 s confirmado por `005`.
  - **Narraciones Santiago v1** generadas con `herramientas/narrar.mjs` (1.895 caracteres en total ≈ 758 créditos; sin regenerar audio al ajustar animaciones): `public/017-…` a `public/021-…/voz-v1/` + MP3 completos en `episodios/*/narracion/`.
  - **Nueva pieza compartida:** `src/comun/shorts/LupaRayosX.tsx` (lupa circular de rayos X de doble capa con `clipPath`, etiqueta dinámica y mango que apunta hacia Ajo; no toca ninguna versión aprobada). También se fijó puerto configurable (`REMOTION_PORT` o `3037`) en `herramientas/revision/fotogramas.mjs` para evitar choques con apps en el puerto `3000`.
  - **5 animaciones en bucle (`frame 0 === FIN - 1`)**, color dominante distinto por Short, subtítulos `.srt` (`herramientas/subtitulos-shorts.mjs`), manifiestos `publicacion/subida-v1.json` y **5 borradores `.mp4`** exportados (`1080×1920`, 30 fps, H.264 + AAC 48 kHz, música `musica-shorts-v1.mp3` a `0,18`):
    - `Ep017-Short-v1` · `017-patas-hidraulicas-de-arana`: 876 f (**29,20 s**) · 16,81 MB · RMS −18,3 dBFS · pico −2,9 dBFS.
    - `Ep018-Short-v1` · `018-dos-libros-mas-fuertes-que-camiones`: 859 f (**28,63 s**) · 14,72 MB · RMS −18,4 dBFS · pico −2,0 dBFS.
    - `Ep019-Short-v1` · `019-el-objeto-mas-filoso-del-mundo`: 962 f (**32,07 s**) · 15,46 MB · RMS −18,0 dBFS · pico −2,6 dBFS.
    - `Ep020-Short-v1` · `020-por-que-el-hielo-sale-blanco`: 869 f (**28,97 s**) · 15,27 MB · RMS −18,2 dBFS · pico −3,0 dBFS.
    - `Ep021-Short-v1` · `021-el-metal-que-destruye-aviones`: 825 f (**27,50 s**) · 8,25 MB · RMS −18,1 dBFS · pico −2,4 dBFS.
  - **Pruebas:** `npm.cmd run lint` (`eslint src && tsc`) con 0 errores; hojas de contacto visuales revisadas antes de cada exportación (se corrigieron recortes de etiquetas en la lupa, el recorte de cabina de Ajo en `018` y la separación del título gancho en `019`); niveles RMS/pico medidos en WAV mono con `herramientas/revision/rms.mjs` (todos entre −18,0 y −18,4 dBFS sin recorte).
  - **Aprobación y subida programada a YouTube (2026-12-10):** aprobados por el usuario ("aprobados todos y programalos para subir, si en un dia hay uno solo programado, agrga uno del lote para la hora que quedue libre"). Los 5 `.mp4` quedaron protegidos como solo lectura (`attrib +R`) y se subieron con subtítulos `.srt` vía `herramientas/subir.mjs --programar` (llenando primero el hueco libre del 15-dic a las 22:00 y manteniendo 2 Shorts/día a las 15:00 y 22:00 AR):
    - **Mar 15-dic 22:00** · `017 v1` Arañas hidráulicas: https://youtu.be/dDC4y1wHswk · Studio: https://studio.youtube.com/video/dDC4y1wHswk/edit
    - **Mié 16-dic 15:00** · `018 v1` Dos libros vs. dos camiones: https://youtu.be/cehCwNxB9hA · Studio: https://studio.youtube.com/video/cehCwNxB9hA/edit
    - **Mié 16-dic 22:00** · `019 v1` El objeto más filoso del mundo: https://youtu.be/-rt66nPqIW4 · Studio: https://studio.youtube.com/video/-rt66nPqIW4/edit
    - **Jue 17-dic 15:00** · `020 v1` Por qué tu hielo sale blanco: https://youtu.be/h6QcopTG4f0 · Studio: https://studio.youtube.com/video/h6QcopTG4f0/edit
    - **Jue 17-dic 22:00** · `021 v1` Galio prohibido en aviones: https://youtu.be/opv74wsFe7w · Studio: https://studio.youtube.com/video/opv74wsFe7w/edit
- **Pendiente (no implementado aún):**
  - Proponer commit de git `Aprobado: 017 v1, 018 v1, 019 v1, 020 v1 y 021 v1` y guardar copia externa de los MP4 (no van a git).
  - Cuando cada Short pase a público, publicar y fijar el primer comentario con pregunta (`subir.mjs --comentar`) y, si el usuario quiere, enviarlos a TikTok.

### 2026-12-10 · Mini-lote de alto engagement 022–024 (guiones, narración Santiago, QR real nivel H y borradores MP4)

- **Contexto y decisión:** tras analizar las métricas en vivo de `@Curiosolote` (25 suscriptores; `007` cuerpo subiendo a 1.700 vistas y #1 en subs, *Tu celular inventa colores* con récord de 1,93 % likes, y `005` en 7.580 vistas por repetición de 33 s), el usuario pidió producir los 3 Shorts propuestos para maximizar comentarios, likes, repeticiones y suscripciones ("haz los 3 shorts").
- **Implementado y verificado (cumpliendo la regla permanente de Ajo protagonista en `CLAUDE.md`):**
  - **Guiones `022`–`024` v1** verificados con fuentes (NIH/NEI, AAO, Scientific American, NIDCD, ISO/IEC 18004, Keyence), aprobados y protegidos en solo lectura (`attrib +R`): 68–69 palabras cada uno.
  - **Narraciones Santiago v1** generadas con `herramientas/narrar.mjs` (1.074 caracteres en total ≈ 430 créditos; 0:24 de voz cada uno): `public/022-…` a `024-…/voz-v1/`.
  - **Matriz QR real nivel H:** `src/episodios/024-tapa-este-qr-y-funciona/v1/qrDatos.ts` (ISO/IEC 18004 versión 4, 33×33 módulos, corrección Reed-Solomon 30 % apuntando a `https://youtube.com/@Curiosolote`, dejando despejados los 3 localizadores para poder escanearlo en vivo incluso tapado).
  - **3 animaciones en bucle + subtítulos `.srt` + `publicacion/subida-v1.json` + 3 borradores `.mp4`** (`1080×1920`, 30 fps, música `musica-shorts-v1.mp3` a `0,18`):
    - `Ep022-Short-v1` · `022-punto-ciego-en-tu-ojo`: 829 f (**27,63 s**) · 9,17 MB · RMS −18,1 dBFS · pico −2,9 dBFS. Prueba real en vivo con Ajo con parche pirata en el círculo de fijación → lupa de rayos X sobre la retina → Ajo con boina y pincel pintando el hueco.
    - `Ep023-Short-v1` · `023-por-que-tu-voz-suena-rara`: 832 f (**27,73 s**) · 8,50 MB · RMS −18,2 dBFS · pico −2,8 dBFS. Ajo sosteniendo celular y saltando espantado con su audio → lupa de rayos X mostrando huesos del cráneo → Ajo con `Auriculares` y micrófono.
    - `Ep024-tapa-este-qr-y-funciona` (`Ep024-Short-v1`): 832 f (**27,73 s**) · 9,06 MB · RMS −18,2 dBFS · pico −2,5 dBFS. Ajo pegando el parche rojo `TAPADO ✕ HASTA 30 %` → lupa de rayos X iluminando copias Reed-Solomon → Ajo levantando su celular escaneando con `✓ ¡FUNCIONA! @Curiosolote`.
  - **Pruebas:** `npm.cmd run lint` con 0 errores; 12 fotogramas revisados en hoja de contacto (se ajustó el encuadre de Ajo dentro del círculo de fijación en `022` y la altura de carteles superiores en `022` y `023`, revalidados en 4 cuadros extra); RMS/pico medidos en WAV mono con `herramientas/revision/rms.mjs`.
  - **Aprobación, subida de 022–024 y reacomodo completo de la grilla sin choques (2026-12-10):** se agregó `--agenda` (solo lectura) a `herramientas/subir.mjs` y se documentó en `CLAUDE.md` para consultar siempre la agenda real antes de programar. Los 3 MP4 (`022`–`024`) quedaron protegidos como solo lectura (`attrib +R`), se subieron con subtítulos `.srt` y se reacomodaron `010`, `008 v2` y `017`–`021` para dejar **exactamente 2 Shorts por día (`15:00` y `22:00` AR)** y **1 de Navidad + 1 normal a partir del 16-dic** (verificado en vivo con `node subir.mjs --agenda`):
    - **15-dic:** 15:00 Globos · **22:00 `010` Océano** (`Cu30PF5C2zE`)
    - **16-dic:** 15:00 Chupetín · 22:00 Elfos (Navidad)
    - **17-dic:** 15:00 Almohada · 22:00 Renos (Navidad)
    - **18-dic:** **15:00 `017` Arañas hidráulicas** (`dDC4y1wHswk`) · 22:00 Chimenea (Navidad)
    - **19-dic:** **15:00 `018` Dos libros vs. camiones** (`cehCwNxB9hA`) · 22:00 Hormigas (Navidad)
    - **20-dic:** **15:00 `019` El objeto más filoso** (`-rt66nPqIW4`) · 22:00 Papá Noel rojo (Navidad)
    - **21-dic:** **15:00 `020` Por qué tu hielo sale blanco** (`h6QcopTG4f0`) · 22:00 Luces desde el espacio (Navidad)
    - **22-dic:** 15:00 Papá Noel original (Navidad) · **22:00 `021` Galio en aviones** (`opv74wsFe7w`)
    - **23-dic:** **15:00 `022` Punto ciego** (https://youtu.be/ngWKVHkQkcw) · **22:00 `008 v2` Regalos a 970 km/s** (Navidad, `tPNa7GGM_7E`)
    - **24-dic:** **15:00 `023` Por qué tu voz suena rara** (https://youtu.be/Qu19nL4ppNQ) · *(22:00 libre para Navidad)*
    - **25-dic:** **15:00 `024` Tapa este código QR** (https://youtu.be/btQBud_9w4k) · *(22:00 libre para Navidad)*
    - *(27-dic 17:00: largo `012` "2 de enero: más cerca del Sol… ¿y hace frío?")*
  - **Ajuste final de horarios en YouTube (2026-12-10, 19:23 AR):** a pedido del usuario, se pasaron **todos los Shorts de las 22:00 a las 19:00 AR** (agregando `--reprogramar-id` a `herramientas/subir.mjs` para los 7 externos), se adelantó **`024` (Código QR, `btQBud_9w4k`) a hoy 10-dic 20:00 AR**, y se movieron **`013` (`OpuDL1ubIO0`) y `023` (`Qu19nL4ppNQ`) al sábado 26-dic (15:00 y 19:00 AR)**. Verificado en vivo con `node subir.mjs --agenda` (30 videos programados, 0 choques):
    - **10-dic:** 20:00 `024` QR · **11–15 dic:** 15:00 y 19:00 (2/día) · **16–23 dic:** 15:00 y 19:00 (1 normal + 1 Navidad/día) · **24–25 dic:** libres · **26-dic:** 15:00 `013` Pantalla táctil · 19:00 `023` Voz grabada · **27-dic:** 17:00 largo `012`.
  - **Descripciones concretas y portadas verticales de Shorts sin publicar (2026-12-10, 19:37 AR):**
    - Se agregaron `--agenda --detalle` y `--actualizar-descripciones` a `herramientas/subir.mjs`, y se acortaron y estandarizaron en YouTube las **15 descripciones largas** (los 14 Shorts externos + `008 v2` `tPNa7GGM_7E`, pasando de 486–1.110 caracteres con URLs no clicables a 275–343 caracteres concretos con fuente nombrada, pregunta final y `#Ciencia … #Curiosolote`).
    - Se exportaron **15 portadas verticales PNG (`1080×1920`, borrador)** limpias (sin subtítulos) para todos los Shorts sin publicar del proyecto (`008 v2`, `010`, `011` y `013`–`024`) en `episodios/<slug>/portada/<slug>-short-portada-v<N>.png` (revisadas en hoja de contacto 5×3). Nota: YouTube no permite subir PNG personalizados a Shorts ni por API ni por Studio escritorio (solo elegir un fotograma del propio Short desde la app móvil — el cuadro 0 coincide con estas portadas); los PNG quedan listos para TikTok Studio / Reels. Los 14 Shorts externos no tienen código ni MP4 en este repositorio.
  - **Comentarios con pregunta publicados en los 6 Shorts públicos (2026-12-10, 19:46 AR):** publicados desde `@Curiosolote` vía `herramientas/subir.mjs --comentar` (registrados en `subidas-*.json`) en `001 S01 v2` (`h8neCGvlgmk`), `004` (`yl0Qi2bYkiY`), `005` (`e7NAbWS7AR8`), `006` (`sxQ1IPhrvPg`), `007` (`LPnRTpb6DVw`) y `009` (`GL60nz5jXT8`). Fijarlos en Studio quedó pendiente de sesión de Google del usuario (la API de YouTube no permite fijar comentarios).
  - **Auditoría integral del canal (2026-12-16, día 9):** ver `canal/auditoria-canal-2026-12-16.md` (también se agregó `--metricas` a `herramientas/subir.mjs`; ojo: la autorización OAuth de YouTube venció por el límite de 7 días del modo de prueba, correr `node subir.mjs --autorizar` antes de subir de nuevo). Números públicos en vivo: **42 suscriptores** (+110 % en 6 días), **43.641 vistas** en 25 videos (23 Shorts, mediana 1.369 v; 2 largos: 102 v cuerpo y 44 v Tierra). Hallazgos decisivos:
    1. **Experimento `"Suscríbete"` resuelto:** los 4 Shorts con `"Suscríbete"` hablado + tarjeta (`014`, `015`, `016`, `024`) promediaron **1.178 vistas** (0 de 4 pasaron 1.350), mientras los sin `"Suscríbete"` promediaron **2.122 vistas** (y los ≤ 39 s sin `"Suscríbete"`, **2.685 vistas**).
    2. **Tema ganador:** Física extrema / Cuerpo humano con "tú" promedia **2.569 vistas** (8 de 8 hits >1.700 v, encabezados por `005` 7.649 v, saltar 5.560 v, `010` 2.272 v y codo 2.267 v / 35 likes) frente a **1.193 vistas** en tecnología abstracta.
    3. **Cuello de botella para monetizar:** el 99,7 % del tráfico está en Shorts (muy lejos de 10M/90d) y solo hay 2 largos (146 vistas totales). Prioridad: conectar los Shorts a los largos vía **Video relacionado**, volver a Shorts de **32–38 s de cuerpo/física extrema con bucle limpio sin `"Suscríbete"` hablado** desde `025`+, y subir **1 largo semanal** de cuerpo/física extrema.
  - **Reglas de la auditoría aplicadas (2026-12-16):** actualizados `CLAUDE.md` y `canal/voz.md` con las reglas definitivas para `025`+: Shorts de **32–38 s en bucle limpio sin `"Suscríbete"` hablado ni tarjeta fija**, prioridad temática **Cuerpo humano y Física extrema con "tú"**, meta de **1 video largo semanal (8–10 min)** conectado con **"Video relacionado"** desde Shorts. Verificado estado de git: la rama `produccion` está 14 commits por delante de `origin/produccion` (`Fedecardetti/CANAL-ANIMADO`) más los archivos locales de `013`–`024` sin commitear.
  - **Sincronización con GitHub (`origin/produccion`) y paquete `025` en borrador (2026-12-16):**
    - **GitHub actualizado:** se ajustó `.gitignore` para excluir `episodios/**/revision-*/*.wav` (45 MB de audios temporales de `002`), se confirmó cero secretos/MP4/credenciales en staging y se publicó el commit **`2dbff4c`** (*"Aprobado: 013 v1 a 024 v1, herramientas YouTube/TikTok, pruebas de voz y auditoría 2026-12-16"*) con `git push origin produccion` (`59bf89e..2dbff4c`, rama sincronizada).
    - **Guion largo `025 v1` (borrador):** `episodios/025-por-que-ajo-regenera-su-cuerpo/guion/025-por-que-ajo-regenera-su-cuerpo-guion-v1.md` — **16 escenas, 1.330 palabras (~08:45–09:05 con pausas y pantalla final)**, fuentes verificadas (*Nature* 2018, *Nature Communications* 2025, *EvoDevo* 2019, NIH, UNAM/UICN), 0 dígitos en narración, 0 palabras prohibidas y **Ajo actuando físicamente con vestuario/utilería propia en cada una de las 16 escenas**.
    - **3 Shorts puente `025 v1` (borrador):** `episodios/025-por-que-ajo-regenera-su-cuerpo/guion/025-por-que-ajo-regenera-su-cuerpo-shorts-guion-v1.md` — 3 piezas de **33–34 s** (77–79 palabras c/u, **239 palabras totales**), formato `POR DENTRO` + `LupaRayosX` + Ajo activo, **bucle limpio sin `"Suscríbete"` hablado ni tarjeta fija**, sin `"Parte 1/2/3"` y listos para enlazarse por **"Video relacionado"** al video largo `025`:
      - `Ep025-Short01-v1`: *"Por qué tu cuerpo elige dejar cicatriz"* (freno anticáncer + cierre rápido).
      - `Ep025-Short02-v1`: *"El superpoder que perdiste al crecer"* (regeneración de punta de dedo en bebés).
      - `Ep025-Short03-v1`: *"El GPS químico que reconstruye una pata"* (ácido retinoico + `CYP26B1`, *Nature Communications* 2025).
  - **Producción completa en borrador del paquete `025 v1` + nueva regla de fondos temáticos (2026-12-17):**
    - **Aprobación de guiones y decisión del usuario:** el usuario aprobó los guiones `025 v1` (protegidos con `attrib +R`), eligió narrar con **Santiago (ElevenLabs)** y pidió **dejar de repetir siempre el fondo azul/violeta**, cambiando la estética del fondo general según el estilo de cada video. Regla permanente guardada en `CLAUDE.md`.
    - **Narraciones Santiago v1 generadas (`eleven_v4`):**
      - Video largo (16 escenas): `public/025-por-que-ajo-regenera-su-cuerpo/voz-v1/` (7.895 caracteres, **8:51** de voz) + MP3 unido en `episodios/025-por-que-ajo-regenera-su-cuerpo/narracion/025-por-que-ajo-regenera-su-cuerpo-narracion-v1.mp3`.
      - 3 Shorts puente: `public/025-por-que-ajo-regenera-su-cuerpo/voz-short01..03-v1/` (1.358 caracteres totales: 29,88 s, 31,66 s y 32,13 s de voz).
    - **Animación y nueva estética de fondos (`src/episodios/025-por-que-ajo-regenera-su-cuerpo/v1/`):**
      - 5 mundos visuales propios sin azul/violeta (`fondos.tsx`): **Xochimilco esmeralda** con rayos de sol y burbujas, **Xochimilco turbio oliva** (transicionando a cristalino en chinampas), **Editorial crema/cuaderno científico**, **Cuerpo cálido terracota-burdeos** y **BioLab esmeralda hexagonal**.
      - Ajo actuando físicamente con 12 vestuarios/utilerías distintas (`AccionesAjo025.tsx`: bombero, guía, viajero en el tiempo, explorador, escalador con linterna, agente de tránsito con paleta `ALTO`, médico con estetoscopio, gafas de laboratorio, trajinera con remo y linterna, buceo, granjero con sombrero de paja).
      - Música licenciada del canal reutilizada (0 créditos extra): `musica-v1.mp3` en el largo y `musica-shorts-v1.mp3` en los 3 Shorts; licencias documentadas en `episodios/025-por-que-ajo-regenera-su-cuerpo/recursos.md`.
    - **Pruebas y correcciones visuales antes de exportar:** `npm.cmd run lint` (`eslint src && tsc`) con 0 errores; revisión de portada horizontal, 3 portadas verticales y 15 fotogramas clave (se corrigieron el solapamiento de la lupa en `Portada`, el contraste del rótulo `POR DENTRO` en fondo crema en `Short02`, la posición del cartel `CYP26B1` en `Short03`, el texto espejado `ALTO` en `E09`, el encuadre de Ajo junto a la balanza en `E08` y la entrada anticipada del contador `6.000 → 36` en `E13`; revalidados en `revision-v1/*-fix.jpg`).
    - **Reconstrucción dinámica con `AjoArticulado` y cámara viva (2026-12-17, feedback del usuario):** tras revisar el primer borrador, el usuario pidió que Ajo protagonice físicamente las acciones en su propio cuerpo (ej.: que sea Ajo quien pierde su propia pata con rayos X creciendo en su brazo, con extremidades proporcionalmente más largas) y que el contenido visual sea mucho más dinámico. Regla permanente guardada en `CLAUDE.md`.
      - Nuevo rig compartido `src/comun/ajo/AjoArticulado.tsx` (sin tocar `Ajo.tsx` de los episodios aprobados `001`–`024`): brazos y patas proporcionalmente más largos y articulados (hombro/codo/mano con dedos, cadera/rodilla/pie), 20 acciones físicas reales (`examinarBrazo`, `escanearBrazo`, `tirar`, `pegarCinta`, `dirigir`, `rebobinar`, `escalar`, `nadar`, `saltar`, `palanca`, `medico`, `aplaudir`, `mezclar`, `remar`, `bucear`, `plantar`, `senalar`…), rayos X y regeneración directamente sobre el brazo, corazón, médula y cerebro de Ajo, y utilería agarrada en sus manos reales.
      - Nueva `CamaraDinamica` (`src/episodios/025-por-que-ajo-regenera-su-cuerpo/v1/Camara.tsx`): zooms y paneos continuos hacia cada acción clave en las 16 escenas del largo y en los 3 Shorts puente (eliminando `AccionesAjo025.tsx`).
      - Validación: `npm.cmd run lint` con 0 errores; revisión visual de portada + secuencias clave (`D_E01_pierde/crece/corazon_v2`, `D_E05_gps_v2`, `D_E06_escala`, `D_E07_nada_v2`, `D_S01_brazo`; se separaron las 3 frondas de branquias y se anclaron rótulos fuera de la cámara para evitar recortes al hacer zoom).
    - **Aprobación, protección (+R) y subida programada a YouTube (2026-12-17):** aprobados por el usuario ("los apruebo, exportalos a yt y programalos"). Se re-exportó el video largo con el ajuste de la escena 5 (235,0 MB), se protegieron todos los MP4 y portadas como solo lectura (`attrib +R`), se renovó el permiso OAuth de YouTube y se subieron/programaron las 4 piezas (con portada y subtítulos `.srt` en `es-419`), moviendo `019`, `020` y `021` a los huecos libres del 24–25 de diciembre (verificado en vivo con `node subir.mjs --agenda`: 23 videos programados, 0 choques, 2 Shorts/día y 1 normal + 1 Navidad del 17 al 23):
      - **Sáb 19-dic 17:00 AR:** Largo `025 v1` (*¿Por qué Ajo puede regenerar su cuerpo y tú no?*): https://youtu.be/hrsKfaQiQW0 · Studio: https://studio.youtube.com/video/hrsKfaQiQW0/edit
      - **Dom 20-dic 15:00 AR:** `025 Short 01` (*Por qué tu cuerpo elige dejar cicatriz*): https://youtu.be/fHXsZImKHCk · Studio: https://studio.youtube.com/video/fHXsZImKHCk/edit
      - **Lun 21-dic 15:00 AR:** `025 Short 02` (*El superpoder que perdiste al crecer*): https://youtu.be/PvGN_c4DJFs · Studio: https://studio.youtube.com/video/PvGN_c4DJFs/edit
      - **Mar 22-dic 19:00 AR:** `025 Short 03` (*El GPS químico que reconstruye una pata*): https://youtu.be/2mycu99JCO8 · Studio: https://studio.youtube.com/video/2mycu99JCO8/edit
      - **Reacomodados sin choques (dejando 24 y 25-dic libres):** `019` → Lun 28-dic 15:00 · `020` → Lun 28-dic 19:00 · `021` → Mar 29-dic 15:00.
      - **Registro:** `episodios/025-por-que-ajo-regenera-su-cuerpo/publicacion/subidas-v1.json`.
  - **Nuevas skills y plugins instalados (2026-12-17):**
    - **Plugins de Antigravity activados por el usuario:** **Scientific Literature** (búsqueda y verificación de papers científicos en PubMed/OpenAlex/Europe PMC/arXiv/bioRxiv para fuentes de guiones) y **Canva** (`canva-thumbnail-maker`, `canva-design-feedback` para portadas y diseño).
    - **7 skills externas curadas** instaladas en `.agents/skills/` y enlazadas en `.claude/skills/`: `motion-design` (`LottieFiles/motion-design-skill`, 12 principios de animación y dirección de movimiento), `viral-hooks`, `viral-youtube-shorts`, `viral-tiktok-content` (`vyralcontent/content-skills`), `youtube-thumbnail-analyzer`, `youtube-topic-researcher` y `youtube-trending-scanner` (`nikhilbhansali/youtube-data-skills`).
    - **2 skills propias de `@Curiosolote`** creadas en `.agents/skills/` y enlazadas en `.claude/skills/`:
      - `curiosolote-storyboard-dinamico`: storyboard obligatorio cuadro por cuadro antes de programar (fondos temáticos nuevos, `AjoArticulado` protagonista físico, cámara dinámica cada 3–5 s y control visual previo al render).
      - `curiosolote-metricas-studio`: diagnóstico de métricas reales de YouTube Studio + `subir.mjs --metricas` orientado a las 4.000 horas y 1.000 suscriptores.
  - **Investigación multiplataforma de nicho y diagnóstico del techo 1.000–2.000 vistas (2026-12-17):** ver `canal/investigacion-nicho-y-techo-2026-12-17.md`. Cruzando las métricas vivas de los 25 videos públicos de `@Curiosolote` (`subir.mjs --metricas`: 42 subs, 43.081 vistas) con referentes virales (YouTube Shorts, TikTok, Reels: *Zack D. Films*, *Meet Arnold*, *Kurzgesagt*, *What If Español*) y las nuevas skills (`viral-youtube-shorts`, `viral-tiktok-content`, `viral-hooks`):
    - **Confirmada la intuición del usuario:** `"¿Qué pasaría si…?"` / escenarios físicos imposibles promedia **2.897 vistas** (7 de 8 rompieron >1.700 v; picos 7.649 y 5.560 v) y cuerpo humano visceral (`golpe en el codo`) llegó a **2.273 v / 35 likes**, mientras que tecnología y objetos cotidianos promedian **1.269 v** (0 de 14 pasaron 1.500 v).
    - **5 frenos detectados para salir del lote semilla (1k–2k) hacia 10k–100k+:** (1) falta de librería de SFX sincronizados en cada corte/zoom, (2) cuadro 0 con rótulo burocrático en vez de *in medias res* con cronómetro/crisis, (3) dispersión temática (*topic whiplash*) en la audiencia semilla, (4) falta de escalación cronometrada (*Segundo 1 → 10 → Minuto 1*) con Ajo como sujeto de prueba, y (5) 0 comentarios en varios Shorts por falta de dilema fijado.
    - **Propuestas 8 ideas `"¿Qué pasaría si…?"` + cuerpo/supervivencia (`026`+)** y librería base de 12–15 SFX reutilizables en `public/comun/efectos/` (pendientes de aprobación del usuario).
  - **Borradores de guion + storyboard dinámico del lote `026`–`029` ("¿Qué pasaría si…?" fórmula anti-techo 1k–2k, 2026-12-17):**
    - Aplicando `curiosolote-storyboard-dinamico`, `viral-hooks` y `viral-youtube-shorts`: 68–73 palabras (~29–32 s en bucle gramatical exacto), sin píldora superior genérica, sin `"Suscríbete"` hablado, apertura *in medias res* con `AjoArticulado`, fondos temáticos propios (volcánico, crema oftalmológico, acero/fragua y ámbar centrífuga) y cues de SFX reutilizables (`public/comun/efectos/`):
      - `026`: `episodios/026-si-cayeras-en-un-volcan-de-lava/guion/026-si-cayeras-en-un-volcan-de-lava-guion-v1.md`
      - `027`: `episodios/027-si-no-parpadearas-24-horas/guion/027-si-no-parpadearas-24-horas-guion-v1.md`
      - `028`: `episodios/028-si-tus-huesos-fueran-de-acero/guion/028-si-tus-huesos-fueran-de-acero-guion-v1.md`
      - `029`: `episodios/029-si-la-gravedad-se-duplicara-un-minuto/guion/029-si-la-gravedad-se-duplicara-un-minuto-guion-v1.md`
    - Saldo ElevenLabs verificado antes del lote: **12.899 créditos disponibles**.
  - **Producción completa (borradores listos para revisión) del lote `"¿Qué pasaría si…?"` `026`–`029` + librería reutilizable de 10 SFX (2026-12-17):**
    - **Guiones v1 aprobados y protegidos (`attrib +R`):** `026` (lava, USGS), `027` (24 h sin parpadear, AAO/NIH), `028` (huesos de acero, NIH/Harvard BioNumbers) y `029` (gravedad 2G 1 min, NASA HRP).
    - **Librería comercial reutilizable de 10 SFX (`public/comun/efectos/`):** generados con ElevenLabs (`eleven_text_to_sound_v3`, plan Starter) mediante `herramientas/efectos-comun.mjs`: `whoosh.mp3`, `pop.mp3`, `impacto.mp3`, `resorte.mp3`, `vapor.mp3`, `tictac.mp3`, `alarma.mp3`, `latido.mp3`, `metal.mp3`, `campana.mp3` + `licencia.json`.
    - **Piezas compartidas nuevas para Shorts dinámicos (`026`+):** `src/comun/shorts/EfectosSfx.tsx` (`PistaSfx`), `src/comun/shorts/CamaraShort.tsx` (`CamaraShort` con zooms y sacudidas amortiguadas + `GanchoChoque` sin píldora burocrática) y `src/comun/shorts/AjoCinetico.tsx` (movimiento libre por todo el lienzo, rotación y *squash & stretch*).
    - **Narraciones con Santiago (`eleven_v4`) generadas:** `public/026..029/voz-v1/` (3 escenas cada uno, 29–31 s).
    - **Nueva regla permanente de animación cinética (2026-12-17, aprobada con el piloto `026`):** tras el feedback del usuario ("no me gusta que Ajo se quede al medio haciendo lo mismo, necesito que sea más dinámico"), se guardó en `CLAUDE.md` y `.agents/skills/curiosolote-storyboard-dinamico/SKILL.md` la arquitectura obligatoria de **4–5 planos independientes por Short** (`Planos.tsx`), con cortes secos cada 4–6 s, pantallas partidas 50/50, cortes anatómicos a pantalla completa y Ajo recorriendo todo el encuadre con *squash & stretch* (sin tarjetas rectangulares repetitivas arriba).
    - **Los 4 Shorts reconstruidos en 5 planos cinéticos, revisados visualmente, APROBADOS por el usuario (`2026-12-17`), protegidos (`attrib +R`), subidos y programados en YouTube con subtítulos `es-419` (Opción A aplicada: `026` y `027` adelantados al 18 y 19-dic, moviendo `017` y `018` al 27-dic; 1 normal + 1 Navidad hasta el 23-dic; 24 y 25-dic libres; 0 choques):**
      - **Vie 18-dic 15:00 AR · `026` v1** (*¿Qué pasaría si cayeras en lava real? (No te hundes)* · `30,67 s`, `13,53 MB`, RMS `-17,7 dBFS`, pico `-1,5 dBFS`): https://youtu.be/xrjo8ztU2ho · Studio: https://studio.youtube.com/video/xrjo8ztU2ho/edit
      - **Sáb 19-dic 15:00 AR · `027` v1** (*¿Qué pasaría si no parpadearas 24 horas? (Reto en vivo)* · `30,57 s`, `13,79 MB`, RMS `-18,1 dBFS`, pico `-2,4 dBFS`): https://youtu.be/QHRQuhHRb64 · Studio: https://studio.youtube.com/video/QHRQuhHRb64/edit
      - **Mié 30-dic 15:00 AR · `028` v1** (*¿Qué pasaría si tus huesos fueran de acero?* · `31,33 s`, `12,82 MB`, RMS `-18,0 dBFS`, pico `-3,0 dBFS`): https://youtu.be/a9xc9tl6YjY · Studio: https://studio.youtube.com/video/a9xc9tl6YjY/edit
      - **Jue 31-dic 15:00 AR · `029` v1** (*¿Qué pasaría si la gravedad se duplicara 1 minuto?* · `31,97 s`, `14,36 MB`, RMS `-18,2 dBFS`, pico `-1,6 dBFS`): https://youtu.be/gV6uJgw-8qc · Studio: https://studio.youtube.com/video/gV6uJgw-8qc/edit
      - **Reacomodados al Dom 27-dic:** `017` (*arañas*, `dDC4y1wHswk`) → `15:00 AR` · `018` (*libros vs. camiones*, `cehCwNxB9hA`) → `19:00 AR`.
      - **Registros:** `episodios/026..029/publicacion/subidas-v1.json` y `episodios/017..018/publicacion/subidas-v1.json`.
    - **Pruebas:** `npm.cmd run lint` (ESLint + TypeScript) con 0 errores; inspección visual de los 20 planos; medición de RMS/pico con `herramientas/revision/rms.mjs` (WAV temporales eliminados); verificación de agenda viva (`subir.mjs --agenda`: 26 videos programados, 0 choques).
- **Pendiente (no implementado aún):**
  - Cuando cada Short `026`–`029` se publique (18, 19, 30 y 31-dic): correr `subir.mjs <slug> v1 short --comentar` y fijar el comentario en Studio para activar el hilo de debate.
  - Guardar copia externa de los MP4 aprobados de `025 v1` y `026`–`029 v1` (no van a git).
  - En YouTube Studio (a mano, la API no lo permite): configurar **Pantalla final** en el largo `025` (`hrsKfaQiQW0`, enlazando `002 · ¿Qué pasa en tu cuerpo en un segundo?` + botón de suscripción) y enlazar **"Video relacionado"** en los 3 Shorts puente (`fHXsZImKHCk`, `PvGN_c4DJFs`, `2mycu99JCO8`) apuntando al largo `025` (`hrsKfaQiQW0`).
  - Cuando cada pieza se publique: correr `subir.mjs 025-por-que-ajo-regenera-su-cuerpo v1 <pieza> --comentar` y fijar el comentario en Studio.
  - Guardar copia externa de los MP4 aprobados de `025 v1` (no van a git).
  - Cuando el usuario lo pida más adelante: configurar flujo de trabajo en simultáneo con su compañero (scripts de sincronización en GitHub).
