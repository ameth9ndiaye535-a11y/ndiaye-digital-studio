import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pages = fs.readdirSync(root).filter(name => name.endsWith(".html"));
const errors = [];
const idsByPage = new Map();

for (const page of pages) {
  const html = fs.readFileSync(path.join(root, page), "utf8");
  if (!/^<!doctype html>/i.test(html.trimStart())) errors.push(`${page}: doctype HTML5 manquant`);
  if (!/<html[^>]+lang=["']fr["']/i.test(html)) errors.push(`${page}: langue fr manquante`);
  if (!/<title>[^<]+<\/title>/i.test(html)) errors.push(`${page}: titre manquant`);
  if (!/<meta[^>]+name=["']viewport["']/i.test(html)) errors.push(`${page}: meta viewport manquante`);

  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  for (const id of [...new Set(duplicates)]) errors.push(`${page}: identifiant dupliqué "${id}"`);
  idsByPage.set(page, new Set(ids));

  for (const match of html.matchAll(/\b(?:href|src)=["']([^"']+)["']/g)) {
    const value = match[1].trim();
    if (!value || /^(?:https?:|mailto:|tel:|data:|javascript:|#)/i.test(value)) continue;
    const url = new URL(value, `https://local.invalid/${page}`);
    const target = decodeURIComponent(url.pathname.split("/").pop() || "index.html");
    const targetFile = target || "index.html";
    if (!fs.existsSync(path.join(root, targetFile))) {
      errors.push(`${page}: ressource locale introuvable "${value}"`);
    }
  }

  if (!html.includes('href="style.css"')) errors.push(`${page}: feuille style.css non référencée`);
}
for (const page of pages) {
  const html = fs.readFileSync(path.join(root, page), "utf8");
  for (const match of html.matchAll(/href=["']([^"']*#[^"']+)["']/g)) {
    const value = match[1];
    if (/^(?:https?:|mailto:|tel:)/i.test(value)) continue;
    const url = new URL(value, `https://local.invalid/${page}`);
    const target = decodeURIComponent(url.pathname.split("/").pop() || page);
    const id = decodeURIComponent(url.hash.slice(1));
    if (id && idsByPage.has(target) && !idsByPage.get(target).has(id)) {
      errors.push(`${page}: ancre "#${id}" absente dans ${target}`);
    }
  }
}
if (errors.length) {
  console.error("ÉCHEC DES CONTRÔLES DU SITE");
  for (const error of errors) console.error(" - " + error);
  process.exit(1);
}
console.log(`OK — ${pages.length} pages HTML vérifiées : structure, métadonnées, liens locaux et ancres.`);
