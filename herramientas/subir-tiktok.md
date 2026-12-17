# Subir Shorts a TikTok con `subir-tiktok.mjs`

`herramientas/subir-tiktok.mjs` envía a tu cuenta de TikTok los Shorts **aprobados** de cada episodio usando la
**Content Posting API oficial (v2)** de TikTok.

**Qué hace:**
- Reutiliza el mismo manifiesto de cada episodio (`episodios/<slug>/publicacion/subida-v<N>.json`), tomando solo las
  piezas de tipo `short`.
- Envía el MP4 a la **bandeja de Borradores (Inbox)** de tu cuenta de TikTok (`video.upload` → `/v2/post/publish/inbox/video/init/`).
- Muestra en consola (y guarda en `subidas-tiktok-v<N>.json`) el **texto con hashtags listo para pegar** en la app de TikTok.

**Lo que nunca hace:**
- **Publicar solo.** El video siempre llega como notificación/borrador a tu app de TikTok; tú lo revisas, pegas el texto y decides cuándo publicarlo (regla 6 de `CLAUDE.md`).
- **Subir algo sin aprobar.** El `.mp4` tiene que estar en solo lectura (`attrib +R`), igual que en `subir.mjs`.
- **Subir videos largos horizontales.** Rechaza cualquier pieza que no sea `short`.
- **Subir dos veces el mismo Short,** salvo que pases `--repetir`.

**Límites importantes de TikTok (apps sin auditar / Sandbox):**
- **Máximo 5 borradores pendientes cada 24 horas** por cuenta (si te pasas, TikTok responde `spam_risk_too_many_pending_share` hasta que abras/publiques alguno en la app).
- La ruta de Borradores (`video.upload`) funciona incluso en **cuentas públicas** sin necesidad de pasar la auditoría de *Direct Post* (`video.publish`, que obliga a poner la cuenta en Privado si no está auditada).
- Como `/inbox/video/init/` no acepta la descripción por API, el programa te imprime el texto ya armado para copiar y pegar cuando abras la notificación en TikTok.

---

## Configuración inicial (una sola vez)

La hace el usuario con su cuenta de desarrollador y la cuenta de TikTok de **Curiosolote**. Las credenciales nunca se comparten en el chat ni entran en git.

1. **Crear cuenta en TikTok for Developers:** entrar a <https://developers.tiktok.com/> e iniciar sesión (o registrarse).
2. **Crear una app** (en **Manage apps → Connect an app**):
   - Nombre: por ejemplo `Curiosolote Shorts`.
   - En la app, cambia a la pestaña **Sandbox** (abajo a la izquierda o arriba) para usarla de inmediato sin esperar revisión de TikTok.
3. **Agregar tu cuenta de TikTok como usuaria de prueba (Target Users):**
   - Dentro de **Sandbox**, ve a **Target Users → Add account** y agrega la cuenta de TikTok de **Curiosolote**.
   - *(Importante: sin este paso, el inicio de sesión en modo Sandbox no te deja autorizar).*
4. **Activar los dos productos necesarios** (en **Add products** dentro de Sandbox):
   - **Login Kit** → habilita `user.info.basic`.
     - En **Desktop** (o **Web/Desktop Redirect URI**), agrega exactamente esta dirección:
       ```text
       http://127.0.0.1:3455/callback
       ```
   - **Content Posting API** → habilita `video.upload` (subida a Borradores/Inbox). No hace falta activar `video.publish`.
5. **Guardar la credencial en el proyecto:**
   - Copia **Client Key** y **Client Secret** de la pestaña **Sandbox** de tu app.
   - Crea el archivo `herramientas/credenciales-tiktok/cliente.json` con este contenido (reemplazando los dos valores):
     ```json
     {
       "client_key": "TU_CLIENT_KEY_AQUI",
       "client_secret": "TU_CLIENT_SECRET_AQUI",
       "redirect_uri": "http://127.0.0.1:3455/callback"
     }
     ```
   - La carpeta `herramientas/credenciales-tiktok/` está en `.gitignore`: nunca se sube a GitHub ni se pega en el chat.
6. **Autorizar el programa** desde la carpeta `herramientas`:
   ```powershell
   node subir-tiktok.mjs --autorizar
   ```
   - Se abre el navegador: inicia sesión con la cuenta de **Curiosolote** y acepta los permisos.
   - La terminal confirmará `Autorizado: cuenta "…"` y guardará la sesión en `herramientas/credenciales-tiktok/token.json`.
   - *(Opcional: puedes copiar el `open_id` que imprime en consola y agregar `"open_id_esperado": "..."` a `cliente.json` para bloquear el programa exclusivamente a esa cuenta).*

---

## Uso en cada episodio

Todos los comandos se corren desde la carpeta `herramientas` (y solo cuando el usuario pide subir):

| Para… | Comando |
|---|---|
| Comprobar que la autorización siga vigente (no sube nada) | `node subir-tiktok.mjs --verificar` |
| Ver qué Shorts hay en un episodio y cuáles ya se enviaron | `node subir-tiktok.mjs 009-aterrizar-en-saturno v1` |
| Simular la subida y ver el texto listo para pegar (no se conecta) | `node subir-tiktok.mjs 009-aterrizar-en-saturno v1 short --simular` |
| **Enviar un Short aprobado a Borradores (Inbox) de TikTok** | `node subir-tiktok.mjs 009-aterrizar-en-saturno v1 short` |
| Consultar si TikTok terminó de procesar el envío | `node subir-tiktok.mjs 009-aterrizar-en-saturno v1 short --estado` |
| Volver a enviar un Short que ya figuraba subido | agregar `--repetir` |

**Al terminar el envío:**
1. Te llega una notificación en la **Bandeja de entrada** de la app de TikTok en el celular.
2. La abres, pegas el texto y hashtags que imprimió `subir-tiktok.mjs`, revisas que nada quede tapado por la interfaz de TikTok y publicas (o guardas en borradores).
