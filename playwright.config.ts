import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  use: { baseURL: "http://127.0.0.1:3210", channel: process.env.PLAYWRIGHT_CHANNEL ?? "chromium" },
  webServer: { command: "npm run start -- --port 3210", url: "http://127.0.0.1:3210", timeout: 60_000 },
});
