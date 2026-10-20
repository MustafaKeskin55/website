Add-Type -AssemblyName System.Drawing

$src = "website\images\uygulama"
$dst = "website\images"

function Crop-Img($srcFile, $outFile, $x, $y, $w, $h) {
    $srcPath = Join-Path $src $srcFile
    $img = [System.Drawing.Bitmap]::FromFile($srcPath)
    $rect = New-Object System.Drawing.Rectangle($x, $y, $w, $h)
    $dest = New-Object System.Drawing.Bitmap($w, $h)
    $g = [System.Drawing.Graphics]::FromImage($dest)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.DrawImage($img, 0, 0, $rect, [System.Drawing.GraphicsUnit]::Pixel)
    $g.Dispose()
    $destPath = Join-Path $dst $outFile
    $dest.Save($destPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $img.Dispose()
    $dest.Dispose()
    Write-Host "Cropped $outFile ($w x $h) from $srcFile at ($x, $y)"
}

# 1. Namaz Vakitleri Tablosu (4x2):
# In WhatsApp Image 2026-10-19 at 22.58.53.jpeg: X=524, Y=1088, W=312, H=142
Crop-Img "WhatsApp Image 2026-10-19 at 22.58.53.jpeg" "widget_real_01_tablo.png" 524 1088 312 142

# 2. Minimal Sıradaki Vakit (3x1):
# In WhatsApp Image 2026-10-19 at 22.58.52.jpeg: X=84, Y=1105, W=312, H=108
Crop-Img "WhatsApp Image 2026-10-19 at 22.58.52.jpeg" "widget_real_02_minimal.png" 84 1105 312 108

# 3. Günün Ayet & Hadisi (3x1):
# In WhatsApp Image 2026-10-19 at 22.58.52.jpeg: X=463, Y=1105, W=312, H=108
Crop-Img "WhatsApp Image 2026-10-19 at 22.58.52.jpeg" "widget_real_03_ayet.png" 463 1105 312 108

# 4. Canlı Zikirmatik (2x2):
# In WhatsApp Image 2026-10-19 at 22.58.53.jpeg: X=146, Y=1003, W=311, H=296
Crop-Img "WhatsApp Image 2026-10-19 at 22.58.53.jpeg" "widget_real_04_zikir.png" 146 1003 311 296

# 5. Kaza Namazı Takibi (3x1):
# In WhatsApp Image 2026-10-19 at 22.58.52 (1).jpeg: X=461, Y=1104, W=312, H=108
Crop-Img "WhatsApp Image 2026-10-19 at 22.58.52 (1).jpeg" "widget_real_05_kaza.png" 461 1104 312 108

# 7. Günün Duası (3x1):
# In WhatsApp Image 2026-10-19 at 22.58.52 (1).jpeg: X=82, Y=1105, W=312, H=108
Crop-Img "WhatsApp Image 2026-10-19 at 22.58.52 (1).jpeg" "widget_real_07_dua.png" 82 1105 312 108

# 8. Sesli Peygamberler Tarihi (3x1):
# Let's check coordinates in WhatsApp Image 2026-10-19 at 22.58.52 (2).jpeg:
# Card is in column 1: X=135, Y=1105, W=312, H=108
Crop-Img "WhatsApp Image 2026-10-19 at 22.58.52 (2).jpeg" "widget_real_08_peygamber.png" 135 1105 312 108
