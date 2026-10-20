Add-Type -AssemblyName System.Drawing

$base = (Get-Item .).FullName
$dir = Join-Path $base "website\images\uygulama"
$outDir = Join-Path $base "website\images"

function Crop-Image($fileName, $outName, $x, $y, $w, $h) {
    $srcPath = Join-Path $dir $fileName
    if (-not (Test-Path $srcPath)) {
        Write-Warning "File not found: $srcPath"
        return
    }
    $src = [System.Drawing.Bitmap]::FromFile($srcPath)
    $rect = New-Object System.Drawing.Rectangle($x, $y, $w, $h)
    $dest = New-Object System.Drawing.Bitmap($w, $h)
    $g = [System.Drawing.Graphics]::FromImage($dest)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.DrawImage($src, 0, 0, $rect, [System.Drawing.GraphicsUnit]::Pixel)
    $g.Dispose()
    
    $destPath = Join-Path $outDir $outName
    $dest.Save($destPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $src.Dispose()
    $dest.Dispose()
    Write-Host "Success: $outName ($w x $h)"
}

# 1. Zikirmatik card & Namaz Tablosu card from 22.58.53.jpeg
# Width of image is 921, height 2048.
# In 22.58.53:
# Canlı Zikirmatik: x=135, y=965, w=350, h=365
# Namaz Tablosu: x=505, y=1065, w=360, h=180
Crop-Image "WhatsApp Image 2026-10-19 at 22.58.53.jpeg" "widget_real_04_zikir.png" 135 965 350 365
Crop-Image "WhatsApp Image 2026-10-19 at 22.58.53.jpeg" "widget_real_01_tablo.png" 505 1065 360 180

# 2. Geri Sayım & Günün Ayet from 22.58.52.jpeg
# Geri Sayım Minimal: x=70, y=1065, w=355, h=180
# Günün Ayet & Hadis: x=475, y=1065, w=355, h=180
Crop-Image "WhatsApp Image 2026-10-19 at 22.58.52.jpeg" "widget_real_02_minimal.png" 70 1065 355 180
Crop-Image "WhatsApp Image 2026-10-19 at 22.58.52.jpeg" "widget_real_03_ayet.png" 475 1065 355 180

# 3. Günün Duası & Kaza Namazı from 22.58.52 (1).jpeg
# Günün Duası: x=70, y=1065, w=355, h=180
# Kaza Namazı Takibi: x=475, y=1065, w=355, h=180
Crop-Image "WhatsApp Image 2026-10-19 at 22.58.52 (1).jpeg" "widget_real_07_dua.png" 70 1065 355 180
Crop-Image "WhatsApp Image 2026-10-19 at 22.58.52 (1).jpeg" "widget_real_05_kaza.png" 475 1065 355 180

# 4. Sesli Peygamberler from 22.58.52 (2).jpeg
# Sesli Peygamberler: x=115, y=1065, w=355, h=180
Crop-Image "WhatsApp Image 2026-10-19 at 22.58.52 (2).jpeg" "widget_real_08_peygamber.png" 115 1065 355 180

# 5. Ramazan İftar & Sahur from 22.58.52 (1).jpeg or (2).jpeg
# In 22.58.52 (1).jpeg: Ramazan is at right x=885
# In 22.58.52 (2).jpeg: Ramazan is at left x=0
Crop-Image "WhatsApp Image 2026-10-19 at 22.58.52 (1).jpeg" "widget_real_06_ramazan.png" 885 1065 36 180
