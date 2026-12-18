import { expect, test } from "@playwright/test";
import { openFixture } from "./fixture";

test.describe("data display", () => {
  test("accordion keeps one item open; collapse toggles its content", async ({ page }) => {
    await openFixture(page, "accordion-collapse");

    await expect(page.getByText("Answer one")).toBeVisible();
    await expect(page.getByText("Answer two")).toBeHidden();

    await page.getByText("Question two").click();
    await expect(page.getByText("Answer two")).toBeVisible();
    // Items share a name, so the browser closes the other one.
    await expect(page.getByText("Answer one")).toBeHidden();

    const details = page.getByText("Hidden details");
    await expect(details).toBeHidden();
    await page.getByTestId("collapse").locator('input[type="checkbox"]').check();
    await expect(details).toBeVisible();
  });

  test("carousel indicators scroll to their slide", async ({ page }) => {
    await openFixture(page, "carousel");
    const carousel = page.getByTestId("carousel");

    await expect(page.getByText("Slide 1")).toBeInViewport();
    await page.getByRole("link", { name: "3" }).click();
    await expect.poll(() => carousel.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
    await expect(page.getByText("Slide 3")).toBeInViewport();
  });

  test("countdown ticks down", async ({ page }) => {
    await openFixture(page, "countdown");
    const value = page.getByTestId("countdown").locator("span");

    const first = Number(await value.getAttribute("aria-label"));
    await expect.poll(async () => Number(await value.getAttribute("aria-label"))).toBeLessThan(first);
    await expect(value).toHaveCSS("--value", /\d+/);
  });

  test("calendar renders the cally web component and reports the picked day", async ({ page }) => {
    await openFixture(page, "calendar");
    const calendar = page.locator("calendar-date");

    await expect(calendar).toHaveClass(/cally/);
    // cally renders the days inside the month's shadow root; Playwright pierces it.
    const day = page.locator("calendar-month").getByRole("button", { name: /15/ }).first();
    await expect(day).toBeVisible();
    await day.click();
    await expect(page.getByTestId("date")).toHaveText("2026-12-15");
  });
});

test.describe("effects", () => {
  test("swap toggles, theme controller switches the theme, hover-3d has its zones", async ({ page }) => {
    await openFixture(page, "effects");

    const swap = page.getByTestId("swap");
    await expect(swap).not.toHaveClass(/swap-active/);
    await swap.click();
    await expect(swap).toHaveClass(/swap-active/);
    await expect(swap).toHaveClass(/swap-rotate/);
    await expect(page.getByTestId("swap-state")).toHaveText("true");

    const html = page.locator("html");
    await expect(html).toHaveAttribute("data-theme", "dark");
    await page.getByTestId("theme").locator("label").click();
    await expect(html).toHaveAttribute("data-theme", "light");
    await page.getByTestId("theme").locator("label").click();
    await expect(html).toHaveAttribute("data-theme", "dark");

    // One content child plus 8 hover zones by default.
    await expect(page.getByTestId("hover3d").locator("> div")).toHaveCount(9);
  });
});
