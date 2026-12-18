import { expect, test } from "@playwright/test";
import { openFixture } from "./fixture";

test.describe("navigation", () => {
  test("tabs switch panels by click and mark the active tab", async ({ page }) => {
    await openFixture(page, "tabs");
    const one = page.getByRole("tab", { name: "One" });
    const two = page.getByRole("tab", { name: "Two" });

    await expect(one).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toHaveText("First panel");

    await two.click();
    await expect(two).toHaveAttribute("aria-selected", "true");
    await expect(two).toHaveClass(/tab-active/);
    await expect(one).toHaveAttribute("aria-selected", "false");
    await expect(page.getByRole("tabpanel")).toHaveText("Second panel");
  });

  test("dock activates the clicked item", async ({ page }) => {
    await openFixture(page, "dock");
    const settings = page.getByRole("tab", { name: "Settings" });

    await settings.click();
    await expect(settings).toHaveClass(/dock-active/);
    await expect(settings).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tab", { name: "Home" })).not.toHaveClass(/dock-active/);
    await expect(page.getByTestId("dock")).toHaveText("settings");
  });

  test("pagination moves to the clicked page", async ({ page }) => {
    await openFixture(page, "pagination");
    await page.getByRole("button", { name: "3" }).click();

    await expect(page.getByTestId("page")).toHaveText("3");
    await expect(page.getByRole("button", { name: "3" })).toHaveClass(/btn-active/);
    await expect(page.getByRole("button", { name: "1" })).not.toHaveClass(/btn-active/);
  });

  test("menu highlights the active item and steps advance", async ({ page }) => {
    await openFixture(page, "menu-steps");

    await expect(page.getByText("Inbox")).toHaveClass(/menu-active/);
    await page.getByText("Sent").click();
    await expect(page.getByText("Sent")).toHaveClass(/menu-active/);
    await expect(page.getByText("Inbox")).not.toHaveClass(/menu-active/);

    const steps = page.locator(".steps > li");
    await expect(steps).toHaveCount(3);
    await expect(page.locator(".steps .step-primary")).toHaveCount(1);
    await page.getByRole("button", { name: "Next step" }).click();
    await expect(page.locator(".steps .step-primary")).toHaveCount(2);
  });
});
