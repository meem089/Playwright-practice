const { test } = require('@playwright/test');

test("Handle Frames", async ({ page }) => {

    await page.goto("https://docs.oracle.com/javase/8/docs/api/");

    const frame = page.frameLocator(
        "//frame[@title='All classes and interfaces (except non-static nested types)']"
    );

    await frame.locator(
        "//a[normalize-space()='AbstractAction']"
    ).click();

});