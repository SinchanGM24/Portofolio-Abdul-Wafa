import { test, expect } from "@playwright/test";

test("TC-001: halaman Professional dan profil tampil", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator("main h1")).toBeVisible();
  await expect(page.locator("main h1")).toHaveText(/Abdul\s+Wafa/);
  await expect(page.locator(".professional-page")).toBeVisible();
  await expect(page).toHaveURL(/#\/professional$/);
});
