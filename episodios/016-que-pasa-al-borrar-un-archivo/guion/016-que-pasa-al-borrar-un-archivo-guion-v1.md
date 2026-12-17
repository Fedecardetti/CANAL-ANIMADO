# 016 · Cuando borras un archivo, ¿desaparece? (Short) — Guion v1

- **Estado:** aprobado por el usuario el 2026-12-09 ("me gustaron... y genera la narracion con santiago"). Solo lectura; una variante va en `v2`.
- **Fecha:** 2026-12-09
- **Formato:** Short vertical 1080×1920, 30 fps
- **Duración estimada:** 90 palabras. Santiago lee a ≈ 155 por minuto (≈ 35 s de voz). Con pausas y el cierre, el Short
  ronda los **39 s**. La duración real saldrá del audio cuando se genere.
- **Narrador:** voz sintética Santiago, español neutro, tuteo (ver `canal/voz.md`).
- **Serie:** **POR DENTRO** (ingeniería cotidiana con Ajo y su lupa).
- **Número:** 016. Composición `Ep016-Short-v1`; futuro exportado `016-que-pasa-al-borrar-un-archivo-short-v1.mp4`.

## Idea en una frase

Borrar un archivo y vaciar la papelera primero solo tacha su entrada en el índice del sistema; en discos clásicos los
datos quedan intactos hasta que otro archivo los tapa, mientras que en celulares y SSD modernos el comando TRIM los
limpia en segundo plano.

## Público y gancho

- **Para quién:** cualquiera que haya borrado una foto o documento importante y se haya preguntado a dónde fue.
- **Regla de los 3 textos distintos (`canal/voz.md`):**
  - **Título:** "Cuando borras un archivo, ¿desaparece?"
  - **Texto en pantalla (0–2 s):** **SIGUE AHÍ**
  - **Primera frase:** "Cuando borras una foto y vacías la papelera, el sistema casi nunca borra los datos al instante. ¿Qué hace entonces?"

## Guion por escenas

La narración está escrita como la lee la voz (números en palabras). Arriba, el rótulo **POR DENTRO**; subtítulos
palabra por palabra abajo. Fondo Noche `#0b0d17` con una biblioteca/matriz de bloques de memoria iluminados.

### Escena 1 · La papelera · 0:00–0:08 (19 palabras)

> Cuando borras una foto y vacías la papelera, el sistema casi nunca borra los datos al instante. ¿Qué hace entonces?

- **En pantalla (desde el cuadro 0):** una tarjeta de foto (`FOTO.JPG`) cae en un icono de papelera que se vacía, pero
  detrás aparece un bloque de memoria brillante que sigue entero. Texto grande arriba: **SIGUE AHÍ**. Ajo mira con su
  lupa sorprendido.

### Escena 2 · El índice · 0:08–0:19 (29 palabras)

> Tu almacenamiento funciona como una biblioteca con un índice. Al tocar borrar, el sistema solo tacha la ficha del índice y marca ese estante como libre para escribir encima.

- **En pantalla:**
  - "Biblioteca con un índice": a la izquierda, un tablero **ÍNDICE** con filas (`FOTO.JPG → B3`, `VIDEO → B5`); a la
    derecha, estantes de bloques de memoria.
  - "Tacha la ficha del índice": una línea Coral tacha `FOTO.JPG` y el estante `B3` cambia su etiqueta a **LIBRE**, pero
    la foto adentro sigue visible y entera.

### Escena 3 · Disco clásico vs SSD moderno · 0:19–0:30 (29 palabras)

> En discos clásicos la foto queda intacta hasta que otro archivo la tapa. En celulares y discos modernos, un aviso llamado TRIM limpia esos bloques en segundo plano poco después.

- **En pantalla:**
  - "En discos clásicos": un nuevo bloque (`APP.DAT`) cae sobre `B3` y recién ahí tapa la foto (**SOBRESCRITO**).
  - "Discos modernos · TRIM": entra un chip SSD con un barrido Turquesa etiquetado **TRIM · limpieza en segundo plano**
    que vacía los bloques marcados como libres (`0000`).

### Escena 4 · Cierre + suscripción · 0:30–0:35 (13 palabras)

> Suscríbete y dime en comentarios qué objeto quieres que Ajo abra por dentro.

- **En pantalla:** Ajo feliz con su lupa y saludando; entra la tarjeta de cierre con **SUSCRÍBETE · @Curiosolote** y la
  pregunta **"¿Qué objeto cotidiano quieres que Ajo abra por dentro?"**.

### Cierre · 0:35–0:39 (sin narración)

- **En pantalla:** la tarjeta de cierre se desvanece y el estante digital vuelve suavemente al cuadro 0 (bucle exacto).

## Fuentes de los datos

Consultado el 2026-12-09.

| Dato | Fuente |
|---|---|
| Al eliminar un archivo en sistemas de archivos tradicionales (NTFS, FAT, ext4), el sistema operativo quita el puntero/entrada de la tabla de archivos y marca el espacio como disponible; los datos permanecen en el disco hasta ser sobrescritos | [How-To Geek — Why Deleted Files Can Be Recovered](https://www.howtogeek.com/125521/htg-explains-why-deleted-files-can-be-recovered-and-how-you-can-prevent-it/) · [NIST SP 800-88 Rev. 1 — Guidelines for Media Sanitization](https://csrc.nist.gov/publications/detail/sp/800-88/rev-1/final) |
| En unidades SSD y memoria flash NAND moderna, el sistema operativo envía el comando TRIM (o DEALLOCATE en NVMe) y el controlador ejecuta recolección de basura (Garbage Collection) en segundo plano para borrar los bloques obsoletos | [Kingston Technology — What Is TRIM and Garbage Collection in SSDs?](https://www.kingston.com/en/blog/pc-performance/ssd-garbage-collection-trim) · [Seagate — How TRIM Works on SSDs](https://www.seagate.com/blog/what-is-ssd-trim-master-ti/) |

## Música y recursos externos

| Recurso | Fuente | Licencia |
|---|---|---|
| Narración (voz Santiago) | ElevenLabs, plan Starter *(pendiente de generar tras aprobación)* | Uso comercial incluido |
| Música única de los Shorts (`public/comun/musica/musica-shorts-v1.mp3`) | ElevenLabs Music, plan Starter (generada el 2026-12-08) | Uso comercial incluido |
| Ajo, biblioteca de memoria, índice, disco y chip TRIM | Dibujados en código para el canal | Propios |

## Para YouTube y TikTok (borrador)

- **Título:** Cuando borras un archivo, ¿desaparece?
- **Descripción:** Cuando borras una foto, tu equipo primero solo tacha su ficha en el índice y marca el espacio como libre. En discos clásicos queda ahí hasta que otro archivo la tapa; en celulares y SSD modernos, el comando TRIM limpia ese bloque poco después. ¿Qué objeto cotidiano quieres que Ajo abra por dentro? Cuéntaselo a Ajo.
  Fuentes: NIST y Kingston Technology.

  #Ciencia #ComoFunciona #Tecnologia #Informatica #Curiosolote
- **Comentario:** ¿Qué objeto cotidiano quieres que Ajo abra por dentro? Ajo lee todas las respuestas.
