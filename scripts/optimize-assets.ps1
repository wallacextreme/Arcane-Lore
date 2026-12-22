<#
.SYNOPSIS
  Optimizes oversized Arcane Lore images and generates crisp PWA icons & OG banner.
#>
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$publicDir = Join-Path $root 'public'
$imagesDir = Join-Path $publicDir 'assets\images'

function Get-JpegCodec {
  return [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
    Where-Object { $_.MimeType -eq 'image/jpeg' } |
    Select-Object -First 1
}

function Save-OptimizedJpeg {
  param(
    [string]$Path,
    [int]$MaxDimension = 1280,
    [long]$Quality = 82
  )
  if (-not (Test-Path $Path)) {
    Write-Warning "Skipping missing JPEG: $Path"
    return
  }
  $beforeKB = [math]::Round((Get-Item $Path).Length / 1KB, 1)
  $bytes = [System.IO.File]::ReadAllBytes($Path)
  $ms = New-Object System.IO.MemoryStream(, $bytes)
  $src = [System.Drawing.Image]::FromStream($ms)

  $ratio = 1.0
  if ($src.Width -gt $MaxDimension -or $src.Height -gt $MaxDimension) {
    $ratio = [Math]::Min($MaxDimension / [double]$src.Width, $MaxDimension / [double]$src.Height)
  }
  $newW = [int][Math]::Round($src.Width * $ratio)
  $newH = [int][Math]::Round($src.Height * $ratio)

  $bmp = New-Object System.Drawing.Bitmap($newW, $newH, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
  $g.DrawImage($src, 0, 0, $newW, $newH)
  $g.Dispose()
  $src.Dispose()
  $ms.Dispose()

  $codec = Get-JpegCodec
  $encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
  $encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter(
    [System.Drawing.Imaging.Encoder]::Quality,
    [long]$Quality
  )

  $tmpPath = "$Path.tmp"
  $bmp.Save($tmpPath, $codec, $encParams)
  $bmp.Dispose()
  $encParams.Dispose()

  Move-Item -Path $tmpPath -Destination $Path -Force
  $afterKB = [math]::Round((Get-Item $Path).Length / 1KB, 1)
  Write-Host ("Optimized JPEG: {0} ({1}x{2}) {3} KB -> {4} KB" -f (Split-Path -Leaf $Path), $newW, $newH, $beforeKB, $afterKB)
}

function Save-SquarePwaIcon {
  param(
    [string]$SourcePath,
    [string]$DestPath,
    [int]$Size,
    [double]$SafeScale = 0.80,
    [bool]$DrawGoldBorder = $true
  )
  $bg = [System.Drawing.Color]::FromArgb(255, 6, 7, 10) # #06070a
  $bmp = New-Object System.Drawing.Bitmap($Size, $Size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.Clear($bg)

  # Subtle arcane radial glow behind emblem
  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $pad = [int]($Size * 0.08)
  $path.AddEllipse($pad, $pad, $Size - ($pad * 2), $Size - ($pad * 2))
  $pgb = New-Object System.Drawing.Drawing2D.PathGradientBrush($path)
  $pgb.CenterColor = [System.Drawing.Color]::FromArgb(90, 147, 51, 234)
  $pgb.SurroundColors = @([System.Drawing.Color]::FromArgb(0, 6, 7, 10))
  $g.FillPath($pgb, $path)
  $pgb.Dispose()
  $path.Dispose()

  $srcBytes = [System.IO.File]::ReadAllBytes($SourcePath)
  $ms = New-Object System.IO.MemoryStream(, $srcBytes)
  $src = [System.Drawing.Image]::FromStream($ms)

  $targetBox = $Size * $SafeScale
  $fit = [Math]::Min($targetBox / [double]$src.Width, $targetBox / [double]$src.Height)
  $drawW = [int][Math]::Round($src.Width * $fit)
  $drawH = [int][Math]::Round($src.Height * $fit)
  $drawX = [int][Math]::Round(($Size - $drawW) / 2.0)
  $drawY = [int][Math]::Round(($Size - $drawH) / 2.0)

  $g.DrawImage($src, $drawX, $drawY, $drawW, $drawH)
  $src.Dispose()
  $ms.Dispose()

  if ($DrawGoldBorder) {
    $borderW = [Math]::Max(2, [int][Math]::Round($Size * 0.018))
    $inset = [int][Math]::Ceiling($borderW / 2.0) + [int]($Size * 0.03)
    $pen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(200, 245, 158, 11), $borderW)
    $rectSize = $Size - ($inset * 2)
    $r = [int]($Size * 0.16)
    $gp = New-Object System.Drawing.Drawing2D.GraphicsPath
    $gp.AddArc($inset, $inset, $r, $r, 180, 90)
    $gp.AddArc($inset + $rectSize - $r, $inset, $r, $r, 270, 90)
    $gp.AddArc($inset + $rectSize - $r, $inset + $rectSize - $r, $r, $r, 0, 90)
    $gp.AddArc($inset, $inset + $rectSize - $r, $r, $r, 90, 90)
    $gp.CloseFigure()
    $g.DrawPath($pen, $gp)
    $gp.Dispose()
    $pen.Dispose()
  }

  $g.Dispose()
  $bmp.Save($DestPath, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
  $kb = [math]::Round((Get-Item $DestPath).Length / 1KB, 1)
  Write-Host ("Generated PNG: {0} ({1}x{1}) {2} KB" -f (Split-Path -Leaf $DestPath), $Size, $kb)
}

function Save-OgBanner {
  param(
    [string]$HeroPath,
    [string]$DestPath
  )
  $w = 1200
  $h = 630
  $bmp = New-Object System.Drawing.Bitmap($w, $h, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  $g.Clear([System.Drawing.Color]::FromArgb(255, 6, 7, 10))

  # Cover-crop hero image
  $bytes = [System.IO.File]::ReadAllBytes($HeroPath)
  $ms = New-Object System.IO.MemoryStream(, $bytes)
  $src = [System.Drawing.Image]::FromStream($ms)
  $scale = [Math]::Max($w / [double]$src.Width, $h / [double]$src.Height)
  $drawW = [int][Math]::Round($src.Width * $scale)
  $drawH = [int][Math]::Round($src.Height * $scale)
  $drawX = [int][Math]::Round(($w - $drawW) / 2.0)
  $drawY = [int][Math]::Round(($h - $drawH) / 2.0)
  $g.DrawImage($src, $drawX, $drawY, $drawW, $drawH)
  $src.Dispose()
  $ms.Dispose()

  # Dark gradient vignette for crisp text readability
  $gradRect = New-Object System.Drawing.Rectangle(0, 0, $w, $h)
  $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    $gradRect,
    [System.Drawing.Color]::FromArgb(235, 6, 7, 10),
    [System.Drawing.Color]::FromArgb(120, 6, 7, 10),
    [System.Drawing.Drawing2D.LinearGradientMode]::Horizontal
  )
  $g.FillRectangle($brush, $gradRect)
  $brush.Dispose()

  # Gold accent top & bottom hairline
  $goldBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 245, 158, 11))
  $g.FillRectangle($goldBrush, 0, 0, $w, 4)
  $g.FillRectangle($goldBrush, 0, $h - 4, $w, 4)

  # Brand Typography
  $goldTextBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 251, 191, 36))
  $lightBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 241, 245, 249))
  $mutedBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 203, 213, 225))
  $purpleBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 192, 132, 252))

  $fontKicker = New-Object System.Drawing.Font('Segoe UI', 16, [System.Drawing.FontStyle]::Bold)
  $fontTitle = New-Object System.Drawing.Font('Georgia', 60, [System.Drawing.FontStyle]::Bold)
  $fontSub = New-Object System.Drawing.Font('Segoe UI', 24, [System.Drawing.FontStyle]::Regular)
  $fontMeta = New-Object System.Drawing.Font('Segoe UI', 18, [System.Drawing.FontStyle]::Bold)

  $g.DrawString('CODEX & QUEST NEXUS  •  SRD 5.1', $fontKicker, $purpleBrush, 72, 165)
  $g.DrawString('ARCANE LORE', $fontTitle, $goldTextBrush, 68, 210)
  $g.DrawString("Simulador Tatico, Ficha D&D 5e e Dados 3D`n100% Offline & Local-First", $fontSub, $lightBrush, 72, 325)
  $g.DrawString('134 Monstros  •  108 Magias  •  Gerador de Mapas  •  Gratuito', $fontMeta, $mutedBrush, 72, 460)

  $fontKicker.Dispose(); $fontTitle.Dispose(); $fontSub.Dispose(); $fontMeta.Dispose()
  $goldBrush.Dispose(); $goldTextBrush.Dispose(); $lightBrush.Dispose(); $mutedBrush.Dispose(); $purpleBrush.Dispose()
  $g.Dispose()

  $codec = Get-JpegCodec
  $encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
  $encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter(
    [System.Drawing.Imaging.Encoder]::Quality,
    [long]82
  )
  $bmp.Save($DestPath, $codec, $encParams)
  $bmp.Dispose()
  $encParams.Dispose()
  $kb = [math]::Round((Get-Item $DestPath).Length / 1KB, 1)
  Write-Host ("Generated OG Banner: {0} ({1}x{2}) {3} KB" -f (Split-Path -Leaf $DestPath), $w, $h, $kb)
}

# 1. Compress oversized hero and Abyss images (keeping exact filenames)
Save-OptimizedJpeg -Path (Join-Path $imagesDir 'Abyss.jpg') -MaxDimension 1280 -Quality 80
Save-OptimizedJpeg -Path (Join-Path $imagesDir 'hero_combat.jpg') -MaxDimension 1280 -Quality 80
Save-OptimizedJpeg -Path (Join-Path $imagesDir 'Beholder.jpg') -MaxDimension 1280 -Quality 80

# 2. Generate PWA icons & OG Banner
$dadoSrc = Join-Path $imagesDir 'Dado.png'
$heroSrc = Join-Path $imagesDir 'hero_combat.jpg'

Save-SquarePwaIcon -SourcePath $dadoSrc -DestPath (Join-Path $publicDir 'pwa-192x192.png') -Size 192 -SafeScale 0.84 -DrawGoldBorder $true
Save-SquarePwaIcon -SourcePath $dadoSrc -DestPath (Join-Path $publicDir 'pwa-512x512.png') -Size 512 -SafeScale 0.84 -DrawGoldBorder $true
Save-SquarePwaIcon -SourcePath $dadoSrc -DestPath (Join-Path $publicDir 'pwa-maskable-512x512.png') -Size 512 -SafeScale 0.62 -DrawGoldBorder $false
Save-SquarePwaIcon -SourcePath $dadoSrc -DestPath (Join-Path $publicDir 'apple-touch-icon.png') -Size 180 -SafeScale 0.82 -DrawGoldBorder $true
Save-OgBanner -HeroPath $heroSrc -DestPath (Join-Path $publicDir 'og-banner.jpg')
