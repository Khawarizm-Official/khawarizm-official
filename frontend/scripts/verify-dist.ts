/**
 * Post-build guard: fail the build if the output references a hashed JS/CSS file
 * that was not emitted. A deploy with a dangling chunk reference is exactly what
 * produces "error loading dynamically imported module" for visitors.
 *
 * Checks, across every HTML and JS file in `dist/`:
 *   - `/assets/<name>.js|css` references (HTML tags, modulepreload, prerendered markup)
 *   - `assets/<name>.js|css` and `./<name>.js|css` references inside bundles (dynamic imports, preload maps)
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const DIST = join(import.meta.dir, "..", "dist");
const ASSETS = join(DIST, "assets");

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

if (!existsSync(DIST)) {
  console.error("verify-dist: dist/ not found — run the build first.");
  process.exit(1);
}

const HASHED = String.raw`[A-Za-z0-9_.-]+\.(?:js|css)`;
const files = walk(DIST).filter((file) => /\.(?:html|js)$/.test(file));
const missing = new Map<string, Set<string>>();
let checked = 0;

for (const file of files) {
  const text = readFileSync(file, "utf8");
  const isHtml = file.endsWith(".html");
  const patterns = isHtml
    ? [new RegExp(String.raw`/assets/(${HASHED})`, "g")]
    : [new RegExp(String.raw`assets/(${HASHED})`, "g"), new RegExp(String.raw`\./(${HASHED})`, "g")];

  for (const pattern of patterns) {
    for (const match of text.matchAll(pattern)) {
      const name = match[1];
      // Only content-hashed files are build outputs (`name-Ab12Cd34.js`); skip anything else (e.g. "./vendor.js" in strings).
      if (!/-[A-Za-z0-9_-]{6,}\.(?:js|css)$/.test(name)) continue;
      checked += 1;
      if (!existsSync(join(ASSETS, name))) {
        const where = missing.get(name) ?? new Set<string>();
        where.add(relative(DIST, file));
        missing.set(name, where);
      }
    }
  }
}

if (missing.size > 0) {
  console.error(`verify-dist: ${missing.size} referenced file(s) are missing from dist/assets:`);
  for (const [name, where] of missing) console.error(`  - ${name}  (referenced by ${[...where].join(", ")})`);
  process.exit(1);
}

console.log(`verify-dist: ok — ${checked} asset references across ${files.length} files all resolve.`);
