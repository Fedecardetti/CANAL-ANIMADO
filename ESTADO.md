# Estado del proyecto

_Última actualización: 2026-12-05 · Lo leen Claude Code y Codex al empezar cada sesión (ver `AGENTS.md`).
Las reglas del canal están en `CLAUDE.md`; este archivo solo dice dónde estamos._

## En una línea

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
2026-12-05) tienen su **guion v1** y su **narración v1 aprobados** (2026-12-05); se están animando.

## Próxima tarea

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
- **El Niño en pausa:** guion v1 (borrador, nunca aprobado), narración v1 y animación parcial en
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
- **Animación (en curso):** vertical 1080×1920 en `src/episodios/<slug>/v1/`, composición
  `Ep00N-Short-v1`, con el rótulo **¿QUÉ PASARÍA SI…?** y subtítulos grandes como los Shorts del 001.
  El usuario pidió que sean "entretenidas y con un fondo correspondiente a lo que se habla".
- La idea 1 cambió de "se apagara" a "desapareciera": si el Sol solo se apagara, su masa seguiría ahí y
  la Tierra seguiría en órbita, así que lo de la gravedad no sería cierto.

**001** (pendiente desde el 2026-12-03):

1. **El usuario mira el MP4 y decide si lo aprueba**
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
| Guion 001 v1 | `episodios/001-si-la-tierra-dejara-de-girar/guion/001-si-la-tierra-dejara-de-girar-guion-v1.md` | 2026-12-03 | Solo lectura · commit `3ba0af0` |
| Guion 003 v1, "Voyager 1: lo más lejos que llegamos" (17 escenas, 1.289 palabras, ≈ 8:55 de video estimado; gancho 70/100; 24 datos con fuente o cálculo) | `episodios/003-voyager-1/guion/003-voyager-1-guion-v1.md` | 2026-12-05 | Solo lectura · commit `7e94991` |
| Narración 003 v1 (17 escenas, 8:22, voz Santiago; niveles parejos: −17,7 a −18,2 dBFS RMS, picos ≤ −2,2 dBFS) | `public/003-voyager-1/voz-v1/` (`escena-NN.mp3`, `escena-NN.json`, `narracion.json`) · todo junto en `episodios/003-voyager-1/narracion/003-voyager-1-narracion-v1.mp3` | 2026-12-05 | Solo lectura · commit `66ba24b` |
| Guiones v1 de los Shorts 004–007 "¿Qué pasaría si…?" de 30 s: Sol que desaparece (73 palabras), túnel que atraviesa la Tierra (73), tocar una nube (73), regenerarte como un ajolote (70) | `episodios/004-si-el-sol-desapareciera/guion/004-si-el-sol-desapareciera-guion-v1.md` · `episodios/005-tunel-a-traves-de-la-tierra/guion/005-tunel-a-traves-de-la-tierra-guion-v1.md` · `episodios/006-tocar-una-nube/guion/006-tocar-una-nube-guion-v1.md` · `episodios/007-regenerarte-como-un-ajolote/guion/007-regenerarte-como-un-ajolote-guion-v1.md` | 2026-12-05 | Solo lectura · commit `b5cb4df` |
| Narración v1 de los Shorts 004–007 (voz Santiago, tres escenas cada uno): 004 = 32,99 s · 005 = 28,97 s · 006 = 27,48 s · 007 = 29,49 s; niveles parejos (−17,6 a −18,7 dBFS RMS, picos ≤ −2,4 dBFS) | `public/004-si-el-sol-desapareciera/voz-v1/` … `public/007-regenerarte-como-un-ajolote/voz-v1/` (`escena-NN.mp3`, `escena-NN.json`, `narracion.json`) · todo junto en `episodios/<slug>/narracion/<slug>-narracion-v1.mp3` | 2026-12-05 | Solo lectura · commit "Aprobado: 004–007 narración v1" |
| Narración 001 v1 (18 escenas, 7:30, voz Santiago) | `public/001-si-la-tierra-dejara-de-girar/voz-v1/` (`escena-NN.mp3`, `escena-NN.json` con el tiempo de cada palabra, `narracion.json` con las duraciones) · todo junto en `episodios/001-si-la-tierra-dejara-de-girar/narracion/001-si-la-tierra-dejara-de-girar-narracion-v1.mp3` | 2026-12-03 | Solo lectura · commit `3ba0af0` |
| Personaje Ajo v1 (6 expresiones, 6 poses, movimientos propios) | `src/comun/ajo/Ajo.tsx` · hoja `canal/personaje/ajo-hoja-v1.png` · hoja y demostración en `src/canal/personaje/ajo-v1/` (composiciones `Canal-Personaje-Ajo-Hoja-v1`, `Canal-Personaje-Ajo-Animacion-v1`) | 2026-12-03 | PNG solo lectura · commit `bfa78b7` |
| Paleta del canal | `src/comun/paleta.ts` (colores también en `CLAUDE.md`) | 2026-12-03 | Commit `bfa78b7` |
| Propuestas de personaje (se eligió la B, Ajo) | `canal/personaje/propuestas-personaje-v1.png` · código en `src/canal/personaje/propuestas-v1/` | 2026-12-03 | Solo lectura · commit `bfa78b7` |
| Estilo de música del 001: muestra A, "electrónica curiosa" | Muestra en `canal/pruebas-de-musica/a-electronica-curiosa.mp3` | 2026-12-03 (elegida) | — |

### En borrador (se edita directamente)

| Pieza | Ruta | Estado |
|---|---|---|
| **Video 001 v1** completo: 18 escenas + pantalla final de 20 s, fundidos de 12 fotogramas, 14.613 fotogramas = 8:07,1 a 30 fps, 1920×1080 | Composición `Ep001-Video-v1` → `src/episodios/001-si-la-tierra-dejara-de-girar/v1/Video.tsx` | Al usuario le gustó; no está aprobado |
| Escenas sueltas del 001 (cada una con su voz y sin música, para revisarlas solas) | `src/episodios/001-si-la-tierra-dejara-de-girar/v1/escenas/E01Gancho.tsx` … `E18Cierre.tsx` y `Final.tsx`; composiciones `Ep001-v1-E01` … `Ep001-v1-E18` y `Ep001-v1-Final` (carpeta `Ep001-v1-escenas` en Studio) | Borrador |
| Objetos propios del 001 | `src/episodios/001-si-la-tierra-dejara-de-girar/v1/objetos/` (`Vehiculos.tsx`: cabina de avión, auto · `Calle.tsx`: calle, silla, mar, viento · `Naturaleza.tsx`: tornado, huracán, pingüino, trompo, dinosaurio, concha fósil) | Borrador |
| Música del 001 v1 (8:07, instrumental, 10 tramos que siguen el arco del video) | Pista `public/001-si-la-tierra-dejara-de-girar/musica/musica-v1.mp3` · plan con el que se generó `public/001-si-la-tierra-dejara-de-girar/musica/plan-v1.json` · mezcla en `src/episodios/001-si-la-tierra-dejara-de-girar/v1/Musica.tsx` | Integrada en `Ep001-Video-v1` |
| Exportación del 001 v1 (84,1 MB, H.264 + AAC estéreo 48 kHz) | `episodios/001-si-la-tierra-dejara-de-girar/exportado/001-si-la-tierra-dejara-de-girar-v1.mp4` | Exportada y verificada (2026-12-03); borrador, no aprobada; no está en git |
| Recursos externos y licencias del 001 (narración, tipografías, música) | `episodios/001-si-la-tierra-dejara-de-girar/recursos.md` | Al día |
| Piezas compartidas del canal | `src/comun/espacio/` (`Tierra.tsx` con giro y proyección esférica, `proyeccion.ts`, `continentes.ts`, `Luna.tsx` con caras, `Sol.tsx`, `Estrellas.tsx`, `MapaPlano.tsx`) · `src/comun/graficos/` (`Texto`, `Barra`, `Velocimetro`, `Ficha`, `Fondo`) · `src/comun/objetos/` (`Hogar.tsx`: sala y taza · `Accesorios.tsx`: gorros de Ajo · `Instrumentos.tsx`: reloj, calendario, termómetro, balanza, celular) · `src/comun/fuentes.ts` (tipografías y `formatearNumero`) | Borrador · lámina de referencia en la composición `Canal-Piezas-v1` (`src/canal/piezas-v1/Piezas.tsx`) |
| **Video 003 v1** completo: 17 escenas + pantalla final de 20 s (dos videos sugeridos y botón de suscripción), fundidos de 12 fotogramas, 16.120 fotogramas = 8:57 a 30 fps, 1920×1080; sin música ni efectos todavía | Composición `Ep003-Video-v1` → `src/episodios/003-voyager-1/v1/Video.tsx`; registro de todas sus composiciones en `v1/Registro.tsx` | Borrador (2026-12-05); falta la revisión del usuario |
| Escenas sueltas del 003 (cada una con su voz) | `src/episodios/003-voyager-1/v1/escenas/E01Gancho.tsx` … `E17Cierre.tsx` y `Final.tsx`; composiciones `Ep003-v1-E01` … `Ep003-v1-E17` y `Ep003-v1-Final` (carpeta `Ep003-v1-escenas`) | Borrador |
| Título y portada 003 v1: "¿Podemos perder la Voyager 1?" (29 caracteres, 100/100 en `title.py`) + portada 1280×720 con "¿HOLA?" (592 KB, se lee a 168×94) | `episodios/003-voyager-1/portada/003-voyager-1-portada-v1.png` · `src/episodios/003-voyager-1/v1/Portada.tsx` (composición `Ep003-Portada-v1`) · `episodios/003-voyager-1/publicacion/titulo-v1.txt` y `titulos-candidatos-v1.txt` | Borrador (2026-12-05) |
| Objetos y ayudas propios del 003 | `src/episodios/003-voyager-1/v1/objetos/Objetos.tsx` (disco de oro y su tapa, cohete, antena de 70 m, cinta, generador de plutonio, refrigerador, botella, íconos) · `v1/animar.ts` (aparecer, entrar con rebote, avanzar, punto de una curva) | Borrador |
| Piezas compartidas nuevas (2026-12-05) | `src/comun/espacio/Voyager.tsx` (la sonda, con señal, disco y cámara) · `src/comun/espacio/Planeta.tsx` (Júpiter, Saturno con anillos, Titán, etc.) · `Auriculares` y `Radio` en `src/comun/objetos/Accesorios.tsx` | Borrador · no cambian nada de lo que ya usaba el 001 |
| **Guion 002 v1**, "El Niño más fuerte desde 1950" (17 escenas, 1.347 palabras, ≈ 9:20 de video estimado; gancho 72/100; 22 datos con fuente) | `episodios/002-el-nino/guion/002-el-nino-guion-v1.md` | Borrador (2026-12-05); **en pausa** porque el usuario pidió otro tema |
| Perfil de voz del narrador | `canal/voz.md` | Borrador, en uso por los guiones |
| Prueba técnica 000 (no se publica) | `src/episodios/000-prueba-canal/v1/` · `episodios/000-prueba-canal/exportado/000-prueba-canal-v1.mp4` | Prueba |

### Herramientas

| Para qué | Ruta | Gasta créditos |
|---|---|---|
| Cliente de ElevenLabs compartido (lee la clave de `herramientas/.env`) | `herramientas/elevenlabs.mjs` | No |
| Buscar voces | `herramientas/buscar-voces.mjs` | No |
| Muestras de voz | `herramientas/muestras-voz.mjs` | Sí |
| Narración de un guion, una escena por archivo, con tiempos por palabra (`--forzar 5,7` regenera escenas; `--solo 1` narra solo esas, para probar pronunciación) | `herramientas/narrar.mjs` | Sí |
| Música: muestras cortas o pista completa desde un plan por tramos; no pisa archivos; informa los créditos que gastó | `herramientas/musica.mjs` | Sí (≈ 12,5 créditos por segundo) |
| Exportar varios fotogramas en JPEG empaquetando una sola vez | `herramientas/revision/fotogramas.mjs` | No |
| Hoja de contacto con esos fotogramas | `herramientas/revision/hoja.ps1` | No |
| Nivel de audio de un WAV (RMS total, o cada N segundos) | `herramientas/revision/rms.mjs`, `herramientas/revision/perfil.mjs` | No |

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

Usados: **16.284 de 40.000** (consultado a la API el 2026-12-05, después de narrar los Shorts 004–007;
quedan **23.716**). Desglose conocido: muestras de voz 424 · narración 001 v1 ≈ 2.530 · dos muestras
de música 750 · música completa del 001 6.089 · narración 002 v1 (otro asistente) · narración 003 v1
(7.158 caracteres) · narración de los Shorts 004–007 (1.598 caracteres en total).

## Ideas y pendientes que NO están implementados

- **Portada** `Ep001-Portada-v1`: no existe la composición.
- **Título final, descripción y capítulos.** En el guion hay un borrador de descripción y títulos
  posibles; faltan la versión final con las fuentes y los capítulos con tiempos del video exportado.
- **Efectos de sonido** (skill `sound-effects`; gastan créditos). No se propusieron todavía.
- **Subtítulos**: un SRT armado con los `escena-NN.json` (tiempos por palabra) o con `remotion-captions`.
- **Shorts**: hay tres ideas en el guion (escenas 3–4, 11–12 y 15–16); nada armado.
- **Música en las escenas sueltas**: hoy solo suena en `Ep001-Video-v1`.
- Decisiones del canal todavía abiertas: **nombre del canal** y **frecuencia de publicación**.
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

## Problemas conocidos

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
