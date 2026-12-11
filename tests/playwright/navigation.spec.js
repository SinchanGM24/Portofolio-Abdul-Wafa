import { test, expect } from "@playwright/test";

test("TC-002: berpindah halaman pada desktop", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("./");
  await expect(page.locator(".professional-page")).toBeVisible();

  await page.getByRole("button", { name: "Adventure", exact: true }).click();
  await expect(page).toHaveURL(/#\/adventure$/);
  await expect(page.locator(".adventure-page")).toBeVisible();

  await page.getByRole("button", { name: "Professional", exact: true }).click();
  await expect(page).toHaveURL(/#\/professional$/);
  await expect(page.locator(".professional-page")).toBeVisible();
});

test("TC-003: menu mobile tertutup setelah berpindah halaman", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./");
  await expect(page.locator(".professional-page")).toBeVisible();

  const menu = page.locator("header aside");
  await page.getByRole("button", { name: "Buka menu navigasi" }).click();
  await expect(menu).toBeVisible();
  await menu.getByRole("button", { name: "Adventure", exact: true }).click();
  await expect(page).toHaveURL(/#\/adventure$/);
  await expect(page.locator(".adventure-page")).toBeVisible();
  await expect(menu).toHaveCount(0);

  await page.getByRole("button", { name: "Buka menu navigasi" }).click();
  await expect(menu).toBeVisible();
  await menu.getByRole("button", { name: "Professional", exact: true }).click();
  await expect(page).toHaveURL(/#\/professional$/);
  await expect(page.locator(".professional-page")).toBeVisible();
  await expect(menu).toHaveCount(0);
});
