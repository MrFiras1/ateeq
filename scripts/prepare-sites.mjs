import {
  cpSync,
  existsSync,
  mkdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { resolve, sep } from "node:path";

const projectRoot = process.cwd();
const openNextOutput = resolve(projectRoot, ".open-next");
const sitesOutput = resolve(projectRoot, "dist");

if (!existsSync(openNextOutput)) {
  throw new Error("Missing .open-next output. Run the OpenNext build first.");
}

if (!sitesOutput.startsWith(`${projectRoot}${sep}`)) {
  throw new Error("Refusing to prepare a Sites build outside the project.");
}

rmSync(sitesOutput, { recursive: true, force: true });
cpSync(openNextOutput, sitesOutput, { recursive: true });
mkdirSync(resolve(sitesOutput, "server"), { recursive: true });
writeFileSync(
  resolve(sitesOutput, "server", "index.js"),
  'import worker from "../worker.js";\n\nexport default worker;\n',
  "utf8",
);

console.log("Prepared Cloudflare-compatible Sites output in dist/.");
