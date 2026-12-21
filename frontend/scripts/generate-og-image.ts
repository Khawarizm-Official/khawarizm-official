/**
 * Generator for `public/og-image.png` — the default social-share card
 * referenced by `src/seo/siteConfig.ts`. Renders `scripts/og-card.html`
 * (1200×630, official palette, self-hosted fonts) with headless Chrome.
 * Run: `bun scripts/generate-og-image.ts`
 */
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer";

const card = fileURLToPath(new URL("./og-card.html", import.meta.url));
const out = fileURLToPath(new URL("../public/og-image.png", import.meta.url));

const browser = await puppeteer.launch({
  headless: true,
  args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage", "--allow-file-access-from-files"],
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630 });
  await page.goto(`file://${card}`, { waitUntil: "load", timeout: 60_000 });
  await page.evaluate(() => document.fonts.ready);
  await new Promise((resolve) => setTimeout(resolve, 600));
  await page.screenshot({ path: out, type: "png" });
  console.log("og-image.png written (1200×630)");
} finally {
  await browser.close();
}
