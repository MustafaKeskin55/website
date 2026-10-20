Add-Type -AssemblyName System.Drawing

$bmp = New-Object System.Drawing.Bitmap(312, 108)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit

# 1. Background dark green: #0b1a13 with rounded corners
$bgBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 11, 26, 19))
$path = New-Object System.Drawing.Drawing2D.GraphicsPath
$radius = 16
$d = $radius * 2
$path.AddArc(0, 0, $d, $d, 180, 90)
$path.AddArc(312 - $d, 0, $d, $d, 270, 90)
$path.AddArc(312 - $d, 108 - $d, $d, $d, 0, 90)
$path.AddArc(0, 108 - $d, $d, $d, 90, 90)
$path.CloseFigure()
$g.FillPath($bgBrush, $path)

# Border
$borderPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(60, 220, 169, 82), 1)
$g.DrawPath($borderPen, $path)

# 2. Text
$goldBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 220, 169, 82))
$whiteBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
$fontTitle = New-Object System.Drawing.Font("Segoe UI", 9.0, [System.Drawing.FontStyle]::Bold)
$fontTimer = New-Object System.Drawing.Font("Segoe UI", 22, [System.Drawing.FontStyle]::Bold)
$fontSub = New-Object System.Drawing.Font("Segoe UI", 8.5, [System.Drawing.FontStyle]::Regular)

$titleStr = "Ramazan " + [char]0x0130 + "msakiyesi - " + [char]0x0130 + "ftar Sayac" + [char]0x0131
$subStr = [char]0x0130 + "ftar: 18:45  |  Sahur: 05:12"

$g.DrawString($titleStr, $fontTitle, $goldBrush, 14, 12)
$g.DrawString("04:15:30", $fontTimer, $whiteBrush, 12, 29)
$g.DrawString($subStr, $fontSub, $goldBrush, 14, 76)

# 3. Copy badge directly from widget_real_02_minimal.png!
$minImg = [System.Drawing.Bitmap]::FromFile("website\images\widget_real_02_minimal.png")
# In widget_real_02_minimal.png (312x108), the badge is on the right around x=240..305, y=20..85
$badgeCropRect = New-Object System.Drawing.Rectangle(240, 18, 62, 72)
$g.DrawImage($minImg, 240, 18, $badgeCropRect, [System.Drawing.GraphicsUnit]::Pixel)
$minImg.Dispose()

$bmp.Save("website\images\widget_real_06_ramazan.png", [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose()
$bmp.Dispose()
Write-Host "Created widget_real_06_ramazan.png with authentic badge"
