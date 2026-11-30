import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve, dirname, extname } from "node:path";

const exportRoot = resolve(".next-pages");
const output = resolve("../map-constructor-standalone.html");
const mimeTypes = {
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif",
  ".otf": "font/otf", ".woff": "font/woff", ".woff2": "font/woff2",
};
const cache = new Map();

function dataUrl(path) {
  const file = resolve(exportRoot, `.${path}`);
  if (!file.startsWith(exportRoot) || !existsSync(file)) throw new Error(`Missing asset: ${path}`);
  if (!cache.has(file)) {
    const type = mimeTypes[extname(file).toLowerCase()] || "application/octet-stream";
    cache.set(file, `data:${type};base64,${readFileSync(file).toString("base64")}`);
  }
  return cache.get(file);
}

let html = readFileSync(resolve(exportRoot, "index.html"), "utf8");
const styles = [];
html = html.replace(/<link\b[^>]*rel="stylesheet"[^>]*>/g, (tag) => {
  const path = tag.match(/href="([^"]+)"/)?.[1];
  if (!path) throw new Error("Stylesheet without href");
  const cssFile = resolve(exportRoot, `.${path}`);
  let css = readFileSync(cssFile, "utf8");
  css = css.replace(/url\((['"]?)([^)'" ]+)\1\)/g, (match, quote, url) => {
    if (url.startsWith("data:")) return match;
    const asset = url.startsWith("/") ? url : "/" + resolve(dirname(cssFile), url).slice(exportRoot.length).replaceAll("\\", "/").replace(/^\//, "");
    return `url("${dataUrl(asset)}")`;
  });
  styles.push(css);
  return "";
});

// Next's hydration needs a web server. This export keeps its rendered markup and
// supplies small local handlers for the controls useful in a file preview.
html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
html = html.replace(/<link\b[^>]*rel="(?:preload|modulepreload)"[^>]*>/g, "");
html = html.replace(/\b(src|srcSet|poster|href)="(\/[^"#?]+)"/g, (all, attr, path) => {
  if (attr === "href" && !/\.(?:svg|png|jpe?g|webp|gif|otf|woff2?)$/i.test(path)) return all;
  return `${attr}="${dataUrl(path)}"`;
});
html = html.replace(/url\((['"]?)(\/[^)'" ]+)\1\)/g, (all, quote, path) => `url("${dataUrl(path)}")`);
const variableAssets = [];
html = html.replace(/url\(&quot;(\/[^&]+)&quot;\)/g, (all, path) => {
  const marker = `__EMBEDDED_ASSET_${variableAssets.length}__`;
  variableAssets.push({ marker, data: dataUrl(path) });
  return `url(&quot;${marker}&quot;)`;
});
html = html.replace("</head>", `<style>${styles.join("\n")}</style></head>`);
html = html.replace("</body>", `<script>
const variableAssets = ${JSON.stringify(variableAssets)};
const objectUrls = new Map(variableAssets.map(({ marker, data }) => {
  const [header, base64] = data.split(',');
  const binary = atob(base64);
  const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
  return [marker, URL.createObjectURL(new Blob([bytes], { type: header.slice(5, -7) }))];
}));
document.querySelectorAll('[style*="__EMBEDDED_ASSET_"]').forEach(element => {
  let style = element.getAttribute('style');
  for (const [marker, url] of objectUrls) style = style.replaceAll(marker, url);
  element.setAttribute('style', style);
});
const initiallyOpen = document.querySelector('button[aria-expanded="true"][aria-controls]');
const openItemClass = [...(initiallyOpen?.parentElement?.classList || [])][1];
document.querySelectorAll('button[aria-expanded][aria-controls]').forEach(button => {
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    button.setAttribute('aria-expanded', String(open));
    if (panel) { panel.setAttribute('aria-hidden', String(!open)); panel.inert = !open; }
    if (openItemClass) button.parentElement?.classList.toggle(openItemClass, open);
  });
});
</script></body>`);
writeFileSync(output, html);
console.log(`Created ${output} (${(Buffer.byteLength(html) / 1024 / 1024).toFixed(1)} MB, ${cache.size} embedded assets)`);
