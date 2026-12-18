import { expect, test } from "@playwright/test";
import { openFixture } from "./fixture";

test.describe("forms", () => {
  test("button is styled by daisyUI and handles clicks", async ({ page }) => {
    await openFixture(page, "button");
    const button = page.getByRole("button", { name: "Increment" });

    await expect(button).toHaveClass(/btn-primary/);
    // The real daisyUI CSS is loaded: a primary button has a non-transparent background.
    const background = await button.evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(background).not.toBe("rgba(0, 0, 0, 0)");

    await button.click();
    await button.click();
    await expect(page.getByTestId("count")).toHaveText("2");

    await expect(page.getByRole("button", { name: "Disabled" })).toBeDisabled();
  });

  test("checkbox, toggle, input, select and range report their values", async ({ page }) => {
    await openFixture(page, "form-controls");

    await page.getByRole("checkbox", { name: "Accept" }).check();
    await expect(page.getByTestId("checked")).toHaveText("true");

    await page.getByRole("checkbox", { name: "Notifications" }).check();
    await expect(page.getByTestId("on")).toHaveText("true");

    await page.getByRole("textbox", { name: "Name" }).fill("Ada");
    await expect(page.getByTestId("text")).toHaveText("Ada");

    await page.getByRole("combobox", { name: "Fruit" }).selectOption("pear");
    await expect(page.getByTestId("fruit")).toHaveText("pear");

    const range = page.getByRole("slider", { name: "Volume" });
    await range.focus();
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    await expect(page.getByTestId("volume")).toHaveText("52");
  });

  test("rating selects a star on click", async ({ page }) => {
    await openFixture(page, "rating");
    await expect(page.getByRole("radio", { name: "2 stars" })).toBeChecked();

    await page.getByRole("radio", { name: "4 stars" }).click();
    await expect(page.getByTestId("rating")).toHaveText("4");
    await expect(page.getByRole("radio", { name: "4 stars" })).toBeChecked();
    await expect(page.getByRole("radio", { name: "2 stars" })).not.toBeChecked();
  });

  test("filter selects one item and resets", async ({ page }) => {
    await openFixture(page, "filter");
    const solid = page.getByRole("radio", { name: "Solid" });
    const react = page.getByRole("radio", { name: "React" });

    await solid.check();
    await expect(solid).toBeChecked();
    // daisyUI hides the other items once one is picked.
    await expect(react).toBeHidden();

    await page.getByRole("button", { name: "×" }).click();
    await expect(solid).not.toBeChecked();
    await expect(react).toBeVisible();
  });

  test("dropdown opens on focus and runs the item action", async ({ page }) => {
    await openFixture(page, "dropdown");
    const first = page.getByRole("menuitem", { name: "First" });

    await expect(first).toBeHidden();
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(first).toBeVisible();

    await first.click();
    await expect(page.getByTestId("picked")).toHaveText("first");
  });
});
