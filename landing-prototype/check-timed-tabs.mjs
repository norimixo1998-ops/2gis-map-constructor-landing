import { createRequire } from "node:module";
import { mkdir } from "node:fs/promises";

const require = createRequire(import.meta.url);
const { chromium } = require("C:/Users/Legion/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright");
const browser = await chromium.launch({ headless: true, executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });
const base = `${process.env.PREVIEW_BASE_URL ?? "http://127.0.0.1:3000"}/timed-tabs-preview/`;
await mkdir("preview-checks", { recursive: true });
let failures = 0;

try {
  for (const width of [375, 768, 769, 960, 1080, 1081, 1200, 1280, 1440]) {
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
          const captionText = caption?.querySelector('[class*="captionText"]');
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
            captionTextScrolls: captionText && captionText.scrollHeight > captionText.clientHeight + 1,
            captionBottomGap: caption && captionText && caption.getBoundingClientRect().bottom - captionText.getBoundingClientRect().bottom,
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
    const expectedFramePadding = width <= 768 ? "8px 8px 8px 8px" : "8px 8px 0px 8px";
    if (result.sections.some((section) => section.framePadding !== expectedFramePadding || section.captionPadding !== expectedCaptionPadding || section.mobileCaptionPadding !== expectedCaptionPadding)) failures++;
    if (result.sections.some((section) => section.captionFont !== "16px/24px")) failures++;
    if (result.sections.some((section) => section.captionScrolls || section.captionTextScrolls)) failures++;
    if (width > 768 && result.sections.some((section) => section.imageHeight <= 0 || Math.abs(section.lastTabBottomGap) > 1)) failures++;
    if (width <= 768 && result.sections.some((section) => Math.abs(section.mobileImageWidth / section.mobileImageHeight - 327 / 360) > 0.002)) failures++;
    if (width > 768 && result.sections.some((section) => Math.abs(section.tabHeight - section.mediaHeight) > 1 || section.desktopMediaDisplay !== "block" || section.mobileMediaDisplay !== "none")) failures++;
    if (width <= 768 && result.sections.some((section) => section.activeFont !== "16px/20px" || section.headingFont !== "30px/38px" || section.desktopMediaDisplay !== "none" || section.mobileMediaDisplay !== "grid")) failures++;
    console.log(width, JSON.stringify(result));
    if (width > 768) {
      for (const section of await page.locator("main section").all()) {
        const adaptive = await section.evaluate((section) => {
          const tabs = section.querySelector('[aria-label="Этапы демонстрации"]');
          const card = section.querySelector('[class*="desktopMedia"] [class*="mediaCard"]');
          const caption = card.querySelector('[class*="caption"]');
          const image = card.querySelector('[class*="imageSlot"]');
          const text = caption.querySelector('span');
          const measure = () => ({ sectionHeight: section.getBoundingClientRect().height, tabsTop: tabs.getBoundingClientRect().top, tabsBottom: tabs.getBoundingClientRect().bottom, cardTop: card.getBoundingClientRect().top, cardBottom: card.getBoundingClientRect().bottom, image: image.getBoundingClientRect().height, text: text.getBoundingClientRect().height, bottomGap: caption.getBoundingClientRect().bottom - text.getBoundingClientRect().bottom });
          text.textContent = 'Короткая подпись';
          const short = measure();
          text.innerHTML = 'Первая строка<br>Вторая строка<br>Третья строка';
          const long = measure();
          return Math.abs(long.text - short.text - 48) < 1 && Math.abs(short.image - long.image - 48) < 1 && long.image > 0
            && Math.abs(short.sectionHeight - long.sectionHeight) < 1
            && Math.abs(short.tabsTop - short.cardTop) < 1 && Math.abs(short.tabsBottom - short.cardBottom) < 1
            && Math.abs(long.tabsTop - long.cardTop) < 1 && Math.abs(long.tabsBottom - long.cardBottom) < 1
            && Math.abs(short.bottomGap - 20) < 5 && Math.abs(long.bottomGap - 20) < 5
            && text.scrollHeight <= text.clientHeight + 1;
        });
        if (!adaptive) failures++;
      }
    }
    if (width === 769) await page.locator("main section").nth(1).screenshot({ path: "preview-checks/timed-tabs-769-five.png" });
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
      await page.goto(`${process.env.PREVIEW_BASE_URL ?? "http://127.0.0.1:3000"}/api/business/retail/`, { waitUntil: "networkidle" });
      const retail = page.locator('#tasks');
      await retail.locator('button').nth(3).click();
      await page.waitForTimeout(400);
      const bottomGap = await retail.locator('[class*="mobileMediaActive"] [class*="mediaCard"]').evaluate((card) => card.getBoundingClientRect().bottom - card.querySelector('[class*="caption"]').getBoundingClientRect().bottom);
      if (Math.abs(bottomGap - 8) > 1) failures++;
      await retail.locator('[class*="mobileMediaActive"]').screenshot({ path: "preview-checks/timed-tabs-retail-mobile.png" });
    }
    if (width === 768) await page.locator("main section").first().screenshot({ path: "preview-checks/timed-tabs-768-mobile.png" });
    if (width === 960) {
      await page.goto(`${process.env.PREVIEW_BASE_URL ?? "http://127.0.0.1:3000"}/api/business/retail/`, { waitUntil: "networkidle" });
      const retail = page.locator('#tasks');
      await retail.locator('button').nth(2).click();
      await retail.locator('[class*="desktopMedia"] img').evaluate((image) => image.decode());
      await page.waitForTimeout(350);
      const geometry = await retail.evaluate((section) => {
        const tabs = section.querySelector('[aria-label="Этапы демонстрации"]');
        const card = section.querySelector('[class*="desktopMedia"] [class*="mediaCard"]');
        const caption = card.querySelector('[class*="caption"]');
        return { tabsTop: tabs.getBoundingClientRect().top, cardTop: card.getBoundingClientRect().top, tabsBottom: tabs.getBoundingClientRect().bottom, cardBottom: card.getBoundingClientRect().bottom, imageHeight: card.querySelector('[class*="imageSlot"]').getBoundingClientRect().height, bottomGap: caption.getBoundingClientRect().bottom - caption.querySelector('span').getBoundingClientRect().bottom, textClipped: caption.querySelector('span').scrollHeight > caption.querySelector('span').clientHeight + 1 };
      });
      if (Math.abs(geometry.tabsTop - geometry.cardTop) > 1 || Math.abs(geometry.tabsBottom - geometry.cardBottom) > 1 || geometry.imageHeight <= 0 || Math.abs(geometry.bottomGap - 20) > 5 || geometry.textClipped) failures++;
      await retail.screenshot({ path: "preview-checks/timed-tabs-retail-960.png" });
    }
    if (width === 1280) {
      await page.goto(`${process.env.PREVIEW_BASE_URL ?? "http://127.0.0.1:3000"}/api/business/truck-routes/`, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      const truck = page.locator('#tasks');
      const geometries = [];
      for (const button of await truck.locator('button[aria-expanded]').all()) {
        await button.click();
        geometries.push(await truck.evaluate((section) => {
          const bounds = (selector) => section.querySelector(selector).getBoundingClientRect();
          return {
            section: section.getBoundingClientRect().height,
            tabs: bounds('[aria-label="Этапы демонстрации"]').height,
            card: bounds('[class*="desktopMedia"] [class*="mediaCard"]').height,
            image: bounds('[class*="desktopMedia"] [class*="imageSlot"]').height,
            caption: bounds('[class*="desktopMedia"] [class*="caption"]').height,
          };
        }));
      }
      const base = geometries[0];
      if (geometries.length !== 7 || !geometries.some((item) => item.caption > base.caption)) failures++;
      if (geometries.some((item) => Math.abs(item.section - base.section) > 1 || Math.abs(item.tabs - base.tabs) > 1 || Math.abs(item.card - base.card) > 1 || Math.abs(item.card - item.tabs) > 1 || Math.abs(item.image + item.caption - (base.image + base.caption)) > 1)) failures++;
      console.log('truck-routes 1280', JSON.stringify(geometries));
    }
    await page.close();
  }
} finally {
  await browser.close();
}

if (failures) {
  console.error(`${failures} timed tabs checks failed`);
  process.exitCode = 1;
}
