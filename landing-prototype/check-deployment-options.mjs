import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("C:/Users/Legion/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright");
const browser = await chromium.launch({ headless: true, executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });
const output = join(dirname(fileURLToPath(import.meta.url)), "preview-checks");

try {
  for (const width of [375, 768, 1024, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
    const response = await page.goto("http://127.0.0.1:3000/deployment-options-preview", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const result = await page.evaluate(() => {
      const section = document.querySelector("main section");
      const cards = [...section.querySelectorAll("article")];
      const links = [...section.querySelectorAll("article a")];
      const card = cards[0];
      const heading = card.querySelector("h3");
      const badge = card.querySelector("span");
      const headingRow = heading.parentElement;
      const list = card.querySelector("ul");
      const action = card.querySelector("a");
      const cardStyle = getComputedStyle(card);
      const headingStyle = getComputedStyle(heading);
      const badgeStyle = getComputedStyle(badge);
      const markerStyle = getComputedStyle(list.querySelector("li"), "::before");
      const cardSpacing = cards.map((item) => {
        const items = [...item.querySelectorAll("li")];
        const itemList = item.querySelector("ul");
        const button = item.querySelector("a");
        return {
          bulletGaps: items.slice(1).map((benefit, index) => Math.round(benefit.getBoundingClientRect().top - items[index].getBoundingClientRect().bottom)),
          bulletsToButton: Math.round(button.getBoundingClientRect().top - itemList.getBoundingClientRect().bottom),
          buttonBottom: Math.round(button.getBoundingClientRect().bottom),
          buttonToCardBottom: Math.round(item.getBoundingClientRect().bottom - button.getBoundingClientRect().bottom),
        };
      });
      return {
        horizontalOverflow: document.documentElement.scrollWidth > innerWidth,
        cardCount: cards.length,
        columns: getComputedStyle(cards[0].parentElement).gridTemplateColumns.split(" ").length,
        cardHeights: cards.map((card) => Math.round(card.getBoundingClientRect().height)),
        cardSpacing,
        links: links.map((link) => ({ label: link.textContent.trim(), href: link.href })),
        heading: section.querySelector("h2")?.textContent,
        cardPadding: [cardStyle.paddingTop, cardStyle.paddingRight, cardStyle.paddingBottom, cardStyle.paddingLeft],
        cardRadius: cardStyle.borderTopLeftRadius,
        titleType: [headingStyle.fontSize, headingStyle.lineHeight],
        headingTagGap: getComputedStyle(headingRow).columnGap,
        badgePadding: [badgeStyle.paddingTop, badgeStyle.paddingRight],
        badgeType: [badgeStyle.fontSize, badgeStyle.lineHeight],
        badgeRadius: badgeStyle.borderTopLeftRadius,
        headingToBullets: Math.round(list.getBoundingClientRect().top - headingRow.getBoundingClientRect().bottom),
        titleBadgeCenterDelta: Math.abs((heading.getBoundingClientRect().top + heading.getBoundingClientRect().bottom) / 2 - (badge.getBoundingClientRect().top + badge.getBoundingClientRect().bottom) / 2),
        bulletsToButton: Math.round(action.getBoundingClientRect().top - list.getBoundingClientRect().bottom),
        markerTop: markerStyle.top,
      };
    });
    console.log(width, response.status(), JSON.stringify(result));
    if (response.status() !== 200 || result.horizontalOverflow || result.cardCount !== 2 || result.columns !== (width < 768 ? 1 : 2)) {
      throw new Error(`Deployment options failed at ${width}px`);
    }
    if (result.cardPadding.join() !== "24px,28px,24px,28px" || result.cardRadius !== "20px" || result.headingTagGap !== "16px" || result.badgePadding.join() !== "8px,12px" || result.badgeType.join() !== "14px,20px" || result.badgeRadius !== "12px" || result.headingToBullets !== 16 || result.titleBadgeCenterDelta > 1 || result.markerTop !== "7px") {
      throw new Error(`Deployment options design tokens failed at ${width}px`);
    }
    if (result.cardSpacing.some(({ bulletGaps, bulletsToButton, buttonToCardBottom }) => bulletGaps.some((gap) => gap !== 12) || bulletsToButton < 24 || buttonToCardBottom !== 24)) {
      throw new Error(`Deployment options bullet spacing failed at ${width}px`);
    }
    if (width >= 768 && (result.cardHeights[0] !== result.cardHeights[1] || result.cardSpacing[0].buttonBottom !== result.cardSpacing[1].buttonBottom)) {
      throw new Error(`Deployment options card and button alignment failed at ${width}px`);
    }
    if (width < 1000 && result.titleType.join() !== "24px,28px") {
      throw new Error(`Deployment options compact typography failed at ${width}px`);
    }
    if (width === 375 || width === 768 || width === 1440) {
      await page.screenshot({ path: join(output, `deployment-options-${width}.png`), fullPage: true });
    }
    await page.close();
  }
} finally {
  await browser.close();
}
