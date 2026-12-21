import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Add each new page here so axe scans it as rendered in the browser.
const pages = ["/"];

for (const path of pages) {
  test(`${path} has no axe accessibility violations`, async ({ page }) => {
    // Arrange
    await page.goto(path);

    // Act
    const { violations } = await new AxeBuilder({ page }).analyze();

    // Assert
    expect(violations).toEqual([]);
  });
}
