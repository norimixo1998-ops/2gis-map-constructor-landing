import { readFile, mkdir, writeFile } from "node:fs/promises";
import { dirname, extname, isAbsolute, join, relative, resolve } from "node:path";

const root = resolve(import.meta.dirname);
const exported = join(root, ".next-pages");
const source = join(exported, "geoflow-hero-preview", "index.html");
const target = join(root, "exports", "geoflow-logistics-static.html");
const mime = {
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif",
  ".avif": "image/avif", ".otf": "font/otf", ".woff": "font/woff",
  ".woff2": "font/woff2",
};
const encoded = new Map();

async function dataUrl(file) {
  const resolved = resolve(file);
  if (relative(exported, resolved).startsWith("..") || isAbsolute(relative(exported, resolved))) {
    throw new Error(`Asset outside static export: ${file}`);
  }
  if (!encoded.has(resolved)) {
    const type = mime[extname(resolved).toLowerCase()];
    if (!type) throw new Error(`Unsupported asset type: ${file}`);
    encoded.set(resolved, `data:${type};base64,${(await readFile(resolved)).toString("base64")}`);
  }
  return encoded.get(resolved);
}

let html = await readFile(source, "utf8");
html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
html = html.replace(/<link\b[^>]*rel="(?:preload|modulepreload)"[^>]*\/?\s*>/gi, "");

const styles = [];
for (const match of html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*\/?\s*>/gi)) {
  const href = match[0].match(/\bhref="([^"]+)"/)?.[1];
  if (!href) throw new Error(`Stylesheet without href: ${match[0]}`);
  const file = join(exported, href.replace(/^\//, ""));
  let css = await readFile(file, "utf8");
  const urls = [...css.matchAll(/url\(\s*(["']?)([^)'"\s]+)\1\s*\)/g)];
  for (const url of urls) {
    if (url[2].startsWith("data:")) continue;
    css = css.replace(url[0], `url("${await dataUrl(resolve(dirname(file), url[2]))}")`);
  }
  styles.push(css);
}
html = html.replace(/<link\b[^>]*rel="stylesheet"[^>]*\/?\s*>/gi, "");

// Keep the same artwork and layout while removing the animated Hero video.
html = html.replace(/<video\b[^>]*>[\s\S]*?<\/video>/gi, "");
html = html.replace(/<button\b([^>]*\baria-haspopup="dialog"[^>]*)>([\s\S]*?)<\/button>/gi, (_all, attributes, label) => {
  const className = attributes.match(/\bclass="([^"]+)"/)?.[1] ?? "";
  return `<span class="${className}" aria-label="${label.replace(/<[^>]+>/g, "")}">${label}</span>`;
});

// Embed every displayed public image. Hash anchors and external links remain usable.
const assets = [...html.matchAll(/\b(src|srcSet|poster)="(\/[^"]+)"/g)];
for (const asset of assets) {
  const pathname = decodeURIComponent(asset[2].split("?")[0]);
  html = html.replace(asset[0], `${asset[1]}="${await dataUrl(join(exported, pathname.replace(/^\//, "")))}"`);
}

const staticCss = `
/* Portable review copy: all motion and interactive overlays are removed. */
*, *::before, *::after { animation: none !important; transition: none !important; }
[class*="_motionFallback"] { display: block !important; }
[class*="_heroVideo"], [class*="_launcher"], [class*="_dock"] { display: none !important; }
`;
html = html.replace("</head>", `<style>${styles.join("\n")}${staticCss}</style></head>`);

await mkdir(dirname(target), { recursive: true });
await writeFile(target, html);
console.log(`${target} (${(Buffer.byteLength(html) / 1024 / 1024).toFixed(1)} MiB, ${encoded.size} embedded assets)`);
