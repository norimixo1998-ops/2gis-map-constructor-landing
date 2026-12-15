import { createRequire } from "node:module";
import { mkdir } from "node:fs/promises";

const require = createRequire(import.meta.url);
const { chromium } = require("C:/Users/Legion/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright");
const browser = await chromium.launch({ headless: true, executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });
await mkdir("preview-checks/retail", { recursive: true });
let failed = false;
try {
  for (const width of [375, 768, 1024, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const response = await page.goto(`${process.env.PREVIEW_BASE_URL ?? "http://127.0.0.1:3000"}/api/business/retail/`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const state = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      viewport: window.innerWidth,
      sections: document.querySelectorAll("main > section").length,
      h1: document.querySelector("h1")?.textContent,
      missingImages: [...document.images].filter((image) => !image.complete || image.naturalWidth === 0).map((image) => image.currentSrc),
      linksToForm: [...document.querySelectorAll('a[href="#lead-form"]')].length,
      sectionGaps: [...document.querySelectorAll("main > section")].slice(1).map((section) => Math.round(section.getBoundingClientRect().top - section.previousElementSibling.getBoundingClientRect().bottom)),
    }));
    const tabs = page.locator("#tasks button");
    await tabs.nth(2).click();
    const selected = await tabs.nth(2).getAttribute("aria-expanded");
    let autoAdvance = true;
    if (width === 1440) {
      await page.locator("#tasks").scrollIntoViewIfNeeded();
      await tabs.nth(2).focus();
      await tabs.nth(2).hover();
      await page.waitForTimeout(7300);
      autoAdvance = (await tabs.nth(2).getAttribute("aria-expanded")) !== "true";
    }
    await page.screenshot({ path: `preview-checks/retail/retail-${width}.png`, fullPage: true });
    if (width === 1440) for (const id of ["offers", "problem", "demo", "audiences", "retail-cta", "deployment", "reasons", "cases"]) await page.locator(`#${id}`).screenshot({ path: `preview-checks/retail/${id}-1440.png` });
    const gap = width < 768 ? 64 : 120;
    const okay = response?.status() === 200 && state.scrollWidth <= width && state.sections === 14 && selected === "true" && autoAdvance && state.missingImages.length === 0 && state.sectionGaps.every((value) => Math.abs(value - gap) <= 1) && errors.length === 0;
    console.log(JSON.stringify({ width, status: response?.status(), ...state, selected, autoAdvance, errors, okay }));
    if (!okay) failed = true;
    await page.close();
  }
} finally { await browser.close(); }
if (failed) process.exitCode = 1;
