# 001 · Recursos externos y licencias

Complementa la tabla "Recursos externos y licencias" del guion v1, que está aprobado y es de
solo lectura. Aquí se anota todo recurso externo que use la animación o el audio del 001.

| Recurso | Dónde se usa | Fuente | Licencia |
|---|---|---|---|
| Narración (voz Santiago, `eleven_v4`) | Las 18 escenas | ElevenLabs, plan Starter | Uso comercial permitido por el plan |
| Tipografía **Fredoka** (títulos y cifras) | Textos en pantalla de todo el video | Google Fonts, cargada con `@remotion/google-fonts` | SIL Open Font License 1.1 (permite uso comercial) |
| Tipografía **Nunito** (textos) | Textos en pantalla de todo el video | Google Fonts, cargada con `@remotion/google-fonts` | SIL Open Font License 1.1 (permite uso comercial) |
| Música de fondo, estilo "electrónica curiosa" (`public/001-si-la-tierra-dejara-de-girar/musica/musica-v1.mp3`, 8:07, instrumental) | Todo el video (`src/episodios/001-…/v1/Musica.tsx`) | Generada con ElevenLabs Music (`music_v2_5`) a partir de `musica/plan-v1.json`, el 2026-12-03 | Plan Starter: uso comercial permitido |
| Viento, ola y campana (`public/001-si-la-tierra-dejara-de-girar/efectos/*-v1.mp3`, 8 s solicitados) | Escenas 7, 8 y 13 del video completo, a volumen bajo | ElevenLabs Sound Effects, `eleven_text_to_sound_v3`; prompts y contador en `efectos/generacion-v1.json`; 2026-12-03, 80 créditos | Plan Starter: uso comercial permitido según la configuración contratada del proyecto |

Todo lo demás de la imagen es propio, dibujado en código para este canal: Ajo, la Tierra, la Luna,
el Sol, los continentes (trazados a mano de forma simplificada), los objetos y los gráficos.
La portada reutiliza Ajo y la Tierra; los tres Shorts reutilizan la narración, música y
animaciones originales del episodio. No se incorporaron imágenes ni sonidos de terceros adicionales.
El mapa de la escena 12 es una ilustración propia basada en los resultados del análisis de
W. Fraczek (Esri); no copia sus mapas y lleva el crédito en pantalla.
