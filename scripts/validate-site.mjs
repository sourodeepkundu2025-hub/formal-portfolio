import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(process.argv[2] ?? ".");
const index = resolve(root, "index.html");
const css = resolve(root, "styles.css");
const portrait = resolve(root, "assets/portrait-sourodeep.jpeg");
const campus = resolve(root, "assets/iitg-lake.png");
const model = resolve(root, "assets/iitg-interconnect-model.png");
const protocolScript = resolve(root, "assets/iitg-protocol-walkthrough.js");
const gallery = ["guwahati-ridge-evening.jpeg", "guwahati-monsoon-waterfall.jpeg", "iitg-building-fieldnote.jpeg"]
  .map((name) => resolve(root, "assets", name));
await Promise.all([access(index), access(css), access(portrait), access(campus), access(model), access(protocolScript), ...gallery.map((file) => access(file))]);
const html = await readFile(index, "utf8");
const required = ["<main id=\"main\"", "id=\"research\"", "id=\"experience\"", "id=\"projects\"", "id=\"education\"", "id=\"talks\"", "id=\"recognition\"", "id=\"contact\"", "id=\"skills-title\"", "assets/portrait-sourodeep.jpeg", "assets/iitg-interconnect-model.png", "styles.css", "sourodeepkundu2025-hub"];
const forbidden = [
  /C:\\Users\\/i,
  /(?:github_pat|api[_ -]?key|password)\s*[:=]/i,
  /02-IPR-R003|IDF-B|ibm_fez|3,952,640|patent disclosure/i,
  /evidence boundary:/i,
  /source review behind this site|undergoing document-by-document review/i,
  /not a peer-reviewed publication|not an attendance certificate/i,
  /\b(?:\d+\s+)?(?:earned\s+)?credits completed\b/i,
  /\+91\s?\d{10}/,
];
const missing = required.filter((token) => !html.includes(token));
const leaked = forbidden.filter((pattern) => pattern.test(html));
const publicationCount = (html.match(/<li(?: class="[^"]+")?>\s*<p class="record-kind">(?:IEEE|Springer|CRC Press)/g) ?? []).length;
const roleCount = (html.match(/class="timeline-content"/g) ?? []).length;
const projectCount = (html.match(/class="project-card(?: project-card-featured)?"/g) ?? []).length;
const iitgExecutionClassCount = (html.match(/<strong>Execution class:<\/strong> conceptual/g) ?? []).length;
const nitReportScopeBounded = /literature-led/.test(html) && /not a benchmark record/i.test(html) && /no project-specific QML evaluation or quantified result/i.test(html);
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
const brokenAnchors = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]).filter((id) => !ids.has(id));
const misclassifiedAward = /Satyendra Nath Bose Scholar|<p class="record-kind">SCHOLARSHIP · SUMMER 2024<\/p>/.test(html);
const protocolStepCount = (html.match(/data-protocol-step="\d+"/g) ?? []).length;
const missingProtocolFallback = !html.includes('class="protocol-controls" data-protocol-controls hidden') || protocolStepCount !== 6;
const literatureMetricsPresentedAsOurs = ["29.83%", "29.77%", "1.25%"].some((metric) => html.includes(metric));
const unsupportedIitgPerformanceClaim = /simulation work examined protocol stages and system measures such as latency, fidelity, speed and reliability/i.test(html);
if (missing.length || leaked.length || publicationCount !== 8 || roleCount < 18 || projectCount < 15 || iitgExecutionClassCount < 2 || !nitReportScopeBounded || brokenAnchors.length || misclassifiedAward || missingProtocolFallback || literatureMetricsPresentedAsOurs || unsupportedIitgPerformanceClaim) {
  console.error(JSON.stringify({ missing, leaked: leaked.map(String), publicationCount, roleCount, projectCount, iitgExecutionClassCount, nitReportScopeBounded, brokenAnchors, misclassifiedAward, protocolStepCount, missingProtocolFallback, literatureMetricsPresentedAsOurs, unsupportedIitgPerformanceClaim }));
  process.exit(1);
}
console.log(`Formal site validation passed for ${root}: ${publicationCount} publisher-linked works, ${roleCount} experience/programme records, ${projectCount} project stories and valid in-page links.`);
