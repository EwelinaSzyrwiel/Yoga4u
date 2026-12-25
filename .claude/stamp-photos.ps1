# Puts the small round Yoga4U phoenix stamp on photos (overwrites the files).
# Run ONCE per new photo, always on an unstamped original:
#   powershell -ExecutionPolicy Bypass -File .claude/stamp-photos.ps1 images/new.jpg
# -X / -Y: centre of the stamp as a fraction of width / height (default: bottom right corner).
param([Parameter(Mandatory)][string]$Path, [double]$X = -1, [double]$Y = -1, [double]$Size = 0.13)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$file = (Resolve-Path $Path).Path
$card = [Drawing.Image]::FromFile((Resolve-Path "$PSScriptRoot\..\images\business-card.jpg").Path)
$ms = [IO.MemoryStream]::new([IO.File]::ReadAllBytes($file))
$src = [Drawing.Image]::FromStream($ms)
$w = $src.Width; $h = $src.Height
$bmp = [Drawing.Bitmap]::new($w, $h, [Drawing.Imaging.PixelFormat]::Format24bppRgb)
$g = [Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = 'AntiAlias'; $g.InterpolationMode = 'HighQualityBicubic'; $g.PixelOffsetMode = 'HighQuality'
$g.DrawImage($src, [Drawing.Rectangle]::new(0, 0, $w, $h), 0, 0, $w, $h, 'Pixel')

$d = [int]([Math]::Min($w, $h) * $Size)
$margin = $d * 0.25
$cx = if ($X -ge 0) { $w * $X } else { $w - $margin - $d / 2 }
$cy = if ($Y -ge 0) { $h * $Y } else { $h - $margin - $d / 2 }
$left = [single]($cx - $d / 2); $top = [single]($cy - $d / 2)

# emblem from the business card: circle centred on 462,395 with radius 365
$seal = [Drawing.Bitmap]::new($d, $d)
$sg = [Drawing.Graphics]::FromImage($seal)
$sg.InterpolationMode = 'HighQualityBicubic'; $sg.PixelOffsetMode = 'HighQuality'
$sg.DrawImage($card, [Drawing.Rectangle]::new(0, 0, $d, $d), 97, 30, 730, 730, 'Pixel')
$brush = [Drawing.TextureBrush]::new($seal)
$brush.TranslateTransform($left, $top)
$g.FillEllipse($brush, $left, $top, [single]$d, [single]$d)
$pen = [Drawing.Pen]::new([Drawing.Color]::FromArgb(200, 151, 46), [single][Math]::Max(2, $d * 0.025))
$g.DrawEllipse($pen, $left, $top, [single]$d, [single]$d)

$enc = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
$ep = [Drawing.Imaging.EncoderParameters]::new(1)
$ep.Param[0] = [Drawing.Imaging.EncoderParameter]::new([Drawing.Imaging.Encoder]::Quality, [long]88)
$src.Dispose(); $ms.Dispose()
$bmp.Save($file, $enc, $ep)
$sg.Dispose(); $seal.Dispose(); $g.Dispose(); $bmp.Dispose(); $card.Dispose()
Write-Host "Stamped $Path (${w}x$h, stamp $d px)"
