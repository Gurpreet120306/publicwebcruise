import { chromium } from "@playwright/test";
import { readdir, mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const target = "design-exports/verification";
await mkdir(target, { recursive: true });
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL ?? "chromium" });
try {
  const comparisons = [
    ["webcruise (3)", "1920 × 1080", 1920, 1080],
    ["webcruise (8)/Desktop", "", 1440, 900],
    ["webcruise (4)", "768 × 1024", 768, 1024],
    ["webcruise (5)", "390 × 844", 390, 844],
    ["webcruise (5)", "360 × 800", 360, 800],
  ];
  const anchors = ["island", "ocean", "approach", "boarding", "main-deck", "captains-cabin", "crew-quarters", "cargo-hold", "treasure-room", "ship-workshop", "engine-room", "navigation-room", "trading-room", "hall-of-honour", "observation-deck", "captains-log", "map-room", "communication-room", "return", "docking"];
  for (const [folder, size, width, height] of comparisons) {
    const directory = resolve("design-exports", folder);
    const files = await readdir(directory);
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    for (const [index, id] of anchors.entries()) {
      if (process.env.WEBCRUISE_CAPTURE_SCENES && !process.env.WEBCRUISE_CAPTURE_SCENES.split(",").includes(id)) continue;
      const number = String(index + 1).padStart(2, "0");
      const reference = files.find(file => file.startsWith(number + " ") && file.includes(size));
      if (!reference) throw new Error(`Missing reference for ${id} at ${width}px`);
      await page.goto(pathToFileURL(resolve(directory, reference)).href);
      await page.screenshot({ path: `${target}/${width}-${number}-figma.png` });
      await page.goto(`${process.env.WEBCRUISE_PREVIEW_URL ?? "http://127.0.0.1:3210"}/#${id}`);
      await page.locator(`#${id}`).evaluate(section => section.scrollIntoView({ block: "start", behavior: "instant" }));
      await page.waitForFunction(id => (document.querySelector(`#${id} .art img`)?.naturalWidth ?? 0) > 0, id);
      await page.screenshot({ path: `${target}/${width}-${number}-site.png` });
    }
    await page.close();
    console.log(`Captured comparison pairs at ${width}px`);
  }
} finally {
  await browser.close();
}
