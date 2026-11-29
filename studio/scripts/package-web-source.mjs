import { readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { zipSync } from "fflate";

const studio = new URL("../", import.meta.url);
const output = new URL("../../public/studio-assets/studio-source.zip", import.meta.url);
const excluded = new Set([
  ".git", "node_modules", "target", "dist", ".gradle", ".idea", "build",
  "local.properties", "key.properties", "tauri.properties", "tauri.build.gradle.kts", "schemas",
  ".tauri", ".cxx", ".externalNativeBuild", "captures",
]);

const archive = Object.create(null);

async function collect(directory, prefix) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (excluded.has(entry.name) ||
        /\.(?:tsbuildinfo|pem|pfx|p12|keystore|jks|log|local)$/i.test(entry.name) ||
        (entry.name.startsWith(".env") && entry.name !== ".env.example")) continue;

    const relativePath = prefix + entry.name;
    const path = new URL(encodeURIComponent(entry.name), directory);
    if (entry.isDirectory()) {
      await collect(new URL(path.href + "/"), relativePath + "/");
    } else if (entry.isFile()) {
      archive[relativePath] = await readFile(path);
    }
  }
}

await collect(studio, "studio/");
const workflow = new URL("../../.github/workflows/studio-build.yml", import.meta.url);
archive[".github/workflows/studio-build.yml"] = await readFile(workflow);
await writeFile(output, zipSync(archive, { level: 6 }));
console.log("Packaged Studio source at " + fileURLToPath(output));
