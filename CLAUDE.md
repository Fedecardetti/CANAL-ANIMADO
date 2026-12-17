# Canal animado — instrucciones del proyecto

Este es el proyecto permanente de un canal de YouTube en español.
Los videos son 100 % animados y el objetivo es generar ingresos por sus
reproducciones. Toda la producción se hace desde la computadora, con
**Remotion** (videos escritos en React/TypeScript, con vista previa en el navegador).

## Reglas de trabajo

1. **Al empezar una sesión, leer `ESTADO.md`** para saber dónde quedamos.
2. **Al terminar cada tarea importante, actualizar `ESTADO.md`**: qué hicimos,
   qué decisiones tomamos, dónde están los entregables y cuál es el próximo paso.
3. **Todo se guarda dentro de este proyecto**: guiones, portadas, animaciones
   editables y videos exportados (ver "Estructura").
4. **Las versiones aprobadas no se tocan.** Una variante nueva siempre es una
   versión nueva (`v2`, `v3`…). Ver "Versiones y aprobación".
5. Solo el usuario aprueba una versión. Nunca marcar algo como aprobado sin que lo diga.
6. No publicar ni subir nada a YouTube ni a otro servicio sin pedirlo antes.
7. Escribir todo en español: textos en pantalla, guiones, títulos, descripciones y
   este tipo de documentos.

## Identidad del canal

Decidida el 2026-12-03 (ver `ESTADO.md`). Todo video nuevo la sigue salvo que el usuario diga otra cosa.

- **Nombre:** **Curiosolote**, identificador **@Curiosolote** (elegido el 2026-12-05). Lema del canal:
  "Tú preguntas, Ajo investiga" (sin prometer frecuencia de publicación). Foto, banner, descripción y
  hashtags en `canal/youtube/`.
- **Temática:** curiosidades y ciencia explicadas ("¿por qué…?", "¿qué pasaría si…?")
  para público general hispanohablante, no infantil.
- **Narración:** voz sintética (ElevenLabs, plan Starter) en **español neutro
  latinoamericano**, tuteando al espectador; nada de voseo ni modismos de un solo país.
  El guion es la fuente del texto que se convierte en voz.
- **Formato:** videos largos de **8 a 10 minutos** (1920×1080; desde 8 minutos YouTube habilita anuncios intermedios; meta operativa: **1 largo por semana** para construir las 4.000 horas de monetización), más Shorts (1080×1920, **32–38 s en bucle limpio sin `"Suscríbete"` hablado ni tarjeta fija**) conectados al largo del mismo tema mediante **"Video relacionado"** en Studio. **Prioridad temática validada (2026-12-16):** **Cuerpo humano y Física extrema con "tú" adentro** (promedio 2.569 vistas en Shorts y 2,3× más vistas en largos frente a astronomía/tecnología abstracta).
- **Estilo visual:** mezcla de tres recursos:
  - **Ilustración plana** como base: formas simples, colores planos, luces suaves
    (como la prueba `000`).
  - **Personaje recurrente: Ajo**, un ajolote científico con lupa que presenta, pregunta y
    reacciona. Vive en `src/comun/ajo/` (`Ajo.tsx` para versiones aprobadas `001`–`024`, y
    `AjoArticulado.tsx` desde `025`+ con brazos y patas proporcionalmente más largos, articulados
    y con capa de rayos X sobre su propio cuerpo). **Regla permanente de actuación y dinamismo
    (actualizada 2026-12-17):**
    1. **Ajo vive la acción en su propio cuerpo, no al costado con un sombrero:** si el guion
       dice que un ajolote pierde una pata y le vuelve a crecer, es **la propia pata de Ajo**
       la que desaparece y se regenera bajo rayos X (mostrando hueso, músculo, nervios y piel en
       su propio cuerpo); si menciona su corazón, médula o cerebro, el rayo X recorre el cuerpo
       de Ajo; si menciona escalar ADN, tirar de una caja fuerte, jalar una palanca, pegar cinta,
       remar o nadar, sus brazos y patas articulados ejecutan físicamente el movimiento.
    2. **Proporciones armoniosas y extremidades visibles:** en `AjoArticulado`, las patas y brazos
       son proporcionalmente más largos y articulados (hombro/codo/mano, cadera/rodilla/pie) para
       que las acciones y rayos X en sus extremidades se vean claros y vistosos sin deformar el
       personaje.
    3. **Contenido visual dinámico con cortes de plano reales (cero Ajo estacionado al medio):**
       **Prohibido dejar a Ajo quieto en el centro de la pantalla mientras solo cambian tarjetas o
       cajas de datos encima.** En Shorts (y bloques de largos), dividir cada video en **4–5 planos
       independientes** con **cortes secos cada 4–6 segundos** (referente aprobado por el usuario:
       `026/v1/Planos.tsx`): cada plano tiene su propio escenario/encuadre (plano abierto de acción,
       primer plano extremo, pantalla partida 50/50, corte anatómico o túnel a pantalla completa,
       balanza/máquina interactiva). Ajo **recorre todo el encuadre** (cae en arco, rebota con
       *squash & stretch*, gira, sale catapultado, se achica dentro de un vaso sanguíneo o túnel
       óseo, o se acerca a cámara), con líneas de velocidad, partículas e **infografía/tipografía
       cinética integrada en la escena** en vez de cajas rectangulares flotantes arriba. Usar
       `CamaraShort` + `PistaSfx` (`public/comun/efectos/`) en cada corte e impacto.
  - **Paleta del canal y fondos temáticos** (actualizada 2026-12-17): acentos base en `src/comun/paleta.ts`
    (Ámbar `#f4c430`, Turquesa `#2a9d8f`, Coral `#e63946`, Violeta `#7b61ff`, Crema `#fff4d2`; Ajo: rosa
    `#f6a5c0`, branquias `#e05a8f`). **Regla permanente de fondos (2026-12-17):** no repetir siempre el
    mismo fondo azul noche/violeta (`#0b0d17`/`#2b3160`); elegir una paleta y estética de fondo propia según
    el estilo y tema de cada video (por ejemplo, verde esmeralda acuático para biología/Xochimilco,
    terracota/burdeos cálido para cuerpo humano, crema/papel editorial para esquemas didácticos, grafito
    cálido o arena para ingeniería/historia), garantizando siempre alto contraste para Ajo y los subtítulos.
  - **Infografía animada** (gráficos, esquemas, íconos, texto en movimiento) para las
    partes que explican datos o procesos.

El perfil de voz del narrador (a quién le hablamos, cómo habla, qué nunca dice, qué voz
sintética usamos) está en `canal/voz.md`. Todo guion lo respeta.

## Requisitos por ser un canal monetizado

- Todo el contenido debe ser original o tener licencia que permita uso comercial:
  música, efectos de sonido, fuentes tipográficas, imágenes y voces. Cada recurso
  externo se anota con su fuente y licencia en el guion del episodio (si el guion ya está
  aprobado, en `episodios/<NNN-slug>/recursos.md`). Sin licencia clara, no se usa.
- Contenido apto para anunciantes (sin violencia gráfica, lenguaje fuerte ni temas
  sensibles que limiten los anuncios), salvo que el usuario decida otra cosa.
- No recrear personajes, marcas ni obras de terceros.
- Cada video necesita un guion propio que aporte algo: YouTube no monetiza contenido
  repetitivo o producido en serie con plantillas. Esto importa especialmente con voz
  sintética. Las piezas reutilizables están bien; los videos clonados, no.
- Los datos científicos se verifican en fuentes confiables, que se anotan en el guion.
- Los efectos de sonido de `https://remotion.media/…` (que aparecen en la skill
  `remotion-markup`) no se usan: su licencia no está clara y varios son sonidos de memes,
  programas o marcas de terceros. Los efectos se generan con la skill `sound-effects`
  o salen de una fuente con licencia comercial anotada en el guion.
- Licencia de Remotion: gratuita para personas y empresas de hasta 3 personas.
  Si el proyecto crece más allá de eso, revisar https://www.remotion.dev/docs/license

## Estructura

```
canal-animado/
├── CLAUDE.md                     instrucciones y reglas del canal (este archivo; fuente común para todos los asistentes)
├── AGENTS.md                     punto de entrada para Codex u otros asistentes: remite a este archivo y a ESTADO.md
├── ESTADO.md                     bitácora: hecho, decisiones, entregables, próximo paso
├── canal/                        piezas del canal (no de un episodio)
│   ├── voz.md                    perfil de voz del narrador (lo usan los guiones y las skills yt-*)
│   ├── pruebas-de-voz/           muestras usadas para elegir la voz
│   ├── pruebas-de-musica/        muestras usadas para elegir el estilo de música
│   ├── personaje/                láminas de diseño del personaje (PNG exportados)
│   └── youtube/                  identidad del canal en YouTube: foto, banner, marca de agua y textos
├── plantillas/guion.md           plantilla para los guiones
├── plantillas/subida.json        plantilla de lo que se sube a YouTube de cada episodio
├── episodios/<NNN-slug>/         ENTREGABLES de cada video
│   ├── guion/                    <NNN-slug>-guion-v<N>.md
│   ├── narracion/                <NNN-slug>-narracion-v<N>.mp3 (todas las escenas juntas, para escuchar)
│   ├── portada/                  <NNN-slug>-portada-v<N>.png
│   ├── recursos.md               recursos externos y licencias que se suman después del guion
│   ├── publicacion/              textos para YouTube; subida-v<N>.json (qué subir) y subidas-v<N>.json (registro)
│   └── exportado/                <NNN-slug>-v<N>.mp4
├── src/                          ANIMACIONES EDITABLES (código Remotion)
│   ├── Root.tsx                  registro de todas las composiciones
│   ├── comun/                    piezas reutilizables entre videos (personajes, fondos, estilos)
│   ├── canal/                    código de las piezas del canal (propuestas y diseño del personaje)
│   └── episodios/<NNN-slug>/v<N>/  código de cada versión de cada video
├── herramientas/                 programas de producción (generar voz, música y efectos con ElevenLabs,
│                                 y subir a YouTube con subir.mjs); su .env guarda la clave y Remotion no lo lee;
│                                 credenciales-youtube/ guarda la credencial de YouTube (fuera de git);
│                                 revision/ tiene herramientas para revisar fotogramas y niveles de audio
└── public/<NNN-slug>/            audio, imágenes y otros recursos de cada video (usar con staticFile())
    └── voz-v<N>/                 escena-NN.mp3 + escena-NN.json (tiempo de cada palabra) + narracion.json (duraciones)
```

- `NNN` es el número de episodio con tres dígitos. `000` está reservado para pruebas;
  los videos reales empiezan en `001`.
- `slug` va en minúsculas, sin tildes ni espacios, con guiones: `001-por-que-el-cielo-es-azul`.
- Los Shorts usan el mismo esquema con el sufijo `-short`: `001-por-que-el-cielo-es-azul-short-v1.mp4`.

## Versiones y aprobación

- Todo entregable lleva sufijo de versión: `-v1`, `-v2`…
- El estado de cada pieza (borrador / aprobado / publicado) se lleva en la tabla
  "Entregables" de `ESTADO.md`.
- Mientras una versión está en borrador se edita directamente.
- **Cuando el usuario aprueba una versión:**
  1. Marcarla como aprobada en `ESTADO.md` (con fecha).
  2. Proteger los archivos exportados como solo lectura:
     `attrib +R "episodios\<NNN-slug>\exportado\<archivo>.mp4"` (igual para la portada).
  3. Proponer un commit de git con el mensaje `Aprobado: <NNN> v<N>`.
- **Para preparar una variante de algo aprobado:**
  - Guion: copiar `…-guion-v1.md` a `…-guion-v2.md` y editar la copia.
  - Animación: copiar la carpeta `src/episodios/<NNN-slug>/v1/` a `v2/`, registrar en
    `Root.tsx` una composición nueva (`Ep<NNN>-Video-v2`) y editar solo la copia.
    La composición `v1` sigue registrada y se puede volver a exportar igual que antes.
  - Exportado y portada: siempre a un archivo nuevo con el número de versión nuevo.
- Lo que se use en más de un video va a `src/comun/`. Si se cambia algo de `src/comun/`
  que usa una versión aprobada, comprobar que esa versión se siga viendo igual
  (exportar un fotograma y comparar) o copiar la pieza dentro del episodio antes de cambiarla.

### IDs de las composiciones

`Ep<NNN>-Video-v<N>`, `Ep<NNN>-Portada-v<N>` y, para Shorts, `Ep<NNN>-Short-v<N>`.
Ejemplo: `Ep001-Video-v2`.

## Comandos

Todos se ejecutan en PowerShell desde la carpeta del proyecto (`C:\Users\pablo\canal-animado`).

| Para… | Comando |
|---|---|
| Instalar dependencias (primera vez o si falta `node_modules`) | `npm install` |
| **Abrir la vista previa** (Remotion Studio en el navegador) | `npm run dev`, o doble clic en `abrir-studio.cmd`. Si PowerShell dice "la ejecución de scripts está deshabilitada" (lo normal en Windows), usar `npm.cmd run dev`; lo mismo vale para `npx` → `npx.cmd` |
| Ver qué composiciones hay | `npx remotion compositions` |
| **Exportar un video** | `npx remotion render Ep001-Video-v1 episodios/001-slug/exportado/001-slug-v1.mp4` |
| Re-exportar un **borrador** sobre el mismo archivo | agregar `--overwrite` al comando anterior |
| **Exportar la portada** | `npx remotion still Ep001-Portada-v1 episodios/001-slug/portada/001-slug-portada-v1.png` |
| Exportar la lámina de propuestas del personaje | `npx remotion still Canal-Personaje-Propuestas-v1 canal/personaje/propuestas-personaje-v1.png` |
| Exportar la hoja de personaje de Ajo | `npx remotion still Canal-Personaje-Ajo-Hoja-v1 canal/personaje/ajo-hoja-v1.png` |
| Exportar las imágenes del canal de YouTube (foto, banner, marca de agua, lámina) | `npx remotion still Canal-Banner-v1 canal/youtube/banner-v1.png` (igual con `Canal-Perfil-v1`, `Canal-PerfilTurquesa-v1`, `Canal-MarcaDeAgua-v1` y `Canal-YouTube-Vista-v1`; nombres de archivo en `canal/youtube/canal-youtube-v1.md`) |
| Exportar un solo fotograma para revisar | `npx remotion still Ep001-Video-v1 revision.png --frame=120` |
| Exportar varios fotogramas de una vez (empaqueta una sola vez) | `node herramientas/revision/fotogramas.mjs <carpeta> Ep001-v1-E07:50,260,400 Ep001-Video-v1:300` |
| Generar los subtítulos (.srt) de un Short vertical, desde su código | `node herramientas/subtitulos-shorts.mjs src/episodios/<NNN-slug>/v1/Short.tsx episodios/<NNN-slug>/subtitulos/<NNN-slug>-short-v1.srt` |
| Juntar esos fotogramas en una hoja de contacto | `powershell -NoProfile -ExecutionPolicy Bypass -File herramientas/revision/hoja.ps1 <carpeta> <hoja.jpg>` |
| Medir el nivel de audio (pasar antes a WAV mono) | `npx remotion ffmpeg -i audio.mp3 -ac 1 -c:a pcm_s16le audio.wav` y luego `node herramientas/revision/perfil.mjs audio.wav 0.5` (cada 0,5 s) o `node herramientas/revision/rms.mjs audio.wav` (total) |
| Revisar que el código no tenga errores | `npm run lint` |
| Buscar voces en español (gratis) | `cd herramientas; node buscar-voces.mjs --acento "latin american" --uso narrative_story` |
| Generar muestras de voz (**gasta créditos**) | `cd herramientas; node muestras-voz.mjs` |
| **Generar la narración** de un guion aprobado (**gasta créditos**; no repite escenas existentes) | `cd herramientas; node narrar.mjs 001-slug v1` |
| Regenerar solo algunas escenas de un borrador | `cd herramientas; node narrar.mjs 001-slug v1 --forzar 5,7` |
| Generar una muestra de música (**gasta créditos**, ≈ 12,5 por segundo) | `cd herramientas; node musica.mjs muestra canal/pruebas-de-musica/nombre.mp3 30 "descripción"` |
| Generar la música completa de un episodio (**gasta créditos**) | `cd herramientas; node musica.mjs plan public/001-slug/musica/plan-v1.json public/001-slug/musica/musica-v1.mp3` |
| Verificar la clave de ElevenLabs | `cd herramientas; npx -y @elevenlabs/cli@latest onboard check --env-path .env` |
| Autorizar la subida a YouTube (una vez; configuración en `herramientas/subir-youtube.md`) | `cd herramientas; node subir.mjs --autorizar` |
| Comprobar que la autorización de YouTube siga vigente (no sube nada) | `cd herramientas; node subir.mjs --verificar` |
| Ver la agenda real de videos Privados/Programados en YouTube (solo lectura; usar antes de programar) | `cd herramientas; node subir.mjs --agenda` |
| Ver qué piezas de un episodio hay para subir | `cd herramientas; node subir.mjs 001-slug v1` |
| Revisar una subida sin conectarse | `cd herramientas; node subir.mjs 001-slug v1 video --simular` |
| **Subir a YouTube** un video aprobado (**como Privado**; solo cuando el usuario lo pide) | `cd herramientas; node subir.mjs 001-slug v1 video` (o `short-01`…) |
| Subir y programar la publicación (la fecha la da el usuario) | agregar `--programar "2026-12-12 18:00"`; si la pieza ya está subida y Privada, la programa (o le cambia la fecha) sin volver a subirla |
| Ver el antes y el después de un cambio en un video ya subido (no cambia nada) | agregar `--simular` a cualquiera de las cuatro de abajo |
| Cambiar título, descripción y etiquetas de un video **ya subido** (los toma de `subida-v<N>.json`; solo cuando el usuario lo pide) | `cd herramientas; node subir.mjs 001-slug v2 short-01 --actualizar` |
| Subir o cambiar la portada de un video largo **ya subido** (la toma de `subida-v<N>.json`; solo cuando el usuario lo pide) | `cd herramientas; node subir.mjs 001-slug v1 video --portada` |
| Pasar un video subido a No listado o Privado (nunca a Público; solo cuando el usuario lo pide) | `cd herramientas; node subir.mjs 001-slug v1 short-01 --visibilidad no-listado` |
| Publicar desde el canal el `comentario` de la pieza (**es público**; solo cuando el usuario lo pide; fijarlo es a mano en Studio) | `cd herramientas; node subir.mjs 001-slug v2 short-01 --comentar` |
| Autorizar la subida de Shorts a TikTok (una vez; guía en `herramientas/subir-tiktok.md`) | `cd herramientas; node subir-tiktok.mjs --autorizar` |
| Comprobar que la autorización de TikTok siga vigente (no sube nada) | `cd herramientas; node subir-tiktok.mjs --verificar` |
| Ver qué Shorts hay para TikTok o simular una subida (muestra el texto listo para pegar) | `cd herramientas; node subir-tiktok.mjs 009-slug v1 [short --simular]` |
| **Enviar un Short aprobado a Borradores (Inbox) de TikTok** (no publica; solo cuando el usuario lo pide) | `cd herramientas; node subir-tiktok.mjs 009-slug v1 short` |

Notas:
- La vista previa se recarga sola al guardar cambios en `src/`. Se cierra con `Ctrl+C`
  en la terminal.
- Exportar **no pisa archivos existentes** (`remotion.config.ts` lo impide). Si el
  archivo ya existe y es un borrador, usar `--overwrite`. Nunca usar `--overwrite`
  sobre una versión aprobada.
- Los `.mp4` exportados quedan en `episodios/*/exportado/` pero no se suben a git
  porque son pesados. Para tener copia de seguridad hay que copiarlos aparte
  (disco externo o nube).
- Antes de exportar un video, revisar unos fotogramas clave con `still` y verificar
  la duración y la resolución de la composición.

## Formatos

| Pieza | Resolución | Otros |
|---|---|---|
| Video principal | 1920×1080, 30 fps | MP4 H.264 (lo que Remotion exporta por defecto) |
| Short | 1080×1920, 30 fps | hasta 3 minutos |
| Portada | 1280×720 | PNG o JPG, menos de 2 MB; legible en tamaño chico |

## Flujo de producción de cada video

1. **Idea** → anotarla en `ESTADO.md`.
2. **Guion** → copiar `plantillas/guion.md` a `episodios/<NNN-slug>/guion/` → el usuario lo aprueba.
3. **Animación** → código en `src/episodios/<NNN-slug>/v1/`, registrar la composición en
   `Root.tsx`, abrir la vista previa y ajustar con el usuario.
4. **Portada** → composición `Ep<NNN>-Portada-v1` → exportar con `still` → aprobación.
5. **Exportar** el video → revisarlo → aprobación (marcar, proteger, commit).
6. **Subida** → cuando el usuario lo pide, `herramientas/subir.mjs` sube las piezas aprobadas como Privado
   (textos en `episodios/<NNN-slug>/publicacion/subida-v<N>.json`). Pantalla final y tarjetas van a mano en Studio.
7. **Publicación** → la decide el usuario (en Studio, o con la fecha que él pida para `--programar`);
   anotar fecha, título final y enlace en `ESTADO.md`.

## Skills instaladas y cómo usarlas en este proyecto

Están en `.agents/skills/`, enlazadas desde `.claude/skills/`. Las de Remotion se
instalaron con `npx skills` (figuran en `skills-lock.json`). Las demás se instalaron a mano
después de revisarlas, así que `npx skills update` no las actualiza.

| Paso | Skill |
|---|---|
| Ideas y competencia | `yt-viral`, `yt-plan` |
| Guion y gancho | `yt-script` (+ `plantillas/guion.md`) |
| Voz sintética | `text-to-speech` (ElevenLabs); primera configuración con `onboarding`, clave rota con `setup-api-key` |
| Música y efectos | `music`, `sound-effects` (ElevenLabs) |
| Animación | `remotion-best-practices`, `remotion-markup`, `remotion-interactivity`, `remotion-elements` |
| Dirección de escenas y actuación de Ajo | `animated-video` y `svg-character-animation` (instaladas a mano; prueba en `000-prueba-skills`) |
| Subtítulos | `remotion-captions` (transcribe localmente con Whisper, gratis) |
| Vista previa y exportación | `remotion-studio`, `remotion-render` |
| Título y portada | `yt-package` |
| Descripción y capítulos | `yt-seo`, `yt-chapters` |
| Shorts | `yt-shorts` |
| Después de publicar | `yt-retention`, `yt-comment`, `yt-audit` |
| No aplica a este canal | `video-editor` y `yt-edit` (son para editar grabaciones con cámara) |

Adaptaciones obligatorias:

- **Perfil de voz:** las skills `yt-*` piden `~/.claude/youtube/voice.md`. En este proyecto
  se usa `canal/voz.md`. No crear el archivo global ni pedir "tres videos propios": el
  canal no tiene, el perfil sale de `canal/voz.md`.
- **Idioma:** los scripts de Python de las skills `yt-*` están hechos para inglés. Sus
  listas de palabras no reconocen el español, así que `hookscore.py` subestima ganchos en
  español (por ejemplo, no detecta "tú"/"vos" ni "por qué") y `chapters.py`/`deadair.py` no
  filtran palabras vacías en español. Usar sus criterios como guía, no sus puntajes. Lo que
  sí vale igual: largos de título (`title.py`), reglas de capítulos y lectura de retención.
- **Dónde se guarda lo que producen:** el guion de `yt-script` va al formato de
  `plantillas/guion.md` en `episodios/<NNN-slug>/guion/` (las marcas `[ON SCREEN: …]`
  van a la columna "Animación"). Títulos, portada, descripción, capítulos y Shorts
  propuestos se agregan al final de ese mismo guion.
- **"Ship it, or change it?":** estas skills terminan preguntando si se aprueba. Eso
  coincide con la regla de este proyecto: aprueba el usuario y nada se publica sin él.
- **ElevenLabs:**
  - La clave va en **`herramientas/.env`**, nunca en el `.env` ni en el `.env.local` de la
    raíz: Remotion inyecta todas las variables de esos archivos en la página de la vista
    previa y en el paquete que exporta. Los programas que generan audio viven en
    `herramientas/` y leen su propio `.env`. Todos los `.env` están en `.gitignore`.
  - Nunca pedir la clave ni aceptarla en el chat, nunca leer ni mostrar ningún `.env`,
    nunca escribirla en el código.
  - La cuenta tiene plan Starter (contratado el 2026-12-03), que permite uso comercial.
  - Usar `eleven_v4`, `language_code="es"` y la voz anotada en `canal/voz.md`.
  - La narración se genera con `herramientas/narrar.mjs` (una escena por archivo, con
    `previous_text`/`next_text`, en `public/<NNN-slug>/voz-v<N>/`). Cada escena trae un
    `.json` con el tiempo de cada palabra: usarlo para los subtítulos y para sincronizar
    la animación con lo que se dice. La música va en `public/<NNN-slug>/musica/` y los
    efectos en `public/<NNN-slug>/efectos/`.
  - La duración de cada escena de la animación sale de `narracion.json`, más una pausa
    entre escenas. Si la narración no llega a 8 minutos, se completa con pausas y con la
    pantalla final de YouTube (10–20 s), nunca con texto de relleno.
  - Cada generación consume créditos pagos: no regenerar audio sin necesidad y preguntar
    antes de generar un video completo.
- **YouTube (subida):** la credencial y la autorización de `herramientas/subir.mjs` están en
  `herramientas/credenciales-youtube/` (en `.gitignore`). Nunca leer ni mostrar esos archivos ni pedir su
  contenido en el chat; los crea el usuario (`herramientas/subir-youtube.md`). El programa solo sube videos en
  solo lectura (aprobados), siempre como Privado y solo al canal Curiosolote. Sobre un video ya subido puede
  cambiar los textos, subir/reemplazar la portada (videos largos), pasarlo a No listado o Privado y publicar el comentario del canal, siempre a pedido del
  usuario y después de mostrarle la simulación; nunca lo hace público. Ojo: `--visibilidad privado` cancela una
  publicación programada.
- **TikTok (subida de Shorts):** la credencial y la autorización de `herramientas/subir-tiktok.mjs` van en
  `herramientas/credenciales-tiktok/` (en `.gitignore`). Nunca leer ni mostrar esos archivos ni pedir su
  contenido en el chat; los crea el usuario (`herramientas/subir-tiktok.md`). El programa solo envía Shorts
  aprobados (en solo lectura) a la bandeja de Borradores/Inbox (`video.upload`), nunca publica solo, y muestra el
  texto listo para pegar en la app.
- **Descripción de los Shorts:** corta. El dato en una o dos frases, la pregunta del final, la fuente nombrada sin
  enlace (en los Shorts los enlaces no se pueden tocar; los enlaces completos quedan en el guion) y los hashtags
  de la regla del canal: de 3 a 5, sin tildes, `#Ciencia` primero y `#Curiosolote` al final (sección 5 de
  `canal/youtube/canal-youtube-v2.md`). Ejemplo en `plantillas/subida.json`.

## Código

- Remotion 4.0.548, React 19, TypeScript. Antes de escribir animaciones, consultar las
  skills `remotion-*` del proyecto (`.claude/skills/`), en especial `remotion-best-practices`.
- Todo movimiento se anima a partir de `useCurrentFrame()` (con `interpolate`, `spring`,
  `Easing`). Las transiciones y animaciones de CSS no se exportan bien: no usarlas.
- Usar `Interactive.*` para las capas, así se pueden ajustar desde Remotion Studio.
- Recursos en `public/<NNN-slug>/` y cargarlos con `staticFile()`.
- Después de cambiar código, correr `npm run lint`.
