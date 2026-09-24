import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(".");
const dist = resolve(root, "dist");
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
for (const file of ["index.html", "404.html", "styles.css"]) await cp(resolve(root, file), resolve(dist, file));
await cp(resolve(root, "assets"), resolve(dist, "assets"), { recursive: true });
await writeFile(resolve(dist, ".nojekyll"), "");
console.log("Built standalone Pages artifact: index.html, 404.html, styles.css, assets/, .nojekyll");
