import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("C:/Users/Legion/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright");
const browser = await chromium.launch({ headless: true, executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });

try {
  for (const width of [375, 767, 768, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const response = await page.goto("http://127.0.0.1:3000/image-feature-cards-preview", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const result = await page.evaluate(() => {
      const two = document.querySelector("#image-feature-cards-two");
      const three = document.querySelector("#image-feature-cards-three");
      const four = document.querySelector("#image-feature-cards-four");
      const groups = document.querySelector("#image-feature-cards-groups");
      const wideCta = document.querySelector("#image-feature-cards-wide-cta");
      const groupLists = Array.from(groups.querySelectorAll("ul"));
      const firstRowCount = innerWidth < 700 ? 1 : innerWidth < 900 ? 2 : 3;
      const bottomSpread = (cards) => {
        const bottoms = cards.map((item) => item.querySelector("a").getBoundingClientRect().bottom);
        return Math.max(...bottoms) - Math.min(...bottoms);
      };
      const card = two.querySelector("li");
      const title = card.querySelector("h3");
      const description = card.querySelector("p");
      const action = card.querySelector("a");
      const media = card.querySelector("li > div");
      const measureSpacing = (item) => {
        const image = item.querySelector("li > div");
        const heading = item.querySelector("h3");
        const paragraph = item.querySelector("p");
        const button = item.querySelector("a");
        const itemBox = item.getBoundingClientRect();
        const headingBox = heading.getBoundingClientRect();
        const paragraphBox = paragraph.getBoundingClientRect();
        const buttonBox = button?.getBoundingClientRect();
        return {
          top: headingBox.top - image.getBoundingClientRect().bottom,
          gap: paragraphBox.top - headingBox.bottom,
          left: headingBox.left - itemBox.left,
          right: itemBox.right - paragraphBox.right,
          bottom: itemBox.bottom - (buttonBox ?? paragraphBox).bottom,
          actionGap: buttonBox ? buttonBox.top - paragraphBox.bottom : null,
        };
      };
      return {
        twoCount: two.querySelectorAll("li").length,
        threeCount: three.querySelectorAll("li").length,
        fourCount: four.querySelectorAll("li").length,
        groupCounts: Array.from(groups.querySelectorAll("ul")).map((list) => list.querySelectorAll("li").length),
        firstRowButtonSpread: bottomSpread(Array.from(groupLists[0].querySelectorAll("li")).slice(0, firstRowCount)),
        lastRowButtonSpread: bottomSpread(Array.from(groupLists.at(-1).querySelectorAll("li")).slice(-firstRowCount)),
        ctaTitleType: (() => { const style = getComputedStyle(groupLists.at(-1).querySelector("li:last-child h4")); return [style.fontSize, style.lineHeight]; })(),
        groupHeadings: Array.from(groups.querySelectorAll("h3")).map((heading) => heading.textContent),
        serviceActions: groups.querySelectorAll('a[href="#image-feature-cards-groups"]').length - 1,
        groupCtaSpan: getComputedStyle(Array.from(groups.querySelectorAll("ul")).at(-1).querySelector("li:last-child")).gridColumnEnd,
        wideCtaSpan: getComputedStyle(wideCta.querySelector("li:last-child")).gridColumnStart,
        groupedColumns: getComputedStyle(groups.querySelector("ul")).gridTemplateColumns.split(" ").length,
        twoActions: two.querySelectorAll("li a").length,
        fourActions: four.querySelectorAll("li a").length,
        placeholders: two.querySelectorAll("li > div > span").length + four.querySelectorAll("li > div > span").length,
        title: [getComputedStyle(title).fontSize, getComputedStyle(title).fontWeight, getComputedStyle(title).lineHeight],
        description: [getComputedStyle(description).fontSize, getComputedStyle(description).fontWeight, getComputedStyle(description).lineHeight],
        action: [getComputedStyle(action).fontSize, getComputedStyle(action).fontWeight, getComputedStyle(action).lineHeight, Math.round(action.getBoundingClientRect().height)],
        columns: getComputedStyle(two.querySelector("ul")).gridTemplateColumns.split(" ").length,
        cardWidth: Math.round(card.getBoundingClientRect().width),
        mediaHeight: Math.round(media.getBoundingClientRect().height),
        withAction: measureSpacing(card),
        withoutAction: measureSpacing(four.querySelector("li")),
        overflow: document.documentElement.scrollWidth > innerWidth,
      };
    });
    if (width === 375 || width === 1440) {
      await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
      await page.locator("#image-feature-cards-two").screenshot({ path: `preview-checks/image-feature-cards-two-${width}.png` });
      await page.locator("#image-feature-cards-four").screenshot({ path: `preview-checks/image-feature-cards-four-${width}.png` });
      await page.locator("#image-feature-cards-wide-cta").screenshot({ path: `preview-checks/image-feature-cards-wide-cta-${width}.png` });
      await page.locator("#image-feature-cards-groups").screenshot({ path: `preview-checks/image-feature-cards-groups-${width}.png` });
    }
    const mobileSpacing = (spacing) => [spacing.top, spacing.gap, spacing.left, spacing.right, spacing.bottom].every((value, index) => Math.abs(value - [16, 12, 20, 20, 20][index]) < 1);
    let geoflowSpacing = [];
    if (width < 768) {
      await page.goto("http://127.0.0.1:3000/geoflow-hero-preview", { waitUntil: "networkidle" });
      geoflowSpacing = await page.locator("#capabilities li").evaluateAll((cards) => cards.map((item) => {
        const image = item.querySelector("li > div").getBoundingClientRect();
        const heading = item.querySelector("h3").getBoundingClientRect();
        const paragraph = item.querySelector("p").getBoundingClientRect();
        const card = item.getBoundingClientRect();
        return { top: heading.top - image.bottom, gap: paragraph.top - heading.bottom, left: heading.left - card.left, right: card.right - paragraph.right, bottom: card.bottom - paragraph.bottom };
      }));
    }
    const passed = response.status() === 200 && !errors.length && !result.overflow && result.twoCount === 2 && result.threeCount === 3 && result.fourCount === 4 && result.groupCounts.join() === "3,6,6" && result.firstRowButtonSpread < 1 && result.lastRowButtonSpread < 1 && result.ctaTitleType.join() === (width < 768 ? "24px,28px" : "30px,38px") && result.groupHeadings.join() === "Карты,Маршруты и доставка,Поиск и геоданные" && result.serviceActions === 14 && result.groupedColumns === (width < 700 ? 1 : width < 900 ? 2 : 3) && result.groupCtaSpan === "auto" && result.wideCtaSpan === (width < 700 ? "auto" : "span 2") && result.twoActions === 2 && result.fourActions === 0 && result.placeholders === 6 && result.columns === (width < 700 ? 1 : 2) && result.title.join() === (width < 768 ? "20px,500,24px" : "24px,500,32px") && result.description.join() === "16px,400,24px" && result.action.join() === (width < 768 ? "16px,500,20px,56" : "16px,500,24px,56") && (width >= 768 || (mobileSpacing(result.withAction) && mobileSpacing(result.withoutAction) && Math.abs(result.withAction.actionGap - 16) < 1 && geoflowSpacing.length === 2 && geoflowSpacing.every(mobileSpacing)));
    console.log(JSON.stringify({ width, passed, ...result, geoflowSpacing, errors }));
    if (!passed) process.exitCode = 1;
    await page.close();
  }
} finally {
  await browser.close();
}
