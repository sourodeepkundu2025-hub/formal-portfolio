import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(process.argv[2] ?? ".");
const index = resolve(root, "index.html");
const css = resolve(root, "styles.css");
const portrait = resolve(root, "assets/portrait-sourodeep.jpeg");
const campus = resolve(root, "assets/iitg-lake.png");
const model = resolve(root, "assets/iitg-interconnect-model.png");
await Promise.all([access(index), access(css), access(portrait), access(campus), access(model)]);
const html = await readFile(index, "utf8");
const required = ["<main id=\"main\"", "id=\"research\"", "id=\"experience\"", "id=\"education\"", "id=\"contact\"", "id=\"skills-title\"", "assets/portrait-sourodeep.jpeg", "assets/iitg-interconnect-model.png", "styles.css", "sourodeepkundu2025-hub"];
const forbidden = [
  /C:\\Users\\/i,
  /(?:github_pat|api[_ -]?key|password)\s*[:=]/i,
  /02-IPR-R003|IDF-B|ibm_fez|3,952,640|patent disclosure/i,
  /execution class:|evidence boundary:/i,
  /source review behind this site|undergoing document-by-document review/i,
  /not a peer-reviewed publication|not an attendance certificate/i,
  /\b(?:\d+\s+)?(?:earned\s+)?credits completed\b/i,
  /\+91\s?\d{10}/,
];
const missing = required.filter((token) => !html.includes(token));
const leaked = forbidden.filter((pattern) => pattern.test(html));
const publicationCount = (html.match(/<li(?: class="[^"]+")?>\s*<p class="record-kind">(?:IEEE|Springer|CRC Press)/g) ?? []).length;
const roleCount = (html.match(/class="timeline-content"/g) ?? []).length;
if (missing.length || leaked.length || publicationCount !== 8 || roleCount < 14) {
  console.error(JSON.stringify({ missing, leaked: leaked.map(String), publicationCount, roleCount }));
  process.exit(1);
}
console.log(`Formal site validation passed for ${root}: ${publicationCount} publisher-linked works and ${roleCount} experience/programme rows.`);
