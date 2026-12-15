import { createRequire } from "node:module";
import { mkdir } from "node:fs/promises";

const require = createRequire(import.meta.url);
const { chromium } = require("C:/Users/Legion/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright");
const browser = await chromium.launch({ headless: true, executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });
const base = `${process.env.PREVIEW_BASE_URL ?? "http://127.0.0.1:3000"}/timed-tabs-preview/`;
await mkdir("preview-checks", { recursive: true });
let failures = 0;

try {
  for (const width of [375, 768, 769, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto(base, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    for (const section of await page.locator("main section").all()) {
      const firstTitle = await section.locator("button[aria-expanded]").first().innerText();
      const activeTitle = await section.locator('button[aria-expanded="true"]').innerText();
      if (activeTitle !== firstTitle) failures++;
    }
    const result = await page.evaluate(() => {
      const sections = [...document.querySelectorAll("main section")];
      return {
        overflow: document.documentElement.scrollWidth > innerWidth,
        brokenImages: [...document.querySelectorAll("main img")].filter((img) => !img.complete || !img.naturalWidth).map((img) => img.getAttribute("src")),
        sections: sections.map((section) => {
          const tabs = section.querySelector('[aria-label="Этапы демонстрации"]');
          const media = section.querySelector('[class*="desktopMedia"]');
          const mobileMedia = section.querySelector('[class*="mobileMedia"]');
          const active = section.querySelector('button[aria-expanded="true"]');
          const inactive = section.querySelector('button[aria-expanded="false"]');
          const label = active?.querySelector('[class*="tabTitle"]');
          const activeIcon = active?.querySelector('[class*="icon"]');
          const inactiveIcon = inactive?.querySelector('[class*="icon"]');
          const card = section.querySelector('[class*="mediaCard"]');
          const caption = section.querySelector('[class*="desktopMedia"] [class*="caption"]');
          const imageSlot = section.querySelector('[class*="desktopMedia"] [class*="imageSlot"]');
          const mobileCaption = section.querySelector('[class*="mobileMedia"] [class*="caption"]');
          const mobileImageSlot = section.querySelector('[class*="mobileMedia"] [class*="imageSlot"]');
          return {
            count: section.querySelectorAll("button[aria-expanded]").length,
            tabHeight: tabs?.getBoundingClientRect().height,
            mediaHeight: media?.getBoundingClientRect().height,
            desktopMediaDisplay: media && getComputedStyle(media).display,
            mobileMediaDisplay: mobileMedia && getComputedStyle(mobileMedia).display,
            mobileMediaCount: section.querySelectorAll('[class*="mobileMedia"][aria-hidden]').length,
            headingFont: `${getComputedStyle(section.querySelector("h2")).fontSize}/${getComputedStyle(section.querySelector("h2")).lineHeight}`,
            activeFont: label && `${getComputedStyle(label).fontSize}/${getComputedStyle(label).lineHeight}`,
            activeBackground: active && getComputedStyle(active).backgroundColor,
            activeRadius: active && getComputedStyle(active).borderRadius,
            inactiveRadius: inactive && getComputedStyle(inactive).borderRadius,
            activeIconBackground: activeIcon && getComputedStyle(activeIcon).backgroundColor,
            inactiveIconBackground: inactiveIcon && getComputedStyle(inactiveIcon).backgroundColor,
            activeIconRadius: activeIcon && getComputedStyle(activeIcon).borderRadius,
            inactiveIconRadius: inactiveIcon && getComputedStyle(inactiveIcon).borderRadius,
            activeGlyphOpacity: activeIcon && getComputedStyle(activeIcon.querySelector('img')).opacity,
            inactiveGlyphOpacity: inactiveIcon && getComputedStyle(inactiveIcon.querySelector('img')).opacity,
            frameBackground: card && getComputedStyle(card).backgroundColor,
            framePadding: card && ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft"].map((side) => getComputedStyle(card)[side]).join(" "),
            captionBackground: caption && getComputedStyle(caption).backgroundColor,
            captionFont: caption && `${getComputedStyle(caption).fontSize}/${getComputedStyle(caption).lineHeight}`,
            captionPadding: caption && ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft"].map((side) => getComputedStyle(caption)[side]).join(" "),
            mobileCaptionBackground: mobileCaption && getComputedStyle(mobileCaption).backgroundColor,
            mobileCaptionPadding: mobileCaption && ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft"].map((side) => getComputedStyle(mobileCaption)[side]).join(" "),
            captionScrolls: caption && caption.scrollHeight > caption.clientHeight + 1,
            imageHeight: imageSlot?.getBoundingClientRect().height,
            imageWidth: imageSlot?.getBoundingClientRect().width,
            mobileImageWidth: mobileImageSlot?.getBoundingClientRect().width,
            mobileImageHeight: mobileImageSlot?.getBoundingClientRect().height,
            imageRadius: imageSlot && getComputedStyle(imageSlot).borderRadius,
            mobileImageRadius: mobileImageSlot && getComputedStyle(mobileImageSlot).borderRadius,
            lastTabBottomGap: tabs && tabs.getBoundingClientRect().bottom - tabs.lastElementChild.getBoundingClientRect().bottom,
          };
        }),
      };
    });
    if (result.overflow || result.brokenImages.length || result.sections.length !== 2 || result.sections[0].count !== 6 || result.sections[1].count !== 5) failures++;
    if (result.sections.some((section) => section.mobileMediaCount !== section.count)) failures++;
    if (result.sections.some((section) => section.activeRadius !== "20px" || section.inactiveRadius !== "20px" || section.activeIconRadius !== "12px" || section.inactiveIconRadius !== "12px" || section.activeIconBackground !== "rgba(255, 255, 255, 0.12)" || section.inactiveIconBackground !== "rgba(255, 255, 255, 0.12)" || section.activeGlyphOpacity !== "0.64" || section.inactiveGlyphOpacity !== "0.64")) failures++;
    if (result.sections.some((section) => section.activeBackground !== "rgba(255, 255, 255, 0.08)" || section.frameBackground !== "rgb(40, 49, 54)" || section.captionBackground !== "rgb(40, 49, 54)" || section.mobileCaptionBackground !== "rgb(40, 49, 54)" || section.imageRadius !== "12px" || section.mobileImageRadius !== "12px")) failures++;
    const expectedCaptionPadding = width <= 768 ? "16px 16px 16px 16px" : "20px 20px 20px 20px";
    if (result.sections.some((section) => section.framePadding !== "8px 8px 0px 8px" || section.captionPadding !== expectedCaptionPadding || section.mobileCaptionPadding !== expectedCaptionPadding)) failures++;
    if (result.sections.some((section) => section.captionFont !== "16px/24px")) failures++;
    if (result.sections.some((section) => section.captionScrolls)) failures++;
    if (width > 768 && result.sections.some((section) => Math.abs(section.imageWidth / section.imageHeight - 551 / 352) > 0.002 || Math.abs(section.lastTabBottomGap) > 1)) failures++;
    if (width <= 768 && result.sections.some((section) => Math.abs(section.mobileImageWidth / section.mobileImageHeight - 327 / 360) > 0.002)) failures++;
    if (width > 768 && result.sections.some((section) => Math.abs(section.tabHeight - section.mediaHeight) > 1 || section.desktopMediaDisplay !== "block" || section.mobileMediaDisplay !== "none")) failures++;
    if (width <= 768 && result.sections.some((section) => section.activeFont !== "16px/20px" || section.headingFont !== "30px/38px" || section.desktopMediaDisplay !== "none" || section.mobileMediaDisplay !== "grid")) failures++;
    console.log(width, JSON.stringify(result));
    if (width === 769) {
      await page.locator("main section").nth(1).screenshot({ path: "preview-checks/timed-tabs-769-five.png" });
      const longCaption = page.locator('main section').nth(1).locator('[class*="desktopMedia"] [class*="caption"]');
      await longCaption.evaluate((caption) => { caption.textContent = "Описание этапа с дополнительными данными по районам, объектам и результатам анализа. ".repeat(8); });
      await page.waitForFunction(() => {
        const section = document.querySelectorAll("main section")[1];
        const tabs = section.querySelector('[aria-label="Этапы демонстрации"]');
        const card = section.querySelector('[class*="desktopMedia"] [class*="mediaCard"]');
        const caption = card.querySelector('[class*="caption"]');
        const image = card.querySelector('[class*="imageSlot"]').getBoundingClientRect();
        return Math.abs(image.width / image.height - 551 / 352) < 0.002
          && Math.abs(tabs.getBoundingClientRect().height - card.getBoundingClientRect().height) < 1
          && caption.scrollHeight <= caption.clientHeight + 1;
      });
    }
    if (width === 1440) {
      const first = page.locator("main section").first();
      await first.locator("button").nth(2).click();
      if (await first.locator('button[aria-expanded="true"]').count() !== 1 || await first.locator('button[aria-expanded="true"]').innerText() !== "Передача маршрута команде") failures++;
      await first.scrollIntoViewIfNeeded();
      await page.mouse.move(1400, 800);
      await page.waitForTimeout(7500);
      if (await first.locator('button[aria-expanded="true"]').innerText() !== "Загрузка изображений") failures++;
      await first.screenshot({ path: "preview-checks/timed-tabs-desktop.png" });
      await page.locator("main section").nth(1).screenshot({ path: "preview-checks/timed-tabs-five.png" });
    }
    if (width === 375) {
      const first = page.locator("main section").first();
      await first.screenshot({ path: "preview-checks/timed-tabs-mobile.png" });
      await first.locator("button").nth(4).click();
      await first.locator('[class*="mobileMediaActive"]').screenshot({ path: "preview-checks/timed-tabs-mobile-fifth.png" });
    }
    if (width === 768) await page.locator("main section").first().screenshot({ path: "preview-checks/timed-tabs-768-mobile.png" });
    await page.close();
  }
} finally {
  await browser.close();
}

if (failures) {
  console.error(`${failures} timed tabs checks failed`);
  process.exitCode = 1;
}
