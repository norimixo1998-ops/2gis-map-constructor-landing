import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("C:/Users/Legion/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright");
const browser = await chromium.launch({ headless: true, executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });

try {
  for (const [route, selector] of [
    ["/deployment-options-preview", "main section article a"],
    ["/start-work-preview", "main section a"],
    ["/header-preview", "header [class*='consultation']"],
  ]) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(`http://127.0.0.1:3000${route}`, { waitUntil: "networkidle" });
    const action = page.locator(selector).first();
    const styles = await action.evaluate((element) => {
      const css = getComputedStyle(element);
      return { property: css.transitionProperty, duration: css.transitionDuration, easing: css.transitionTimingFunction };
    });
    console.log(route, styles);
    if (!styles.property.includes("background-color") || !styles.duration.split(", ").includes("0.24s") || !styles.easing.includes("ease-out")) {
      throw new Error(`Missing shared hover transition on ${route}`);
    }
    await page.close();
  }

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://127.0.0.1:3000/deployment-options-preview", { waitUntil: "networkidle" });
  const action = page.locator("main section article a").first();
  const before = await action.evaluate((element) => getComputedStyle(element).backgroundColor);
  await action.hover();
  await page.waitForTimeout(120);
  const middle = await action.evaluate((element) => getComputedStyle(element).backgroundColor);
  await page.waitForTimeout(200);
  const after = await action.evaluate((element) => getComputedStyle(element).backgroundColor);
  console.log("deployment hover", { before, middle, after });
  if (middle === before || middle === after || before === after) throw new Error("Hover did not animate smoothly");
  await page.close();

  const reduced = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  await reduced.goto("http://127.0.0.1:3000/deployment-options-preview", { waitUntil: "networkidle" });
  const reducedDuration = await reduced.locator("main section article a").first().evaluate((element) => getComputedStyle(element).transitionDuration);
  console.log("reduced motion", reducedDuration);
  if (reducedDuration !== "0s") throw new Error("Reduced motion should disable the hover transition");
  await reduced.close();
} finally {
  await browser.close();
}
