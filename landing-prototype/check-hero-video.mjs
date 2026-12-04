import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("C:/Users/Legion/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright");
const browser = await chromium.launch({ headless: true, executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });

try {
  for (const width of [375, 768, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const response = await page.goto("http://127.0.0.1:3000/geoflow-hero-preview", { waitUntil: "networkidle" });
    if (response?.status() !== 200) throw new Error(`${width}px: page returned ${response?.status()}`);
    const video = page.locator("main > div:first-child section video");
    await video.evaluate((element) => new Promise((resolve, reject) => {
      if (element.readyState >= 2) return resolve();
      element.addEventListener("loadeddata", resolve, { once: true });
      element.addEventListener("error", () => reject(new Error(`Video error ${element.error?.code}`)), { once: true });
    }));
    const state = await video.evaluate((element) => ({
      src: new URL(element.currentSrc).pathname + new URL(element.currentSrc).search,
      width: element.videoWidth,
      height: element.videoHeight,
      duration: element.duration,
      playing: !element.paused,
      loop: element.loop,
    }));
    if (state.src !== "/videos/geoflow-hero-preview/christmas-tree.webm?v=20261204-compact" || !state.width || !state.height || !state.playing || !state.loop) {
      throw new Error(`${width}px: unexpected video state ${JSON.stringify(state)}`);
    }
    await page.locator("main > div:first-child section").screenshot({ path: `preview-checks/hero-new-video-${width}.png` });
    console.log(`${width}px: new Hero video plays and loops, ${state.width}×${state.height}, ${Math.round(state.duration * 10) / 10}s`);
    await page.close();
  }
} finally {
  await browser.close();
}
