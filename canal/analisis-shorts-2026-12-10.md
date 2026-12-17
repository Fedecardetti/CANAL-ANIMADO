# Qué dicen los Shorts publicados y qué hacer con los que vienen · 10 de diciembre de 2026

Pedido del usuario: "analizando el resto de shorts que subimos, y los que vamos generando, me gustaría saber qué
recomendarías".

## 1. De dónde salen los datos

- **YouTube Studio del canal Curiosolote**, leído el 10-dic-2026 a las 0:40 (hora de Argentina), sin cambiar nada.
  "Se quedaron para mirar", vistas, suscriptores y Me gusta están al día. El **porcentaje promedio reproducido** solo
  está procesado hasta el 8 de diciembre (Studio va atrasado), por eso falta en los Shorts del 9.
- **TikTok Studio**, la lista de publicaciones, el mismo día.
- **Primer cuadro** de cada MP4 exportado.
- Son Shorts de 1 a 3 días, con poco más de 1.000 vistas cada uno salvo uno. Sirven para comparar entre ellos y armar
  hipótesis, no para conclusiones firmes.

## 2. Los 9 Shorts públicos en YouTube

Ordenados por "Se quedaron para mirar" (de cada 100 personas a las que el feed les mostró el Short, cuántas no lo
deslizaron enseguida).

| Short | Dura | Vistas | Se quedaron | Promedio visto | Suscriptores | Me gusta | Comentarios |
|---|---|---|---|---|---|---|---|
| 005 · Caerías para siempre en este túnel | 0:34 | **7.243** | **64,5 %** | **118 %** | +2 | 18 | 2 |
| 004 · La luz del Sol que ves tiene 8 minutos | 0:38 | 1.341 | 62,9 % | 78 % | 0 | 24 | 0 |
| 001 S01 v2 · ¿A cuántos km/h gira tu ciudad? | 0:49 | 1.072 | 55,6 % | 49 % | +3 | 18 | 0 |
| 001 S03 v1 · La Luna frena la Tierra (escena en caja) | 0:46 | 1.209 | 51,5 % | 42 % | 0 | 21 | 0 |
| 006 · Por qué las nubes no se caen | 0:32 | 1.165 | 48,9 % | — | **+4** | 11 | 0 |
| 009 · ¿Y si aterrizaras en Saturno? | 0:52 | 1.122 | 48,4 % | — | **+4** | 14 | 2 |
| 007 · Tu cuerpo ya puede regenerar un órgano | 0:34 | 1.013 | 40,5 % | — | **+5** | 13 | 0 |
| 001 S02 v1 · Si la Tierra no girara, el mar se mudaría (en caja) | 0:46 | 1.271 | 31,6 % | 116 % | +2 | 22 | 1 |
| 001 S01 v1 · La Tierra gira. ¿Por qué no lo sientes? (en caja) | 0:27 | 1.133 | 30,0 % | 131 % | +1 | 15 | 0 |

"Promedio visto" mayor que 100 % quiere decir que la gente lo repitió.

**El video largo 001** ("¿Y si la Tierra dejara de girar?", 8:02) tiene **20 vistas**. YouTube lo mostró 106 veces,
el 6,6 % hizo clic y se miró en promedio 12 segundos. Los Shorts del mismo tema no llevan gente al largo.

**De dónde es el público:** Argentina, entre 44 % y 92 % según el Short, y México, entre 12 % y 21 %. Cuando el túnel
creció, México subió al 21 %.

## 3. Lo que dicen los números

1. **YouTube les da a todos la misma prueba, y solo uno la pasó.** Ocho Shorts quedaron entre 1.000 y 1.350 vistas,
   que es el primer lote que el feed le muestra a cualquier Short. El túnel fue el único al que le siguió mostrando:
   7.200 vistas, casi todas desde el feed de Shorts.
2. **El túnel fue el único que tuvo las dos cosas a la vez:** la mayor cantidad de gente que se quedó (64,5 %) y gente
   que lo volvió a ver (118 %).
   - El del Sol retuvo casi igual (62,9 %), pero no se repitió (78 %), y se frenó en 1.341.
   - Los recortes en caja se repitieron mucho (116–131 %), pero perdieron a dos de cada tres al principio.
   - Hipótesis: para que el feed siga empujando un Short, hacen falta las dos cosas.
3. **El primer cuadro decide quién se queda.** Los dos últimos de la tabla, con 30–32 %, son recortes del video largo
   con la escena horizontal en una caja chica. Los hechos a pantalla completa, con una cifra grande arriba ("38 minutos
   cayendo", "8:20 sin saberlo"), están entre 49 % y 65 %. Es la regla de `canal/voz.md`, comprobada otra vez.
4. **Lo que trae suscriptores no es lo que trae vistas.**
   - El del ajolote sumó 5 suscriptores con 1.013 vistas, y el de Saturno y el de las nubes, 4 cada uno.
   - El túnel, con 7 veces más vistas, sumó 2.
   - Los que más suman son los que tienen a Ajo como protagonista de la escena: el ajolote es él mismo, en Saturno
     baja en su nave, en las nubes va en el globo.
   - Con estos números tan chicos es solo una pista.
5. **Casi nadie comenta:** 5 comentarios en 9 Shorts. La pregunta de cada Short está preparada en su
   `publicacion/subida-v1.json`, pero el canal no la publicó como comentario en ninguno (`subir.mjs --comentar` y
   fijarla a mano en Studio).

## 4. Los que vienen

| Cuándo (YouTube) | Shorts | Qué esperar |
|---|---|---|
| 10 y 11 de dic | 010 Océano (0:43), 011 1 centímetro (0:49) | Pantalla completa y cifra arriba, como los que mejor retuvieron. Algo largos: el túnel dura 0:34 |
| 10 al 13 de dic | 013–016 POR DENTRO (0:38–0:41) | Ver las lecciones ya anotadas en `ESTADO.md`. Cierran con "Suscríbete" y una tarjeta, que corta el empalme del final con el principio: si no se repiten, eso puede frenarlos (punto 2) |
| 12 al 15 de dic | ¿Y si todos saltáramos al mismo tiempo?, golpe en el codo, caminar hasta la Luna, la tostada, los globos | Los temas tienen la forma del túnel ("tú" en una situación física extrema, con una cifra). No están en el proyecto, así que no pude revisar el guion, las fuentes ni las licencias |
| 23 de dic | 008 v2 Navidad (0:43) | Sin cambios |

## 5. Recomendaciones, de más a menos importante

1. **Usar la receta del túnel en los próximos Shorts:**
   - "Tú" en una situación física imposible.
   - Una cifra grande en pantalla.
   - Imagen a pantalla completa que ya muestra el peligro en el cuadro 0.
   - Entre 30 y 35 segundos.
   - Un final que empalme con el principio, para que se repita.
   - Ajo dentro de la escena, no al costado: es lo que parece traer suscriptores.
2. **Publicar la pregunta como comentario del canal en los Shorts públicos y fijarla.** Ya está escrita para cada uno.
   Es lo más barato para sumar comentarios.
3. **Llevar gente a los videos largos.** En Studio, en cada Short del 001, el campo "Video relacionado" apuntando al
   largo 001. Lo mismo con los Shorts del 012 cuando se hagan (el 012 se publica el 11 de diciembre). Es a mano en
   Studio.
4. **Sacar del feed los recortes en caja.** El 01, el 02 y el 03 v1 del 001 retienen la mitad que los verticales.
   - Las versiones verticales 02 v2 y 03 v2 están aprobadas, pero YouTube ya no las encuentra: quizás se borraron en
     Studio.
   - Propuesta: subirlas de nuevo y pasar las v1 a No listado. Las vistas y los Me gusta de las v1 no se pierden.
5. **Medir el cierre con "Suscríbete".** Comparar 013–016 contra 010–011 en "Se quedaron para mirar", promedio visto
   (si pasa de 100 %) y suscriptores por cada 1.000 vistas. Si cortar el empalme los frena, volver al cierre solo con
   la pregunta.
6. **Pasar al proyecto los 5 Shorts que se hicieron por fuera.** Con su número, su guion y sus fuentes, como pide
   `CLAUDE.md` para monetizar (datos verificados y licencias anotadas). Así también se pueden medir y repetir.
7. **TikTok: revisar mañana.**
   - Los tres publicados el 9 de diciembre entre las 20:12 y las 20:15 (Saturno, dinosaurios, el mapa del mundo)
     marcan 0 visualizaciones. Las "Parte 1–7" del mismo día tienen entre 8 y 11.
   - Puede ser demora de las estadísticas. Si mañana siguen en 0, abrir cada publicación en TikTok Studio y ver si
     tiene algún aviso o restricción.
