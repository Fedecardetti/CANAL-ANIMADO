# Probar voces gratuitas de Google Cloud Text-to-Speech

Guía rápida para generar muestras de prueba en `canal/pruebas-de-voz/` usando la capa gratuita de **Google Cloud Text-to-Speech** (**1.000.000 de caracteres gratis por mes** en Chirp 3 HD y **1.000.000 gratis por mes** en Neural2, con uso comercial permitido).

Puedes usar el **mismo proyecto de Google Cloud** que ya creaste para `subir.mjs` (YouTube).

## Paso 1 · Activar la API y la facturación (con tope gratis)

1. Entra a [Google Cloud Console — Text-to-Speech API](https://console.cloud.google.com/apis/library/texttospeech.googleapis.com) y asegúrate de tener seleccionado tu proyecto de Curiosolote.
2. Haz clic en **Habilitar** (*Enable*).
   - Si Google pide vincular una cuenta de facturación (tarjeta), vincúlala: mientras no superes 1.000.000 de caracteres al mes, el costo es **$0**.
   - *(Opcional recomendado)* En **Facturación → Presupuestos y alertas**, crea una alerta de $1 para quedarte tranquilo.

## Paso 2 · Crear una clave de API restringida

1. Ve a **APIs y servicios → Credenciales** → **+ Crear credenciales → Clave de API**.
2. Haz clic en los tres puntos de la clave nueva → **Editar clave de API**:
   - En **Restricciones de API**, elige **Restringir clave** y marca solo **Cloud Text-to-Speech API**.
   - Guarda y copia la clave.
3. **Nunca** pegues la clave en el chat ni la subas a git.

## Paso 3 · Guardarla y generar las 6 muestras de prueba

Abre PowerShell en `C:\Users\pablo\canal-animado\herramientas` y corre:

```powershell
cd C:\Users\pablo\canal-animado\herramientas
node probar-voz-google.mjs --configurar
```

Pega tu clave cuando te la pida (se guarda en `herramientas/.env` sin tocar tu clave de ElevenLabs). Luego genera las muestras:

```powershell
node probar-voz-google.mjs
```

Se crearán 6 archivos `google-*.mp3` en `canal/pruebas-de-voz/` leyendo el **mismo texto exacto** que `santiago.mp3` (gasta ~1.600 caracteres de tu millón gratis). Si quieres ver todas las demás voces `es-US` disponibles:

```powershell
node probar-voz-google.mjs --listar
```
