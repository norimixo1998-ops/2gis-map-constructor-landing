param(
  [string]$Output = (Join-Path $PSScriptRoot 'dev2gis-development-2026-12-07.zip'),
  [ValidateSet('All', 'Source', 'Static', 'Standalone')][string]$Part = 'All'
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$prototype = Join-Path $root 'landing-prototype'
$files = [System.Collections.Generic.List[object]]::new()

function Add-PackageFile([string]$path, [string]$entry) {
  if (-not (Test-Path -LiteralPath $path -PathType Leaf)) { throw "Missing required file: $path" }
  $files.Add([pscustomobject]@{ Path = $path; Entry = $entry.Replace('\', '/') })
}

function Add-Tree([string]$directory, [string]$entryRoot) {
  if (-not (Test-Path -LiteralPath $directory -PathType Container)) { throw "Missing required directory: $directory" }
  Get-ChildItem -LiteralPath $directory -Recurse -File | ForEach-Object {
    $relative = [System.IO.Path]::GetRelativePath($directory, $_.FullName)
    # This superseded mockup is unused by every route; the active file is api-key-desktop.png.
    if ($Part -ne 'Source' -or "$entryRoot/$relative".Replace('\', '/') -ne 'source/public/images/technical-demonstration/API_key desktop.png') {
      Add-PackageFile $_.FullName "$entryRoot/$relative"
    }
  }
}

Add-PackageFile (Join-Path $PSScriptRoot 'README.md') 'README.md'
if ($Part -in @('All', 'Source')) {
  Add-PackageFile (Join-Path $root 'README.md') 'PROJECT-README.md'
  Add-PackageFile (Join-Path $root 'ТЗ.docx') 'ТЗ.docx'
  Add-Tree (Join-Path $root 'specs') 'specs'
  foreach ($directory in @('app', 'components', 'content', 'lib', 'public')) {
    Add-Tree (Join-Path $prototype $directory) "source/$directory"
  }
  Get-ChildItem -LiteralPath $prototype -File | Where-Object {
    $_.Extension -in @('.mjs', '.json', '.yaml', '.yml', '.css') -or $_.Name -in @('README.md', 'AGENTS.md', 'next.config.mjs', 'next.config.js', 'tsconfig.json', 'pnpm-lock.yaml')
  } | ForEach-Object { Add-PackageFile $_.FullName "source/$($_.Name)" }
}
if ($Part -in @('All', 'Static')) { Add-Tree (Join-Path $prototype '.next-pages') 'static-site' }
if ($Part -in @('All', 'Standalone')) {
  Add-PackageFile (Join-Path $root 'map-constructor-standalone.html') 'standalone/map-constructor.html'
  Add-PackageFile (Join-Path $prototype 'exports/geoflow-logistics-static.html') 'standalone/geoflow-logistics-static.html'
}

if (Test-Path -LiteralPath $Output) { throw "Output already exists: $Output" }
$archive = [System.IO.Compression.ZipFile]::Open($Output, [System.IO.Compression.ZipArchiveMode]::Create)
try {
  foreach ($file in $files) {
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive, $file.Path, $file.Entry, [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
  }
} finally { $archive.Dispose() }
Write-Output "Created $Output ($($files.Count) files)"
