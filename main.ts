// USAStat v4 — entrypoint. Copies the site (app/) and its screenshots into
// the output directory, then writes dossier.json with the kit's library.
// It only creates directories; it never deletes the output directory,
// because the grader mounts it. The copy is deterministic: two runs of
// this program write the same bytes.
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const here = fileURLToPath(new URL(".", import.meta.url));

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(out, "dossier.json"), dossier);
