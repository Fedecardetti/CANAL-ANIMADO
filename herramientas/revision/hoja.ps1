# Uso: powershell -NoProfile -ExecutionPolicy Bypass -File herramientas/revision/hoja.ps1 <carpeta-con-jpg> <salida.jpg> [columnas] [ancho] [alto]
# Junta fotogramas en una hoja de contacto (640x360 cada uno por defecto, con el nombre del archivo).
# Para Shorts verticales: ... <salida.jpg> 6 270 480
param([string]$Carpeta, [string]$Salida, [int]$Columnas = 3, [int]$Ancho = 640, [int]$Alto = 360)
Add-Type -AssemblyName System.Drawing
$archivos = Get-ChildItem -Path $Carpeta -File | Where-Object { $_.Extension -in '.jpeg', '.jpg', '.png' } | Sort-Object Name
$w = $Ancho; $h = $Alto
$filas = [math]::Ceiling($archivos.Count / $Columnas)
$hoja = New-Object System.Drawing.Bitmap ($w * $Columnas), ($h * $filas)
$g = [System.Drawing.Graphics]::FromImage($hoja)
$g.Clear([System.Drawing.Color]::White)
$g.InterpolationMode = 'HighQualityBicubic'
$i = 0
foreach ($a in $archivos) {
  $img = [System.Drawing.Image]::FromFile($a.FullName)
  $g.DrawImage($img, ($i % $Columnas) * $w, [math]::Floor($i / $Columnas) * $h, $w, $h)
  $g.DrawString(($a.BaseName -replace '^element-', ''), (New-Object System.Drawing.Font 'Arial', 14), [System.Drawing.Brushes]::Yellow, (($i % $Columnas) * $w + 6), ([math]::Floor($i / $Columnas) * $h + 4))
  $img.Dispose(); $i++
}
$hoja.Save($Salida, [System.Drawing.Imaging.ImageFormat]::Jpeg)
$g.Dispose(); $hoja.Dispose()
