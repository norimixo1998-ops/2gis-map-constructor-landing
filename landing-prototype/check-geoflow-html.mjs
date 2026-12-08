import { createRequire } from "node:module";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("C:/Users/Legion/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright");
const file = pathToFileURL(resolve("exports/geoflow-logistics-static.html")).href;
const browser = await chromium.launch({ headless: true, executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });

try {
  for (const width of [375, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const missing = [];
    page.on("requestfailed", (request) => missing.push(request.url()));
    await page.goto(file, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    const result = await page.evaluate(() => ({
      title: document.title,
      images: document.querySelectorAll("img").length,
      brokenImages: [...document.images].filter((image) => !image.complete || !image.naturalWidth).map((image) => image.alt),
      externalImages: [...document.images].filter((image) => !image.src.startsWith("data:")).map((image) => image.src),
      treeVisible: getComputedStyle(document.querySelector('main picture[class*="_picture"]')).display !== "none",
      videos: document.querySelectorAll("video").length,
      popups: document.querySelectorAll('[aria-haspopup="dialog"]').length,
      overflow: document.documentElement.scrollWidth > innerWidth,
      font: getComputedStyle(document.querySelector("h1")).fontFamily,
    }));
    if (missing.length || result.brokenImages.length || result.externalImages.length || !result.treeVisible || result.videos || result.popups || result.overflow || !result.font.includes("suisse")) {
      throw new Error(`${width}px: ${JSON.stringify({ ...result, missing })}`);
    }
    await page.locator("main > div:first-child section").screenshot({ path: `preview-checks/geoflow-static-${width}.png` });
    await page.screenshot({ path: `preview-checks/geoflow-static-full-${width}.png`, fullPage: true });
    console.log(`${width}px: ${result.images} images, no missing assets or overflow`);
    await page.close();
  }
} finally {
  await browser.close();
}
