// Isi D1 lokal dengan drizzle/seed.sql, lalu unggah foto mockup placeholder
// ke R2 lokal. Hanya untuk development (--local). Lihat TODO.md soal data asli.
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const wranglerBin = fileURLToPath(
  new URL("../node_modules/wrangler/bin/wrangler.js", import.meta.url),
);
const run = (args) =>
  execFileSync(process.execPath, [wranglerBin, ...args], { stdio: "inherit" });

run(["d1", "execute", "kongkaos-db", "--local", "--file=drizzle/seed.sql"]);

const assets = [
  "tshirt-front.svg",
  "tshirt-back.svg",
  "hoodie-front.svg",
  "hoodie-back.svg",
];

for (const name of assets) {
  run([
    "r2",
    "object",
    "put",
    `kongkaos-files/mockups/${name}`,
    `--file=seed-assets/${name}`,
    "--local",
    "--content-type=image/svg+xml",
  ]);
}

console.log("Seed lokal selesai: 2 model, 4 warna, 8 variant, 4 mockup placeholder.");
