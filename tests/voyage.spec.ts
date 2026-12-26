import { test, expect } from "@playwright/test";

test("navigation, destination focus, workshop, FAQ and contact fallback", async ({ page }) => {
  const errors: Error[] = [];
  page.on("pageerror", error => errors.push(error));
  await page.goto("/");
  await expect(page.locator("main section")).toHaveCount(20);
  await page.getByRole("button", { name: "Open journey navigation" }).click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open journey navigation" })).toBeFocused();
  await page.getByRole("button", { name: "Open journey navigation" }).click();
  await page.getByRole("navigation", { name: "Journey destinations" }).getByRole("link", { name: "Ship Workshop" }).click();
  await expect(page).toHaveURL(/#ship-workshop$/);
  await expect(page.locator("#ship-workshop")).toBeFocused();
  await page.getByLabel("Filter examples").selectOption("Design");
  await expect(page.getByRole("list", { name: "Filtered examples" }).getByRole("listitem")).toHaveCount(1);
  await page.getByRole("button", { name: "Compact preview" }).click();
  await expect(page.getByRole("button", { name: "Compact preview" })).toHaveAttribute("aria-pressed", "true");
  await page.getByText("How do projects begin?", { exact: true }).click();
  await expect(page.locator("details[open]")).toHaveCount(1);
  await expect(page.locator("#cargo-hold h3")).toHaveCount(15);
  await expect(page.getByRole("link", { name: /Visit BriefReady/ })).toHaveAttribute("href", "https://briefready.thecruisers.cv");
  await expect(page.locator("#communication-room [aria-disabled=true]")).toHaveCount(3);
  expect(errors).toEqual([]);
});

for (const width of [1920, 1440, 1024, 768, 390, 360]) {
  test(`voyage fits ${width}px and respects reduced motion`, async ({ page }) => {
    await page.setViewportSize({ width, height: width > 1024 ? 900 : 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/#treasure-room");
    await expect(page.locator("#treasure-room h2")).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await expect(page.locator("#island .art img")).toHaveCSS("transform", "none");
  });
}

test("semantic navigation works without JavaScript", async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, reducedMotion: "reduce" });
  await page.goto("http://127.0.0.1:3210");
  await page.getByRole("link", { name: "Explore Our Work" }).click();
  await expect(page).toHaveURL(/#treasure-room$/);
  await page.getByText("Do you offer maintenance?", { exact: true }).click();
  await expect(page.getByText("Yes. We can discuss ongoing updates and support during planning.")).toBeVisible();
  await page.close();
});

test("weather returns usable defaults without credentials", async ({ request }) => {
  const response = await request.get("/api/weather");
  expect(response.ok()).toBeTruthy();
  expect(await response.json()).toMatchObject({ condition: "clear", wind: false });
});

test("touch can slide to a destination and release", async ({ browser }) => {
  const context = await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:3210");
  await page.getByRole("button", { name: "Open journey navigation" }).tap();
  const navigation = page.getByRole("navigation", { name: "Journey destinations" });
  const start = await navigation.getByRole("link", { name: "Island opening" }).boundingBox();
  const end = await navigation.getByRole("link", { name: "Main Deck" }).boundingBox();
  if (!start || !end) throw new Error("Touch destinations are missing");
  const devtools = await context.newCDPSession(page);
  await devtools.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: start.x + 20, y: start.y + 20 }] });
  await devtools.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: end.x + 20, y: end.y + 20 }] });
  await expect(navigation.getByRole("link", { name: "Main Deck" })).toHaveAttribute("data-gesture", "");
  await devtools.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await expect(page).toHaveURL(/#main-deck$/);
  await expect(navigation).toBeHidden();
  await context.close();
});

test("weather can update the coast art and the live demo preview is linked", async ({ page }) => {
  await page.route("**/api/weather", route => route.fulfill({ json: { condition: "fog", wind: false } }));
  await page.goto("/#treasure-room");
  await expect(page.locator("#island [data-coast]")).toHaveAttribute("data-variant", "fog");
  await page.getByRole("link", { name: "Project preview" }).click();
  await expect(page).toHaveURL(/\/work\/briefready$/);
  await expect(page.getByRole("heading", { name: "BriefReady", exact: true })).toBeVisible();
});

test("artwork loads on arrival and distant rooms stay deferred", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#map-room picture")).toHaveAttribute("data-deferred", "");
  await page.getByRole("link", { name: "Explore Our Work" }).click();
  await expect(page.locator("#treasure-room picture")).not.toHaveAttribute("data-deferred", "");
  await expect.poll(() => page.locator("#treasure-room .art img").evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
});
