import type { Page } from "@playwright/test";

/** Opens one fixture of the e2e app and waits until it has rendered. */
export async function openFixture(page: Page, name: string) {
  await page.goto(`/?fixture=${name}`);
  await page.locator(`main[data-fixture="${name}"]`).waitFor();
}
