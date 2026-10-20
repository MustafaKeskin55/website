Add-Type -AssemblyName System.Drawing

$base = (Get-Item .).FullName
$src = Join-Path $base "website\images\uygulama"
$dst = Join-Path $base "website\images"

# 1. COPY FULL SCREENSHOTS
$copyMap = @{
    "WhatsApp Image 2026-10-19 at 22.57.33.jpeg" = "real_app_01_home.jpg"
    "WhatsApp Image 2026-10-19 at 22.57.34.jpeg" = "real_app_02_vakitler.jpg"
    "WhatsApp Image 2026-10-19 at 22.57.34 (2).jpeg" = "real_app_03_ibadet.jpg"
    "WhatsApp Image 2026-10-19 at 22.57.34 (3).jpeg" = "real_app_04_tasbeeh.jpg"
    "WhatsApp Image 2026-10-19 at 22.57.34 (4).jpeg" = "real_app_05_kaza.jpg"
    "WhatsApp Image 2026-10-19 at 22.57.35 (1).jpeg" = "real_app_06_ramazan.jpg"
    "WhatsApp Image 2026-10-19 at 22.57.35.jpeg" = "real_app_07_zincir.jpg"
    "WhatsApp Image 2026-10-19 at 22.57.36 (1).jpeg" = "real_app_08_peygamberler.jpg"
    "WhatsApp Image 2026-10-19 at 22.57.36 (2).jpeg" = "real_app_09_sahabe.jpg"
    "WhatsApp Image 2026-10-19 at 22.57.36 (3).jpeg" = "real_app_10_kandiller.jpg"
    "WhatsApp Image 2026-10-19 at 22.57.36 (4).jpeg" = "real_app_11_kible.jpg"
    "WhatsApp Image 2026-10-19 at 22.57.36 (5).jpeg" = "real_app_12_duvar_galeri.jpg"
    "WhatsApp Image 2026-10-19 at 22.57.36 (6).jpeg" = "real_app_13_duvar_kabe.jpg"
    "WhatsApp Image 2026-10-19 at 22.57.36.jpeg" = "real_app_14_elifba.jpg"
}

foreach ($k in $copyMap.Keys) {
    $from = Join-Path $src $k
    $to = Join-Path $dst $copyMap[$k]
    if (Test-Path $from) {
        Copy-Item $from $to -Force
        Write-Host "Copied $k -> $($copyMap[$k])"
    } else {
        Write-Warning "Source not found: $from"
    }
}

# 2. HELPER TO CROP EXACT WIDGET CARDS
function Crop-Widget($fileName, $outName, $x, $y, $w, $h) {
    $srcPath = Join-Path $src $fileName
    if (-not (Test-Path $srcPath)) {
        Write-Warning "File not found: $srcPath"
        return
    }
    $srcImg = [System.Drawing.Bitmap]::FromFile($srcPath)
    $rect = New-Object System.Drawing.Rectangle($x, $y, $w, $h)
    $destImg = New-Object System.Drawing.Bitmap($w, $h)
    $g = [System.Drawing.Graphics]::FromImage($destImg)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.DrawImage($srcImg, 0, 0, $rect, [System.Drawing.GraphicsUnit]::Pixel)
    $g.Dispose()
    
    $destPath = Join-Path $dst $outName
    $destImg.Save($destPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $srcImg.Dispose()
    $destImg.Dispose()
    Write-Host "Cropped widget: $outName ($w x $h)"
}

# CROPPING THE EXACT 8 WIDGET CARDS
# 1. Namaz Vakitleri Tablosu (4x2): In 22.58.53.jpeg (card bounds: x=523, y=1080, w=326, h=152)
Crop-Widget "WhatsApp Image 2026-10-19 at 22.58.53.jpeg" "widget_real_01_tablo.png" 523 1080 326 152

# 2. Minimal Sıradaki Vakit (3x1): In 22.58.52.jpeg (card bounds: x=83, y=1080, w=315, h=146)
Crop-Widget "WhatsApp Image 2026-10-19 at 22.58.52.jpeg" "widget_real_02_minimal.png" 83 1080 315 146

# 3. Günün Ayet & Hadisi (3x1): In 22.58.52.jpeg (card bounds: x=495, y=1080, w=326, h=146)
Crop-Widget "WhatsApp Image 2026-10-19 at 22.58.52.jpeg" "widget_real_03_ayet.png" 495 1080 326 146

# 4. Canlı Zikirmatik (2x2): In 22.58.53.jpeg (card bounds: x=146, y=980, w=318, h=334)
Crop-Widget "WhatsApp Image 2026-10-19 at 22.58.53.jpeg" "widget_real_04_zikir.png" 146 980 318 334

# 5. Kaza Namazı Takibi (3x1): In 22.58.52 (1).jpeg (card bounds: x=495, y=1080, w=326, h=146)
Crop-Widget "WhatsApp Image 2026-10-19 at 22.58.52 (1).jpeg" "widget_real_05_kaza.png" 495 1080 326 146

# 6. Ramazan İftar & Sahur Sayacı (3x1): In 22.58.52 (1).jpeg and 22.58.52 (2).jpeg
# In 22.58.52 (1).jpeg, x=885 to 921 is visible (36px).
# In 22.58.52 (2).jpeg, x=0 to 65 is visible.
# Let's create a combined/clean card using the exact style from the app:
# Background: #0a1f17, rounded 16px, stroke #3cdca952
# Let's crop what's in 22.58.52 (1).jpeg and compose, or synthesize from the XML template:
# RamadanFastWidget in XML is exact layout!
Crop-Widget "WhatsApp Image 2026-10-19 at 22.58.52 (1).jpeg" "widget_real_06_part.png" 885 1080 36 146

# 7. Günün Duası (3x1): In 22.58.52 (1).jpeg (card bounds: x=83, y=1080, w=315, h=146)
Crop-Widget "WhatsApp Image 2026-10-19 at 22.58.52 (1).jpeg" "widget_real_07_dua.png" 83 1080 315 146

# 8. Sesli Peygamberler (3x1): In 22.58.52 (2).jpeg (card bounds: x=135, y=1080, w=315, h=146)
Crop-Widget "WhatsApp Image 2026-10-19 at 22.58.52 (2).jpeg" "widget_real_08_peygamber.png" 135 1080 315 146

Write-Host "All processing complete!"
