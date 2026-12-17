# Perfil de voz del canal

Lo leen todas las skills `yt-*` (en lugar de `~/.claude/youtube/voice.md`) y todo guion
del canal. El narrador es una **voz sintética**: este archivo define cómo habla, no
cómo habla una persona en cámara.

_Estado: borrador (2026-12-03), en uso por los guiones._

## A quién le hablamos

Una persona curiosa de 16 a 45 años, de cualquier país de habla hispana, que ve el video
en el celular en un rato libre. Le gusta entender cómo funcionan las cosas pero no es
especialista: no sabe física ni biología más allá del colegio, y abandona si siente que
le están dando una clase.

## Cómo habla el narrador

- Variante de español: **español neutro latinoamericano** (decidido 2026-12-03).
  Nada de voseo ni de modismos regionales: "tú", "ustedes", "computadora", "auto".
- Tuteo al espectador: "¿alguna vez te preguntaste…?", "imagina", "fíjate".
- Frases cortas, una idea por frase. Se escribe para el oído, no para leer.
- Tono: entusiasmo tranquilo, como alguien que te cuenta algo que le voló la cabeza.
  Humor seco y ocasional, nunca payaso.
- Explica con comparaciones cotidianas antes que con términos técnicos. Si usa un
  término técnico, lo explica en la misma frase.
- Ritmo de referencia: ~150 palabras por minuto.

## Palabras y recursos que NO usa

- Saludos largos y presentaciones del canal al principio ("¡Hola a todos y bienvenidos!").
- Pedir suscripción en los primeros 30 segundos.
- Exageraciones vacías: "increíble", "alucinante", "impactante", "te va a volar la cabeza",
  "nadie te lo dijo", "lo que no quieren que sepas".
- Anglicismos innecesarios cuando hay palabra en español.
- Modismos de un solo país que el resto no entiende.

## Palabras y recursos que sí usa

- Preguntas que el espectador se estaría haciendo: "¿Y por qué no nos damos cuenta?"
- Cifras concretas con una comparación: "1.600 km/h: más rápido que un avión de pasajeros".
- Remates cortos al final de cada bloque.

## Lo que nunca afirma

- Ningún dato sin fuente verificable (se anota en la tabla de fuentes del guion).
- Nada de pseudociencia presentada como ciencia, ni teorías conspirativas.
- Si la ciencia no tiene una respuesta cerrada, lo dice ("todavía se discute").
- No inventa testimonios, estudios ni citas.

## Formato

- Videos largos de 6 a 10 minutos (mejor 8 o más). Shorts derivados de cada uno.
- Sin presentador en cámara: un personaje animado recurrente presenta y reacciona:
  **Ajo**, el ajolote científico (aprobado el 2026-12-03, `src/comun/ajo/Ajo.tsx`).
- Arranque: directo al gancho, sin intro del canal. Una sola llamada a la acción al final.
- Sin malas palabras.

## Shorts: el primer segundo y el cierre

Agregado el 2026-12-07 a partir del primer dato real del canal: en el Short 01 del 001 ("La Tierra gira.
¿Por qué no lo sientes?") solo el 30,5 % de quienes lo vieron en el feed se quedó a mirarlo. Ese Short
empezaba con la misma pregunta del título, escrita en pantalla y dicha por la voz, y con la escena
horizontal en una caja chica en el medio de la pantalla vertical.

- **La primera frase no repite el título.** Arranca con el dato o la escena que sorprende ("Ahora mismo
  te estás moviendo a más de 1.600 km/h… y ni lo notas"), no con la pregunta que el título ya hizo.
- **Título, texto en pantalla y primera frase dicen tres cosas distintas** sobre la misma promesa, como
  el título y la portada de un video largo.
- **Imagen a pantalla completa desde el primer cuadro**, con algo que se mueva o llame la atención. Nada
  de una escena horizontal en una caja ni de un primer cuadro casi vacío.
- **Cierre con una pregunta que invite a comentar**, relacionada con el tema y con el lema "Tú preguntas,
  Ajo investiga". Es la única llamada a la acción del Short. Si el Short está hecho para repetirse en
  loop, la pregunta va en el comentario fijado en lugar de la narración, para no romper el empalme.
- Medirlo: en Studio, "Vistas frente a deslizamientos" de cada Short (también figura como "Se quedaron para
  mirar"), comparado con los anteriores.
- **Comprobado el 2026-12-08:** el Short 01 hecho de nuevo con estas reglas (v2, "¿A cuántos km/h gira tu
  ciudad?") retuvo al **54,3 %** en sus primeras 2 horas, frente al **26,2 %** del v1 en el mismo lapso. Es el
  mismo tema y la misma voz; cambiaron el primer cuadro, la primera frase y el título.
- **Confirmado el 2026-12-16 (experimento resuelto en 23 Shorts públicos, `canal/auditoria-canal-2026-12-16.md`):**
  - **NO cerrar Shorts nuevos (`025`+) con `"Suscríbete"` hablado ni tarjeta fija:** los 4 Shorts con ese cierre
    (`014`, `015`, `016`, `024`) promediaron **1.178 vistas** (0 de 4 pasaron el techo de 1.350), mientras los sin
    `"Suscríbete"` promediaron **2.122 vistas** (y los `≤ 39 s` sin `"Suscríbete"`, **2.685 vistas**). Volver al
    **bucle limpio (`cuadro 0 === cuadro final`)** y dejar la pregunta en el **comentario fijado**.
  - **Temática ganadora:** **Física extrema y Cuerpo humano con "tú" adentro** promedia **2.569 vistas** (8 de 8
    éxitos >1.700 v) frente a **1.193 vistas** en tecnología abstracta.
  - **Duración objetivo:** **32–38 s** reales (≈ 70–85 palabras), sin tarjeta de cierre.
- **Títulos y distribución de Shorts (2026-12-16):**
  - No poner `"Parte 1 / Parte 2 / Parte 3"` en el título (en el feed frío hace deslizar).
  - Cadencia activa: **2 Shorts por día (`15:00` y `19:00` AR)** + **1 video largo semanal (8–10 min)** para avanzar
    hacia las **4.000 horas** de monetización.
  - Al publicarse, poner el **primer comentario con pregunta** (`subir.mjs --comentar`) y fijarlo en Studio, y enlazar
    **"Video relacionado"** hacia el video largo del mismo tema.
- **Formato visual `POR DENTRO` (`017`+, ver `canal/ideas-por-dentro-2026-12-10.md`):** abrir con el objeto real a
  pantalla completa + **la lupa de rayos X de Ajo** mostrando el interior en vivo, un color dominante distinto por
  episodio y **Ajo protagonizando cada acción o situación mencionada** (regla permanente en `CLAUDE.md`: nunca
  quieto en una esquina; cambia de utilería y acción en cada mención del guion). Para `025`+, aplicar esta misma
  calidad visual con cierre en bucle limpio (sin tarjeta de suscripción).

## Voz sintética

- Servicio: **ElevenLabs, plan Starter** (contratado 2026-12-03; incluye uso comercial).
  La clave vive en `herramientas/.env`, nunca en el `.env` de la raíz (Remotion lo
  inyecta en la página de vista previa).
- Voz elegida: **Santiago** — `voice_id` `w7IU2bIH6xHcyfkUUWi3` (biblioteca de ElevenLabs,
  español neutro latinoamericano, hombre adulto, sin costo extra, aviso de 730 días antes
  de que el dueño pueda retirarla). Elegida el 2026-12-03 entre 4 muestras
  (`canal/pruebas-de-voz/`). Se usa siempre la misma para que el canal sea reconocible.
- Modelo y ajustes: `eleven_v4`, `language_code="es"`, `stability` 0.7,
  `similarity_boost` 0.5 (los de la muestra aprobada). Ritmo medido: ~155 palabras por minuto.
- Si Santiago llegara a retirarse de la biblioteca (ElevenLabs avisa con 730 días), hay que
  elegir una voz nueva con tiempo y avisar en el canal; no cambiar de voz a mitad de serie
  sin decidirlo.
