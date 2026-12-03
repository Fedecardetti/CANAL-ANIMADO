# Estado del proyecto

_Última actualización: 2026-12-03_

## Próximo paso

1. **Animar el 001** en `src/episodios/001-si-la-tierra-dejara-de-girar/v1/`, con la duración de
   cada escena tomada de la narración, pausas entre escenas y pantalla final de 10–20 s
   para pasar los 8 minutos.

Decisiones que siguen pendientes:

- Nombre del canal.
- Frecuencia de publicación.

## Entregables

| Episodio | Pieza | Versión | Dónde está | Estado |
|---|---|---|---|---|
| 000 · prueba | Animación | v1 | `src/episodios/000-prueba-canal/v1/` (composición `Ep000-Video-v1`) | Prueba, no se publica |
| 000 · prueba | Video | v1 | `episodios/000-prueba-canal/exportado/000-prueba-canal-v1.mp4` | Prueba, no se publica |
| 001 · Si la Tierra dejara de girar | Guion | v1 | `episodios/001-si-la-tierra-dejara-de-girar/guion/001-si-la-tierra-dejara-de-girar-guion-v1.md` | Aprobado (2026-12-03), solo lectura |
| Canal | Propuestas de personaje + paleta | v1 | `canal/personaje/propuestas-personaje-v1.png` (código en `src/canal/personaje/propuestas-v1/`, composición `Canal-Personaje-Propuestas-v1`) | Elegida la B (Ajo) y aprobada la paleta (2026-12-03), solo lectura |
| Canal | Ajo: hoja de expresiones y poses | v1 | `canal/personaje/ajo-hoja-v1.png` (personaje en `src/comun/ajo/Ajo.tsx`; hoja y demostración en `src/canal/personaje/ajo-v1/`, composiciones `Canal-Personaje-Ajo-Hoja-v1` y `Canal-Personaje-Ajo-Animacion-v1`) | Aprobado (2026-12-03), solo lectura |
| 001 · Si la Tierra dejara de girar | Narración | v1 | `public/001-si-la-tierra-dejara-de-girar/voz-v1/` (18 escenas) · completa en `episodios/001-si-la-tierra-dejara-de-girar/narracion/001-si-la-tierra-dejara-de-girar-narracion-v1.mp3` | Aprobada (2026-12-03), solo lectura |

Estados posibles: borrador · aprobado (con fecha) · publicado (con fecha y enlace).

## Decisiones tomadas

| Fecha | Decisión |
|---|---|
| 2026-12-03 | Los videos se hacen con Remotion 4 (React/TypeScript), con vista previa en Remotion Studio. |
| 2026-12-03 | Estructura por episodio: entregables en `episodios/<NNN-slug>/` (guion, portada, exportado) y código en `src/episodios/<NNN-slug>/v<N>/`. |
| 2026-12-03 | Versionado con sufijo `-v<N>`. Las versiones aprobadas no se modifican: cada variante es una versión nueva. |
| 2026-12-03 | Exportar no pisa archivos existentes (`setOverwriteOutput(false)`); para re-exportar un borrador se usa `--overwrite`. |
| 2026-12-03 | Los `.mp4` exportados no se suben a git por su peso; guiones, portadas y código sí. |
| 2026-12-03 | El episodio `000` queda reservado para pruebas técnicas. |
| 2026-12-03 | Temática: curiosidades y ciencia explicadas, para público general (no infantil). |
| 2026-12-03 | Narración con voz sintética (texto a voz). |
| 2026-12-03 | Formato: videos largos de 6–10 min (mejor 8 o más) + Shorts derivados de cada uno. |
| 2026-12-03 | Estilo visual: mezcla de ilustración plana (base), un personaje recurrente e infografía animada. |
| 2026-12-03 | El perfil de voz del narrador vive en `canal/voz.md`, dentro del proyecto, no en la carpeta global que piden las skills `yt-*`. |
| 2026-12-03 | ElevenLabs para voz, música y efectos: plan Starter contratado por el usuario (permite uso comercial). Subtítulos con Whisper local (gratis). |
| 2026-12-03 | Narrador en español neutro latinoamericano, tuteando ("tú"). |
| 2026-12-03 | Video 001: "¿Qué pasaría si la Tierra dejara de girar?". |
| 2026-12-03 | La clave de ElevenLabs va en `herramientas/.env`, no en el `.env` de la raíz: Remotion pasa todas las variables de ese archivo a la página de vista previa. |
| 2026-12-03 | Guiones con un bloque por escena (no tabla) y narración escrita como se pronuncia (números en palabras). |
| 2026-12-03 | Voz del canal: **Santiago** (`w7IU2bIH6xHcyfkUUWi3`), `eleven_v4`, estabilidad 0.7, similitud 0.5. Ver `canal/voz.md`. |
| 2026-12-03 | Guion v1 del 001 aprobado por el usuario. |
| 2026-12-03 | Narración v1 del 001 aprobada por el usuario. |
| 2026-12-03 | Personaje del canal: **Ajo**, un ajolote científico con lupa (rosa `#f6a5c0`, branquias `#e05a8f`). |
| 2026-12-03 | Ajo v1 aprobado (6 expresiones, 6 poses, movimientos propios). Si se cambia `src/comun/ajo/`, exportar de nuevo la hoja v1 a un archivo aparte y compararla con la aprobada. |
| 2026-12-03 | Paleta del canal aprobada: Noche `#0b0d17`, Índigo `#2b3160`, Ámbar `#f4c430`, Turquesa `#2a9d8f`, Coral `#e63946`, Violeta `#7b61ff`, Crema `#fff4d2`. |
| 2026-12-03 | Para llegar a 8 minutos se usan pausas entre escenas y la pantalla final de YouTube, no texto de relleno. |
| 2026-12-03 | No se usan los efectos de `remotion.media` (licencia poco clara, varios son sonidos de memes de terceros). |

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
- Se creó `canal/voz.md` (perfil del narrador, con puntos pendientes) y se agregó a
  `CLAUDE.md` qué skill se usa en cada paso y cómo adaptarlas al canal.
- Se decidió narrador en español neutro y el tema del 001; el usuario contrató ElevenLabs Starter.
- Se escribió el guion v1 del 001 (18 escenas, 1.160 palabras, ~7:44 de narración; con pausas,
  algo más de 8 minutos), con todos los datos verificados y sus fuentes. Gancho elegido entre
  cinco con `hookscore.py` (puntuado sobre traducción al inglés, porque el script no entiende español).
- Se creó `herramientas/` para los programas de audio. El inicio de sesión en ElevenLabs
  (`onboard init`) fue bloqueado por los permisos de Claude Code; queda para que lo corra el usuario.
- La plantilla de guion pasó a un bloque por escena.
- El usuario conectó ElevenLabs (clave en `herramientas/.env`, verificada con `onboard check`).
- Se instaló `@elevenlabs/elevenlabs-js` 2.81.0 en `herramientas/` (no en el proyecto de Remotion)
  y se crearon `elevenlabs.mjs` (cliente), `buscar-voces.mjs` (busca sin gastar créditos) y
  `muestras-voz.mjs` (genera muestras; gasta créditos).
- Se generaron las 4 muestras de voz (1.056 caracteres enviados; la cuenta registró
  424 créditos usados de 40.000 mensuales, renovación 2027-01-03). Ritmo medido: entre
  147 (Ninoska) y 161 (Mateo) palabras por minuto.
- El usuario eligió la voz Santiago y aprobó el guion v1 (marcado como aprobado y de solo lectura).
- Se creó `herramientas/narrar.mjs` y se generó la narración v1: 18 escenas, 6.324 caracteres,
  7:30. Verificado: cada escena dice exactamente el texto del guion, ritmo entre 139 y 170
  palabras por minuto, sin cortes. Créditos usados en total: 2.954 de 40.000.
- El usuario aprobó la narración v1 (archivos marcados como solo lectura).
- Commit `3ba0af0` en la rama nueva `produccion` ("Aprobado: 001 guion v1 y narración v1").
  `main` quedó en el commit inicial.
- Se dibujaron tres propuestas de personaje (Nico, Ajo, Bit) como componentes SVG editables
  de Remotion, con la paleta del canal tomada de la prueba 000 (Noche, Índigo, Ámbar,
  Turquesa, Coral, Violeta, Crema). Lámina exportada en `canal/personaje/`.
- El usuario eligió a Ajo como personaje y aprobó la paleta.
- Ajo quedó como componente compartido en `src/comun/ajo/Ajo.tsx` (paleta en `src/comun/paleta.ts`):
  6 expresiones (feliz, sorprendido, pensativo, asustado, guiño, dudoso) y 6 poses (reposo, lupa,
  saludo, brazos arriba, hombros, taza), combinables y editables desde Studio. Respira, parpadea y
  mueve branquias y cola solo (se puede apagar con `animado`); `voltear` lo hace mirar al otro lado.
  Hoja exportada en `canal/personaje/ajo-hoja-v1.png` y demostración de 10 s en la vista previa.
- El usuario aprobó a Ajo v1 (hoja y demostración). Hojas del personaje marcadas como solo lectura.
