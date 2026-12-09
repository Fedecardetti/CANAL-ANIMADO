# 012 · Recursos externos y licencias

Complementa la tabla "Recursos externos y licencias" del guion v1, que está aprobado y es de solo lectura. Aquí se
anota todo recurso externo que use la animación o el audio del 012.

| Recurso | Dónde se usa | Fuente | Licencia |
|---|---|---|---|
| Narración (voz Santiago, `eleven_v4`) | Las 16 escenas (`public/012-mas-cerca-del-sol-en-enero/voz-v1/`) | ElevenLabs, plan Starter; generada el 2026-12-09 (5.814 caracteres, 2.325 créditos) | Uso comercial permitido por el plan |
| Música de fondo, estilo "electrónica curiosa" (`public/001-si-la-tierra-dejara-de-girar/musica/musica-v1.mp3`, 8:07, instrumental) | Todo el video, en cuatro tramos (`src/episodios/012-mas-cerca-del-sol-en-enero/v1/Musica.tsx`) | **Reutilizada del 001**: generada con ElevenLabs Music (`music_v2_5`) el 2026-12-03. El usuario eligió reutilizarla el 2026-12-09 ("Reutilizar una"); no se generó música nueva. También la usa el 002 v1 | Plan Starter: uso comercial permitido |
| Tipografías **Fredoka** y **Nunito** | Textos en pantalla de todo el video | Google Fonts, cargadas con `@remotion/google-fonts` | SIL Open Font License 1.1 (permite uso comercial) |

Cómo se usa la música: se saltan los tramos de urgencia y de tensión de la pista (93,7–191,2 s), que no van con
este video. Tramo 1: pista 0–91 s en las escenas 1 a 4 (el corte seco del arranque cae al empezar la escena 2).
Tramo 2: pista 191,2–368,5 s en las escenas 5 a 10. Tramo 3: pista 20,5–93,7 s en las escenas 10 a 12. Tramo 4:
pista 368,5 s hasta el final, en las escenas 12 a 16 y la pantalla final. Fundidos cruzados de 4 s; volumen 0,17
mientras se habla, 0,29 en las pausas y 0,4 en la pantalla final; fundido de salida de 3 s.

No hay efectos de sonido. Todo lo de la imagen es propio, dibujado en código para el canal: Ajo y sus accesorios, la
Tierra, el Sol, Urano (con `Planeta`), el mapa simplificado (`MapaPlano`), los relojes, la linterna, la olla y los
gráficos. Los números en pantalla salen del guion aprobado y de sus fuentes; el gráfico de la escena 10 nombra la
suya (Servicio Meteorológico Nacional, Observatorio Central de Buenos Aires, 1991–2020).

## Comprobaciones (2026-12-09)

- `npm run lint`: ESLint y TypeScript sin errores.
- Fotogramas de las 16 escenas revisados en hojas de contacto.
- Audio del video completo, exportado solo para medir (no se exportó el MP4): RMS −18,2 dBFS y pico −2,1 dBFS en
  mono; la música llega hasta el final de la pantalla final. La mezcla de oído queda para el usuario.
