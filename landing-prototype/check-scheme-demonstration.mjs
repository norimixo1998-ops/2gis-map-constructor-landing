import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("C:/Users/Legion/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright");
const browser = await chromium.launch({ headless: true, executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });
const output = join(dirname(fileURLToPath(import.meta.url)), "preview-checks");

try {
  for (const width of [375, 390, 768, 1024, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
    const response = await page.goto("http://127.0.0.1:3000/scheme-demonstration-preview", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const result = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > innerWidth,
      typography: (() => {
        const section = document.querySelector("main section");
        const intro = section.querySelector("h2").nextElementSibling;
        const itemHeading = section.querySelector("h3");
        const itemBody = itemHeading.nextElementSibling;
        const footerText = section.querySelector("a").previousElementSibling;
        const action = section.querySelector("a");
        const metrics = (element) => {
          const style = getComputedStyle(element);
          return [style.fontSize, style.lineHeight, style.fontWeight, style.fontFamily.includes("suisse")];
        };
        return [section.querySelector("h2"), intro, itemHeading, itemBody, footerText, action].map(metrics);
      })(),
      sections: [...document.querySelectorAll("main section")].map((section) => {
        const items = section.querySelectorAll("h3");
        const itemGrid = items[0].parentElement.parentElement;
        const media = itemGrid.nextElementSibling;
        const panel = itemGrid.parentElement;
        const footer = section.querySelector("a")?.parentElement;
        return {
          itemCount: items.length,
          columns: getComputedStyle(items[0].parentElement.parentElement).gridTemplateColumns.split(" ").length,
          columnGap: getComputedStyle(items[0].parentElement.parentElement).columnGap,
          rowGap: getComputedStyle(items[0].parentElement.parentElement).rowGap,
          panelPadding: getComputedStyle(panel).paddingLeft,
          panelGap: getComputedStyle(panel).rowGap,
          imageGap: Math.round(media.getBoundingClientRect().top - itemGrid.getBoundingClientRect().bottom),
          footerGap: footer ? Math.round(footer.getBoundingClientRect().top - media.getBoundingClientRect().bottom) : null,
          footer: footer ? {
            size: [Math.round(footer.getBoundingClientRect().width), Math.round(footer.getBoundingClientRect().height)],
            buttonHeight: Math.round(footer.querySelector("a").getBoundingClientRect().height),
            paddingLeft: getComputedStyle(footer).paddingLeft,
            gap: getComputedStyle(footer).gap,
            radius: getComputedStyle(footer).borderTopLeftRadius,
          } : null,
          media: (() => {
            const slot = section.querySelector("h3").parentElement.parentElement.nextElementSibling;
            const rect = slot.getBoundingClientRect();
            return {
              size: [Math.round(rect.width), Math.round(rect.height)],
              imageSource: slot.querySelector("img")?.currentSrc ?? null,
            };
          })(),
        };
      }),
    }));
    console.log(width, response?.status(), JSON.stringify(result));
    const expected = width < 700 ? [1, 1, 1] : width < 1100 ? [2, 2, 2] : [2, 3, 2];
    if (response?.status() !== 200 || result.overflow || result.sections.length !== 3 || result.sections.some((section, i) => section.itemCount !== 4 - i || section.columns !== expected[i])) {
      throw new Error(`Scheme layout failed at ${width}px`);
    }
    const expectedType = width < 768
      ? [["30px", "38px", "500"], ["16px", "24px", "400"], ["20px", "24px", "500"], ["16px", "24px", "400"], ["16px", "20px", "500"], ["16px", "20px", "500"]]
      : [["44px", "52px", "500"], ["16px", "24px", "400"], ["24px", "32px", "500"], ["16px", "24px", "400"], ["18px", "28px", "500"], ["16px", "24px", "500"]];
    if (result.typography.some((actual, i) => actual.slice(0, 3).join() !== expectedType[i].join() || !actual[3])) {
      throw new Error(`Scheme typography failed at ${width}px: ${JSON.stringify(result.typography)}`);
    }
    if (width === 375 && (result.sections[1].media.size.join() !== "295,480" || [result.sections[0], result.sections[2]].some(({ media }) => media.size.join() !== "295,780"))) {
      throw new Error("Blank mobile slots must be 295 × 780 px; the uploaded short image must size its container to 295 × 480 px");
    }
    if (width < 700 && !result.sections[1].media.imageSource?.endsWith("placeholder-mobile-short.svg")) {
      throw new Error(`Mobile image source failed at ${width}px`);
    }
    if (width >= 700 && !result.sections[1].media.imageSource?.endsWith("placeholder-desktop.svg")) {
      throw new Error(`Desktop image source failed at ${width}px`);
    }
    if (width === 1440 && result.sections.some(({ media }) => media.size[0] !== 1072 || media.size[1] !== 300)) {
      throw new Error("Desktop image slot must be 1072 × 300 px at 1440px viewport");
    }
    if (result.sections.some(({ columnGap, rowGap }) => columnGap !== "32px" || rowGap !== (width < 700 ? "24px" : "36px"))) {
      throw new Error(`Text grid gaps failed at ${width}px`);
    }
    if (width < 700 && result.sections.some(({ panelGap, imageGap, footerGap }, index) => panelGap !== "28px" || imageGap !== 28 || (index === 0 ? footerGap !== 36 : footerGap !== null))) {
      throw new Error(`Mobile gaps between text, image and optional footer failed at ${width}px`);
    }
    if (result.sections[1].footer || result.sections[2].footer || result.sections[0].footer?.buttonHeight !== 56 || result.sections[0].footer.gap !== "20px" || result.sections[0].footer.radius !== "20px") {
      throw new Error(`Optional CTA or button height failed at ${width}px`);
    }
    if (width < 700 && result.sections[0].footer.paddingLeft !== "20px") {
      throw new Error(`Mobile footer padding failed at ${width}px`);
    }
    if (width === 1440 && (result.sections[0].footer.size.join() !== "1072,72" || result.sections[0].footer.paddingLeft !== "28px" || result.sections[0].columnGap !== "32px")) {
      throw new Error("Desktop footer or two-column gap differs from design");
    }
    if ((width === 768 || width === 1024) && result.sections.some(({ panelPadding, panelGap, columnGap, imageGap, footerGap }, index) => panelPadding !== "28px" || panelGap !== "24px" || columnGap !== "32px" || imageGap !== 36 || (index === 0 ? footerGap !== 24 : footerGap !== null))) {
      throw new Error(`Tablet spacing failed at ${width}px`);
    }
    if (width === 375 || width === 1440) {
      await page.locator("main section").first().screenshot({ path: join(output, `scheme-demonstration-${width}.png`) });
    }
    if (width === 375) {
      const imageHeights = await page.evaluate(async () => {
        const slot = document.querySelector("main section h3").parentElement.parentElement.nextElementSibling;
        slot.className = [...slot.classList].filter((name) => !name.includes("placeholder")).join(" ");
        const heights = [];
        for (const intrinsicHeight of [420, 920]) {
          const img = document.createElement("img");
          img.src = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="295" height="${intrinsicHeight}"/>`)}`;
          slot.replaceChildren(img);
          await img.decode();
          heights.push(Math.round(slot.getBoundingClientRect().height));
        }
        return heights;
      });
      if (imageHeights.join() !== "420,920") {
        throw new Error(`Mobile image container did not follow image height: ${imageHeights}`);
      }
    }
    await page.close();
  }
} finally {
  await browser.close();
}
