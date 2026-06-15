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
const downloadContent = Object.fromEntries(downloads.map(file => [
  file,
  readFileSync(new URL(`../downloads/${file}`, import.meta.url), "utf8")
]));

const checks = [
  ["approved hero illustration exists", existsSync(new URL("../assets/hero-warsaw-office.png", import.meta.url))],
  ["all Alpha downloads exist", downloads.every(file => existsSync(new URL(`../downloads/${file}`, import.meta.url)))],
  ["Alpha downloads are not truncated", Object.values(downloadContent).every(text => text.length > 200)],
  ["init prompt keeps project anchors", ["AGENTS.md", "CLAUDE.md", "formats.md", "INVEST"].every(text => downloadContent["init-workspace-prompt.md"].includes(text))],
  ["formats collection keeps verified artifact sections", ["## BRD", "## PRD", "## Use Case", "## User Story", "PlantUML", "Mermaid"].every(text => downloadContent["formats.md"].includes(text))],
  ["BRD template follows the canonical Alpha route", ["Executive Summary", "Business Objectives", "Problem Statement", "Success Criteria", "Next Steps"].every(text => downloadContent["brd-template.md"].includes(text))],
  ["context template keeps decisions separate", downloadContent["context-template.md"].includes("decisions.md") && !downloadContent["context-template.md"].includes("## Decisions")],
  ["scorecard includes all five Alpha checks", ["Time before vs now", "Correction iterations", "Review findings", "Context survival", "Team usability"].every(text => downloadContent["alpha-scorecard.md"].includes(text))],
  ["language controls exist", html.includes('data-lang="en"') && html.includes('data-lang="ru"')],
  ["core sections exist", ["workflows", "principles", "templates"].every(id => html.includes(`id="${id}"`))],
  ["English and Russian content exist", js.includes("Business analysis for systems") && js.includes("Бизнес-анализ для систем")],
  ["language preference persists", js.includes("localStorage.setItem")],
  ["production subdomain documented", html.includes("toolkit.sazanavets.cc")]
];

const failed = checks.filter(([, result]) => !result);
checks.forEach(([name, result]) => console.log(`${result ? "PASS" : "FAIL"} ${name}`));
if (failed.length) process.exit(1);
