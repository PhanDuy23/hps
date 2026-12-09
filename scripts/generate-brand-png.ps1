# Generates og-share.png, apple-touch-icon.png, favicon-32.png
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$imgDir = Join-Path $PSScriptRoot '..\images'
$imgDir = [System.IO.Path]::GetFullPath($imgDir)

function Draw-Mark {
  param(
    [System.Drawing.Graphics]$G,
    [int]$X,
    [int]$Y,
    [int]$Size
  )
  $G.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $pad = [math]::Round($Size * 0.08)
  $box = New-Object System.Drawing.Rectangle($X, $Y, $Size, $Size)
  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $r = [math]::Max(4, [math]::Round($Size * 0.22))
  $path.AddArc($box.X, $box.Y, $r * 2, $r * 2, 180, 90)
  $path.AddArc($box.Right - $r * 2, $box.Y, $r * 2, $r * 2, 270, 90)
  $path.AddArc($box.Right - $r * 2, $box.Bottom - $r * 2, $r * 2, $r * 2, 0, 90)
  $path.AddArc($box.X, $box.Bottom - $r * 2, $r * 2, $r * 2, 90, 90)
  $path.CloseFigure()
  $G.FillPath((New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 255, 255))), $path)
  $G.DrawPath((New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(226, 231, 240), [math]::Max(1, $Size * 0.02))), $path)

  $cx = $X + $Size * 0.28
  $cy = $Y + $Size * 0.68
  $G.FillEllipse((New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(13, 148, 136))), ($cx - $Size * 0.07), ($cy - $Size * 0.07), ($Size * 0.14), ($Size * 0.14))

  $pen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(11, 92, 255), [math]::Max(2, $Size * 0.07))
  $pen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
  $pen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
  $G.DrawLine($pen, $cx, $cy, ($X + $Size * 0.78), ($Y + $Size * 0.28))

  $ax = $X + $Size * 0.78
  $ay = $Y + $Size * 0.28
  $G.DrawLine($pen, $ax, $ay, ($ax - $Size * 0.12), ($ay - $Size * 0.08))
  $G.DrawLine($pen, $ax, $ay, ($ax - $Size * 0.04), ($ay + $Size * 0.1))

  $G.FillEllipse((New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 90, 31))), ($X + $Size * 0.8 - $Size * 0.06), ($Y + $Size * 0.2 - $Size * 0.06), ($Size * 0.12), ($Size * 0.12))
}

function Save-AppIconPng {
  param([string]$Path, [int]$Size)
  $bmp = New-Object System.Drawing.Bitmap $Size, $Size
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.Clear([System.Drawing.Color]::FromArgb(11, 92, 255))
  $r = [math]::Round($Size * 0.28)
  $g.FillEllipse((New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(11, 92, 255))), 0, 0, $Size, $Size)
  $penW = New-Object System.Drawing.Pen ([System.Drawing.Color]::White, [math]::Max(2, $Size * 0.1))
  $penW.StartCap = 'Round'
  $penW.EndCap = 'Round'
  $g.DrawLine($penW, ($Size * 0.22), ($Size * 0.62), ($Size * 0.62), ($Size * 0.32))
  $g.DrawLine($penW, ($Size * 0.62), ($Size * 0.32), ($Size * 0.54), ($Size * 0.24))
  $g.DrawLine($penW, ($Size * 0.62), ($Size * 0.32), ($Size * 0.68), ($Size * 0.38))
  $g.FillEllipse((New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(45, 212, 191))), ($Size * 0.16), ($Size * 0.52), ($Size * 0.16), ($Size * 0.16))
  $g.FillEllipse((New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 122, 69))), ($Size * 0.66), ($Size * 0.18), ($Size * 0.14), ($Size * 0.14))
  $g.Dispose()
  $bmp.Save($Path, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
}

function Save-OgSharePng {
  param([string]$Path)
  $w = 1200
  $h = 630
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit

  $rect = New-Object System.Drawing.Rectangle 0, 0, $w, $h
  $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    $rect,
    [System.Drawing.Color]::FromArgb(12, 18, 34),
    [System.Drawing.Color]::FromArgb(8, 69, 199),
    35.0
  )
  $g.FillRectangle($brush, $rect)

  Draw-Mark -G $g -X 72 -Y 175 -Size 200

  $fontTitle = New-Object System.Drawing.Font ('Segoe UI', 76, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $fontSub = New-Object System.Drawing.Font ('Segoe UI', 32, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $fontTag = New-Object System.Drawing.Font ('Segoe UI', 22, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $white = [System.Drawing.Brushes]::White
  $accent = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(126, 180, 255))
  $muted = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(210, 220, 240))

  $g.DrawString('HPS ', $fontTitle, $white, 320, 210)
  $sizeHps = $g.MeasureString('HPS ', $fontTitle)
  $g.DrawString('666', $fontTitle, $accent, (320 + $sizeHps.Width), 210)
  $g.DrawString('Van chuyen Trung Quoc - Viet Nam tron goi', $fontSub, $white, 325, 310)
  $g.DrawString('Logistics - Hai quan - Kho bai - Phan phoi', $fontTag, $muted, 328, 375)

  $g.Dispose()
  $bmp.Save($Path, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
}

Save-AppIconPng -Path (Join-Path $imgDir 'favicon-32.png') -Size 32
Save-AppIconPng -Path (Join-Path $imgDir 'apple-touch-icon.png') -Size 180
Save-OgSharePng -Path (Join-Path $imgDir 'og-share.png')
Write-Host "Written PNGs to $imgDir"