import { existsSync, readFileSync, readdirSync } from "node:fs";
import { extname, join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const app = join(root, "landing-prototype");
const failures = [];
const ignored = new Set(["node_modules", ".next", ".next-pages", "out", "preview-checks", "exports"]);

function files(directory, extensions) {
  if (!existsSync(directory)) return [];
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (ignored.has(entry.name)) return [];
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return files(path, extensions);
    return extensions.has(extname(entry.name)) ? [path] : [];
  });
}

const markdown = [join(root, "README.md"), join(root, "PROJECT_REVIEW.md"),
  ...files(join(root, "specs"), new Set([".md"])),
  ...files(join(root, "drafts"), new Set([".md"])),
  ...files(join(app, "public"), new Set([".md"])),
  ...files(app, new Set([".md"])).filter((path) => !path.includes(`${join(app, "public")}`)),
  join(root, "delivery", "README.md")].filter(existsSync);

for (const path of new Set(markdown)) {
  const content = readFileSync(path, "utf8");
  // Older delivery archives are historical snapshots; their S01–S15 count is intentional.
  if (path !== join(root, "delivery", "README.md")) {
    for (const match of content.matchAll(/\bB0[1-7]\b/g)) failures.push(`${path}: old block ID ${match[0]}`);
  }
  for (const match of content.matchAll(/!?(?:\[[^\]]*\])\(([^)]+)\)/g)) {
    let target = match[1].trim().replace(/^<|>$/g, "");
    if (!target || /^(?:[a-z]+:|#|\/)/i.test(target)) continue;
    target = decodeURIComponent(target.split("#")[0].split("?")[0]);
    if (target && !existsSync(resolve(dirname(path), target))) failures.push(`${path}: missing link ${target}`);
  }
}

const catalog = readFileSync(join(root, "specs", "landing-blocks-spec.md"), "utf8");
const ids = [...catalog.matchAll(/^\| \*\*S(\d{2})\b/gm)].map((match) => Number(match[1]));
if (ids.join(",") !== Array.from({ length: 19 }, (_, index) => index + 1).join(",")) {
  failures.push("specs/landing-blocks-spec.md: expected one ordered row for every S01–S19 type");
}

const code = ["app", "components", "content", "lib"].flatMap((part) =>
  files(join(app, part), new Set([".ts", ".tsx", ".css", ".mjs"])));
for (const path of code) {
  const content = readFileSync(path, "utf8");
  for (const match of content.matchAll(/\bB0[1-7]\b/g)) failures.push(`${path}: old block ID ${match[0]}`);
  for (const match of content.matchAll(/["'`]((?:\/(?:images|icons|videos|brand)\/)[^"'`]+)["'`]/g)) {
    const url = match[1].split("?")[0];
    if (url.includes("${")) continue;
    if (!existsSync(join(app, "public", decodeURIComponent(url.slice(1))))) failures.push(`${path}: missing asset ${url}`);
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Consistency check passed: ${new Set(markdown).size} Markdown files, ${code.length} code files, S01–S19.`);
}
