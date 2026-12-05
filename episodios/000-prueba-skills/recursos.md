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
- Fotogramas y hojas de revisión en `revision-v1/`. Exportación y control final pendientes.
