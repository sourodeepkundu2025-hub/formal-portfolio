import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(process.argv[2] ?? ".");
const index = resolve(root, "index.html");
const css = resolve(root, "styles.css");
await Promise.all([access(index), access(css)]);
const html = await readFile(index, "utf8");
const required = ["<main id=\"main\"", "id=\"research\"", "id=\"experience\"", "id=\"education\"", "id=\"contact\"", "styles.css", "sourodeepkundu2025-hub"];
const forbidden = [
  /C:\\Users\\/i,
  /(?:github_pat|api[_ -]?key|password)\s*[:=]/i,
  /drive\.google\.com\/file\/d\//i,
  /02-IPR-R003|IDF-B/i,
  /execution class:|evidence boundary:/i,
  /source review behind this site|undergoing document-by-document review/i,
  /not a peer-reviewed publication|not an attendance certificate/i,
  /\bCGPA\s*[:\d]/i,
  /\b(?:\d+\s+)?(?:earned\s+)?credits completed\b/i,
];
const missing = required.filter((token) => !html.includes(token));
const leaked = forbidden.filter((pattern) => pattern.test(html));
if (missing.length || leaked.length) {
  console.error(JSON.stringify({ missing, leaked: leaked.map(String) }));
  process.exit(1);
}
console.log(`Formal site validation passed for ${root}.`);
