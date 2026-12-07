@echo off
rem Abre Remotion Studio (la vista previa de los videos) en el navegador.
rem Uso: doble clic en este archivo. Para cerrarlo, cerrar esta ventana negra.
rem Usa npm.cmd y no "npm" porque Windows bloquea los scripts de PowerShell por defecto.
cd /d "%~dp0"
if not exist node_modules (
  echo Instalando dependencias por primera vez, puede tardar unos minutos...
  call npm.cmd install
)
call npm.cmd run dev
pause
