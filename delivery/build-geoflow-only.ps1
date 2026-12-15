$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$project = Join-Path $root 'landing-prototype'
$stage = Join-Path $PSScriptRoot 'geoflow-holiday-page'
$zipPath = Join-Path $PSScriptRoot 'geoflow-holiday-page-2026-12-07.zip'
if (Test-Path -LiteralPath $stage) { throw "Stage exists: $stage" }
if (Test-Path -LiteralPath $zipPath) { throw "Archive exists: $zipPath" }

function Copy-ProjectFile([string]$relative) {
  $source = Join-Path $project $relative
  $target = Join-Path $stage (Join-Path 'source' $relative)
  if (-not (Test-Path -LiteralPath $source -PathType Leaf)) { throw "Missing dependency: $relative" }
  New-Item -ItemType Directory -Path (Split-Path $target) -Force | Out-Null
  Copy-Item -LiteralPath $source -Destination $target
}

foreach ($file in @('package.json','pnpm-lock.yaml','tsconfig.json','next.config.mjs','app/globals.css','app/geoflow-hero-preview/page.tsx','app/geoflow-hero-preview/page.module.css','app/fonts/SuisseIntl-Regular.otf','app/fonts/SuisseIntl-Medium.otf','content/geoflow-hero-preview.ts','lib/action-link.ts','lib/public-asset.ts','lib/typography.ts')) { Copy-ProjectFile $file }

foreach ($component in @('hero','video-popup','main-values','card-carousel','start-work','faq','campaign-header','image-feature-cards','icon-feature-numbers','icon-feature-cards','numeric-facts','delivery-scenarios','intermediate-cta','campaign-footer','audience-scenarios')) {
  $dir = Join-Path $project (Join-Path 'components' $component)
  Get-ChildItem -LiteralPath $dir -File | Where-Object { $_.Name -notlike 'HeroVariant2*' } | ForEach-Object { Copy-ProjectFile "components/$component/$($_.Name)" }
}

$specDir = Join-Path $stage 'specs'
New-Item -ItemType Directory -Path $specDir -Force | Out-Null
foreach ($name in @('hero-variant-1-spec.md','audience-scenarios-spec.md','main-values-horizontal-spec.md','numeric-facts-spec.md','start-work-spec.md','horizontal-panel-spec.md','icon-feature-numbers-spec.md','image-feature-cards-spec.md','intermediate-cta-spec.md','faq-spec.md','campaign-header-spec.md','footer-spec.md','video-popup-spec.md','typography-spec.md','button-states-spec.md')) {
  Copy-Item -LiteralPath (Join-Path $root (Join-Path 'specs' $name)) -Destination (Join-Path $specDir $name)
}

$layout = @'
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";

const suisse = localFont({
  src: [
    { path: "./fonts/SuisseIntl-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/SuisseIntl-Medium.otf", weight: "500", style: "normal" },
  ],
  display: "swap",
  variable: "--font-suisse",
});

export const metadata = { title: "Новогодняя акция ГеоПотока" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="ru" className={suisse.variable}><body>{children}</body></html>;
}
'@
Set-Content -LiteralPath (Join-Path $stage 'source/app/layout.tsx') -Value $layout -Encoding utf8

$code = Get-ChildItem (Join-Path $stage 'source') -Recurse -File | Where-Object { $_.Extension -in @('.tsx','.ts','.css') }
$assets = [System.Collections.Generic.HashSet[string]]::new([System.StringComparer]::OrdinalIgnoreCase)
foreach ($file in $code) {
  $text = Get-Content -LiteralPath $file.FullName -Raw
  foreach ($match in [regex]::Matches($text, '/(?:images|icons|videos|brand)/[^"''\s)<>]+')) {
    $asset = ($match.Value -split '\?')[0].TrimEnd(';',',')
    $assets.Add($asset) | Out-Null
  }
}
foreach ($asset in $assets) {
  $relative = $asset.TrimStart('/').Replace('/', [System.IO.Path]::DirectorySeparatorChar)
  Copy-ProjectFile "public/$relative"
}

$htmlDir = Join-Path $stage 'html'
New-Item -ItemType Directory -Path $htmlDir -Force | Out-Null
Copy-Item -LiteralPath (Join-Path $project 'exports/geoflow-logistics-static.html') -Destination (Join-Path $htmlDir 'geoflow-holiday.html')

$readme = @'
# Новогодняя акция ГеоПотока — комплект для разработки

В архиве только новая акционная страница `/geoflow-hero-preview` и её зависимости: исходный контент, компоненты, стили, шрифты, используемые изображения и видео. В `specs/` — паспорта блоков, присутствующих на этой странице.

`html/geoflow-holiday.html` — автономная HTML-копия для просмотра дизайна. В ней отключены анимация, воспроизведение видео и интерактивные элементы. Для разработки и проверки поведения используйте `source/`.

Запуск: в `source/` выполнить `pnpm install`, затем `pnpm dev`; открыть `http://127.0.0.1:3000/geoflow-hero-preview`.

В `source/app/layout.tsx` оставлена только обёртка, нужная этой странице. Общая оболочка других страниц удалена. Актуальные тексты и действия — в `source/content/geoflow-hero-preview.ts`. Перед публикацией проверьте выдачу акционного доступа после регистрации.
'@
Set-Content -LiteralPath (Join-Path $stage 'README.md') -Value $readme -Encoding utf8

Compress-Archive -Path (Join-Path $stage '*') -DestinationPath $zipPath -CompressionLevel Optimal
"Created $zipPath ($($assets.Count) public assets)"
