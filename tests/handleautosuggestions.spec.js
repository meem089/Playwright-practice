const { test, expect } = require('@playwright/test');

test("Verify Application Title", async ({ page }) => {

  await page.goto("http://www.google.com");

  await page.locator("textarea[name='q']").type("Playwright");

  await page.waitForSelector("//li[@role='presentation']");

  await page.keyboard.press("ArrowDown");

  await page.keyboard.press("ArrowDown");

  await page.keyboard.press("Enter");

});