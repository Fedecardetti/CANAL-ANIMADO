---
name: curiosolote-storyboard-dinamico
description: Diseña el storyboard dinámico cuadro por cuadro y la dirección de arte de un episodio de Curiosolote (video largo o Short) ANTES de escribir código Remotion. Garantiza fondos temáticos nuevos (sin repetir azul/violeta), participación física de AjoArticulado en su propio cuerpo y cambios de plano/cámara cada 3 a 5 segundos. Usar siempre antes de animar cualquier episodio nuevo (026+).
---

# Curiosolote · Storyboard Dinámico y Dirección de Arte

Usa esta skill **obligatoriamente entre la aprobación del guion y el primer archivo `.tsx`** de cualquier video largo o Short de `@Curiosolote`. Su objetivo es impedir escenas estáticas, fondos repetidos o a Ajo quieto en una esquina.

> Fuente de verdad de reglas permanentes: leer siempre `CLAUDE.md` y `canal/voz.md`.

## Paso 1 · Paleta y estética de fondo propias del episodio

**Prohibido repetir por defecto el fondo azul noche/violeta (`#0b0d17`/`#2b3160`).** Antes de diseñar las escenas, define una paleta de 3–5 ambientes propios del tema del episodio y verifica que sea **distinta a la del episodio anterior**:

| Tipo de tema | Estéticas sugeridas (alto contraste para Ajo `#f6a5c0`) |
|---|---|
| Biología / naturaleza / agua | Verde esmeralda profundo (`#071e1b → #1d6459`), rayos de sol, burbujas, agua oliva turbia → cristalina |
| Cuerpo humano / fisiología | Terracota/burdeos cálido (`#18080c → #4d1f2a`) con halos celulares y pulsos cálidos |
| Esquemas, historia, curiosidades didácticas | Crema editorial / papel cuaderno científico (`#faf5eb → #e2d2b7`) con tinta carbón (`#182421`) y líneas de plano |
| Laboratorio / ingeniería / química | BioLab pizarra-esmeralda (`#081717 → #1d4945`), malla hexagonal, motas ámbar/turquesa |
| Física extrema / tierra / geología | Grafito volcánico cálido (`#1a1412 → #3b261d`), arena dorada, o corte estratigráfico |

**Regla de contraste:** sobre fondos claros (`editorial`), las etiquetas de serie y subtítulos llevan cápsula oscura de alto contraste; sobre fondos oscuros, texto crema `#fff4d2` y acentos ámbar/turquesa/coral.

## Paso 2 · Regla del protagonista físico (`AjoArticulado`)

Ajo **nunca** es un sticker estático con un sombrero al costado de una diapositiva. Para cada escena o bloque del guion, responder:

1. **¿Puede ocurrir en el propio cuerpo de Ajo?**
   - Si el guion habla de perder/regenerar extremidades, órganos, sentidos, frío, presión, gravedad o reflejos, **Ajo lo vive en su propio cuerpo** usando `src/comun/ajo/AjoArticulado.tsx` (rayos X en su brazo, pecho, columna o cabeza; cambios físicos visibles en sus extremidades proporcionales).
2. **¿Qué acción física real hacen sus brazos y piernas articulados?**
   - Elegir o agregar una acción con movimiento articular continuo (escalar peldaños, nadar con brazadas, jalar una palanca/caja fuerte, remar, saltar en el aire, mezclar matraces, pegar cinta, plantar, aplaudir).
   - Toda utilería va sujeta a las coordenadas reales de su mano articulada (`mIzq` / `mDer`) — nunca flotando desconectada.

## Paso 3 · Regla de dinamismo real (4–5 planos independientes por Short; cero Ajo estacionado)

**PROHIBIDO** dejar un solo fondo fijo con Ajo quieto en el centro (`x=280, y=680`) mientras solo cambian tarjetas rectangulares arriba. Referente aprobado por el usuario: `src/episodios/026-si-cayeras-en-un-volcan-de-lava/v1/Planos.tsx`.

Cada Short de ~30 s debe dividirse en **4 a 5 componentes de plano independientes** (`Plano1…Plano5`) con **corte seco cada 4–6 segundos**, variando el encuadre y moviendo físicamente a Ajo por todo el lienzo (`AjoCinetico` con posición, rotación y *squash & stretch*):
- **Plano abierto de acción / caída / impacto** (Ajo cruza el encuadre en arco parabólico, choca y rebota).
- **Primer plano extremo (ECU) o metáfora física gigante** (ojo ocupando 70 % de pantalla, balanza gigante que lo catapulta, reloj/piso que se agrieta).
- **Pantalla partida 50/50** comparando dos situaciones vivas al mismo tiempo (dos mini-Ajos viviendo realidades opuestas).
- **Corte interior a pantalla completa** (viaje adentro del hueso, del ojo o del corazón, sin caja flotante encima).
- **Clímax cinético + cortinilla orgánica de bucle** (`cuadro 0 === FIN - 1`).

Desglosar **cada plano** antes de programar:

| Plano (s) | Palabra clave (`cue`) | Encuadre / set propio | Trayectoria y física de Ajo (`AjoCinetico`) | Efecto / SFX |
|---|---|---|---|---|
| P1 (0–5 s) | *(gancho)* | Ej.: acantilado en plano abierto | Cae desde izquierda en arco y se hunde | `whoosh` + `impacto` |
| P2 (5–11 s) | *(giro)* | Ej.: primer plano a ras del suelo | Cae en picada, *squash & stretch* y pirueta | `resorte` + grietas |
| P3 (11–17 s) | *(prueba)* | Ej.: balanza o corte anatómico | Sale catapultado / viaja por túnel interior | `metal` / `latido` |
| P4 (17–23 s) | *(contraste)* | Ej.: pantalla partida 50/50 | Dos versiones de Ajo en acción simultánea | `whoosh` + `campana` |
| P5 (23–31 s) | *(clímax + bucle)* | Ej.: explosión / reflejo / alivio | Sale disparado hacia cámara + cortinilla al P1 | `vapor` / `alarma` |

### Reglas técnicas de cámara y composición
- **Rótulos fijos, cronómetros y subtítulos SIEMPRE con margen seguro** (o fuera de `<CamaraShort>`) para que ningún zoom los recorte por los bordes.
- **Tipografía cinética integrada** (números y palabras grandes con sombra dura dentro de la acción) en lugar de cajas oscuras repetitivas.
- **En Shorts (`026`+):** 29–33 s reales, **bucle limpio (`cuadro 0 === FIN - 1`)**, **SIN `"Suscríbete"` hablado ni tarjeta fija de cierre**, **SIN píldora burocrática arriba**; título, gancho en pantalla (0–2 s) y primera frase dicen 3 cosas distintas.
- **No tocar versiones aprobadas:** si necesitas una nueva pose/vestuario de Ajo, agrégala en `AjoArticulado.tsx` o en un archivo propio del episodio, sin modificar `src/comun/ajo/Ajo.tsx`.

## Paso 4 · Lista de control visual antes de exportar MP4

Antes de correr `remotion render`, exportar al menos 1 fotograma por escena/cambio de plano (en un solo bundle) y verificar con `read_file`:
- [ ] ¿Se ven las 3 frondas de branquias separadas y las proporciones de brazos/piernas limpias?
- [ ] ¿Algún texto espejado al usar `voltear`? (Si hay texto en utilería, compensar con `scale(-1 1)`).
- [ ] ¿Algún cartel o rótulo se recorta en los zooms de cámara o tapa la cara de Ajo?
- [ ] ¿El fondo de este episodio se distingue claramente del anterior?
- [ ] ¿En Shorts, el cuadro 0 y el último cuadro (`FIN - 1`) coinciden visualmente para un bucle sin salto?
