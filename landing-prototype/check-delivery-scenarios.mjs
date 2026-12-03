import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("C:/Users/Legion/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright");
const browser = await chromium.launch({ headless: true, executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });

try {
  for (const width of (process.env.WIDTHS?.split(",").map(Number) ?? [375, 768, 1024, 1100, 1440])) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const response = await page.goto(`http://127.0.0.1:${process.env.PORT ?? "3000"}/geoflow-hero-preview`, { waitUntil: "networkidle" });
    const section = page.locator("#delivery-scenarios");
    const triggers = section.locator("button[aria-expanded]");
    const count = await triggers.count();
    if (response?.status() !== 200 || count !== 10) throw new Error(`${width}: page or scenarios missing (status ${response?.status()}, found ${count}, title ${await page.title()})`);
    if (width >= 1100) {
      const heading = await section.locator("h2").evaluate((element) => ({ lines: Math.round(element.getBoundingClientRect().height / parseFloat(getComputedStyle(element).lineHeight)), width: element.getBoundingClientRect().width, forcedBreaks: element.querySelectorAll("br").length }));
      if (heading.lines !== 2 || heading.width > 900 || heading.forcedBreaks) throw new Error(`${width}: heading wrap ${JSON.stringify(heading)}`);
    }
    if (await triggers.first().getAttribute("aria-expanded") !== "true") throw new Error(`${width}: first scenario is not open initially`);
    const icons = await section.locator("article").evaluateAll((articles) => articles.map((article) => {
      const image = article.querySelector("[class*='iconFrame'] img");
      const openImage = article.querySelector("[class*='openIcon']");
      const panel = article.getBoundingClientRect();
      const frame = image.getBoundingClientRect();
      const open = openImage.getBoundingClientRect();
      return { file: image.getAttribute("src")?.split("/").at(-1), loaded: image.naturalWidth === 24 && openImage.naturalWidth === 24, size: [frame.width, frame.height], opacity: getComputedStyle(image).opacity, openOpacity: getComputedStyle(openImage).opacity, inset: [Math.round(open.top - panel.top), Math.round(panel.right - open.right)], collapsedInsets: [Math.round(frame.top - panel.top), Math.round(frame.left - panel.left), Math.round(panel.right - frame.right)] };
    }));
    const expectedIcons = ["shopping-bag-fill.svg", "star-fill.svg", "truck-3t-fill.svg", "document-text-fill.svg", "wrench-fill.svg", "teddybear-head-fill.svg", "flower-fill.svg", "fork-knife-fill.svg", "pills-fill.svg", "city-fill.svg"];
    if (icons.some((icon, index) => icon.file !== expectedIcons[index] || !icon.loaded || icon.size.some((size) => size !== 24) || icon.openOpacity !== "0.64" || (index !== 0 && icon.opacity !== "0.36"))) throw new Error(`${width}: scenario icons ${JSON.stringify(icons)}`);
    if (width >= 1100 && icons.some((icon, index) => (index !== 0 && (Math.max(...icon.collapsedInsets) - Math.min(...icon.collapsedInsets) > 2)) || icon.inset.some((value) => Math.abs(value - 24) > 2))) throw new Error(`${width}: icon spacing ${JSON.stringify(icons)}`);
    if (width === 375 || width === 1440) await section.screenshot({ path: `preview-checks/delivery-scenarios-${width}.png` });
    const firstAccent = await section.locator("article").first().evaluate(element => getComputedStyle(element).getPropertyValue("--accent").trim());
    if (firstAccent !== "#12951a") throw new Error(`${width}: first scenario does not use primary color`);
    const surface = await section.evaluate(element => {
      const panels = [...element.querySelectorAll("article")];
      const dots = element.querySelector('[class*="dots"]');
      return {
        borders: panels.map(panel => getComputedStyle(panel).borderTopWidth),
        idleGlow: getComputedStyle(panels[0]).backgroundImage,
        closedIdleGlow: getComputedStyle(panels[1]).backgroundImage,
        line: getComputedStyle(dots).backgroundImage,
        inactiveDot: getComputedStyle(dots.querySelectorAll("button span")[1]).backgroundColor,
      };
    });
    if (surface.borders.some(border => border !== "0px") || !surface.idleGlow.includes("radial-gradient") || !surface.idleGlow.includes("at 0px 100%") || surface.closedIdleGlow !== "none" || !surface.line.includes("linear-gradient") || surface.inactiveDot !== "rgb(172, 175, 176)") throw new Error(`${width}: panel surface or navigation colors ${JSON.stringify(surface)}`);
    await section.locator("article").first().hover();
    const activeHover = await section.locator("article").first().evaluate(panel => getComputedStyle(panel).backgroundImage);
    if (activeHover !== surface.idleGlow) throw new Error(`${width}: active panel glow changed on hover`);
    await section.locator("article").nth(1).hover();
    const collapsedHover = await section.locator("article").nth(1).evaluate(panel => getComputedStyle(panel).backgroundImage);
    if (!collapsedHover.includes("radial-gradient") || !collapsedHover.includes("50% 110%")) throw new Error(`${width}: bottom-centered collapsed hover glow missing`);
    await page.mouse.move(0, 0);
    if (width < 1100) {
      const alignment = await section.evaluate((element) => {
        const errors = [];
        let singleLineCount = 0;
        let multiLineCount = 0;
        for (const button of element.querySelectorAll("button[aria-expanded='false']")) {
          const title = button.querySelector("[class*='horizontalTitle']");
          const icon = button.querySelector("[class*='iconFrame']");
          const chevron = button.querySelector("[class*='chevron']");
          const iconToTitle = title.getBoundingClientRect().left - icon.getBoundingClientRect().right;
          if (Math.abs(iconToTitle - 12) > 1) errors.push(`${title.textContent}: icon-to-title gap ${iconToTitle}`);
          const oneLine = title.offsetHeight <= Number.parseFloat(getComputedStyle(title).lineHeight) + 1;
          if (oneLine) {
            singleLineCount++;
            const middle = button.getBoundingClientRect().top + button.getBoundingClientRect().height / 2;
            for (const part of [title, icon, chevron]) {
              const rect = part.getBoundingClientRect();
              if (Math.abs(rect.top + rect.height / 2 - middle) > 1) errors.push(`${title.textContent}: not centered`);
            }
          } else {
            multiLineCount++;
            if (Math.abs(icon.offsetTop - title.offsetTop) > 1 || Math.abs(chevron.offsetTop - title.offsetTop) > 1) errors.push(`${title.textContent}: not top aligned`);
          }
        }
        return { singleLineCount, multiLineCount, errors };
      });
      if (alignment.errors.length || !alignment.singleLineCount || (width <= 550 && !alignment.multiLineCount)) throw new Error(`${width}: collapsed title alignment ${JSON.stringify(alignment)}`);
    }
    await triggers.nth(2).click();
    if (await triggers.nth(2).getAttribute("aria-expanded") !== "true") throw new Error(`${width}: distributor scenario did not open`);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    if (overflow) throw new Error(`${width}: horizontal page overflow`);
    const scale = await section.evaluate((element) => {
      const panels = element.querySelector("[class*='panels']").getBoundingClientRect();
      const navigation = element.querySelector("[class*='navigation']");
      const dots = navigation.querySelector("[class*='dots']");
      const bounds = dots.getBoundingClientRect();
      return { left: bounds.left - panels.left, right: panels.right - bounds.right, buttons: dots.querySelectorAll("button").length, children: navigation.children.length, text: navigation.textContent.trim() };
    });
    if (Math.abs(scale.left) > 1 || Math.abs(scale.right) > 1 || scale.buttons !== count || scale.children !== 1 || scale.text) throw new Error(`${width}: scale alignment ${JSON.stringify(scale)}`);
    const body = section.locator("#delivery-scenarios-scenario-2");
    if (!(await body.isVisible())) throw new Error(`${width}: active scenario content hidden`);
    const scenarioCopy = await body.locator("h3, [class*='detail'] p").allTextContents();
    if (scenarioCopy.map((text) => text.replace(/\u00a0/g, " ")).join("|") !== "Дистрибьюторы|Товар нужно забрать у производителя и развезти по торговым точкам. У каждой — своё время приёмки.|Рассчитайте маршрут от производителя до торговых точек с учётом времени доставки") throw new Error(`${width}: distributor copy ${JSON.stringify(scenarioCopy)}`);
    if (width >= 1100) await page.waitForTimeout(550);
    const typography = await page.evaluate(() => {
      const section = document.querySelector("#delivery-scenarios");
      const title = section?.querySelector("button[aria-expanded='true'] [class*='horizontalTitle']");
      const openTitle = section?.querySelector("article:has(button[aria-expanded='true']) h3");
      const details = section?.querySelectorAll("[class*='detail'] p");
      const situation = details?.[0];
      const automation = details?.[1];
      const label = section?.querySelector("[class*='detail'] span");
      const chevron = section?.querySelector("button[aria-expanded='true'] [class*='chevron'] img");
      const icon = section?.querySelector("button[aria-expanded='true'] [class*='iconFrame']");
      const style = (element) => element ? getComputedStyle(element) : null;
      const activeBody = section?.querySelector("article:has(button[aria-expanded='true']) [class*='body']:not([class*='bodyInner'])");
      const inner = activeBody?.querySelector("[class*='bodyInner']");
      const outerRect = activeBody?.getBoundingClientRect();
      const firstRect = inner?.firstElementChild?.getBoundingClientRect();
      const lastRect = inner?.lastElementChild?.getBoundingClientRect();
      return { title: style(title)?.fontSize, titleWeight: style(title)?.fontWeight, openTitle: style(openTitle)?.fontSize, openWeight: style(openTitle)?.fontWeight, situation: style(situation)?.fontSize, automation: style(automation)?.fontSize, label: style(label)?.fontSize, families: [title, openTitle, situation, automation, label].map(element => style(element)?.fontFamily ?? ""), topGap: outerRect && firstRect ? firstRect.top - outerRect.top : null, bottomGap: outerRect && lastRect ? outerRect.bottom - lastRect.bottom : null, chevron: chevron?.getAttribute("src"), chevronLoaded: Boolean(chevron?.complete && chevron.naturalWidth), iconTitleTopGap: icon && title ? icon.getBoundingClientRect().top - title.getBoundingClientRect().top : null, chevronTitleTopGap: chevron?.parentElement && title ? chevron.parentElement.offsetTop - title.offsetTop : null, text: section?.textContent ?? "" };
    });
    if (typography.text.includes("МАРШРУТ ДНЯ") || typography.text.includes("Вечерняя разнарядка") || /Сценарий \d{2} \/ \d{2}/.test(typography.text)) throw new Error(`${width}: removed content remains`);
    if (typography.openTitle !== (width < 768 ? "20px" : "24px") || typography.openWeight !== "500" || typography.situation !== "16px" || typography.automation !== "16px" || typography.label !== (width < 768 ? "12px" : "14px") || typography.families.some(family => !family.toLowerCase().includes("suisse"))) throw new Error(`${width}: detail typography ${JSON.stringify(typography)}`);
    if (width < 1100 && (typography.title !== (width < 768 ? "20px" : "24px") || typography.titleWeight !== "500" || !typography.chevron?.endsWith("/icons/header/chevron-down-small-stroke.svg") || !typography.chevronLoaded || typography.iconTitleTopGap === null || Math.abs(typography.iconTitleTopGap) > 1 || typography.chevronTitleTopGap === null || Math.abs(typography.chevronTitleTopGap) > 1)) throw new Error(`${width}: accordion typography or top alignment ${JSON.stringify(typography)}`);
    if (width >= 1100) {
      const collapsedLayout = await section.evaluate(element => {
        const panels = element.querySelector("[class*='panels']").getBoundingClientRect();
        return [...element.querySelectorAll("article")].filter(article => !article.querySelector("button[aria-expanded='true']")).map(article => {
          const bounds = article.getBoundingClientRect();
          const title = article.querySelector("[class*='verticalTitle']");
          return { title: title.textContent, inside: bounds.left >= panels.left - 1 && bounds.right <= panels.right + 1, clipped: title.scrollHeight > title.clientHeight + 1 };
        });
      });
      if (collapsedLayout.length !== 9 || collapsedLayout.some(panel => !panel.inside || panel.clipped)) throw new Error(`${width}: collapsed scenario layout ${JSON.stringify(collapsedLayout)}`);
      for (let index = 0; index < count; index++) {
        await triggers.nth(index).click();
        await page.waitForTimeout(550);
        const layout = await section.evaluate(element => {
          const body = element.querySelector("article:has(button[aria-expanded='true']) [class*='body']:not([class*='bodyInner'])");
          const inner = body?.querySelector("[class*='bodyInner']");
          const bounds = body?.getBoundingClientRect();
          const first = inner?.firstElementChild?.getBoundingClientRect();
          const last = inner?.lastElementChild?.getBoundingClientRect();
          const css = inner ? getComputedStyle(inner) : null;
          return { top: bounds && first ? first.top - bounds.top : null, bottom: bounds && last ? bounds.bottom - last.bottom : null, padding: css ? [css.paddingTop, css.paddingRight, css.paddingBottom, css.paddingLeft] : [] };
        });
        if (layout.top === null || layout.bottom === null || Math.abs(layout.top - 24) > 2 || layout.bottom < 23 || layout.padding.some(value => value !== "24px")) throw new Error(`${width}: scenario ${index + 1} spacing ${JSON.stringify(layout)}`);
      }
    }
    if (await triggers.last().getAttribute("aria-expanded") !== "true") await triggers.last().click();
    const lastCopy = await section.locator(`#delivery-scenarios-scenario-9 h3, #delivery-scenarios-scenario-9 [class*='detail'] p`).allTextContents();
    if (await triggers.last().getAttribute("aria-expanded") !== "true" || lastCopy.map(text => text.replace(/\u00a0/g, " ")).join("|") !== "Коммунальные службы и управляющие компании|В течение дня поступили срочные заявки. Нужно определить ответственных.|Перепланирование списка задач с учётом доступных исполнителей и отправка им уведомлений об изменениях") throw new Error(`${width}: tenth scenario ${JSON.stringify(lastCopy)}`);
    console.log(`${width}px: 10 scenarios, switching and layout OK`);
    await page.close();
  }
} finally {
  await browser.close();
}
