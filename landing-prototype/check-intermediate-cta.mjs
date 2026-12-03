import { createRequire } from "node:module";
import { mkdir } from "node:fs/promises";

const require = createRequire(import.meta.url);
const { chromium } = require("C:/Users/Legion/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright");
const browser = await chromium.launch({ headless: true, executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });
const baseUrl = process.env.PREVIEW_BASE_URL ?? "http://127.0.0.1:3000";

try {
  await mkdir("preview-checks", { recursive: true });
  for (const width of [375, 768, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    const response = await page.goto(baseUrl, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const section = page.locator("#intermediate-cta");
    const before = await section.evaluate(block => {
      const card = block.querySelector('[class*="card"]');
      const copy = block.querySelector('[class*="copy"]');
      const visual = block.querySelector('[class*="visual"]');
      const actions = block.querySelector('[class*="actions"]');
      const previous = document.querySelector("#image-feature-cards");
      const next = document.querySelector("#technical-demonstration");
      return {
        cardHeight: Math.round(card.getBoundingClientRect().height),
        visualHeight: Math.round(visual.getBoundingClientRect().height),
        visualWidth: Math.round(visual.getBoundingClientRect().width),
        visualBeforeAction: visual.getBoundingClientRect().bottom < actions.getBoundingClientRect().top,
        copyToActionGap: Math.round(actions.getBoundingClientRect().top - copy.getBoundingClientRect().bottom),
        actionToVisualGap: Math.round(visual.getBoundingClientRect().top - actions.getBoundingClientRect().bottom),
        visualBottomGap: Math.round(card.getBoundingClientRect().bottom - visual.getBoundingClientRect().bottom),
        gapBefore: Math.round(block.getBoundingClientRect().top - previous.getBoundingClientRect().bottom),
        gapAfter: Math.round(next.getBoundingClientRect().top - block.getBoundingClientRect().bottom),
        imageLoaded: visual.querySelector("img")?.complete && visual.querySelector("img")?.naturalWidth > 0,
        imageSource: visual.querySelector("img")?.currentSrc,
        buttonCount: [...actions.querySelectorAll("a")].filter(a => getComputedStyle(a).display !== "none").length,
        scrollWidth: document.documentElement.scrollWidth,
      };
    });
    await section.screenshot({ path: `preview-checks/intermediate-cta-${width}.png` });
    if (width !== 768) await page.screenshot({ path: `preview-checks/landing-current-${width}.png`, fullPage: true });
    const after = await section.evaluate(block => {
      block.querySelector("h2").textContent = "Заголовок промежуточного призыва к действию, который занимает несколько строк и подробно объясняет следующий шаг для посетителя";
      const copy = block.querySelector('[class*="copy"]');
      const description = copy.querySelector("p") ?? copy.appendChild(document.createElement("p"));
      description.textContent = "Более подробное описание продукта и действия. Этот текст может занимать несколько строк и должен увеличивать карточку без наложения на иллюстрацию или кнопки.";
      return {
        cardHeight: Math.round(block.querySelector('[class*="card"]').getBoundingClientRect().height),
        visualHeight: Math.round(block.querySelector('[class*="visual"]').getBoundingClientRect().height),
        visualBottomGap: Math.round(block.querySelector('[class*="card"]').getBoundingClientRect().bottom - block.querySelector('[class*="visual"]').getBoundingClientRect().bottom),
        scrollWidth: document.documentElement.scrollWidth,
      };
    });
    if (width !== 768) await section.screenshot({ path: `preview-checks/intermediate-cta-long-${width}.png` });
    const mobile = width <= 899;
    const spacing = width <= 699 ? 64 : 120;
    const contentGap = width <= 768 ? 36 : 48;
    const passed = response.status() === 200 && !errors.length && before.imageLoaded && before.imageSource.endsWith(mobile ? "geoflow-route-mobile.png" : "geoflow-route-desktop.png") && before.scrollWidth <= width && after.scrollWidth <= width && before.gapBefore === spacing && before.gapAfter === spacing && before.buttonCount === 1 && !before.visualBeforeAction && before.visualBottomGap === 0 && after.visualBottomGap === 0 && (!mobile || (before.copyToActionGap === contentGap && before.actionToVisualGap === contentGap)) && after.cardHeight > before.cardHeight && (mobile || after.visualHeight > before.visualHeight);
    console.log(`${width}px ${passed ? "PASS" : "FAIL"} ${JSON.stringify({ before, after, errors })}`);
    if (!passed) process.exitCode = 1;
    await page.close();
  }
  for (const width of [900, 1024, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto(`${baseUrl}/geoflow-hero-preview`, { waitUntil: "networkidle" });
    const gaps = await page.locator("#connect").evaluate(section => {
      const card = section.querySelector('[class*="card"]').getBoundingClientRect();
      const text = section.querySelector("h2").getBoundingClientRect();
      const image = section.querySelector("picture img");
      const imageRect = image.getBoundingClientRect();
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0);
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      let visibleRight = 0;
      for (let y = 0; y < canvas.height; y++) {
        for (let x = visibleRight + 1; x < canvas.width; x++) {
          if (pixels[(y * canvas.width + x) * 4 + 3] > 127) visibleRight = x;
        }
      }
      return {
        left: text.left - card.left,
        right: card.right - (imageRect.left + ((visibleRight + 1) / canvas.width) * imageRect.width),
      };
    });
    const passed = Math.abs(gaps.left - gaps.right) < 0.5;
    console.log(`Geoflow ${width}px ${passed ? "PASS" : "FAIL"} ${JSON.stringify(gaps)}`);
    if (!passed) process.exitCode = 1;
    await page.close();
  }
} finally {
  await browser.close();
}
