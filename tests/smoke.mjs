import { readFileSync, existsSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const js = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const downloads = [
  "init-workspace-prompt.md",
  "context-template.md",
  "brd-template.md",
  "formats.md",
  "alpha-scorecard.md"
];

const checks = [
  ["approved hero illustration exists", existsSync(new URL("../assets/hero-warsaw-office.png", import.meta.url))],
  ["all Alpha downloads exist", downloads.every(file => existsSync(new URL(`../downloads/${file}`, import.meta.url)))],
  ["language controls exist", html.includes('data-lang="en"') && html.includes('data-lang="ru"')],
  ["core sections exist", ["workflows", "principles", "templates"].every(id => html.includes(`id="${id}"`))],
  ["English and Russian content exist", js.includes("Business analysis for systems") && js.includes("Бизнес-анализ для систем")],
  ["language preference persists", js.includes("localStorage.setItem")],
  ["production subdomain documented", html.includes("toolkit.sazanavets.cc")]
];

const failed = checks.filter(([, result]) => !result);
checks.forEach(([name, result]) => console.log(`${result ? "PASS" : "FAIL"} ${name}`));
if (failed.length) process.exit(1);
