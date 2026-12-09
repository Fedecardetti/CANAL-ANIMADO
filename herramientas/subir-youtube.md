# Subir videos a YouTube con `subir.mjs`

`herramientas/subir.mjs` sube a Curiosolote las piezas **aprobadas** de un episodio, con la API oficial de YouTube.

**Qué hace:**
- Sube el video (el largo o un Short).
- Le pone título, descripción con capítulos, etiquetas, portada y subtítulos en español.
- Completa los ajustes del canal: Ciencia y tecnología, Español (Latinoamérica), "no es para niños" y
  "contenido alterado o sintético: sí".
- Lo agrega a sus listas de reproducción.
- Anota el ID y el enlace en `episodios/<slug>/publicacion/subidas-v<N>.json`.

**Lo que nunca hace:**
- **Hacer público algo.** Cada video sube como **Privado**. Solo con `--programar` queda programado para
  publicarse en la fecha que se indique. Las listas nuevas se crean privadas.
- **Subir algo sin aprobar.** El `.mp4` tiene que estar en solo lectura (`attrib +R`), como se protege todo lo
  aprobado.
- **Subir a otro canal.** Solo sube a Curiosolote (`UCJQUnu0V1hmCYEnJdISzSvw`). Si se autoriza otra cuenta,
  revoca el permiso y no guarda nada.
- **Subir dos veces lo mismo,** salvo con `--repetir`.

**Con un video ya subido** (a pedido del usuario; con `--simular` muestra el antes y el después sin cambiar nada):
- `--actualizar` le pone el título, la descripción y las etiquetas del manifiesto. Si la pieza no tiene
  "etiquetas", deja las que el video ya tiene. No toca la visibilidad ni la fecha programada.
- `--portada` sube o reemplaza la portada del manifiesto en un video largo ya subido (requiere el teléfono
  verificado en Studio; rechaza Shorts).
- `--visibilidad no-listado` o `--visibilidad privado`. **Nunca lo hace público.** Pasar a Privado un video
  programado cancela la publicación programada.
- `--comentar` publica desde el canal el texto de "comentario" de la pieza. Es público. No se puede en un video
  Privado (YouTube no deja comentar hasta que se publica). Una sola vez por pieza, salvo con `--repetir`.

Lo que la API de YouTube no permite, y se hace a mano en Studio: **fijar el comentario** (menú ⋮ del comentario →
Fijar), los **elementos de la pantalla final**, las **tarjetas** y, mientras el canal no tenga el teléfono
verificado, la **portada**.

## Configuración inicial (una sola vez)

**Hecha el 2026-12-07:** proyecto `curiosolote-subidas` de la cuenta de Curiosolote, API habilitada, pantalla de
consentimiento en modo "Prueba" con la cuenta del canal como usuaria de prueba, credencial "subir.mjs
(Curiosolote)" en `herramientas/credenciales-youtube/cliente.json` y autorización guardada (`--verificar` da
"Autorización vigente"). Falta el paso 1 (teléfono) y, si se quiere, el 8. Lo que sigue queda como referencia
por si hay que rehacerla.

La hace el usuario, con la **cuenta de Google de Curiosolote** (no la personal). Claude puede abrir cada página
en Chrome y decir dónde hacer clic. Crear la credencial y descargarla le toca al usuario, y su contenido nunca se
pega en el chat.

1. **Verificar el teléfono del canal:** Studio → Configuración → Canal → Acceso a funciones. Sin esto, YouTube no
   acepta portadas personalizadas.
2. **Crear el proyecto:** entrar a <https://console.cloud.google.com/>, revisar arriba a la derecha que sea la
   cuenta de Curiosolote y crear un proyecto nuevo, por ejemplo "Curiosolote subidas".
3. **Habilitar la API:** en <https://console.cloud.google.com/apis/library/youtube.googleapis.com>, con ese
   proyecto elegido, tocar **Habilitar**.
4. **Pantalla de consentimiento:** en <https://console.cloud.google.com/auth/overview>, tocar **Comenzar**:
   - Nombre de la aplicación: "Curiosolote subidas". Correo de asistencia: el de la cuenta del canal.
   - Público: **Externo**.
   - Correo de contacto: el mismo. Aceptar la política y crear.
5. **Usuario de prueba:** en **Público**, agregar la cuenta de Google de Curiosolote como usuario de prueba.
6. **Credencial:**
   - En **Clientes**, tocar **Crear cliente**. Tipo de aplicación: **App de escritorio**, con el nombre
     `subir.mjs`. Crear y **Descargar JSON**.
   - Guardar ese archivo como `herramientas/credenciales-youtube/cliente.json` (crear la carpeta).
   - Esa carpeta no entra en git. No se abre, no se comparte y no se pega en el chat.
7. **Autorizar el programa** desde la carpeta `herramientas`:

   ```powershell
   node subir.mjs --autorizar
   ```

   - Se abre el navegador: elegir la cuenta de Curiosolote.
   - Google avisa que la aplicación no está verificada: es la propia. Tocar **Continuar**.
   - Dejar marcadas todas las casillas.
   - El programa confirma `Autorizado: canal "Curiosolote"` y guarda la autorización en
     `herramientas/credenciales-youtube/token.json`.
8. **Opcional, para que la autorización no venza:** mientras la aplicación está en "Prueba", Google vence la
   autorización a los 7 días y hay que repetir el paso 7. Para evitarlo, en **Público** tocar
   **Publicar app**. Para uso propio no hace falta la verificación de Google: solo se sigue viendo el aviso del
   paso 7 al autorizar.

**Para quitarle el permiso al programa:** con la cuenta de Curiosolote, entrar a
<https://myaccount.google.com/permissions> y quitar "Curiosolote subidas". También se puede borrar
`token.json`.

## Uso en cada episodio

1. Al preparar la publicación, copiar `plantillas/subida.json` a
   `episodios/<NNN-slug>/publicacion/subida-v<N>.json` y completarlo: qué archivo, título, descripción,
   etiquetas, portada, subtítulos y listas de cada pieza (`video`, `short-01`…). El del 001 sirve de ejemplo.
2. El usuario aprueba el video. Al aprobarlo, el `.mp4` queda en solo lectura (`attrib +R`).
3. Desde `herramientas`, solo cuando el usuario pide subirlo:

   | Para… | Comando |
   |---|---|
   | Comprobar que la autorización siga vigente (no sube nada) | `node subir.mjs --verificar` |
   | Ver las piezas y cuáles ya se subieron | `node subir.mjs 001-si-la-tierra-dejara-de-girar v1` |
   | Revisar todo sin conectarse | `node subir.mjs 001-si-la-tierra-dejara-de-girar v1 video --simular` |
   | Subir como Privado | `node subir.mjs 001-si-la-tierra-dejara-de-girar v1 video` |
   | Subir y programar la publicación (hora de la PC) | `node subir.mjs 001-si-la-tierra-dejara-de-girar v1 video --programar "2026-12-12 18:00"` |
   | Programar (o cambiar la fecha de) algo ya subido y Privado, sin subirlo otra vez | la misma orden: si la pieza figura en `subidas-v<N>.json`, la programa (con `--simular` muestra el antes y el después) |
   | Subir otra vez algo ya subido | agregar `--repetir` (queda un video nuevo; el anterior no se borra) |
   | Ver qué cambiaría en un video ya subido | `node subir.mjs 001-si-la-tierra-dejara-de-girar v2 short-01 --actualizar --simular` |
   | Cambiarle los textos | `node subir.mjs 001-si-la-tierra-dejara-de-girar v2 short-01 --actualizar` |
   | Subir o cambiar la portada de un video largo ya subido | `node subir.mjs 001-si-la-tierra-dejara-de-girar v1 video --portada` |
   | Pasarlo a No listado | `node subir.mjs 001-si-la-tierra-dejara-de-girar v1 short-01 --visibilidad no-listado` |
   | Publicar el comentario del canal (después fijarlo en Studio) | `node subir.mjs 001-si-la-tierra-dejara-de-girar v2 short-01 --comentar` |

4. **En Studio, antes de publicar:** revisar el video y poner la pantalla final y las tarjetas (y la portada si
   el programa avisó que no pudo). Después, publicar o dejar que se publique en la fecha programada.
5. Anotar en `ESTADO.md` el enlace y, al publicarse, la fecha.

**Si se corta la conexión:** el programa reintenta y sigue desde donde quedó. Si falla del todo, no queda nada a
medio subir en el canal: se vuelve a correr el mismo comando.

**Cupo de la API:** YouTube permite 100 subidas por día por proyecto, de sobra para este canal. Cada cambio de
textos o de visibilidad y cada comentario gasta 50 unidades de un cupo diario de 10.000 (unos 200 cambios por día).
