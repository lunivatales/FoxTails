# Запуск локального сервера сайта «Лиса»
# Двойной клик по файлу start-server.bat — и сайт откроется в браузере.
# Остановить сервер: закрой это окно (или нажми Ctrl+C).

param(
  [string]$Root = $PSScriptRoot,
  [int]$Port = 8000
)

$mime = @{
  '.html' = 'text/html; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.js'   = 'application/javascript; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'
  '.svg'  = 'image/svg+xml'
  '.png'  = 'image/png'
  '.jpg'  = 'image/jpeg'
  '.jpeg' = 'image/jpeg'
  '.gif'  = 'image/gif'
  '.webp' = 'image/webp'
  '.mp4'  = 'video/mp4'
  '.ico'  = 'image/x-icon'
}

Write-Host ""
Write-Host "  Сервер сайта Лиса запущен" -ForegroundColor Green
Write-Host "  Адрес: http://localhost:$Port/" -ForegroundColor Cyan
Write-Host "  Галерея: http://localhost:$Port/gallery.html" -ForegroundColor DarkGray
Write-Host ""
Write-Host "  Не закрывай это окно, пока работаешь с сайтом." -ForegroundColor Yellow
Write-Host "  Чтобы остановить сервер - закрой окно или нажми Ctrl+C." -ForegroundColor Yellow
Write-Host ""

Start-Process "http://localhost:$Port/gallery.html"

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")

try {
  $listener.Start()
} catch {
  Write-Host "  Не удалось занять порт $Port. Возможно, сервер уже запущен." -ForegroundColor Red
  Write-Host "  $($_Exception.Message)" -ForegroundColor DarkGray
  Read-Host "  Нажми Enter, чтобы закрыть"
  exit 1
}

while ($listener.IsListening) {
  try { $ctx = $listener.GetContext() } catch { break }
  $req = $ctx.Request
  $res = $ctx.Response
  $path = [System.Uri]::UnescapeDataString($req.Url.AbsolutePath)
  if ($path -eq '/' -or $path -eq '') { $path = '/index.html' }
  $file = Join-Path $Root ($path.TrimStart('/') -replace '/', '\')

  if (-not (Test-Path -LiteralPath $file -PathType Leaf)) {
    $body = [System.Text.Encoding]::UTF8.GetBytes("404 - Not Found: $path")
    $res.StatusCode = 404
    $res.ContentType = 'text/plain; charset=utf-8'
    $res.ContentLength64 = $body.Length
    $res.OutputStream.Write($body, 0, $body.Length)
    $res.OutputStream.Close()
    Write-Host "404 $path" -ForegroundColor DarkYellow
    continue
  }

  $ext = [System.IO.Path]::GetExtension($file).ToLower()
  $type = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { 'application/octet-stream' }
  $bytes = [System.IO.File]::ReadAllBytes($file)
  $res.StatusCode = 200
  $res.ContentType = $type
  $res.ContentLength64 = $bytes.Length
  $res.OutputStream.Write($bytes, 0, $bytes.Length)
  $res.OutputStream.Close()
  Write-Host "200 $path" -ForegroundColor DarkGray
}

$listener.Stop()