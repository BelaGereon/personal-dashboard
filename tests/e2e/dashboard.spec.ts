import { expect, test } from "@playwright/test";

test("dashboard loads and opens the nutrition module", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: /your personal space/i }),
  ).toBeVisible();

  await page
    .getByRole("link", { name: /nutrition/i })
    .first()
    .click();

  await expect(page.getByRole("heading", { name: "Nutrition" })).toBeVisible();
  await expect(page.getByText(/calculation engine is the next/i)).toBeVisible();
});
