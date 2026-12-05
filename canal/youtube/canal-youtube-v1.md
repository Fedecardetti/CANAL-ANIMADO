# Curiosolote · armado del canal de YouTube v1

_Estado: **aprobado por el usuario el 2026-12-05**, con la foto de perfil **B (turquesa)**. Es de solo lectura:
un cambio va a una v2. Nada de esto está cargado en YouTube todavía._

Todo lo que se copia en YouTube Studio está en bloques de texto, listo para pegar.

## 1. Nombre e identificador

| Campo | Valor |
|---|---|
| Nombre del canal | **Curiosolote** |
| Identificador | **@Curiosolote** |
| Dirección | `https://www.youtube.com/@Curiosolote` |

- Elegido por el usuario el 2026-12-05 entre tres opciones. Viene de *curioso* + *ajolote*.
- El 2026-12-05 `youtube.com/@curiosolote` no existía y ningún canal aparecía con ese nombre en la búsqueda de YouTube. El
  identificador se reserva recién al crear el canal: conviene hacerlo pronto.
- YouTube limita los cambios de nombre e identificador a dos cada 14 días: cargarlos bien de una vez.

## 2. Descripción del canal

Va en Studio → Personalización → Información básica → Descripción. Tiene 816 caracteres (el límite es 1.000).
Las primeras dos líneas son las que se ven en la búsqueda: dicen qué tipo de preguntas responde el canal.

```text
¿Qué pasaría si la Tierra dejara de girar? ¿Y si cayeras por un túnel que atraviesa el planeta? En Curiosolote respondemos con ciencia las preguntas que te haces… y algunas que nunca te habías hecho.

Cada semana, una pregunta nueva: videos animados sobre el espacio, la Tierra, tu cuerpo y los animales, explicados paso a paso y con comparaciones de todos los días. No necesitas saber física ni biología: solo ganas de entender cómo funcionan las cosas.

Te acompaña Ajo, un ajolote científico con lupa que pregunta lo mismo que tú.

Cada dato sale de fuentes que puedes revisar (NASA, NOAA, revistas científicas y otras), y las dejamos en la descripción de cada video.

¿Tienes una pregunta para Ajo? Déjala en los comentarios: las mejores se convierten en videos.

Suscríbete para no perderte la próxima pregunta.
```

Las dos preguntas del principio son de videos ya hechos (001 y Short 005). Cuando haya videos más vistos,
conviene cambiarlas por esos.

**Texto corto** (para TikTok, Instagram u otra red, menos de 150 caracteres):

```text
Ciencia y curiosidades, animadas. Cada semana, una pregunta nueva con Ajo, el ajolote científico.
```

## 3. Imágenes

Exportadas desde Remotion (código en `src/canal/youtube-v1/`, carpeta `Canal-YouTube-v1` de Studio).
La lámina `vista-previa-v1.png` muestra cómo se ve cada una en computadora, celular y televisor.

| Pieza | Archivo | Medidas | Dónde se carga |
|---|---|---|---|
| **Foto de perfil B, fondo turquesa (la elegida)** | `canal/youtube/perfil-turquesa-v1.png` | 800 × 800, 0,42 MB | Personalización → Imagen de perfil |
| Foto de perfil A, fondo noche (no elegida; se guarda como referencia) | `canal/youtube/perfil-v1.png` | 800 × 800, 0,36 MB | — |
| Banner | `canal/youtube/banner-v1.png` | 2560 × 1440, 2,9 MB (máximo 6 MB) | Personalización → Imagen del banner |
| Marca de agua | `canal/youtube/marca-de-agua-v1.png` | 300 × 300, fondo transparente, 0,06 MB | Personalización → Marca de agua del video → "Todo el video" |

- **Foto de perfil:** YouTube la recorta en círculo y la muestra a 98 px en el canal y a 24–40 px en el feed y los
  comentarios. Las dos llevan a Ajo con su lupa llenando el círculo. El usuario eligió la **B (turquesa)**: en el
  tema oscuro de YouTube la A se pierde contra el fondo, y la B se distingue en los dos temas y a 24 px.
- **Banner:** el nombre, Ajo, el lema "Ciencia y curiosidades, animadas" y "Cada semana, una pregunta nueva"
  están dentro de la zona segura (1546 × 423 al centro), que es lo único que se ve en el celular. La Tierra, la
  Luna y Saturno se ven en computadora; el Sol y la Voyager, solo en televisor.
- **Marca de agua:** aparece abajo a la derecha de cada video; quien la toca puede suscribirse.

## 4. Palabras clave del canal

Studio → Configuración → Canal → Información básica → Palabras clave. Pesan poco para YouTube, pero ayudan a
que el canal aparezca cuando alguien busca el tema. Las frases de varias palabras van entre comillas.

```text
Curiosolote ciencia curiosidades "datos curiosos" "qué pasaría si" "por qué" "ciencia en español" "divulgación científica" espacio astronomía planetas Tierra "cuerpo humano" animales animación ajolote
```

## 5. Hashtags

Los hashtags van en cada video (al final de la descripción), no en el canal. YouTube muestra hasta tres junto
al título y elige cuáles. Regla del canal:

- **3 a 5 por video**: `#Ciencia` + uno o dos del tema + `#Curiosolote` al final.
- **Sin tildes ni espacios y siempre escritos igual** (por ejemplo `#QuePasariaSi`), así todos los videos quedan
  juntos en la misma página del hashtag.
- Solo hashtags que tengan que ver con el video. Para los Shorts no hace falta `#Shorts`: YouTube los reconoce solo.

| Tema | Hashtags |
|---|---|
| Siempre | `#Ciencia` `#Curiosolote` |
| Serie "¿Qué pasaría si…?" | `#QuePasariaSi` `#DatosCuriosos` |
| Espacio | `#Espacio` `#Astronomia` `#SistemaSolar` |
| La Tierra | `#Tierra` `#Planeta` `#Clima` |
| Cuerpo y animales | `#CuerpoHumano` `#Biologia` `#Animales` |
| General | `#Curiosidades` |

Ejemplos: 001 → `#Ciencia #QuePasariaSi #Tierra #Curiosolote` · 003 → `#Ciencia #Espacio #Astronomia #Curiosolote` ·
007 → `#Ciencia #QuePasariaSi #Animales #Curiosolote`.

## 6. Valores predeterminados de subida

Studio → Configuración → Valores predeterminados de subida. Se cargan una vez y aparecen en cada video nuevo.

**Descripción** (lo que está entre corchetes se reemplaza en cada video):

```text
[Dos líneas: la pregunta del video y qué vas a descubrir]

[Capítulos]

[Fuentes]

Animación e ilustraciones originales de Curiosolote. Narración con voz sintética y música generadas con ElevenLabs. Tipografías Fredoka y Nunito (SIL Open Font License).

Cada semana, una pregunta nueva. Suscríbete: https://www.youtube.com/@Curiosolote?sub_confirmation=1

#Ciencia #Curiosolote
```

**Etiquetas:** `Curiosolote, ciencia, curiosidades, ciencia en español, Ajo ajolote`

| Opción | Valor |
|---|---|
| Visibilidad | **Privado** (nada queda público por error; se cambia al publicar) |
| Categoría | Ciencia y tecnología |
| Idioma del video y del título | Español (Latinoamérica) |
| Licencia | Licencia estándar de YouTube |
| Comentarios | Activados · retener los posiblemente inapropiados para revisarlos |

## 7. Lista para crear y configurar el canal

Lo hace el usuario en YouTube (Claude no sube ni publica nada).

1. **Crear el canal con nombre propio** ("Crear un canal" → usar un nombre personalizado): queda como cuenta
   de marca, separada del nombre personal, y después se pueden sumar administradores.
2. Nombre **Curiosolote** e identificador **@Curiosolote**.
3. **Verificar el teléfono** (Configuración → Canal → Elegibilidad de funciones). Sin esto no se pueden subir
   portadas personalizadas, y todos los videos tienen la suya.
4. **Activar la verificación en dos pasos** de la cuenta de Google: la pide el Programa de Socios para monetizar.
5. Personalización: foto de perfil, banner, marca de agua, descripción y, si se quiere, un correo de contacto
   que no sea el personal.
6. Configuración → Canal: país de residencia y palabras clave.
7. Configuración → Canal → Configuración avanzada → Público: **"No, este canal no es para niños"**. El canal está
   pensado para personas de 16 a 45 años (ver `canal/voz.md`). Esta declaración es responsabilidad de quien maneja el
   canal; si un video en particular estuviera dirigido a chicos, se marca en ese video.
8. Valores predeterminados de subida (sección 6).
9. En cada video, "Contenido alterado o sintético": recomiendo marcar **Sí**. La animación no hace falta
   declararla, pero la voz es sintética y suena real; YouTube dice que declararlo no reduce el alcance ni
   la monetización.
10. Página principal (cuando haya videos): tráiler para quienes no están suscritos (el 001 o un Short) y
    secciones con listas de reproducción:
    - **¿Qué pasaría si…?** → 001 y los Shorts 004–007
    - **El espacio** → 003 y Short 004
    - **Shorts** (sección automática)
11. Opcional: reservar `@curiosolote` en TikTok e Instagram para repetir ahí los Shorts.

**Para monetizar** (Programa de Socios de YouTube): 1.000 suscriptores y además 4.000 horas de reproducción
pública en los últimos 12 meses, o 10 millones de vistas de Shorts en los últimos 90 días.
