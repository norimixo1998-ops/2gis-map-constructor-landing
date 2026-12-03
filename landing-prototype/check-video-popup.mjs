import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("C:/Users/Legion/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright");
const baseUrl = process.env.TEST_BASE_URL ?? "http://127.0.0.1:3000";
const browser = await chromium.launch({ headless: true, executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });

try {
  for (const width of [375, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const response = await page.goto(`${baseUrl}/geoflow-hero-preview`, { waitUntil: "networkidle" });
    if (response?.status() !== 200) throw new Error(`Page returned ${response?.status()}`);
    const trigger = page.getByRole("button", { name: "Посмотреть, как считается маршрут" });
    await trigger.click();
    const dialog = page.getByRole("dialog", { name: "Как строится маршрут в ГеоПотоке" });
    await dialog.waitFor();
    const video = dialog.locator("video");
    if (!(await video.evaluate((element) => element.muted))) throw new Error("Video must start muted");
    if (!(await video.evaluate((element) => element.paused && element.currentTime === 0))) throw new Error("Video started before the user pressed Play");
    if (await dialog.locator("h2, header").count()) throw new Error("Visible video header is still present");
    await video.evaluate((element) => new Promise((resolve, reject) => {
      if (element.readyState >= 1) return resolve();
      element.addEventListener("loadedmetadata", resolve, { once: true });
      element.addEventListener("error", () => reject(new Error(`Video error ${element.error?.code}`)), { once: true });
    }));
    const info = await video.evaluate((element) => ({
      src: new URL(element.currentSrc).pathname + new URL(element.currentSrc).search,
      poster: new URL(element.poster).pathname,
      duration: element.duration,
      width: element.videoWidth,
      height: element.videoHeight,
    }));
    if (info.src !== "/videos/geoflow-hero-preview/geoflow-route-demo-final.mp4" || info.poster !== "/videos/geoflow-hero-preview/route-building-poster.png" || Math.abs(info.duration - 150) > 1 || info.width !== 1920 || info.height !== 1080) {
      throw new Error(`Unexpected video metadata: ${JSON.stringify(info)}`);
    }
    await page.screenshot({ path: `preview-checks/video-popup-${width}.png` });
    const close = dialog.getByRole("button", { name: "Закрыть видео" });
    const icon = close.locator('img[src*="/icons/ai-chat/close.svg"]');
    if (!(await icon.evaluate((element) => element.complete && element.naturalWidth > 0))) throw new Error("Close icon did not load");
    const alignment = await close.evaluate((element) => {
      const button = element.getBoundingClientRect();
      const image = element.querySelector("img").getBoundingClientRect();
      return { x: (image.left + image.right - button.left - button.right) / 2, y: (image.top + image.bottom - button.top - button.bottom) / 2 };
    });
    if (Math.abs(alignment.x) > 0.5 || Math.abs(alignment.y) > 0.5) throw new Error(`Close icon is off-center: ${JSON.stringify(alignment)}`);
    await close.hover();
    await page.waitForTimeout(180);
    const hoverStyle = await close.evaluate((element) => ({ background: getComputedStyle(element).backgroundColor, color: getComputedStyle(element).color }));
    if (!["rgb(17, 25, 30)", "rgba(17, 25, 30, 1)"].includes(hoverStyle.background) || hoverStyle.color !== "rgb(255, 255, 255)") {
      throw new Error(`Close hover is unreadable: ${JSON.stringify(hoverStyle)}`);
    }
    await close.screenshot({ path: `preview-checks/video-close-hover-${width}.png` });
    await video.evaluate((element) => element.play());
    await page.waitForFunction(() => {
      const element = document.querySelector('[role="dialog"] video');
      return element && !element.paused && element.currentTime > 0;
    }, null, { timeout: 10000 });
    await page.keyboard.press("Escape");
    if (await dialog.count()) throw new Error("Dialog did not close with Escape");
    if (!(await trigger.evaluate((element) => element === document.activeElement))) throw new Error("Focus did not return to the trigger");
    console.log(`${width}px: poster shown until Play, then video plays, ${Math.round(info.duration)}s, ${info.width}×${info.height}; dialog closes and restores focus`);
    await page.close();
  }
} finally {
  await browser.close();
}
