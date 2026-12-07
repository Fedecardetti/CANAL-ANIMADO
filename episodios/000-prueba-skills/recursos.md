# Prueba de animación · 10 segundos · v1

Solicitada el 2026-12-05: descargar las dos skills recomendadas y producir una
prueba de 10 segundos. Borrador para comparar actuación; no se publica.

## Skills instaladas

- `animated-video`: descargada con `skill-installer` desde
  https://github.com/goodnight000/cstack/tree/main/skills/animated-video
  a `.agents/skills/animated-video/`, incluyendo referencias y plantillas.
  SHA-256 de SKILL.md: `11EAB0FC344D3F4C652A7B133D240B5BD9D878D579AECEBD7EB2528F77B4F463`.
- `svg-character-animation`: descargada con `skill-installer` desde
  https://github.com/OpenMontageInc/OpenMontage/tree/main/.agents/skills/svg-character-animation
  a `.agents/skills/svg-character-animation/`. Declara licencia MIT.
  SHA-256 de SKILL.md: `B6C51F692D0AFE547EBDDA56C19D4E501664C169F42C96B9245C9D4A0BD95C3C`.
- Ambas enlazadas desde `.claude/skills/` mediante junctions. Instalación local;
  no se agregaron dependencias ni se ejecutaron scripts descargados de las skills.
  No están en `skills-lock.json`; el instalador no fija un commit, por eso se
  registra la huella de las instrucciones leídas. No se copió código de sus
  plantillas: se aplicaron criterios de puesta en escena y animación SVG.

## Escena

| Tiempo | Acción |
|---|---|
| 0–1,8 s | Una esfera rueda hacia Ajo; primero la mira y después inclina la cabeza. |
| 1,8–3,7 s | Extiende la mano hasta tocarla. |
| 3,7–6 s | La esfera se enciende y levita; Ajo salta por la sorpresa y la sigue. |
| 6–8 s | La esfera baja hasta la mano que Ajo prepara para recibirla. |
| 8–10 s | Sonríe, guiña un ojo y aparece «Todo empieza con curiosidad». |

Escena fantástica para probar movimiento, sin afirmaciones científicas. Se
aplicaron los criterios de `animated-video`: acción comprensible sin voz, acento
ámbar para guiar la atención, anticipación, reacción, pausa y cierre. Hubo una
propuesta y una evaluación independientes antes de construirla.

De `svg-character-animation`: pivotes estables, mirada y parpadeo separados de la
boca, poses sostenidas, animación determinista por fotograma. El brazo usa dos
segmentos de 66 unidades y cinemática inversa para mantener los puntos unidos.

## Recursos

- Ajo: variante experimental del dibujo original del canal, en
  `src/episodios/000-prueba-skills/v1/AjoActuado.tsx`. No se cambió el componente
  compartido aprobado. Laboratorio, mesa, esfera y efectos: dibujos originales.
- Música: 10 segundos desde el segundo 60 de
  `public/001-si-la-tierra-dejara-de-girar/musica/musica-v1.mp3`, creada con
  ElevenLabs Music bajo Starter para el canal; uso comercial registrado en el 001.
  Fundidos de entrada y salida. Sin nuevas generaciones ni gasto de créditos.
- Fredoka y Nunito: Google Fonts, SIL Open Font License 1.1.
- Sin narración ni efectos sonoros nuevos. La esfera y su comportamiento son inventados.

## Código y revisión

- Composición `Ep000-PruebaSkills-v1`: 300 fotogramas, 30 fps, 1920×1080.
- Código en `src/episodios/000-prueba-skills/v1/`; registro en `src/Root.tsx`.
- Autocomprobación de las 300 poses: valores finitos, alcance del brazo y contacto
  anterior al encendido. Se ejecuta al cargar la composición.
- Capas principales editables mediante `Interactive.*`. El rig, su trayectoria y
  sus expresiones se ajustan en código; no tienen controles independientes de Studio.
- `npm.cmd run lint`: sin errores. Revisión React: hooks incondicionales, claves
  estables, sin estado ni bucles de animación externos.
- Se revisaron 11 fotogramas clave y 30 consecutivos alrededor de la reacción,
  extraídos del MP4 (aproximadamente 4,17–5,17 s). Sin saltos de piezas ni cortes
  inesperados. Una revisión independiente sin audio entendió toque, encendido,
  levitación y recepción. Sus observaciones llevaron a corregir el codo, separar
  pupilas y fondo del ojo y alejar la bajada de la esfera de la frente.
- Exportado el 2026-12-06 a `exportado/000-prueba-skills-v1.mp4`: 2.666.088 bytes,
  H.264 CRF 18, 1920×1080 a 30 fps, 300 cuadros = 10,000 s; AAC estéreo a 48 kHz,
  duración de contenedor 10,005 s por redondeo del audio. FFprobe confirmó los datos
  y FFmpeg decodificó ambas pistas completas sin errores.
- Audio medido sobre una copia mono: RMS −21,3 dBFS, pico −8,7 dBFS.
- Hoja general `revision-v1-hoja.jpg`; secuencia de movimiento en
  `revision-v1/movimiento-125-154.jpg`.
- No se hizo reproducción audiovisual en tiempo real ni escucha. El codo mantiene
  cierta rigidez angular durante la sorpresa; no impide seguir la acción. El usuario
  revisa el ritmo y el estilo antes de decidir si aplicarlos a otros videos.

## Corrección v2 · 2026-12-07

El usuario indicó que le gusta la animación, pero encuentra raro el brazo que toca
la esfera. Se conservó v1 y se creó `src/episodios/000-prueba-skills/v2/`, registrada
como `Ep000-PruebaSkills-v2`. El brazo de la v2 usa una curva cuadrática continua:
se eliminan las dos barras rígidas y el codo elevado. La mano tiene palma y muñeca
orientada por pose; su retirada después del contacto dura 29 cuadros en vez de 20.
No se alteraron esfera, cámara, fondo, cara, duración ni música.

La autocomprobación recorre 300 poses, valida alcance, valores finitos, control de
curvatura bajo el hombro, desplazamiento de mano de hasta 14 unidades por cuadro
y contacto anterior al encendido. `npm.cmd run lint` pasa. Se revisaron 9 cuadros
clave y 45 consecutivos del MP4 entre 3,8 y 5,3 s; sin discontinuidades visibles.
Hoja general: `revision-v2-hoja.jpg`; secuencia:
`revision-v2/movimiento-114-158.jpg`.

Exportado: `exportado/000-prueba-skills-v2.mp4`, 2.640.064 bytes, H.264 CRF 18,
1920×1080, 30 fps, 300 cuadros = 10,000 s. AAC; duración del contenedor 10,005 s.
FFprobe verificado y decodificación completa de ambas pistas sin errores. No se
hizo reproducción audiovisual en tiempo real ni escucha. Sigue en borrador para
que el usuario confirme la corrección; no se modificó el componente Ajo aprobado.
