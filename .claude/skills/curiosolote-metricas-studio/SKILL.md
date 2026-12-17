---
name: curiosolote-metricas-studio
description: Analiza el rendimiento real de @Curiosolote cruzando métricas en vivo (herramientas/subir.mjs --metricas), exportaciones CSV de YouTube Studio y las metas de monetización (1.000 suscriptores y 4.000 horas en videos largos). Detecta temas ganadores, problemas de retención/CTR, conversión de Shorts a videos largos y propone el siguiente bloque semanal basado en datos. Usar al revisar métricas, planear la semana o evaluar un lote publicado.
---

# Curiosolote · Analista de Métricas y Crecimiento hacia Monetización

Usa esta skill para convertir los datos reales de `@Curiosolote` en decisiones concretas de guion, portada, duración y calendario.

> Recordar las metas YPP de monetización: **1.000 suscriptores** + **4.000 horas públicas en videos largos** (en 365 días) — el camino realista del canal frente a los 10M de vistas en Shorts en 90 días.

## Paso 1 · Recolectar datos reales (sin adivinar)

1. **Métricas vía API del proyecto:**
   ```powershell
   cd herramientas
   node subir.mjs --metricas
   node subir.mjs --agenda
   ```
   *(Si la autorización OAuth venció por los 7 días del modo de prueba, avisar al usuario para correr `node subir.mjs --autorizar` y, mientras tanto, usar los datos públicos del canal o CSV exportados de Studio).*
2. **Si el usuario comparte CSV o capturas de YouTube Studio**, extraer obligatoriamente:
   - **Shorts:** Vistas, *Vistas frente a deslizamientos* ("Se quedaron para mirar", meta `≥ 60 %`), *Porcentaje medio visto* (meta `≥ 100 %` por bucle), Likes/Vistas (meta `≥ 1,5 %`), Comentarios y Suscriptores ganados.
   - **Videos largos:** Impresiones, **CTR de impresiones** (meta `≥ 5 %`), Retención a los **30 s** (meta `≥ 55 %`), Duración media de visualización (AVD), Horas de reproducción aportadas y tráfico proveniente de **Video relacionado** desde Shorts.

## Paso 2 · Diagnóstico en 5 ejes obligatorios

Evaluar el lote publicado contra los umbrales validados del canal (ver `canal/auditoria-canal-2026-12-16.md` y posteriores):

1. **Filtro del feed de Shorts (techo de 1.000–1.350 vistas):**
   - Si un Short queda frenado en `1.000–1.350` vistas, identificar qué falló:
     - *Se quedaron < 50 %* → problema en el **cuadro 0 / gancho / texto en pantalla** (hacer `v2` del primer segundo sin re-narrar).
     - *Se quedaron ≥ 55 % pero promedio visto < 90 %* → sobra duración, falta ritmo visual o se rompió el **bucle limpio** (verificar que no haya tarjeta de cierre ni `"Suscríbete"` hablado).
2. **Rendimiento por pilar temático:**
   - Comparar promedios y medianas por categoría: **Cuerpo humano con "tú"**, **Física extrema cotidiana**, **Naturaleza/Biología**, **Tecnología abstracta** y **Estacionales (Navidad/Año Nuevo)**.
   - Recomendar doblar apuesta en los 2 pilares con mayor mediana + mayor tasa de suscriptores por cada 1.000 vistas.
3. **Embudo Short → Video largo (motor de las 4.000 horas):**
   - Verificar que cada video largo nuevo tenga **3 Shorts puente** enlazados mediante **Video relacionado** en Studio y **Pantalla final** apuntando al largo más visto del mismo pilar temático.
   - Calcular cuántas horas faltan para las 4.000 h y el ritmo semanal real.
4. **Higiene de empaque y comentarios:**
   - Títulos entre 35 y 55 caracteres, sin `"Parte 1 / 2 / 3"`, portada sin repetir palabras del título.
   - Confirmar si los Shorts públicos ya tienen el primer comentario con pregunta (`subir.mjs --comentar`) y fijado en Studio.
5. **Calendario y cadencia:**
   - Confirmar cadencia vigente en `CLAUDE.md` (**2 Shorts/día a las 15:00 y 19:00 AR** + **1 video largo semanal de 8–10 min**) y fechas bloqueadas por el usuario (como 24 y 25 de diciembre).

## Paso 3 · Formato del informe de salida

Guardar siempre el análisis fechado en `canal/auditoria-canal-AAAA-MM-DD.md` y entregar al usuario un resumen breve con:
1. **Tablero actual:** suscriptores, vistas totales, horas estimadas en largos y variación frente a la auditoría anterior.
2. **Top 3 aciertos** (con cifras exactas y por qué funcionaron).
3. **Top 3 cuellos de botella** ordenados por impacto directo en las 4.000 horas y suscriptores.
4. **Plan accionable para los próximos 7 días:** 1 video largo propuesto + 3 Shorts puente + 1 experimento medible (una sola variable a la vez).
5. Actualizar `ESTADO.md` separando lo verificado con datos de las hipótesis por probar.
