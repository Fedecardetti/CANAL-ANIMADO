# Estado del proyecto

_Última actualización: 2026-12-03 · Lo leen Claude Code y Codex al empezar cada sesión (ver `AGENTS.md`).
Las reglas del canal están en `CLAUDE.md`; este archivo solo dice dónde estamos._

## En una línea

El video **001 "¿Qué pasaría si la Tierra dejara de girar?"** está animado completo (8:07, con
narración y música) y exportado a MP4. Es un **borrador**: al usuario le gustó, pero todavía no
lo aprobó.

## Próxima tarea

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
| Perfil de voz del narrador | `canal/voz.md` | Borrador, en uso por los guiones |
| Prueba técnica 000 (no se publica) | `src/episodios/000-prueba-canal/v1/` · `episodios/000-prueba-canal/exportado/000-prueba-canal-v1.mp4` | Prueba |

### Herramientas

| Para qué | Ruta | Gasta créditos |
|---|---|---|
| Cliente de ElevenLabs compartido (lee la clave de `herramientas/.env`) | `herramientas/elevenlabs.mjs` | No |
| Buscar voces | `herramientas/buscar-voces.mjs` | No |
| Muestras de voz | `herramientas/muestras-voz.mjs` | Sí |
| Narración de un guion, una escena por archivo, con tiempos por palabra | `herramientas/narrar.mjs` | Sí |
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

Usados: **9.793**. Desglose: muestras de voz 424 · narración 001 v1 ≈ 2.530 · dos muestras de
música 750 · música completa del 001 6.089.

## Ideas y pendientes que NO están implementados

- **Portada** `Ep001-Portada-v1`: no existe la composición.
- **Título final, descripción y capítulos.** En el guion hay un borrador de descripción y títulos
  posibles; faltan la versión final con las fuentes y los capítulos con tiempos del video exportado.
- **Efectos de sonido** (skill `sound-effects`; gastan créditos). No se propusieron todavía.
- **Subtítulos**: un SRT armado con los `escena-NN.json` (tiempos por palabra) o con `remotion-captions`.
- **Shorts**: hay tres ideas en el guion (escenas 3–4, 11–12 y 15–16); nada armado.
- **Música en las escenas sueltas**: hoy solo suena en `Ep001-Video-v1`.
- Decisiones del canal todavía abiertas: **nombre del canal** y **frecuencia de publicación**.

## Problemas conocidos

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
