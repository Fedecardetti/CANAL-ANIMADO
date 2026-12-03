# AGENTS.md

Instrucciones para cualquier asistente que trabaje en este proyecto (Codex, Claude Code u otro).

1. **Al comenzar cada sesión**, leer `CLAUDE.md` y `ESTADO.md`, en ese orden.
   - `CLAUDE.md`: reglas del canal, estructura de carpetas, versiones y aprobación, comandos.
   - `ESTADO.md`: qué está hecho, qué está aprobado, qué falta y cuál es la próxima tarea.
2. **Al terminar cada tarea importante**, actualizar `ESTADO.md`: qué se hizo, decisiones y sus
   motivos, archivos creados con sus rutas, pruebas realizadas, problemas pendientes y próxima tarea.
   Separar lo implementado de lo que quedó como idea.
3. **Las reglas del canal viven solo en `CLAUDE.md`**, que es la fuente común de todos los
   asistentes. No copiarlas aquí ni en otro archivo: si una regla cambia, se cambia en `CLAUDE.md`.

Las skills que nombra `CLAUDE.md` están en `.agents/skills/<nombre>/SKILL.md`
(`.claude/skills/` son enlaces a esa misma carpeta).
