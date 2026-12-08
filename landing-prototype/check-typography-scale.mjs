import { createRequire } from "node:module";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("C:/Users/Legion/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright");
const browser = await chromium.launch({ headless: true, executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });

const routes = ["/", "/geoflow-holiday", "/geoflow-hero-preview", "/faq-preview", "/header-preview", "/hero-variant-2-preview", "/icon-feature-cards-preview", "/icon-feature-numbers-preview", "/image-feature-cards-preview", "/main-values-preview", "/optional-cta-form-preview", "/start-work-preview", "/timed-tabs-preview"];
const approved = {
  desktop: new Set(["56/68/500", "44/52/500", "30/38/500", "24/32/500", "20/28/500", "18/28/400", "16/24/400", "14/20/400", "12/14/400", "18/28/500", "16/24/500", "14/20/500", "12/14/500"]),
  mobile: new Set(["40/44/500", "30/38/500", "24/28/500", "20/24/500", "16/24/400", "14/20/400", "12/16/400", "10/14/400", "16/20/500", "12/16/500", "10/14/500"]),
};

let failures = 0;
for (const directory of readdirSync(join(import.meta.dirname, "components"), { withFileTypes: true }).filter((entry) => entry.isDirectory())) {
  const folder = join(import.meta.dirname, "components", directory.name);
  for (const file of readdirSync(folder).filter((name) => name.endsWith(".css"))) {
    const source = readFileSync(join(folder, file), "utf8");
    const hardcoded = [...source.matchAll(/(?:^|[;{])\s*(font-size|line-height|font-weight|font):\s*([^;]+);/gm)]
      .filter((match) => !/^(?:var\(|inherit$|normal$)/.test(match[2].trim()))
      .map((match) => `${match[1]}: ${match[2].trim()}`);
    if (hardcoded.length) { failures += hardcoded.length; console.log("Hardcoded typography", directory.name, file, hardcoded); }
  }
}
try {
  for (const [width, height] of [[375, 812], [768, 900], [1440, 900]]) {
    const page = await browser.newPage({ viewport: { width, height } });
    for (const route of routes) {
      await page.goto(`http://127.0.0.1:3000${route}`, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      const result = await page.evaluate(() => {
        const out = [];
        for (const element of document.body.querySelectorAll("*")) {
          if (element.closest("[aria-hidden='true'], svg, template, [hidden]")) continue;
          if (![...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim())) continue;
          const box = element.getBoundingClientRect();
          const style = getComputedStyle(element);
          if (!box.width || !box.height || style.visibility === "hidden" || style.display === "none") continue;
          const key = `${parseFloat(style.fontSize)}/${parseFloat(style.lineHeight)}/${style.fontWeight}`;
          out.push({ key, tag: element.tagName.toLowerCase(), className: typeof element.className === "string" ? element.className.slice(0, 100) : "", text: element.textContent.trim().slice(0, 55), family: style.fontFamily, mainHeading: element.matches("main h1, main h2"), headingDescription: element.matches("main h1 + p, main h2 + p") });
        }
        return { text: out, overflow: document.documentElement.scrollWidth > innerWidth };
      });
      const invalid = result.text.filter((item) => {
        const validScale = approved[width <= 767 ? "mobile" : "desktop"].has(item.key);
        const validFamily = item.family.toLowerCase().includes("suisse");
        const validHeading = !item.mainHeading || item.key === (item.tag === "h1" ? (width <= 767 ? "40/44/500" : "56/68/500") : (width <= 767 ? "30/38/500" : "44/52/500"));
        const validDescription = !item.headingDescription || item.key === "16/24/400";
        return !validScale || !validFamily || !validHeading || !validDescription;
      });
      failures += invalid.length;
      if (invalid.length) console.log(width, route, invalid.length, JSON.stringify(invalid.slice(0, 12)));
      else if (result.overflow) { failures++; console.log(width, route, "horizontal overflow"); }
      else console.log(width, route, "OK", result.text.length, "text elements");
    }
    await page.close();
  }
} finally {
  await browser.close();
}
if (failures) process.exitCode = 1;
