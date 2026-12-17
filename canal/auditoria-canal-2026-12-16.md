# Auditoría integral de @Curiosolote · 16 de diciembre de 2026

Evaluación completa del canal a los **9 días del lanzamiento** (7 al 16 de diciembre de 2026), con los datos públicos en vivo de los **25 videos publicados** (23 Shorts + 2 videos largos) y el objetivo de `CLAUDE.md`: **monetizar el canal** (YouTube Partner Program: **1.000 suscriptores** + **4.000 horas de reproducción en largos** en 12 meses, o **10 millones de vistas en Shorts** en 90 días).

---

## 1. Foto actual del canal (16-dic-2026, 20:15 AR)

| Indicador | 10-dic (día 3) | 16-dic (día 9) | Variación |
|---|---|---|---|
| **Suscriptores** | 20 | **42** | **+110 %** (~4,7 subs/día) |
| **Videos públicos** | 11 | **25** (23 Shorts + 2 largos) | +14 |
| **Vistas acumuladas** | ~16.000 | **43.641** (43.495 Shorts · 146 largos) | **+173 %** |
| **Mediana de Shorts** | ~1.165 v | **1.369 v** | +17,5 % |
| **Likes totales** | ~175 | **424** | +142 % |

> Nota técnica: la autorización OAuth de `herramientas/subir.mjs` venció por el límite de 7 días del modo de prueba de Google (hay que volver a correr `node subir.mjs --autorizar` antes de la próxima subida). Los datos de este informe se extrajeron de las páginas públicas de `@Curiosolote`; las métricas privadas de Studio (retención por segundo, CTR y horas exactas de reproducción) deben revisarse en YouTube Studio.

---

## 2. Rendimiento por segmento (los números que deciden todo)

### A. Todos los Shorts públicos (23, ordenados por vistas)

| # | Fecha | Dura | Vistas | Likes (%) | Grupo / cierre | Título |
|---:|---|---:|---:|---:|---|---|
| 1 | 08-dic | 33 s | **7.649** | 18 (0,24 %) | Física extrema · **sin** Suscríbete | `005` Caerías para siempre en este túnel |
| 2 | 12-dic | 39 s | **5.560** | 19 (0,34 %) | Física extrema · **sin** Suscríbete | ¿Y si todos saltáramos al mismo tiempo? |
| 3 | 15-dic | 43 s | **2.272** | 22 (0,97 %) | Física extrema · **sin** Suscríbete | `010` ¿Y si bajaras al fondo del océano? |
| 4 | 13-dic | 35 s | **2.267** | **35** (1,54 %) | **Cuerpo humano** · **sin** Suscríbete | ¿Por qué un golpe en el codo da corriente? |
| 5 | 14-dic | 37 s | **2.146** | 10 (0,47 %) | Física extrema · **sin** Suscríbete | ¿Cuánto tardarías en caminar hasta la Luna? |
| 6 | 15-dic | 39 s | **1.804** | 18 (1,00 %) | Física extrema · **sin** Suscríbete | ¿Cuántos globos necesitas para salir volando? |
| 7 | 09-dic | 34 s | **1.777** | 16 (0,90 %) | **Cuerpo humano** · **sin** Suscríbete | `007` Tu cuerpo ya puede regenerar un órgano |
| 8 | 11-dic | 49 s | **1.700** | 20 (1,18 %) | Física extrema · **sin** Suscríbete | `011` ¿Y si midieras 1 centímetro? |
| 9 | 09-dic | 32 s | 1.491 | 13 (0,87 %) | Naturaleza · sin Suscríbete | `006` Por qué las nubes no se caen |
| 10 | 08-dic | 37 s | 1.406 | 26 (1,85 %) | Espacio · sin Suscríbete | `004` La luz del Sol que ves tiene 8 minutos |
| 11 | 16-dic | 36 s | 1.384 | 20 (1,45 %) | Cotidiano · sin Suscríbete | El hueco del chupetín no es para respirar |
| 12 | 14-dic | 37 s | 1.369 | 15 (1,10 %) | Física cotidiana · sin Suscríbete | ¿Por qué la tostada cae del lado de la mantequilla? |
| 13–15 | 07–10 | 43–49 s | 1.254–1.276 | 17–23 | Recortes 001 / Fotos | Mar se mudaría · Ciudad · Fotos colores |
| 16–19 | 07–12 | 38–52 s | 1.210–1.237 | 16–21 | **Tech con Suscríbete** / largos | `015` Bluetooth · `009` Saturno · Luna · `014` Auriculares |
| 20–22 | 07–13 | 26–41 s | 1.105–1.160 | 10–15 | **Tech con Suscríbete** / caja v1 | `016` Borrar archivo · `001 S01 v1` · **`024` QR (1.105 v)** |
| 23 | 16-dic | 43 s | 595 *(hoy)* | 13 (**2,18 %**) | Navidad *(recién publicado)* | ¿Cuántos elfos necesita Papá Noel? |

### B. Cruce decisivo por variables

| Segmento | Cantidad | Promedio | Mediana | Conclusión |
|---|---:|---:|---:|---|
| **Física extrema / Cuerpo humano ("tú")** | 12 | **2.569 v** | **1.791 v** | **8 de 8 éxitos (>1.700 v)** son de este grupo. |
| **Tecnología cotidiana** *(fotos, ANC, BT, SSD, QR)* | 5 | **1.193 v** | **1.210 v** | **0 de 5** superaron el techo inicial de 1.350 vistas. |
| **Con `"Suscríbete"` hablado + tarjeta** (`014`, `015`, `016`, `024`) | 4 | **1.178 v** | **1.185 v** | **0 de 4** pasaron de 1.237 vistas; frena la repetición en bucle. |
| **Sin `"Suscríbete"` hablado** *(excl. hoy Elfos)* | 18 | **2.122 v** | **1.449 v** | **+80 % más vistas** en promedio. |
| **Duración ≤ 39 s** *(sin Suscríbete ni caja v1)* | 10 | **2.685 v** | — | **+84 % más vistas** que los de ≥ 40 s (1.458 v). |
| **Videos largos** | 2 | **73 v** | — | Cuerpo (`102 v`, 5,9 % likes) duplica a Tierra (`44 v`, 15,9 % likes). |

---

## 3. Los 4 puntos débiles reales (ordenados por impacto en monetización)

1. **Desconexión entre Shorts y el camino real a monetizar (el cuello de botella #1):**
   - El **99,7 %** de tus vistas está en Shorts (43.495 vs. 146 en largos).
   - A tu ritmo actual (~145.000 vistas/mes en Shorts), llegar a los **10 millones de Shorts en 90 días** es casi inalcanzable sin un viral de millones.
   - El camino realista para monetizar Curiosolote es **1.000 suscriptores (los Shorts te llevan rápido si mejoras conversión) + 4.000 horas en videos largos** — pero hoy solo hay **2 largos públicos** y **18 días de vacío** hasta el `012` (27-dic), sin Shorts conectados vía **"Video relacionado"** hacia tus largos.
2. **El cierre hablado con `"Suscríbete"` + tarjeta mató la repetición en bucle (experimento resuelto):**
   - Los 4 Shorts con ese cierre (`014`, `015`, `016` y hasta el `024` QR de 28 s) cayeron todos al piso de **1.105–1.237 vistas**. Cuando la voz dice *"Suscríbete..."* y aparece la tarjeta fija de 2,5 s, el espectador desliza antes del loop y YouTube deja de empujar el Short.
3. **Los temas de tecnología abstracta (`POR DENTRO` tech) rinden la mitad que "tú en una situación física extrema / tu cuerpo":**
   - Bluetooth, SSD, auriculares y QR promediaron **1.193 vistas** frente a **2.569 vistas** de física extrema/cuerpo humano (túnel, saltar todos, océano, golpe en el codo, caminar a la Luna, globos, regenerarte, 1 cm).
4. **Fuga de conversión a suscriptores y comentarios + 14 Shorts externos fuera del proyecto:**
   - 42 suscriptores sobre 43.641 vistas = **0,96 suscriptores cada 1.000 vistas** (bajo en los hits: `005` dio ~0,3/1k). Además, varios Shorts exitosos (*saltar, codo, Luna, globos, chupetín*) se subieron por fuera del repositorio sin `subida-v1.json` ni registro de fuentes/licencias en `episodios/` (riesgo al solicitar monetización, ver `CLAUDE.md`).

---

## 4. El cambio #1 (qué hacer ESTA SEMANA)

**Dejar de cerrar los Shorts nuevos con `"Suscríbete"` hablado/tarjeta, concentrar los próximos Shorts en "Cuerpo humano + Física extrema con TÚ" (32–38 s con bucle limpio) y conectar esa audiencia a 1 video largo por semana del mismo tema.**

Pasos concretos para esta semana:
1. **En los próximos Shorts (`025`+):** volver al **cierre en bucle sin `"Suscríbete"` hablado** (remate seco que empalme con el cuadro 0, como `005` y *golpe en el codo*) y mover la pregunta al **comentario fijado**.
2. **En los 23 Shorts públicos hoy (10 minutos en YouTube Studio, 0 créditos):**
   - Poner **"Video relacionado"** apuntando a *7 cosas que le haces a tu cuerpo* desde todos los Shorts de cuerpo (*codo*, *007 ajolote*, *almohada*, *punto ciego*) y hacia *Si la Tierra dejara de girar* desde los de Tierra/espacio (*005 túnel*, *saltar*, *Luna*, *004 Sol*, *001 Shorts*).
   - Publicar y **fijar el comentario con pregunta** en los hits recientes (*saltar*, *codo*, *océano*, *Luna*, *globos*, *chupetín*) que todavía no tienen comentario fijado.
3. **Activar el motor de las 4.000 horas (1 largo semanal de 8–10 min de "Tu cuerpo / Física extrema"):**
   - Ya comprobaste que *7 cosas que le haces a tu cuerpo* duplica al de astronomía. Próximo largo recomendado después del `012`: **"Por qué tu cuerpo hace estas 7 cosas raras (codo, hipo, escalofríos, punto ciego...)"** o **"¿Por qué Ajo puede regenerar su cuerpo y tú no?"** — y recortar 2–3 Shorts de cada largo enlazados con **Video relacionado**.
   - Además, ya tienes **tu voz clonada gratis en la RTX 3050** (`Qwen3-TTS 0.6B Base`), lo que te permitiría producir videos largos de 8–10 min a **0 créditos** si decides adoptarla para una serie o para el canal.

---

## 5. Tres cosas que SÍ están funcionando (NO las rompas)

1. **La fórmula "Tú en una situación física extrema / Tu cuerpo" en 33–39 s:** 8 Shorts ya rompieron el techo inicial del algoritmo (`1.700` a `7.649` vistas); *golpe en el codo* (35 s) juntó alcance (**2.267 v**) y engagement (**35 likes = 1,54 %**).
2. **Constancia de publicación (2 Shorts/día a las 15:00 y 19:00 AR):** duplicaste los suscriptores en 6 días (20 → 42) y pasaste de 16k a 43,6k vistas en menos de una semana sin huecos.
3. **Ajo como identidad reconocible y largos bien valorados:** tus 2 videos largos tienen **5,9 % y 15,9 % de tasa de likes**, prueba de que a quien entra le gusta el formato; el problema de los largos es distribución y frecuencia, no calidad.

---

## 6. Qué NO hacer todavía (y por qué)

- **No rehacer ni borrar los Shorts ya programados (`017`–`023`):** ya están listos y cubren hasta el 26-dic; déjalos correr para validar si `017`–`022` (con lupa rayos X + Ajo activo + 28–32 s) rompen el techo pese al `"Suscríbete"`, y aplica el cambio desde el `025`+.
- **No cambiar de voz todavía a mitad de la tanda de diciembre:** mantén a Santiago mientras salen los programados; si decides migrar a tu voz clonada local (0 créditos), hazlo con claridad al arrancar una temporada/serie nueva o en largos de 2027.
- **No perseguir los 10 millones de vistas en Shorts como meta única:** usa los Shorts para conseguir los **1.000 suscriptores** y empujar tráfico a los **largos** (donde están las 4.000 horas y un RPM ~20× mayor).
