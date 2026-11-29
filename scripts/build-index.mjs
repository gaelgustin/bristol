// Vérifie toutes les fiches et écrit fiches/index.json.
// Lancé par la publication (GitHub Actions) et en local : npm run build
import fs from "node:fs";
import { parseFiche } from "../parser.js";

const dir = new URL("../fiches/", import.meta.url);
const files = fs.readdirSync(dir).filter(f => f.endsWith(".md") && f !== "a-venir.md").sort();

const ids = new Map();
let failed = 0;
for (const f of files) {
  try {
    const a = parseFiche(fs.readFileSync(new URL(f, dir), "utf8"), f);
    if (ids.has(a.id)) throw new Error(`${f} : l’id « ${a.id} » est déjà utilisé par ${ids.get(a.id)}`);
    ids.set(a.id, f);
  } catch (e) {
    console.error("✗ " + e.message);
    failed++;
  }
}
if (failed) {
  console.error(`\n${failed} fiche(s) à corriger. Rien n’est publié.`);
  process.exit(1);
}

fs.writeFileSync(new URL("index.json", dir), JSON.stringify({ version: new Date().toISOString(), fiches: files }, null, 1) + "\n");
console.log(`✓ ${files.length} fiches vérifiées, index écrit.`);
