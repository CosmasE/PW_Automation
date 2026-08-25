const { test, expect } = require("../../fixtures/fixtures.js");

test.describe("navigation", () => {
  test("home page URL matches BASE_URL", async ({ page }) => {
    console.log("Step 1: Navigate to / (resolved by playwright.config.js baseURL)");
    await page.goto("/");
    console.log(`Step 1 complete. Current URL: ${page.url()}`);

    const expectedUrl = process.env.BASE_URL.replace(/\/$/, "");
    const actualUrl = page.url().replace(/\/$/, "");
    console.log("Step 2: Verify page URL matches expected BASE_URL");
    console.log(`Expected: ${expectedUrl}`);
    console.log(`Actual: ${actualUrl}`);

    expect(actualUrl).toBe(expectedUrl);
    console.log("Step 2 complete. URL assertion passed");
  });
});
