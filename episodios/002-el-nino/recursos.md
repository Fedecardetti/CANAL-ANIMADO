# 002 · Recursos y verificación de producción

Producción solicitada en este hilo el 2026-12-05 a partir de
`C:/Users/pablo/Downloads/002-el-nino-guion-v1.md`. El archivo es idéntico, por
SHA-256, a `guion/002-el-nino-guion-v1.md`. La narración conserva su texto.
El video y la voz generada quedan en borrador hasta su revisión por el usuario.

## Recursos utilizados

| Recurso | Ruta o procedencia | Uso y licencia |
|---|---|---|
| Narración Santiago, `eleven_v4`, español | `public/002-el-nino/voz-v1/` · 17 MP3 y alineaciones por palabra | ElevenLabs Starter, uso comercial según la contratación registrada. Generación autorizada expresamente en el chat. 7.267 caracteres enviados, aproximadamente 2.907 créditos; no se consultó el saldo para calcular el cargo exacto. |
| Narración completa | `episodios/002-el-nino/narracion/002-el-nino-narracion-v1.mp3` | Unión sin regenerar escenas. Duración: 512,679183 s. |
| Música «electrónica curiosa» | `public/001-si-la-tierra-dejara-de-girar/musica/musica-v1.mp3` | Generada con ElevenLabs Music el 2026-12-03 bajo Starter. Reutilización elegida por el usuario: ninguna generación musical nueva. |
| Fredoka y Nunito | Google Fonts mediante `@remotion/google-fonts` | SIL Open Font License 1.1; uso comercial. |
| Ajo y Tierra | `src/comun/ajo/Ajo.tsx`, `src/comun/espacio/Tierra.tsx` | Dibujos originales del canal; componentes existentes sin cambios. |
| Mapas | `MapaPlano` y `src/comun/espacio/continentes.ts` | Ilustraciones originales simplificadas; no cartografía de precisión. |
| Océano, puerto, peces, aves, corales, paraguas y demás elementos | `src/episodios/002-el-nino/v1/` | Ilustraciones originales en SVG y React, sin imágenes de terceros. |

La música comienza en la escena 2. Se usan los primeros 400 s de la pista y una
continuación desde su segundo 180, con 10 s de fundido cruzado. Se evita el cierre
original de la pista y se aplica un fundido final de 3 s al final del episodio.
La voz comienza 12 fotogramas después del inicio de cada escena. Las duraciones
salen de los MP3, con pausas y fundidos de 12 fotogramas. Pantalla final: 20 s.

No se generaron efectos de sonido nuevos. Shorts, portada y subtítulos siguen
pendientes; esta tarea produjo el video largo.

## Datos temporales verificados el 2026-12-05

- [NOAA CPC, discusión diagnóstica](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_advisory/ensodisc.shtml), 12-nov-2026: +2,5 °C en Niño 3.4, +3,6 °C en Niño 3 y +4,4 °C en Niño 1+2; debilitamiento previsto a comienzos de 2027. La siguiente discusión está anunciada para el 10-dic-2026, todavía futura al producir este video.
- [OMM, 3-dic-2026](https://wmo.int/media/news/record-breaking-el-nino-set-continue-until-least-march-2027): atribución del récord desde 1950 y probable impulso adicional al calor en 2027. Se mantiene la atribución a la OMM.
- [Tabla ONI v6 de NOAA](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/oni/v6/): máximos utilizados en el gráfico, 2,1 / 2,4 / 2,6 / 2,7 °C. El valor 2026 es provisional. Se identifica ONI v6 y se aclara que no es el RONI del seguimiento oficial.
- [Andina, comunicado ENFEN, 1-dic-2026](https://andina.pe/agencia/noticia-peru-enfen-confirms-coastal-nino-to-maintain-extraordinary-intensity-through-february-1102071.aspx): lluvias costeras superiores a lo normal, posibles récords al norte, anchovetas más profundas y efectos costeros posibles hasta julio de 2027. Se presenta como pronóstico.

Las demás referencias están en el guion. El gráfico de calor global es conceptual
y lo indica en pantalla. Se separan las cifras de NASA y Copernicus para distinguir
el aporte de El Niño de la anomalía total.

## Comprobaciones

- `node herramientas/preparar-002.mjs`: valida 17 escenas, texto contra guion,
  tiempos por palabra, existencia de audios y 66 marcas de sincronización.
  Genera `public/002-el-nino/sincronia-v1.json`, fuente común de las duraciones.
- `npm.cmd run lint`: ESLint y TypeScript sin errores.
- Fotogramas de las 17 escenas, pantalla final y montaje en `revision-v1/`.
  Se corrigieron superposiciones de etiquetas, la capa cálida, el paraguas sobre
  la cara de Ajo, la cifra del año y los márgenes de los mapas.
- Render de audio de 6:30 a 9:13: RMS −18,6 dBFS, pico −1,3 dBFS en mono.
  Hay música en el cierre, con reducción gradual del nivel.
- Composición: 16.600 fotogramas, 553,333 s; 1920×1080 a 30 fps.
- Exportación final: `exportado/002-el-nino-v1.mp4`, H.264 CRF 18, 66.662.160
  bytes. `ffprobe` confirmó 16.600 fotogramas, Full HD a 30 fps, audio AAC estéreo
  a 48 kHz y duración de contenedor 553,344 s (redondeo del audio).
  Se extrajo y revisó un fotograma del MP4 en el segundo 300:
  `revision-v1/exportado-300s.png`.
  Decodificación completa de ambas pistas con FFmpeg a salida nula: sin errores.
- La valoración de pronunciaciones y mezcla de oído queda pendiente del usuario.
  Las mediciones de nivel no sustituyen esa revisión.

## Edición

`Ep002-Video-v1` es la composición completa. `Ep002-v1-E01` a `Ep002-v1-E17`
y `Ep002-v1-Final` permiten revisar escenas. Las capas principales usan
`Interactive.*`; partículas, peces, curvas, marcas geográficas y sincronización
se calculan por código y no son controles independientes de Studio.

Studio se inició en `http://localhost:3000`. El navegador integrado del asistente
no estuvo disponible; la revisión visual usó fotogramas renderizados por Remotion.
