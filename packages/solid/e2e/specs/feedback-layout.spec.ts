import { expect, test } from "@playwright/test";
import { openFixture } from "./fixture";

test.describe("feedback", () => {
  test("modal opens as a dialog and closes with the close button, Escape and the backdrop", async ({ page }) => {
    await openFixture(page, "modal");
    const dialog = page.getByRole("dialog");

    await expect(dialog).toBeHidden();
    await page.getByRole("button", { name: "Open modal" }).click();
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("heading", { name: "Hello" })).toBeVisible();
    await expect(page.getByTestId("open")).toHaveText("true");

    await dialog.getByRole("button", { name: "Close", exact: true }).click();
    await expect(dialog).toBeHidden();
    await expect(page.getByTestId("open")).toHaveText("false");

    await page.getByRole("button", { name: "Open modal" }).click();
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(page.getByTestId("open")).toHaveText("false");

    await page.getByRole("button", { name: "Open modal" }).click();
    await expect(dialog).toBeVisible();
    // Outside the modal box the backdrop form covers the page.
    await page.mouse.click(10, 10);
    await expect(dialog).toBeHidden();
    await expect(page.getByTestId("open")).toHaveText("false");
  });

  test("toast shows a styled success alert", async ({ page }) => {
    await openFixture(page, "toast");
    await page.getByRole("button", { name: "Save" }).click();

    const toast = page.locator("[data-sonner-toast]").filter({ hasText: "Saved" });
    await expect(toast).toBeVisible();
    await expect(toast).toHaveClass(/alert/);
    await expect(toast).toHaveClass(/alert-success/);
  });

  test("tooltip text appears on hover", async ({ page }) => {
    await openFixture(page, "tooltip");
    const tooltip = page.locator(".tooltip");
    await expect(tooltip).toHaveAttribute("data-tip", "Tip text");

    const tipOpacity = () =>
      tooltip.evaluate((el) => getComputedStyle(el, "::before").opacity);
    expect(await tipOpacity()).toBe("0");

    await page.getByRole("button", { name: "Hover me" }).hover();
    await expect.poll(tipOpacity).toBe("1");
  });
});

test.describe("layout", () => {
  test("drawer opens and closes from the button, the close button and the overlay", async ({ page }) => {
    await openFixture(page, "drawer");
    const panel = page.getByTestId("drawer-panel");

    await expect(panel).not.toBeInViewport();
    await page.getByRole("button", { name: "Open drawer" }).click();
    await expect(panel).toBeInViewport();

    await page.getByRole("button", { name: "Close drawer" }).click();
    await expect(panel).not.toBeInViewport();

    await page.getByRole("button", { name: "Open drawer" }).click();
    await expect(panel).toBeInViewport();
    // The overlay covers the rest of the page; click it outside the panel.
    // A locator click waits until the overlay has finished its transition.
    await page.getByLabel("close drawer").click({ position: { x: 600, y: 300 } });
    await expect(panel).not.toBeInViewport();
  });
});
