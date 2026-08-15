import {
  cpSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  rmSync,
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
const serverOutput = resolve(sitesOutput, "server");
mkdirSync(serverOutput, { recursive: true });
cpSync(openNextOutput, serverOutput, { recursive: true });
copyFileSync(resolve(serverOutput, "worker.js"), resolve(serverOutput, "index.js"));

const staticAssets = resolve(openNextOutput, "assets");
if (existsSync(staticAssets)) {
  cpSync(staticAssets, resolve(sitesOutput, "assets"), { recursive: true });
}

console.log("Prepared Cloudflare-compatible Sites output in dist/.");
