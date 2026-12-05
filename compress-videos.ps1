<#
.SYNOPSIS
    Re-encode MP4 video assets for fast, web-friendly delivery.

    Produces two derivatives per source MP4:
      * 720p  - 1280x720, libx264 CRF 23, video capped at 1800 kb/s, AAC 128 kb/s stereo
      * 480p  - 854x480,  libx264 CRF 25, video capped at 900 kb/s,  AAC 96 kb/s stereo

    Both derivatives use -movflags +faststart so the moov atom is written at the
    start of the file and playback can begin almost instantly.

.DESCRIPTION
    Requires ffmpeg on PATH, or pass -Ffmpeg with the full path to ffmpeg.exe.
    Source MP4s are read from public/assets/videos by default; derivatives are
    written alongside them as <name>-720p.mp4 and <name>-480p.mp4. Already
    compressed derivatives (-720p.mp4 / -480p.mp4) are skipped as inputs.

.PARAMETER SourceRoot
    Folder containing source MP4 files (default: public/assets/videos).

.PARAMETER OutputRoot
    Folder where compressed derivatives are written (default: same as SourceRoot).

.PARAMETER Ffmpeg
    Path to ffmpeg.exe (default: 'ffmpeg', resolved from PATH).

.EXAMPLE
    ./compress-videos.ps1

.EXAMPLE
    ./compress-videos.ps1 -Ffmpeg 'C:\ffmpeg\bin\ffmpeg.exe'
#>
[CmdletBinding()]
param(
    [string]$SourceRoot = 'public/assets/videos',
    [string]$OutputRoot = 'public/assets/videos',
    [string]$Ffmpeg     = 'ffmpeg'
)

if (!(Get-Command $Ffmpeg -ErrorAction SilentlyContinue)) {
    Write-Error "ffmpeg not found at '$Ffmpeg'. Install ffmpeg or pass -Ffmpeg 'C:\path\to\ffmpeg.exe'."
    exit 1
}

$sourcePath = Resolve-Path $SourceRoot -ErrorAction SilentlyContinue
if (-not $sourcePath) {
    Write-Error "Source root '$SourceRoot' does not exist."
    exit 1
}

$outputPath = Resolve-Path $OutputRoot -ErrorAction SilentlyContinue
if (-not $outputPath) {
    New-Item -ItemType Directory -Path $OutputRoot -Force | Out-Null
    $outputPath = Resolve-Path $OutputRoot
}

$inputs = Get-ChildItem -Path $sourcePath -Filter *.mp4 -File |
    Where-Object { $_.BaseName -notmatch '-(720p|480p)$' }

if (-not $inputs) {
    Write-Host "No MP4 sources found in $sourcePath"
    exit 0
}

$summary = [System.Collections.Generic.List[pscustomobject]]::new()

foreach ($src in $inputs) {
    $base = Join-Path $outputPath $src.BaseName

    $encodes = @(
        @{ Height = 720; CRF = 23; MaxRate = '1800k'; BufSize = '3600k'; AudioBitrate = '128k' },
        @{ Height = 480; CRF = 25; MaxRate = '900k';  BufSize = '1800k'; AudioBitrate = '96k'  }
    )

    foreach ($e in $encodes) {
        $out = "$($base)-$($e.Height)p.mp4"
        $args = @(
            '-y', '-i', $src.FullName,
            '-c:v', 'libx264', '-preset', 'fast', '-crf', [string]$e.CRF,
            '-vf', "scale=-2:$($e.Height)",
            '-maxrate', $e.MaxRate, '-bufsize', $e.BufSize,
            '-c:a', 'aac', '-b:a', $e.AudioBitrate, '-ac', '2',
            '-movflags', '+faststart', '-pix_fmt', 'yuv420p',
            $out
        )
        Write-Host "Encoding $($src.Name) -> $($e.Height)p ..."
        & $Ffmpeg -v error -stats @args
        if ($LASTEXITCODE -ne 0) {
            Write-Error "ffmpeg failed for $($src.Name) at $($e.Height)p"
            continue
        }

        $outItem = Get-Item $out
        $reduction = if ($src.Length -gt 0) { [math]::Round(100 * (1 - $outItem.Length / $src.Length), 1) } else { 0 }
        $summary += [pscustomobject]@{
            Source         = $src.Name
            Resolution     = "$($e.Height)p"
            Output         = $outItem.Name
            'Source Size MB' = [math]::Round($src.Length / 1MB, 2)
            'Output Size MB'   = [math]::Round($outItem.Length / 1MB, 2)
'Reduction %'    = $reduction
        }
    }
}

Write-Host "`nCompression complete:`n"
$summary | Format-Table -AutoSize
